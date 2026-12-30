// Flying slowly through a sparse regular 3D grid of cubes; cubes stream out from the centre past the edges.
// Cubes never tumble; the only rotation is a slow roll of the view around the screen centre.
import type { Rng } from '../rng';
import { accentShare, BaseScene, dim, pair, place, shadedBox, wrap, type Ref } from './common';

export class Lattice extends BaseScene {
  private items: { ref: Ref; x: number; y: number; z0: number }[] = [];
  private size = 1;
  private loop = 0;
  private speed = 0;
  private roll = 0;
  private ph = 0;
  private turn = [0, 0];

  protected build(rng: Rng) {
    const g = rng.range(5, 7.5);
    const nz = Math.ceil(48 / g);
    this.loop = nz * g;
    this.fog(this.loop * 0.5, this.loop - 2); // cells re-enter at the far end fully faded
    this.size = g * rng.range(0.07, 0.15);
    this.speed = rng.range(1.2, 3);
    this.roll = rng.range(0.005, 0.012) * rng.pick([-1, 1]);
    this.ph = rng.range(0, 6.3);
    this.turn = [rng.range(-0.5, 0.5), rng.range(-0.5, 0.5)]; // one fixed cube orientation for the whole grid
    const keep = rng.range(0.3, 0.5);

    const reach = this.cover * this.loop;
    const m = Math.ceil(reach / g);
    const cells: number[][] = [];
    for (let ix = -m; ix <= m; ix++)
      for (let iy = -m; iy <= m; iy++) {
        const rho = Math.hypot(ix, iy) * g;
        if (rho > reach || rho < this.size * 3 + 1) continue; // clear axis: nothing flies into the camera
        for (let iz = 0; iz < nz; iz++) if (rng() < keep) cells.push([ix * g, iy * g, iz * g]);
      }
    const refs = pair(this.scene, shadedBox(), this.look, cells.map(() => rng() < accentShare(0.08)));
    cells.forEach(([x, y, z], i) => {
      const ref = refs[i]!;
      dim(ref, ref.accent ? 1 : rng.range(0.55, 1));
      this.items.push({ ref, x: x!, y: y!, z0: z! });
    });
  }

  protected animate(t: number) {
    const s = this.size;
    for (const c of this.items) {
      place(c.ref, c.x, c.y, 2 - wrap(c.z0 + t * this.speed, this.loop), s, s, s, this.turn[0], this.turn[1]);
    }
    this.camera.rotation.set(0, 0, this.ph + t * this.roll);
  }
}
