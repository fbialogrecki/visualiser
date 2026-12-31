import { expect, test } from 'bun:test';
import { defaults, type Settings, type Zone } from '../settings';
import { makeRng } from '../rng';
import { scenes } from '../scenes';
import { Engine, SLEW } from './engine';
import { channelsOf, defaultParams, modelOf, models, type ModelId } from './models';
import { BaseColor, pack, type Output } from './pack';

const DT = 0.04;
const REST = defaults().lights.brightness * 255;
const REST_BYTE = Math.round(REST);
const [LEFT, RIGHT, TOP_LEFT, TOP_RIGHT] = [0, 1, 2, 3];
// addresses in the default fixture list, zero-based
const PILOT_L = 0;
const PAR_L = 15;
const QUAD = 19;
const REVO = 23;
const PAR_R = 27;
const PILOT_R = 31;

function rig(edit: (s: Settings) => void = () => {}) {
  const s = defaults();
  Object.assign(s.lights, { breathing: false, pulse: 0, movement: 0 });
  edit(s);
  const engine = new Engine(s);
  const accent = [0, 0, 0, 0];
  const f = { dt: DT, scene: 'spheres', progress: 0, inversion: 0 };
  const run = (seconds: number, each?: (frame: Uint8Array, t: number) => void) => {
    for (let i = 1; i <= Math.round(seconds / f.dt); i++) {
      const frame = engine.update(f, accent, 0.2, null);
      each?.(frame, i * f.dt);
    }
    return engine.frame;
  };
  run(1);
  return { s, engine, accent, f, run };
}

const fixture = (model: ModelId, mode: string, address = 1, zone: Zone = 'left') => ({
  id: `${model}${address}`, model, mode, address, zone, params: defaultParams(model),
});
const packed = (model: ModelId, mode: string, o: Partial<Output> = {}, hex = '#ff0000', params = {}) => {
  const c = new BaseColor();
  c.set(hex);
  const out = new Uint8Array(512);
  const f = fixture(model, mode);
  Object.assign(f.params, params);
  pack(out, f, { level: 1, white: 0, lit: true, pan: 100.5, tilt: 50.25, rotation: 112, pattern: 2, ...o }, c);
  expect(out.slice(channelsOf(f).length).every((v) => v === 0)).toBe(true);
  return [...out.slice(0, channelsOf(f).length)];
};

test('pack: channel map of every model and mode', () => {
  const pilot = [255, 255, 24, 0, 100, 50, 128, 0, 0, 0, 0, 0, 128, 64, 0];
  const expected: Record<string, number[]> = {
    'pilot250 15ch': pilot,
    'pilot250 14ch': pilot.slice(0, 14),
    'pilot250 12ch': [255, 255, 24, 0, 101, 50, 128, 0, 0, 0, 0, 120],
    'tourled50 ARC.2': [255, 0, 0, 0],
    'tourled50 AR1.D': [255, 255, 0, 0],
    'tourled50 AR2.D': [255, 255, 0, 0, 0],
    'tourled50 AR2.S': [255, 255, 0, 0, 0, 0],
    'quadPhaseHp 4': [8, 112, 0, 255],
    'revo4 4': [50, 31, 9, 0],
  };
  const all = Object.keys(models).flatMap((m) => Object.keys(modelOf(m as ModelId).modes).map((mode) => `${m} ${mode}`));
  expect(all.sort()).toEqual(Object.keys(expected).sort());
  for (const key of all) {
    const [model, mode] = key.split(' ') as [ModelId, string];
    expect([key, packed(model, mode)]).toEqual([key, expected[key]!]);
  }
});

test('pack: the motor speed of a Pilot is its setting, except where the head has to smooth coarse steps', () => {
  for (const speed of [0, 200, 255]) {
    expect(packed('pilot250', '15ch', {}, '#ff0000', { speed })[11]).toBe(speed);
    expect(packed('pilot250', '12ch', {}, '#ff0000', { speed })[11]).toBe(120);
    expect(packed('pilot250', '12ch', { fast: true }, '#ff0000', { speed })[11]).toBe(speed);
  }
});

test('pack: level goes to the dimmer or into the colours, white only during a flash', () => {
  expect(packed('tourled50', 'ARC.2', { level: 0.5 })).toEqual([128, 0, 0, 0]);
  expect(packed('tourled50', 'AR2.D', { level: 0.5 })).toEqual([128, 255, 0, 0, 0]);
  expect(packed('tourled50', 'ARC.2', { white: 1 })[3]).toBeGreaterThan(0);
  expect(packed('tourled50', 'ARC.2', {}, '#ffffff')).toEqual([255, 255, 255, 0]);
  expect(packed('quadPhaseHp', '4', { lit: false })[3]).toBe(0);
  expect(packed('revo4', '4', { lit: false })[0]).toBe(0);
});

test('pack: nearest colour band, and base + white in a flash', () => {
  const band = (hex: string, white = 0) => (packed('quadPhaseHp', '4', { white }, hex)[0]! - 8) / 17;
  expect(['#ff0000', '#00ff00', '#0000ff', '#ffffff', '#ffff00', '#ff00ff', '#00ffff'].map((h) => band(h))).toEqual([0, 1, 2, 3, 4, 5, 7]);
  expect(['#ff0000', '#00ff00', '#0000ff', '#ffff00'].map((h) => band(h, 1))).toEqual([6, 8, 9, 11]);
  expect(packed('revo4', '4', { white: 1 })[2]).toBe(111); // RW: 103-119
});

test('pure white cues respect dimmers, RGB-only fixtures and the two effect light colour wheels', () => {
  const cue = { level: 0.6, highlight: 1 };
  expect(packed('tourled50', 'ARC.2', cue)).toEqual([0, 0, 0, 153]);
  expect(packed('tourled50', 'AR2.D', cue)).toEqual([153, 0, 0, 0, 255]);
  expect(packed('tourled50', 'AR1.D', cue)).toEqual([153, 255, 255, 255]);
  expect(packed('quadPhaseHp', '4', cue)).toEqual([59, 112, 0, 255]);
  expect(packed('revo4', '4', cue)).toEqual([50, 31, 60, 0]);
});

for (const scene of ['modular', 'silk', 'drift', 'puzzle', 'velvet', 'infinity']) {
  test(`${scene}: the animation drives DMX without any edge input`, () => {
    const visual = scenes[scene]!();
    visual.init(makeRng(7));
    const engine = new Engine(defaults());
    const f = { dt: DT, scene, progress: 0, inversion: 0, directed: 1, light: visual.light!.bind(visual) };
    const colors = new Set<number>();
    const patterns = new Set<number>();
    let active = false;
    let white = 0;
    let spread = 0;
    for (let i = 0; i < 3000; i++) {
      visual.update(DT, i * DT, 0);
      const out = engine.update(f, [0, 0, 0, 0], 0, null);
      if (out[PAR_L + 3]! > out[PAR_L]!) white++;
      colors.add(out[REVO + 2]!);
      patterns.add(out[REVO + 1]!);
      active ||= engine.zones.left.active;
      if (out[PILOT_L + 1]! > 220 && out[PILOT_L + 4]! < 120) spread++;
      for (const start of [PILOT_L, PILOT_R]) {
        expect(out[start + 2]).toBe(24);
        expect(out[start + 14]).toBe(0);
      }
      expect(out[QUAD + 2]! + out[REVO + 3]!).toBe(0);
      expect(out[PAR_L]! + out[PAR_L + 3]!).toBeGreaterThan(0);
    }
    visual.dispose();
    expect(white).toBeGreaterThan(0);
    expect(white).toBeLessThan(450);
    expect(spread).toBeGreaterThan(0);
    expect(colors).toEqual(new Set([9, 60]));
    expect(patterns.size).toBeGreaterThan(1);
    expect(active).toBe(true);
  });
}

test('pack: the Pilot wheel never gets 5..7', () => {
  for (let wheel = -5; wheel < 300; wheel += 0.25) {
    const v = packed('pilot250', '15ch', {}, '#ff0000', { wheel })[2]!;
    expect(v >= 5 && v <= 7).toBe(false);
  }
  expect(packed('pilot250', '15ch', {}, '#ff0000', { wheel: NaN })[2]).toBe(0);
});

test('overlapping fixtures cannot reset a Pilot, and channels past 512 are dropped', () => {
  for (let shift = -14; shift <= 14; shift++) {
    const { s, run } = rig((s) => {
      s.fixtures = [fixture('pilot250', '15ch', 100), fixture('pilot250', '15ch', 100 + shift), fixture('tourled50', 'ARC.2', 101 + shift), fixture('tourled50', 'ARC.2', 511)];
      s.fixtures.forEach((f, i) => (f.id = String(i)));
      s.fixtures[1]!.params.wheel = 6;
      s.lights.color = '#3030ff';
    });
    run(1, (frame) => {
      for (const f of s.fixtures.slice(0, 2)) {
        const wheel = frame[f.address + 1]!;
        expect(wheel >= 5 && wheel <= 7).toBe(false);
        expect(frame[f.address + 13]).toBe(0); // lamp control
      }
      expect(frame.length).toBe(512);
    });
  }
});

test('dim: 0.4 s down, back after the touch, constant coverage has no lasting effect', () => {
  const { accent, run } = rig((s) => (s.lights.wave = false));
  const rest = run(1)[PAR_L]!;
  expect(rest).toBe(REST_BYTE);
  accent[LEFT] = 0.3;
  run(0.6);
  const low = run(0.1)[PAR_L]!;
  expect(low).toBe(Math.round(REST * (1 - 0.65 * defaults().lights.strength)));
  expect(run(0.1)[PAR_R]).toBe(rest); // other side untouched
  accent[LEFT] = 0;
  expect(run(2.5)[PAR_L]).toBe(rest);
  accent[LEFT] = 1;
  run(30);
  run(120, (frame) => expect(frame[PAR_L]).toBe(rest));
});

test('small wobble and slow growth of coverage are not touches', () => {
  const { accent, run } = rig();
  accent[LEFT] = 0.2;
  const rest = run(60)[PAR_L]!;
  run(120, (frame, t) => {
    accent[LEFT] = 0.2 + 0.0005 * t + 0.02 * Math.sin(t * 5);
    expect(frame[PAR_L]).toBe(rest);
  });
});

test('gap: no second effect before it has passed', () => {
  const { accent, run } = rig((s) => ((s.lights.wave = false), (s.lights.effect = 'flash'), (s.lights.gap = 3)));
  const starts: number[] = [];
  let was = 255;
  run(60, (frame, t) => {
    if (frame[PAR_L]! > was + 20) starts.push(t);
    was = frame[PAR_L]!;
    accent[LEFT] = t % 1 < 0.3 ? 0.5 : 0; // a touch every second
  });
  expect(starts.length).toBeGreaterThan(5);
  for (let i = 1; i < starts.length; i++) expect(starts[i]! - starts[i - 1]!).toBeGreaterThan(2.9);
});

test('flash: at most 2 per second whatever the settings and the signal, also with symmetry', () => {
  for (const symmetry of [false, true]) {
    const { accent, run } = rig((s) => Object.assign(s.lights, { effect: 'flash', gap: 0, sensitivity: 1, symmetry, wave: false }));
    let flashes = 0;
    let was = 255;
    const seconds = 60;
    run(seconds, (frame, t) => {
      if (frame[PAR_L]! > was + 5) flashes++;
      was = frame[PAR_L]!;
      accent[LEFT] = Math.round(t / DT) % 8 < 1 ? 1 : 0; // 3 touches per second
      accent[RIGHT] = Math.round(t / DT) % 8 === 4 ? 1 : 0;
    });
    expect(flashes).toBeGreaterThan(seconds); // the limit is really being exercised
    expect(flashes).toBeLessThanOrEqual(seconds * 2 + 1);
  }
});

test('wave: the head reacts first, the par 0.3 s later', () => {
  const { accent, run } = rig();
  const rest = run(1)[PAR_L]!;
  accent[LEFT] = 0.5;
  let head = 0;
  let par = 0;
  run(1, (frame, t) => {
    if (!head && frame[PILOT_L + 1]! < rest - 5) head = t;
    if (!par && frame[PAR_L]! < rest - 5) par = t;
  });
  expect(head).toBeGreaterThan(0);
  expect(par - head).toBeGreaterThan(0.2);
  expect(par - head).toBeLessThan(0.4);
});

test('no dimmer: never goes out, spins faster and moves on to the next pattern', () => {
  const { accent, run } = rig((s) => (s.lights.gap = 0.5));
  const patterns = new Set<number>();
  let fastest = 255;
  run(60, (frame, t) => {
    accent[TOP_LEFT] = accent[TOP_RIGHT] = t % 4 < 0.2 ? 0.5 : 0;
    expect([frame[QUAD + 3], frame[REVO]]).toEqual([255, 50]);
    expect(frame[QUAD + 1]).toBeGreaterThanOrEqual(40);
    expect(frame[QUAD + 1]).toBeLessThanOrEqual(112);
    fastest = Math.min(fastest, frame[QUAD + 1]!);
    patterns.add(frame[REVO + 1]!);
  });
  expect(fastest).toBeLessThan(70);
  expect(patterns.size).toBe(12);
});

test('Revo 4 walks through its patterns without any effect, and stands still with a pattern chosen by hand', () => {
  for (const [perScene, count] of [[true, 12], [false, 1]] as const) {
    const { run } = rig((s) => (s.lights.perScene = perScene));
    const patterns = new Set<number>();
    run(20, (frame) => patterns.add(frame[REVO + 1]!));
    expect(patterns.size).toBe(count);
  }
});

test('light from a scene: lamps rest lower, swell one after another by position, and the edges stay silent', () => {
  const { s, engine, f } = rig();
  let front = -9; // a wall of light moving from left to right
  const scene = { ...f, directed: 1, light: (x: number) => (x < front ? Math.exp(-(front - x) * 2) : 0) };
  const at = [PAR_L, PILOT_L + 1, QUAD + 1, REVO + 2, PILOT_R + 1, PAR_R];
  const play = (frames: number, each?: () => void) => {
    for (let i = 0; i < frames; i++) {
      front += DT * 0.8;
      engine.update(scene, [i % 50 < 9 ? 1 : 0, 0, 0, 0], 0.2, null);
      each?.();
    }
  };
  play(100);
  const rest = at.map((i) => engine.frame[i]!);
  expect(rest[0]).toBe(Math.round(255 * s.lights.brightness * (1 - 0.5 * s.lights.strength)));
  expect(rest[5]).toBe(rest[0]!);
  front = -2.6;
  const seen: number[] = at.map(() => 0);
  play(175, () => at.forEach((i, k) => (seen[k] ||= Math.abs(engine.frame[i]! - rest[k]!) > 20 ? front : 0)));
  expect(seen.every(Boolean)).toBe(true);
  expect(seen).toEqual([...seen].sort((a, b) => a - b));
});

test('no lamp ever goes out while the lights are on', () => {
  for (const effect of ['dim', 'flash'] as const) {
    const { accent, f, engine } = rig((s) => Object.assign(s.lights, { effect, strength: 1, gap: 0, sensitivity: 1, breathing: true, pulse: 1 }));
    for (let i = 0; i < 20_000; i++) {
      const t = i * DT;
      for (let z = 0; z < 4; z++) accent[z] = Math.sin(t * (1 + z)) > 0.7 ? 1 : 0;
      f.inversion = Math.max(0, Math.sin(t / 9));
      const frame = engine.update({ ...f, directed: Math.max(0, Math.sin(t / 31)), light: (x, y) => Math.sin(t * 2 + x + y) }, accent, i % 99 < 50 ? 1 : 0, null);
      expect(Math.min(frame[PILOT_L + 1]!, frame[PILOT_R + 1]!)).toBeGreaterThan(REST * 0.35 - 1);
      expect(Math.min(frame[PAR_L]!, frame[PAR_R]!)).toBeGreaterThan(REST * 0.08 - 1); // the bottom of a pulse
      expect([frame[QUAD + 3], frame[REVO]]).toEqual([255, 50]);
    }
  }
});

test('a scene cannot flash the lamps more than twice per second', () => {
  const { engine, f, s } = rig();
  s.lights.strength = 1;
  let flashes = 0;
  let up = false;
  for (let i = 0; i < 60 / DT; i++) {
    const v = engine.update({ ...f, directed: 1, light: () => (i % 3 ? 0 : 1) }, [0, 0, 0, 0], 0, null)[PAR_L]!;
    if (!up && v > 200) flashes++;
    up = v > (up ? 150 : 200);
  }
  expect(flashes).toBeLessThanOrEqual(120);
});

test('symmetry: identical sides and mirrored heads', () => {
  const { accent, f, run } = rig((s) => ((s.lights.symmetry = true), (s.lights.breathing = true)));
  run(120, (frame, t) => {
    accent[RIGHT] = t % 7 < 1 ? 0.4 : 0;
    accent[TOP_LEFT] = t % 11 < 1 ? 0.4 : 0;
    f.progress = t > 60 && t < 80 ? (t - 60) / 20 : 0;
    expect([...frame.slice(PAR_L, PAR_L + 4)]).toEqual([...frame.slice(PAR_R, PAR_R + 4)]);
    expect(frame[PILOT_L + 1]).toBe(frame[PILOT_R + 1]!);
    const pos = (a: number, coarse: number, fine: number) => frame[a + coarse]! + frame[a + fine]! / 256 - 128;
    expect(pos(PILOT_L, 4, 12) + pos(PILOT_R, 4, 12)).toBeCloseTo(0, 1);
    expect(pos(PILOT_L, 5, 13)).toBe(pos(PILOT_R, 5, 13));
  });
  // both sides did react to the right-hand signal
  accent.fill(0);
  run(10);
  accent[RIGHT] = 0.5;
  expect(run(0.6)[PILOT_L + 1]).toBeLessThan(100);
});

test('crossfade: both heads swing to the inner end of their range', () => {
  const { s, f, run } = rig();
  f.progress = 0.5;
  const frame = run(10);
  expect(frame[PILOT_L + 4]).toBe(128 + s.fixtures[0]!.params.panRange!);
  expect(frame[PILOT_R + 4]).toBe(128 - s.fixtures[5]!.params.panRange!);
});

test('heads stay in range and below the slew limit when progress jumps', () => {
  for (const mode of ['15ch', '12ch']) {
    const { s, f, run } = rig((s) => {
      s.fixtures = [fixture('pilot250', mode, 1, 'left'), fixture('pilot250', mode, 101, 'right')];
      Object.assign(s.fixtures[0]!.params, { panCenter: 20, panRange: 60, tiltCenter: 250, tiltRange: 60 });
      Object.assign(s.lights, { symmetry: false, movement: 1 });
    });
    const last = new Map<number, number>();
    run(300, (frame, t) => {
      f.progress = [0, 0.5, 1, 0.2, NaN, 7][Math.floor(t * 3) % 6]!;
      f.scene = t % 20 < 10 ? 'stripes' : 'unknown';
      for (const x of s.fixtures)
        for (const [i, name] of [[4, 'pan'], [5, 'tilt']] as const) {
          const at = x.address - 1 + i;
          const pos = frame[at]! + (mode === '15ch' ? frame[at + 8]! / 256 : 0);
          const [centre, range] = [x.params[`${name}Center`]!, x.params[`${name}Range`]!];
          expect(pos).toBeGreaterThanOrEqual(Math.max(0, centre - range));
          expect(pos).toBeLessThanOrEqual(Math.min(255, centre + range));
          const step = Math.abs(pos - (last.get(at) ?? pos));
          expect(step).toBeLessThanOrEqual(SLEW * DT + (mode === '15ch' ? 0.01 : 1));
          last.set(at, pos);
        }
    });
  }
});

test('counter: a white background dims the lamps but does not switch them off', () => {
  const { s, f, run } = rig();
  f.inversion = 1;
  let frame = run(1);
  const dim = Math.round(REST * 0.35);
  expect([frame[PILOT_L + 1], frame[PAR_L], frame[QUAD + 3], frame[REVO]]).toEqual([dim, dim, 255, 50]);
  s.lights.counter = false;
  frame = run(1);
  expect([frame[PILOT_L + 1], frame[PAR_L]]).toEqual([REST_BYTE, REST_BYTE]);
});

test('breathing: pars only, within 15%', () => {
  const s = defaults();
  s.lights.pulse = 0;
  const engine = new Engine(s);
  const seen = new Set<number>();
  for (let i = 0; i < 5000; i++) {
    const frame = engine.update({ dt: DT, scene: 'bars', progress: 0, inversion: 0 }, [0, 0, 0, 0], i % 500 < 250 ? 0.4 : 0.02, null);
    seen.add(frame[PAR_L]!);
    expect(frame[PILOT_L + 1]).toBe(REST_BYTE);
  }
  expect(Math.min(...seen)).toBeGreaterThanOrEqual(Math.floor(REST * 0.85));
  expect(Math.max(...seen)).toBeLessThanOrEqual(Math.ceil(REST * 1.15));
  expect(seen.size).toBeGreaterThan(20);
});

test('pulse: deep, slow, sides in turns, pars only', () => {
  const { s, run } = rig((s) => (s.lights.pulse = defaults().lights.pulse));
  const seen: [number, number][] = [];
  let tops = 0;
  let up = false;
  run(36, (frame) => {
    seen.push([frame[PAR_L]!, frame[PAR_R]!]);
    expect(frame[PILOT_L + 1]).toBe(REST_BYTE);
    if (!up && frame[PAR_L]! > 200) tops++;
    up = frame[PAR_L]! > (up ? 100 : 200);
  });
  const left = seen.map((v) => v[0]);
  expect(Math.max(...left)).toBeGreaterThan(220);
  expect(Math.min(...left)).toBeLessThan(35);
  expect(tops).toBeGreaterThanOrEqual(19);
  expect(tops).toBeLessThanOrEqual(21);
  for (const [l, r] of seen) if (l > 200) expect(r).toBeLessThan(60);
  s.lights.symmetry = true;
  run(4, (frame) => expect(frame[PAR_L]).toBe(frame[PAR_R]!));
});

test('movement: the default sweeps the whole range many times faster than zero', () => {
  const travel = (movement: number) => {
    const { run } = rig((s) => (s.lights.movement = movement));
    let sum = 0;
    let last = -1;
    const at: number[] = [];
    run(60, (frame) => {
      const pan = frame[PILOT_L + 4]! + frame[PILOT_L + 12]! / 256;
      if (last >= 0) sum += Math.abs(pan - last);
      at.push((last = pan));
    });
    return { sum, span: Math.max(...at) - Math.min(...at) };
  };
  const fast = travel(defaults().lights.movement);
  expect(fast.span).toBeGreaterThan(55);
  expect(fast.sum).toBeGreaterThan(travel(0).sum * 3);
});

test('test mode: only the chosen fixture is lit', () => {
  const { engine, f } = rig();
  const levels = (id: string) => {
    for (let i = 0; i < 5; i++) engine.update(f, [0, 0, 0, 0], 0, id);
    return [PILOT_L + 1, PILOT_R + 1, PAR_L, PAR_R, QUAD + 3, REVO].map((i) => engine.frame[i]!);
  };
  expect(levels('pilot-r')).toEqual([0, 255, 0, 0, 0, 0]);
  expect(levels('revo')).toEqual([0, 0, 0, 0, 0, 50]);
  expect(levels('gone')).toEqual([0, 0, 0, 0, 0, 0]);
});

test('test mode: a head jumps to the chosen position and back to the show', () => {
  const { s, engine, f, run } = rig(); // `movement` is 0: the slowest heads
  const accent = [0, 0, 0, 0];
  const at = () => [...engine.frame.slice(PILOT_L + 4, PILOT_L + 6)];
  const params = structuredClone(s.fixtures[0]!.params);
  for (const [pan, tilt] of [[128, 90], [128, 166], [108, 166], [148, 166]] as const) {
    engine.update(f, accent, 0, 'pilot-l', { pan, tilt });
    expect(at()).toEqual([pan, tilt]); // in the first frame
  }
  engine.update(f, accent, 0, 'pilot-l');
  expect(at()).toEqual([128, 128]); // no position: the centre from the settings
  s.fixtures[0]!.params.tiltCenter = 60;
  engine.update(f, accent, 0, 'pilot-l');
  expect(at()).toEqual([128, 60]); // follows the slider at once
  Object.assign(s.fixtures[0]!.params, params);
  engine.update(f, accent, 0, 'pilot-l', { pan: 0, tilt: 255 });

  const never = rig();
  for (let i = 0; i < 7; i++) never.engine.update(never.f, accent, 0.2, null);
  run(DT); // the show goes on from the first frame after the test, where it would have been without one
  expect(at()).toEqual([...never.engine.frame.slice(PILOT_L + 4, PILOT_L + 6)]);
  expect(engine.frame[PILOT_L + 1]).toBe(REST_BYTE);
  expect(engine.frame[PAR_L]).toBe(REST_BYTE);
  const before = at();
  run(DT);
  expect(Math.abs(at()[0]! - before[0]!)).toBeLessThanOrEqual(1); // and the slew limit is back
});

test('test mode: full motor speed without fine channels, only during the test', () => {
  const { s, engine, f, run } = rig((s) => (s.fixtures[0]!.mode = '12ch'));
  expect(s.fixtures[0]!.mode).toBe('12ch');
  engine.update(f, [0, 0, 0, 0], 0, 'pilot-l', { pan: 128, tilt: 90 });
  expect(engine.frame[PILOT_L + 11]).toBe(0);
  expect(run(2 * DT)[PILOT_L + 11]).toBe(120);
});

test('calm and dark frames', () => {
  const { engine, run } = rig();
  run(8);
  const position = [...engine.frame.slice(PILOT_L + 4, PILOT_L + 6)];
  expect(position).not.toEqual([128, 128]);
  const calm = engine.calmFrame();
  const dark = engine.darkFrame();
  expect([calm.length, dark.length]).toEqual([512, 512]);
  expect([PILOT_L + 4, PILOT_L + 5, PILOT_L + 1, PAR_L, QUAD + 3, REVO].map((i) => calm[i])).toEqual([128, 128, REST_BYTE, REST_BYTE, 255, 50]);
  expect(dark.slice(PILOT_L + 4, PILOT_L + 6)).toEqual(position);
  expect([PILOT_L + 1, PAR_L, QUAD + 3, REVO].map((i) => dark[i])).toEqual([0, 0, 0, 0]);
});

test('extreme input never breaks the state', () => {
  const bad = [NaN, Infinity, -Infinity, -1, 1e9, undefined as unknown as number];
  const { s, engine, f, accent, run } = rig((s) => (s.lights.breathing = true));
  for (const v of bad) {
    Object.assign(f, { dt: v, progress: v, inversion: v });
    for (let i = 0; i < 20; i++) engine.update(f, [v, v, v, v], v, null);
  }
  const good = s.lights;
  for (const v of bad) {
    s.lights = { ...good, brightness: v, strength: v, sensitivity: v, gap: v, movement: v, pulse: v, color: 'junk' };
    for (const x of s.fixtures) x.params = { panCenter: v, panRange: v, wheel: v, rotation: v, pattern: v, focus: v };
    for (let i = 0; i < 20; i++) engine.update({ ...f, dt: DT }, [v, 1, 0, v], v, null);
  }
  Object.assign(s, { lights: good, fixtures: defaults().fixtures });
  Object.assign(f, { dt: DT, progress: 0, inversion: 0 });
  accent.fill(0);
  const frame = run(200);
  expect(frame[PILOT_L + 1]).toBe(REST_BYTE);
  expect(Math.abs(frame[PILOT_L + 4]! - 128)).toBeLessThanOrEqual(s.fixtures[0]!.params.panRange!);
  accent[LEFT] = 0.5;
  expect(run(0.6)[PILOT_L + 1]).toBeLessThan(100);
});

test('12 hours: state stays bounded and still reacts', () => {
  const { s, engine, accent, f, run } = rig((s) => (s.lights.breathing = true));
  f.dt = 0.2;
  const scenes = ['spheres', 'tunnel', 'weave', 'other'];
  run(12 * 3600, (_, t) => {
    accent[LEFT] = t % 60 < 2 ? 0.5 : 0;
    f.scene = scenes[Math.floor(t / 180) % 4]!;
    f.progress = t % 180 > 160 ? (t % 180 - 160) / 20 : 0;
    if (t % 3600 < 0.2) s.fixtures = s.fixtures.map((x) => ({ ...x, id: `${x.zone}${x.model}${t}` })); // replaced lamps must not pile up
  });
  const state = engine as unknown as { heads: Map<string, unknown>; panPhase: number; tiltPhase: number };
  expect(state.heads.size).toBe(s.fixtures.length);
  expect(Math.max(state.panPhase, state.tiltPhase)).toBeLessThan(7);
  accent[LEFT] = 0;
  run(60);
  accent[LEFT] = 0.5;
  expect(run(0.6)[PILOT_L + 1]).toBeLessThan(100);
});
