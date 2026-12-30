// Where the lamps hang, seen from the audience, so that a scene can send its light to the right lamp at the right time.
// Units of the picture: its centre is 0, 0, it is 2 tall and about 3.6 wide. Free to edit after moving the lamps.
import type { Fixture } from '../settings';
import type { ModelId } from './models';

// x is the distance from the middle; the side comes from the zone chosen in the panel
const places: Record<ModelId, { x: number; y: number }> = {
  tourled50: { x: 2.1, y: 1.25 }, // outermost
  pilot250: { x: 1.4, y: 1.1 }, // closer together, slightly lower
  quadPhaseHp: { x: 0.7, y: 1.25 },
  revo4: { x: 0.7, y: 1.25 },
};

export const isRight = (f: Fixture) => f.zone === 'right' || f.zone === 'topRight';
export const xOf = (f: Fixture) => places[f.model].x * (isRight(f) ? 1 : -1);
export const yOf = (f: Fixture) => places[f.model].y;
