// User settings: one live object, edited by the panel and read by everything else every frame.
// Nobody subscribes to it (a listener per scene would leak); compare `revision.n` to notice a change.
import { defaultParams, modelOf, models, type ModelId } from './lights/models';

export const ZONES = ['left', 'right', 'topLeft', 'topRight'] as const;
export type Zone = (typeof ZONES)[number];
export const EFFECTS = ['dim', 'flash', 'none'] as const;
export type Effect = (typeof EFFECTS)[number];

export interface Fixture {
  id: string;
  model: ModelId;
  mode: string;
  address: number; // 1..512
  zone: Zone;
  params: Record<string, number>;
}

export interface Settings {
  resolution: '1080' | '1440' | '2160';
  colors: { default: string; second: string; third: string }; // #rrggbb
  secondOn: boolean;
  thirdOn: boolean;
  accentFreq: number; // 0..1; 0 = no coloured shapes, 0.5 = the original look
  whiteBackground: boolean; // false = never invert, always black
  lights: {
    on: boolean;
    host: string; // IPv4 of the Art-Net node
    net: number;
    subnet: number;
    universe: number;
    color: string;
    brightness: number; // 0..1, resting level
    effect: Effect;
    strength: number; // 0..1
    sensitivity: number; // 0..1
    gap: number; // seconds between two effects in one zone
    symmetry: boolean;
    wave: boolean;
    perScene: boolean;
    counter: boolean; // lamps dim while the background is white
    breathing: boolean;
    movement: number; // 0..1, how fast the heads move
    pulse: number; // 0..1, how deep the pars pulse
  };
  fixtures: Fixture[];
}

const fixture = (id: string, model: ModelId, mode: string, address: number, zone: Zone): Fixture => ({
  id,
  model,
  mode,
  address,
  zone,
  params: defaultParams(model),
});

// The same show preset for fresh and existing profiles, independent of the Art-Net patch.
const SHOW_LIGHTS = {
  on: true,
  color: '#ff0000',
  brightness: 0.75,
  effect: 'dim',
  strength: 0.9,
  sensitivity: 0.7,
  gap: 3,
  symmetry: false,
  wave: true,
  perScene: true,
  counter: true,
  breathing: true,
  movement: 0.8,
  pulse: 0.75,
} as const;

export const defaults = (): Settings => ({
  resolution: '1080',
  colors: { default: '#e8eef0', second: '#ff1a0a', third: '#1a4dff' },
  secondOn: true,
  thirdOn: true,
  accentFreq: 0.5,
  whiteBackground: true,
  lights: {
    ...SHOW_LIGHTS,
    host: '192.168.4.1',
    net: 0,
    subnet: 0,
    universe: 0,
  },
  fixtures: [
    fixture('pilot-l', 'pilot250', '15ch', 1, 'left'),
    fixture('par-l', 'tourled50', 'ARC.2', 16, 'left'),
    fixture('quad', 'quadPhaseHp', '4', 20, 'topLeft'),
    fixture('revo', 'revo4', '4', 24, 'topRight'),
    fixture('par-r', 'tourled50', 'ARC.2', 28, 'right'),
    fixture('pilot-r', 'pilot250', '15ch', 32, 'right'),
  ],
});

type Raw = Record<string, unknown>;
const obj = (v: unknown): Raw => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Raw) : {});
const num = (v: unknown, min: number, max: number, def: number) =>
  typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : def;
const int = (v: unknown, min: number, max: number, def: number) => Math.round(num(v, min, max, def));
const bool = (v: unknown, def: boolean) => (typeof v === 'boolean' ? v : def);
const hex = (v: unknown, def: string) => (typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) ? v : def);
const oneOf = <T extends string>(v: unknown, list: readonly T[], def: T): T => (list.includes(v as T) ? (v as T) : def);

/** Private or loopback IPv4 without leading zeros: the same rule as in artnet.ts, which ignores anything else. */
export function isLocalIPv4(s: string) {
  if (!/^((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(?!$)|$)){4}$/.test(s)) return false;
  const [a, b] = s.split('.').map(Number) as [number, number];
  return a === 10 || a === 127 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 169 && b === 254);
}

export const newId = () => Math.random().toString(36).slice(2, 10);

/** Every field is checked on its own, so one bad value never throws away the lamp list. */
export function sanitize(input: unknown): Settings {
  const d = defaults();
  const s = obj(input);
  const c = obj(s.colors);
  const l = obj(s.lights);
  const seen = new Set<string>();
  const fixtures = Array.isArray(s.fixtures)
    ? s.fixtures.slice(0, 64).flatMap((raw): Fixture[] => {
        const f = obj(raw);
        if (typeof f.model !== 'string' || !Object.hasOwn(models, f.model)) return [];
        const model = f.model as ModelId;
        const modes = Object.keys(modelOf(model).modes);
        const p = obj(f.params);
        const id = typeof f.id === 'string' && f.id && !seen.has(f.id) ? f.id : newId();
        seen.add(id);
        return [
          {
            id,
            model,
            mode: oneOf(f.mode, modes, modes[0]!),
            address: int(f.address, 1, 512, 1),
            zone: oneOf(f.zone, ZONES, 'left'),
            params: Object.fromEntries(modelOf(model).params.map((q) => [q.key, int(p[q.key], q.min, q.max, q.def)])),
          },
        ];
      })
    : d.fixtures;
  return {
    resolution: oneOf(s.resolution, ['1080', '1440', '2160'] as const, d.resolution),
    colors: {
      default: hex(c.default, d.colors.default),
      second: hex(c.second, d.colors.second),
      third: hex(c.third, d.colors.third),
    },
    secondOn: bool(s.secondOn, d.secondOn),
    thirdOn: bool(s.thirdOn, d.thirdOn),
    accentFreq: num(s.accentFreq, 0, 1, d.accentFreq),
    whiteBackground: bool(s.whiteBackground, d.whiteBackground),
    lights: {
      on: bool(l.on, d.lights.on),
      host: typeof l.host === 'string' && isLocalIPv4(l.host) ? l.host : d.lights.host,
      net: int(l.net, 0, 127, d.lights.net),
      subnet: int(l.subnet, 0, 15, d.lights.subnet),
      universe: int(l.universe, 0, 15, d.lights.universe),
      color: hex(l.color, d.lights.color),
      brightness: num(l.brightness, 0, 1, d.lights.brightness),
      effect: oneOf(l.effect, EFFECTS, d.lights.effect),
      strength: num(l.strength, 0, 1, d.lights.strength),
      sensitivity: num(l.sensitivity, 0, 1, d.lights.sensitivity),
      gap: num(l.gap, 0.5, 15, d.lights.gap),
      symmetry: bool(l.symmetry, d.lights.symmetry),
      wave: bool(l.wave, d.lights.wave),
      perScene: bool(l.perScene, d.lights.perScene),
      counter: bool(l.counter, d.lights.counter),
      breathing: bool(l.breathing, d.lights.breathing),
      movement: num(l.movement, 0, 1, d.lights.movement),
      pulse: num(l.pulse, 0, 1, d.lights.pulse),
    },
    fixtures,
  };
}

/** Moves a saved lamp list to the addresses of `defaults`, but only if it still has a whole set used before them. */
export function readdress(s: Settings): boolean {
  const now = defaults().fixtures;
  const before: Record<string, number>[] = [
    { 'pilot-l': 1, 'pilot-r': 16, 'par-l': 31, 'par-r': 35, quad: 39, revo: 43 }, // the first defaults
    { 'pilot-l': 1, 'par-l': 2, quad: 3, revo: 4, 'par-r': 5, 'pilot-r': 6 }, // numbered in a row, so they overlapped
  ];
  const same = (set: Record<string, number>) => s.fixtures.every((f) => set[f.id] === f.address);
  if (s.fixtures.length !== now.length || !before.some(same)) return false;
  for (const f of s.fixtures) f.address = now.find((d) => d.id === f.id)!.address;
  s.fixtures.sort((a, b) => a.address - b.address);
  return true;
}

/** Gives saved heads the wider default range, but only those that still have the narrow one used before. */
export function widen(s: Settings): boolean {
  const old = s.fixtures.filter((f) => f.model === 'pilot250' && f.params.panRange === 12 && f.params.tiltRange === 10);
  const { panRange, tiltRange } = defaultParams('pilot250');
  for (const f of old) Object.assign(f.params, { panRange, tiltRange });
  return old.length > 0;
}

const KEY = 'visualiser.settings';
// each done once, so anything typed in later stays
const UPGRADES = [
  ['visualiser.readdressed', readdress],
  ['visualiser.widened', widen],
  ['visualiser.showLightsV1', (s: Settings) => {
    Object.assign(s.lights, SHOW_LIGHTS);
    return true;
  }],
] as const;

function load(): Settings {
  try {
    const s = sanitize(JSON.parse(localStorage.getItem(KEY) ?? 'null'));
    for (const [done, upgrade] of UPGRADES) {
      if (localStorage.getItem(done)) continue;
      if (upgrade(s)) localStorage.setItem(KEY, JSON.stringify(s));
      localStorage.setItem(done, '1');
    }
    return s;
  } catch {
    return defaults(); // no storage (tests, private mode) or broken JSON
  }
}

export const settings: Settings = load();
export const revision = { n: 0 };

function store() {
  try {
    localStorage.setItem(KEY, JSON.stringify(settings));
  } catch {
    // storage full or blocked: keep running with the in-memory settings
  }
}

let timer: ReturnType<typeof setTimeout> | undefined;

/** Call after every edit of `settings`. */
export function changed() {
  revision.n++;
  clearTimeout(timer);
  timer = setTimeout(store, 300);
}

globalThis.addEventListener?.('pagehide', () => {
  if (revision.n) store();
});
