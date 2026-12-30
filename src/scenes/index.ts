// Scene registry. To add a scene: add one file next to this one and one entry here.
import { Arcs } from './arcs';
import { Bars } from './bars';
import { Columns } from './columns';
import type { Scene } from './common';
import { Lattice } from './lattice';
import { Radar } from './radar';
import { Shockwave } from './shockwave';
import { Spheres } from './spheres';
import { Stripes } from './stripes';
import { Tiles } from './tiles';
import { Tunnel } from './tunnel';
import { Wave } from './wave';
import { Weave } from './weave';

export const scenes: Record<string, () => Scene> = {
  spheres: () => new Spheres(),
  columns: () => new Columns(),
  bars: () => new Bars(),
  stripes: () => new Stripes(),
  lattice: () => new Lattice(),
  wave: () => new Wave(),
  tunnel: () => new Tunnel(),
  arcs: () => new Arcs(),
  tiles: () => new Tiles(),
  weave: () => new Weave(),
  radar: () => new Radar(),
  shockwave: () => new Shockwave(),
};
