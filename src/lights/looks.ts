// What the lamps do in each scene while "per scene layout" is on. Free to edit: nothing else depends on the values.
export interface SceneLook {
  pattern: number; // Revo 4 pattern 1..12
  rotation: number; // Quad Phase rotation: 10-120 clockwise fast..slow, 135-245 counter-clockwise slow..fast
  headTempo: number; // rad/s of the head movement; a full sweep takes 2*pi/tempo seconds
  figure?: 'open' | 'eight' | 'sweep' | 'scissors';
}

const looks: Record<string, SceneLook> = {
  spheres: { pattern: 1, rotation: 112, headTempo: 0.2 },
  columns: { pattern: 2, rotation: 140, headTempo: 0.25, figure: 'scissors' },
  bars: { pattern: 3, rotation: 104, headTempo: 0.3, figure: 'sweep' },
  stripes: { pattern: 4, rotation: 148, headTempo: 0.4, figure: 'scissors' },
  lattice: { pattern: 5, rotation: 116, headTempo: 0.18 },
  wave: { pattern: 6, rotation: 137, headTempo: 0.22 },
  tunnel: { pattern: 7, rotation: 98, headTempo: 0.45, figure: 'scissors' },
  arcs: { pattern: 8, rotation: 152, headTempo: 0.3, figure: 'eight' },
  tiles: { pattern: 9, rotation: 108, headTempo: 0.25 },
  weave: { pattern: 10, rotation: 144, headTempo: 0.35, figure: 'eight' },
  radar: { pattern: 11, rotation: 110, headTempo: 0.2 },
  shockwave: { pattern: 12, rotation: 142, headTempo: 0.2 },
  modular: { pattern: 5, rotation: 108, headTempo: 0.32, figure: 'open' },
  silk: { pattern: 6, rotation: 145, headTempo: 0.22, figure: 'sweep' },
  drift: { pattern: 1, rotation: 106, headTempo: 0.29, figure: 'sweep' },
  puzzle: { pattern: 9, rotation: 150, headTempo: 0.36, figure: 'open' },
  velvet: { pattern: 8, rotation: 111, headTempo: 0.23, figure: 'eight' },
  infinity: { pattern: 10, rotation: 142, headTempo: 0.31, figure: 'eight' },
};

export const fallbackLook: SceneLook = { pattern: 11, rotation: 114, headTempo: 0.25 };
export const lookOf = (scene: string): SceneLook => looks[scene] ?? fallbackLook;
