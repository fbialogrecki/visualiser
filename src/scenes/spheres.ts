// Moon-lit spheres of varied size flying slowly towards the camera, spreading from the centre outwards.
// The only rotation is a slow roll of the view around the screen centre.
import type { Rng } from '../rng';
import { accentShare, BaseScene, dim, pair, place, shadedSphere, wrap, type Ref } from './common';

const FAR = 90;

export class Spheres extends BaseScene {
  private items: { ref: Ref; x: number; y: number; z0: number; r: number }[] = [];
  private speed = 0;
  private roll = 0;
  private ph = 0;

  protected build(rng: Rng) {
    this.fog(FAR * 0.6, FAR); // fade in at the far end only
    this.speed = rng.range(1.2, 2.6);
    this.roll = rng.range(0.004, 0.012) * rng.pick([-1, 1]);
    this.ph = rng.range(0, 6.3);

    const n = rng.int(130, 200);
    const share = accentShare(rng.range(0.06, 0.16));
    const refs = pair(this.scene, shadedSphere(), this.look, Array.from({ length: n }, () => rng() < share));
    const outer = this.cover * FAR * 0.7;
    for (const ref of refs) {
      const r = 0.2 + rng() ** 2.5 * 2.2;
      // stay >= 6 radii off the axis, so a sphere leaves the frame before it grows large
      const inner = Math.max(6 * r, 1.5);
      const rho = Math.sqrt(inner * inner + rng() * (outer * outer - inner * inner));
      const a = rng.range(0, Math.PI * 2);
      dim(ref, ref.accent ? 1 : rng.range(0.55, 1));
      this.items.push({ ref, x: Math.cos(a) * rho, y: Math.sin(a) * rho, z0: rng.range(0, FAR), r });
    }
  }

  protected animate(t: number) {
    for (const s of this.items) {
      const z = -FAR + wrap(s.z0 + t * this.speed, FAR); // loops back behind the camera, off screen
      place(s.ref, s.x, s.y, z, s.r, s.r, s.r, 0.35, 0, 0.8); // light from the left, so the terminator shows
    }
    this.camera.rotation.set(0, 0, this.ph + t * this.roll);
  }
}
