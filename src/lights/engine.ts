// From edge signals to a DMX frame. Pure and deterministic: no Three.js, no DOM, no clock of its own.
import { ZONES, type Fixture, type Settings, type Zone } from '../settings';
import { isRight, xOf, yOf } from './layout';
import { fallbackLook, lookOf } from './looks';
import { BaseColor, clamp, clamp01, guard, pack, param, type Output } from './pack';
import { DMX_CHANNELS, type Aim, type FrameInfo, type Lights } from './types';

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
export const SLEW = 90; // pan/tilt DMX units per second with `movement` at full, about 190 degrees of pan
const SLEW_CALM = 15; // the same with `movement` at zero
const TEMPO = 5; // how many times faster the heads go with `movement` at full, on top of the tempo of the scene
const PULSE = 1.8; // seconds per pulse of the pars; slow enough never to count as a flash
const PULSE_LOW = 0.08; // the pars at the bottom of a full pulse, as a share of the resting level: dim, not out
const PULSE_HIGH = 0.4; // and how far they go above that level at the top
const INNER = 1; // direction of the DJ in pan units for a left-hand head; right-hand heads are mirrored
const OUT_OF_PHASE = 2.1; // rad between the heads without symmetry
const KEEP = 0.35; // no effect takes a lamp below this share of its resting level: the lamps never go out
const HUSH = 0.5; // how far lamps step back between the lights of a scene that directs them, so those stand out
const GLOW_UP = 0.15; // seconds for a light from the scene to rise and to fall at the fastest: with these two no scene
const GLOW_DOWN = 0.6; // can flash a lamp more than 1.4 times per second
const SPIN_CW = 40; // Quad Phase at the height of an effect, by direction
const SPIN_CCW = 215;
const MARCH = 1.2; // seconds per Revo 4 pattern: its patterns stand still, and its own chases ignore the chosen colour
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
  glow: number; // 0..1 light from the scene
  hit: boolean; // inside an effect
  hits: number; // effects so far, 0..11
  march: number; // Revo 4 patterns passed by time alone, 0..12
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
  private pulsePhase = 0;
  private heads = new Map<string, Head>();
  private tested = false; // the last frame belonged to a test
  private color = new BaseColor();
  private o: Output = { level: 0, white: 0, lit: false, pan: 0, tilt: 0, rotation: 0, pattern: 1 }; // scratch

  /** `s` is read live on every update. */
  constructor(private s: Settings) {
    this.zones = Object.fromEntries(ZONES.map((z) => [z, { level: 0, active: false }])) as Record<Zone, { level: number; active: boolean }>;
  }

  /** accent: coverage 0..1 per zone in ZONES order; light: mean brightness 0..1; test: fixture shown on its own, at `aim` or its centre. */
  update(f: Pick<FrameInfo, 'dt' | 'scene' | 'progress' | 'inversion'> & Partial<FrameInfo>, accent: ArrayLike<number>, light: number, test: string | null, aim: Aim | null = null) {
    const { lights, fixtures } = this.s;
    const dt = clamp01(f.dt / MAX_DT) * MAX_DT;
    const directed = clamp01(f.directed ?? 0);
    for (this.carry += dt; this.carry >= STEP; this.carry -= STEP) this.step(accent, clamp01(light));
    ZONES.forEach((z, i) => {
      this.zones[z].level = Math.sqrt(this.detectors[i]!.signal) * (1 - directed);
      this.zones[z].active = directed < 0.5 && this.detectors[i]!.active;
    });

    this.color.set(lights.color);
    const look = lights.perScene ? lookOf(f.scene) : fallbackLook;
    const movement = clamp01(lights.movement);
    const tempo = look.headTempo * (1 + TEMPO * movement);
    // Into, during and out of a test the heads jump: whoever sets up a lamp waits only for its own motors.
    const jump = test !== null || this.tested;
    this.tested = test !== null;
    const reach = jump ? Infinity : (SLEW_CALM + (SLEW - SLEW_CALM) * movement) * dt;
    this.panPhase = (this.panPhase + tempo * dt) % TURN;
    this.tiltPhase = (this.tiltPhase + tempo * 0.73 * dt) % TURN;
    this.pulsePhase = (this.pulsePhase + (TURN / PULSE) * dt) % TURN;
    const inward = lights.perScene ? Math.sin(Math.PI * clamp01(f.progress)) : 0;
    const counter = lights.counter ? 1 - (1 - KEEP) * clamp01(f.inversion) : 1;
    const strength = clamp01(lights.strength);
    const breath = lights.breathing ? 1 + BREATH * Math.tanh((BREATH_GAIN * (this.fast - this.slow)) / (this.slow + 0.01)) : 1;
    const pulse = clamp01(lights.pulse) * (1 - directed); // a scene that directs the lamps needs them steady
    const o = this.o;
    o.fast = jump;

    this.frame.fill(0);
    for (const x of fixtures) {
      const zone = Math.max(0, ZONES.indexOf(x.zone));
      const right = isRight(x);
      const par = x.model === 'tourled50';
      const head = this.head(x);
      const edge = par && zone < 2 && lights.wave ? this.delayed[zone]![this.ring]! : this.detectors[zone]!.env;
      const env = edge * (1 - directed);
      let glow = clamp01(f.light?.(xOf(x), yOf(x)) ?? 0);
      if (lights.symmetry) glow = Math.max(glow, clamp01(f.light?.(-xOf(x), yOf(x)) ?? 0));
      if (lights.effect === 'none') glow = 0;
      head.glow += clamp(glow - head.glow, -dt / GLOW_DOWN, dt / GLOW_UP);
      if (directed > 0) {
        const meter = this.zones[x.zone];
        meter.level = Math.max(meter.level, head.glow);
        meter.active ||= head.glow > 0.5;
      }

      const effect = 1 + Math.min(0, env) * strength * (1 - KEEP);
      const flash = Math.max(0, env, head.glow) * strength;
      const hush = lights.effect === 'none' ? 1 : 1 - HUSH * strength * directed;
      let swell = 1;
      if (par) {
        const top = 0.5 + 0.5 * Math.cos(this.pulsePhase + (right && !lights.symmetry ? Math.PI : 0)); // sides take turns
        swell = breath * PULSE_LOW ** (pulse * (1 - top)) * (1 + PULSE_HIGH * pulse * top); // a power looks even to the eye
      }
      const resting = clamp01(this.rest * Math.max(PULSE_LOW, swell * Math.max(KEEP, effect * counter * hush)));
      o.level = resting + (counter - resting) * flash;
      o.white = (look.figure ? Math.max(0, env) * strength : flash) * counter;
      o.lit = this.rest > 0;
      let kick = Math.max(Math.abs(env), head.glow) * strength;

      const side = right ? -1 : 1;
      const offset = right && !lights.symmetry ? OUT_OF_PHASE : 0;
      const angle = this.panPhase + offset;
      let pan = Math.sin(angle);
      let tilt = Math.sin(this.tiltPhase + offset);
      switch (look.figure) {
        case 'open':
          // Close over the DJ when the blocks fit together, spread as they separate.
          if (lights.effect !== 'none') pan += (0.86 - pan) * directed * strength;
          break;
        case 'eight':
          tilt = Math.sin(2 * angle);
          break;
        case 'sweep':
          pan = Math.sin(this.panPhase) * (lights.symmetry ? 1 : side);
          break;
        case 'scissors':
          // Hold briefly at the ends. approach() still limits the trip between them.
          pan = clamp(1.55 * Math.sin(this.panPhase), -1, 1);
          break;
      }
      const push = lights.perScene ? kick : head.glow;
      pan -= (INNER + pan) * push;
      pan = side * (pan + (INNER - pan) * inward);
      tilt += (0.72 - tilt) * push * (lights.perScene ? 1 : 0);

      if (test !== null) {
        o.level = x.id === test ? 1 : 0;
        o.white = 0;
        o.lit = x.id === test;
        pan = tilt = kick = 0;
      }
      if (test === null || x.id === test) {
        const at = test !== null ? aim : null;
        head.pan = approach(head.pan, at ? clamp(at.pan, 0, 255) : axis(x, 'pan', pan), reach);
        head.tilt = approach(head.tilt, at ? clamp(at.tilt, 0, 255) : axis(x, 'tilt', tilt), reach);
      }
      if (kick > 0.3 && !head.hit) head.hits = (head.hits + 1) % 12;
      head.hit = kick > (head.hit ? 0.15 : 0.3);
      // In the six choreographed scenes only the movement on screen advances Revo.
      if (!look.figure || !directed || lights.effect === 'none') head.march = (head.march + dt / MARCH) % 12;
      // Only a crest from the animation can turn the LEDs pure white. Ordinary
      // edge flashes keep their original colour and decay, even during a fade.
      o.highlight = look.figure && head.hit && head.hits % 3 === 0
        ? clamp01((head.glow * strength - 0.48) / 0.28) : 0;
      this.write(this.frame, x, head, look, test !== null || !lights.perScene, kick);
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
    this.o.highlight = 0;
    this.o.fast = false;
    this.o.lit = calm && this.rest > 0;
    for (const x of this.s.fixtures) {
      const head = calm ? centred(x) : (this.heads.get(x.id) ?? centred(x));
      this.write(out, x, head, fallbackLook, !this.s.lights.perScene, 0);
    }
    guard(out, this.s.fixtures);
    return Array.from(out);
  }

  private get rest() {
    return this.color.max > 0 ? clamp01(this.s.lights.brightness) : 0;
  }

  private write(out: Uint8Array, x: Fixture, head: Head, look: typeof fallbackLook, own: boolean, kick: number) {
    const o = this.o;
    o.pan = head.pan;
    o.tilt = head.tilt;
    // these two have no dimmer: during an effect one spins faster, and the other skips a pattern
    const rotation = own ? param(x, 'rotation', look.rotation) : look.rotation;
    const fast = rotation >= 10 && rotation <= 120 ? SPIN_CW : rotation >= 135 ? SPIN_CCW : rotation;
    o.rotation = rotation + (fast - rotation) * kick;
    const pattern = own ? param(x, 'pattern', look.pattern) : look.pattern;
    o.pattern = own ? pattern : ((pattern - 1 + head.hits + Math.floor(head.march)) % 12) + 1;
    pack(out, x, o, this.color);
  }

  private head(x: Fixture) {
    let h = this.heads.get(x.id);
    if (!h) this.heads.set(x.id, (h = centred(x)));
    return h;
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
const centred = (x: Fixture): Head => ({ pan: axis(x, 'pan', 0), tilt: axis(x, 'tilt', 0), glow: 0, hit: false, hits: 0, march: 0 });
