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
    counter: boolean; // lamps go dark while the background is white
    breathing: boolean;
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

export const defaults = (): Settings => ({
  colors: { default: '#e8eef0', second: '#ff1a0a', third: '#1a4dff' },
  secondOn: true,
  thirdOn: true,
  accentFreq: 0.5,
  whiteBackground: true,
  lights: {
    on: false,
    host: '192.168.4.1',
    net: 0,
    subnet: 0,
    universe: 0,
    color: '#ff0000',
    brightness: 0.7,
    effect: 'dim',
    strength: 0.8,
    sensitivity: 0.7,
    gap: 3,
    symmetry: false,
    wave: true,
    perScene: true,
    counter: true,
    breathing: true,
  },
  fixtures: [
    fixture('pilot-l', 'pilot250', '15ch', 1, 'left'),
    fixture('pilot-r', 'pilot250', '15ch', 16, 'right'),
    fixture('par-l', 'tourled50', 'ARC.2', 31, 'left'),
    fixture('par-r', 'tourled50', 'ARC.2', 35, 'right'),
    fixture('quad', 'quadPhaseHp', '4', 39, 'topLeft'),
    fixture('revo', 'revo4', '4', 43, 'topRight'),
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
    },
    fixtures,
  };
}

const KEY = 'visualiser.settings';

function load(): Settings {
  try {
    return sanitize(JSON.parse(localStorage.getItem(KEY) ?? 'null'));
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
