// From edge signals to a DMX frame. Pure and deterministic: no Three.js, no DOM, no clock of its own.
import { ZONES, type Fixture, type Settings, type Zone } from '../settings';
import { fallbackLook, lookOf } from './looks';
import { BaseColor, clamp, clamp01, guard, pack, param, type Output } from './pack';
import { DMX_CHANNELS, type FrameInfo, type Lights } from './types';

const STEP = 0.02; // effects run in fixed steps, whatever the frame rate
const MAX_DT = 0.25;
const ease = (seconds: number) => 1 - Math.exp(-STEP / seconds);
const SIGNAL = ease(0.12); // hides the flicker of small dots crossing the sample grid
const AVERAGE = ease(10);
const BREATH_FAST = ease(2);
const BREATH_SLOW = ease(30);
const RELATIVE = 0.25; // a touch must also beat this share of the average, so a busy edge does not chatter
const DOWN = 0.4;
const UP = 1.2;
const LONGEST = 4; // a coloured shape resting at the edge must not keep the lamps dark
const HOLD = 0.4; // shortest effect, so a brief touch still dims all the way
const FLASH = 0.6;
const FLASH_GAP = 0.5; // hard limit: 2 flashes per second
const WAVE_STEPS = 15; // 0.3 s
const BREATH = 0.15;
const BREATH_GAIN = 4;
export const SLEW = 15; // pan/tilt DMX units per second
const INNER = 1; // direction of the DJ in pan units for a left-hand head; right-hand heads are mirrored
const OUT_OF_PHASE = 2.1; // rad between the heads without symmetry
const SHUTTER_OFF = 0.5; // fixtures without a dimmer, relative to the resting level
const SHUTTER_ON = 0.65;
const MIN_OFF = 0.5;
const TURN = Math.PI * 2;

/** Rise in edge coverage that counts as a touch; 0.5 on the slider = 1% of the edge zone. */
export const threshold = (sensitivity: number) => 0.05 * 0.04 ** clamp01(sensitivity);

const detector = () => ({
  signal: 0,
  average: -1, // -1: takes the first sample, so starting up is not a touch
  touching: false,
  active: false, // an effect was started by this touch
  age: 0, // since the last effect started
  idle: Infinity, // since the last effect ended (dim) or started (flash)
  dim: 0,
  flash: 0,
  env: 0, // -1 fully dimmed .. 0 resting .. 1 flash peak
});
type Detector = ReturnType<typeof detector>;

interface Head {
  pan: number;
  tilt: number;
  lit: boolean;
  off: number; // seconds since it went dark
}

export class Engine {
  readonly frame = new Uint8Array(DMX_CHANNELS);
  readonly zones: Lights['zones'];
  private detectors = ZONES.map(detector);
  private delayed = ZONES.map(() => new Float32Array(WAVE_STEPS)); // ring of past `env` values
  private ring = 0;
  private carry = 0;
  private fast = 0;
  private slow = 0; // 0: takes the first real sample, so starting up does not look like a sudden brightening
  private panPhase = 0;
  private tiltPhase = 0;
  private heads = new Map<string, Head>();
  private color = new BaseColor();
  private o: Output = { level: 0, white: 0, lit: false, pan: 0, tilt: 0, rotation: 0, pattern: 1 }; // scratch

  /** `s` is read live on every update. */
  constructor(private s: Settings) {
    this.zones = Object.fromEntries(ZONES.map((z) => [z, { level: 0, active: false }])) as Record<Zone, { level: number; active: boolean }>;
  }

  /** accent: coverage 0..1 per zone in ZONES order; light: mean brightness 0..1; test: fixture shown on its own. */
  update(f: Pick<FrameInfo, 'dt' | 'scene' | 'progress' | 'inversion'>, accent: ArrayLike<number>, light: number, test: string | null) {
    const { lights, fixtures } = this.s;
    const dt = clamp01(f.dt / MAX_DT) * MAX_DT;
    for (this.carry += dt; this.carry >= STEP; this.carry -= STEP) this.step(accent, clamp01(light));
    ZONES.forEach((z, i) => {
      this.zones[z].level = Math.sqrt(this.detectors[i]!.signal);
      this.zones[z].active = this.detectors[i]!.active;
    });

    this.color.set(lights.color);
    const look = lights.perScene ? lookOf(f.scene) : fallbackLook;
    this.panPhase = (this.panPhase + look.headTempo * dt) % TURN;
    this.tiltPhase = (this.tiltPhase + look.headTempo * 0.73 * dt) % TURN;
    const inward = lights.perScene ? Math.sin(Math.PI * clamp01(f.progress)) : 0;
    const counter = lights.counter ? 1 - clamp01(f.inversion) : 1;
    const strength = clamp01(lights.strength);
    const breath = lights.breathing ? 1 + BREATH * Math.tanh((BREATH_GAIN * (this.fast - this.slow)) / (this.slow + 0.01)) : 1;
    const o = this.o;

    this.frame.fill(0);
    for (const x of fixtures) {
      const zone = Math.max(0, ZONES.indexOf(x.zone));
      const right = zone % 2 === 1;
      const par = x.model === 'tourled50';
      const head = this.head(x);
      const env = par && zone < 2 && lights.wave ? this.delayed[zone]![this.ring]! : this.detectors[zone]!.env;

      const effect = 1 + Math.min(0, env) * strength;
      const flash = Math.max(0, env) * strength;
      const resting = clamp01(this.rest * (par ? breath : 1));
      o.level = (resting + (1 - resting) * flash) * effect * counter;
      o.white = flash * counter;
      this.shutter(head, this.rest > 0 ? effect * counter : 0, dt);

      const phase = right && !lights.symmetry ? OUT_OF_PHASE : 0;
      const side = right ? -1 : 1;
      const wander = Math.sin(this.panPhase + phase);
      let pan = side * (wander + (INNER - wander) * inward);
      let tilt = Math.sin(this.tiltPhase + phase);

      if (test !== null) {
        o.level = x.id === test ? 1 : 0;
        o.white = 0;
        head.lit = x.id === test;
        pan = tilt = 0;
      }
      if (test === null || x.id === test) {
        head.pan = approach(head.pan, axis(x, 'pan', pan), SLEW * dt);
        head.tilt = approach(head.tilt, axis(x, 'tilt', tilt), SLEW * dt);
      }
      this.write(this.frame, x, head, look, test !== null || !lights.perScene);
    }
    guard(this.frame, fixtures);
    if (this.heads.size > fixtures.length) {
      for (const id of this.heads.keys()) if (!fixtures.some((x) => x.id === id)) this.heads.delete(id);
    }
    return this.frame;
  }

  /** What the server sends when the page goes silent: resting colour, heads centred, no effects. */
  calmFrame() {
    return this.still(true);
  }

  /** Everything dimmed out, heads where they are. */
  darkFrame() {
    return this.still(false);
  }

  private still(calm: boolean) {
    const out = new Uint8Array(DMX_CHANNELS);
    this.color.set(this.s.lights.color);
    this.o.level = calm ? this.rest : 0;
    this.o.white = 0;
    for (const x of this.s.fixtures) {
      const head = calm ? centred(x) : { ...(this.heads.get(x.id) ?? centred(x)), lit: false };
      head.lit &&= this.rest > 0;
      this.write(out, x, head, fallbackLook, !this.s.lights.perScene);
    }
    guard(out, this.s.fixtures);
    return Array.from(out);
  }

  private get rest() {
    return this.color.max > 0 ? clamp01(this.s.lights.brightness) : 0;
  }

  private write(out: Uint8Array, x: Fixture, head: Head, look: typeof fallbackLook, own: boolean) {
    const o = this.o;
    o.lit = head.lit;
    o.pan = head.pan;
    o.tilt = head.tilt;
    o.rotation = own ? param(x, 'rotation', look.rotation) : look.rotation;
    o.pattern = own ? param(x, 'pattern', look.pattern) : look.pattern;
    pack(out, x, o, this.color);
  }

  private head(x: Fixture) {
    let h = this.heads.get(x.id);
    if (!h) this.heads.set(x.id, (h = centred(x)));
    return h;
  }

  private shutter(h: Head, level: number, dt: number) {
    if (h.lit) {
      if (level < SHUTTER_OFF) {
        h.lit = false;
        h.off = 0;
      }
    } else if ((h.off += dt) >= MIN_OFF && level > SHUTTER_ON) h.lit = true;
  }

  private step(accent: ArrayLike<number>, light: number) {
    const { symmetry } = this.s.lights;
    for (let i = 0; i < 4; i += 2) {
      const l = clamp01(accent[i]!);
      const r = clamp01(accent[i + 1]!);
      const left = this.detectors[i]!;
      const right = this.detectors[i + 1]!;
      this.detect(left, symmetry ? Math.max(l, r) : l);
      if (symmetry) Object.assign(right, left);
      else this.detect(right, r);
    }
    // overwrite the oldest value; `ring` then points at the next oldest, WAVE_STEPS back
    this.delayed.forEach((d, i) => (d[this.ring] = this.detectors[i]!.env));
    this.ring = (this.ring + 1) % WAVE_STEPS;

    if (this.slow <= 0) this.fast = this.slow = light;
    this.fast += (light - this.fast) * BREATH_FAST;
    this.slow += (light - this.slow) * BREATH_SLOW;
  }

  private detect(d: Detector, input: number) {
    const { effect, gap, sensitivity } = this.s.lights;
    if (d.average < 0) d.signal = d.average = input;
    d.signal += (input - d.signal) * SIGNAL;
    d.average += (d.signal - d.average) * AVERAGE;
    d.age += STEP;
    d.idle += STEP;

    const rise = d.signal - d.average * (1 + RELATIVE);
    const on = threshold(sensitivity);
    if (!d.touching && rise > on) {
      d.touching = true;
      if (!d.active && d.idle >= Math.max(gap, FLASH_GAP)) {
        d.active = true;
        d.age = d.idle = 0;
        if (effect === 'flash') d.flash = 1;
      }
    } else if (d.touching && rise < on / 2) d.touching = false;
    if (d.age >= (d.touching ? LONGEST : HOLD)) d.active = false;

    const dimming = d.active && effect === 'dim';
    if (dimming) d.idle = 0;
    d.dim = clamp01(d.dim + (dimming ? STEP / DOWN : -STEP / UP));
    d.env = d.flash * d.flash - d.dim * d.dim * (3 - 2 * d.dim);
    d.flash = clamp01(d.flash - STEP / FLASH);
  }
}

const approach = (from: number, to: number, max: number) => from + clamp(to - from, -max, max);
/** Position on one axis: k = -1..1 across the fixture's range. */
const axis = (x: Fixture, name: 'pan' | 'tilt', k: number) =>
  clamp(param(x, `${name}Center`, 128) + k * param(x, `${name}Range`, 0), 0, 255);
const centred = (x: Fixture): Head => ({ pan: axis(x, 'pan', 0), tilt: axis(x, 'tilt', 0), lit: true, off: 0 });
