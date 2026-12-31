// Fixture library: one channel role per DMX channel, taken from the manufacturers' manuals. No Three.js, no DOM.

export type Role =
  | 'zero' // always 0: strobe off, no gobo, no prism, lamp control untouched
  | 'open' // Pilot 250 shutter held open (255)
  | 'dim'
  | 'r'
  | 'g'
  | 'b'
  | 'w'
  | 'wheel' // Pilot 250 colour wheel; 5..7 held for 5 s resets the head, so those values are never sent
  | 'pan'
  | 'tilt'
  | 'panFine'
  | 'tiltFine'
  | 'focus'
  | 'speed' // Pilot 250 pan/tilt speed, see the `speed` param
  | 'quadColor'
  | 'quadRotation'
  | 'quadShutter'
  | 'revoOn'
  | 'revoPattern'
  | 'revoColor';

export interface Param {
  key: string;
  label: string; // shown in the panel
  min: number;
  max: number;
  def: number;
  /** true: only used while "per scene layout" is off */
  perScene?: boolean;
}

export interface Model {
  label: string;
  modes: Record<string, readonly Role[]>;
  params: readonly Param[];
}

const PILOT = ['open', 'dim', 'wheel', 'zero', 'pan', 'tilt', 'focus', 'zero', 'zero', 'zero', 'zero', 'speed'] as const;

export const models = {
  pilot250: {
    label: 'PR Lighting Pilot 250 (PR-2250)',
    modes: {
      // not plain numbers: JavaScript would sort such keys and make the 12-channel mode the default
      '15ch': [...PILOT, 'panFine', 'tiltFine', 'zero'], // the last channel is lamp control/reset: stays 0
      '14ch': [...PILOT, 'panFine', 'tiltFine'],
      '12ch': PILOT,
    },
    params: [
      // The manual says 0 slow .. 255 fast, but on the real lamps 255 crawls. The slider is there to find the fast end.
      { key: 'speed', label: 'Szybkość silników', min: 0, max: 255, def: 0 },
      { key: 'wheel', label: 'Koło kolorów', min: 0, max: 199, def: 24 },
      { key: 'focus', label: 'Ostrość', min: 0, max: 255, def: 128 },
      { key: 'panCenter', label: 'Obrót: środek', min: 0, max: 255, def: 128 },
      { key: 'panRange', label: 'Obrót: zakres', min: 0, max: 60, def: 30 },
      { key: 'tiltCenter', label: 'Pochylenie: środek', min: 0, max: 255, def: 128 },
      { key: 'tiltRange', label: 'Pochylenie: zakres', min: 0, max: 60, def: 18 },
    ],
  },
  tourled50: {
    label: 'Expolite TourLED 50 XCR',
    modes: {
      'ARC.2': ['r', 'g', 'b', 'w'],
      'AR1.D': ['dim', 'r', 'g', 'b'],
      'AR2.D': ['dim', 'r', 'g', 'b', 'w'],
      'AR2.S': ['dim', 'r', 'g', 'b', 'w', 'zero'],
    },
    params: [],
  },
  quadPhaseHp: {
    label: 'ADJ Quad Phase HP',
    modes: { '4': ['quadColor', 'quadRotation', 'zero', 'quadShutter'] },
    // 0-9 stop, 10-120 clockwise fast..slow, 121-134 stop, 135-245 counter-clockwise slow..fast (250+ is sound mode)
    params: [{ key: 'rotation', label: 'Obrót', min: 0, max: 245, def: 116, perScene: true }],
  },
  revo4: {
    label: 'American DJ Revo 4',
    modes: { '4': ['revoOn', 'revoPattern', 'revoColor', 'zero'] },
    params: [{ key: 'pattern', label: 'Wzór', min: 1, max: 12, def: 1, perScene: true }],
  },
} satisfies Record<string, Model>;

export type ModelId = keyof typeof models;
export const modelOf = (id: ModelId): Model => models[id];
export const channelsOf = (f: { model: ModelId; mode: string }): readonly Role[] => modelOf(f.model).modes[f.mode]!;
export const defaultParams = (id: ModelId): Record<string, number> =>
  Object.fromEntries(modelOf(id).params.map((p) => [p.key, p.def]));
