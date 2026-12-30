// Flying backwards through a regular 3D grid of big blocks. Bright front faces and darker sides, all converging on the
// centre, read like a city seen from the air. The only rotation is a slow roll of the view around the screen centre.
import * as THREE from 'three';
import type { Rng } from '../rng';
import { accentShare, BaseScene, dim, pair, place, shade, wrap, type Ref } from './common';

export class Lattice extends BaseScene {
  private items: { ref: Ref; x: number; y: number; z0: number; w: number; h: number; d: number }[] = [];
  private gap = 1;
  private loop = 0;
  private speed = 0;
  private roll = 0;
  private ph = 0;

  protected build(rng: Rng) {
    const g = (this.gap = rng.range(5, 8));
    const nz = Math.ceil(44 / g);
    this.loop = nz * g;
    const far = this.loop - 1.5 * g;
    this.fog(far * 0.35, far); // blocks leave at the far end fully faded
    this.speed = rng.range(1.2, 2.4);
    this.roll = rng.range(0.005, 0.012) * rng.pick([-1, 1]);
    this.ph = rng.range(0, 6.3);
    const keep = rng.range(0.5, 0.75);
    const fill = rng.range(0.4, 0.65);

    const reach = this.cover * far;
    const m = Math.ceil(reach / g);
    const cells: number[][] = [];
    // the axis runs between four cells and blocks stay narrower than a cell, so nothing hits the camera
    for (let ix = -m + 0.5; ix < m; ix++)
      for (let iy = -m + 0.5; iy < m; iy++) {
        if (Math.hypot(ix, iy) * g > reach) continue;
        for (let iz = 0; iz < nz; iz++) if (rng() < keep) cells.push([ix * g, iy * g, iz * g]);
      }
    const block = shade(new THREE.BoxGeometry(1, 1, 1), (x, _y, z) => (z > 0.5 ? 1 : x ? 0.15 : 0.06));
    const refs = pair(this.scene, block, this.look, cells.map(() => rng() < accentShare(0.05)));
    cells.forEach(([x, y, z], i) => {
      const ref = refs[i]!;
      dim(ref, ref.accent ? 1 : rng.range(0.6, 1));
      const w = g * fill * rng.range(0.55, 1.25);
      const h = rng() < 0.5 ? w : g * fill * rng.range(0.55, 1.25);
      this.items.push({ ref, x: x!, y: y!, z0: z!, w, h, d: g * rng.range(0.25, 0.9) });
    });
  }

  protected animate(t: number) {
    const g = this.gap;
    for (const c of this.items) {
      const gone = wrap(c.z0 + t * this.speed, this.loop);
      // blocks also shrink away at the far end: an inversion pushes the fog back and would show them pop out
      const k = Math.min(1, (this.loop - gone) / (2 * g));
      place(c.ref, c.x, c.y, g - gone, c.w * k, c.h * k, c.d);
    }
    this.camera.rotation.set(0, 0, wrap(this.ph + t * this.roll, Math.PI * 2));
  }
}
