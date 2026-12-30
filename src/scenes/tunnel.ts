// Nested square frames flying slowly towards the viewer, from the centre out past the screen edges. Some are broken
// into segments. The only rotation is a slow roll of the view; frames may sit at a fixed twist along the depth.
import * as THREE from 'three';
import type { Rng } from '../rng';
import { accentShare, BaseScene, dim, pair, place, wrap, type Ref } from './common';

const HALF = 10; // half-size of every frame opening

export class Tunnel extends BaseScene {
  private items: { ref: Ref; x: number; y: number; z0: number; len: number; th: number; rz: number }[] = [];
  private near = 0;
  private loop = 0;
  private speed = 0;
  private roll = 0;
  private ph = 0;

  protected build(rng: Rng) {
    this.near = HALF / this.cover; // here the opening is wider than the screen at any roll angle
    this.speed = rng.range(2, 3.2);
    this.roll = rng.range(0.004, 0.01) * rng.pick([-1, 1]);
    this.ph = rng.range(0, 6.3);
    const gap = rng.range(6.5, 9.5);
    const heavy = rng.range(0.7, 1.9);
    const broken = rng.range(0.3, 0.75);
    const twist = rng.pick([0, 0, 1, -1]) * rng.range(0.003, 0.007);

    const share = accentShare(0.16);
    const specs: { u: number; v: number; z0: number; len: number; th: number; rz: number; level: number; accent: boolean }[] = [];
    for (let z0 = 0; z0 < 150; z0 += gap * rng.range(0.6, 1.5)) {
      const th = 0.25 + rng() ** 2 * heavy;
      const level = rng.range(0.5, 1);
      const parts = rng() < broken ? rng.int(1, 4) : 0; // segments per side; 0 = closed frame
      const keep = rng.range(0.5, 1);
      const frameAccent = rng() < share;
      const full = 2 * HALF + th; // each side covers one corner, so the four never overlap
      for (let side = 0; side < 4; side++) {
        const accent = parts ? rng() < share : frameAccent;
        const rz = z0 * twist + (side * Math.PI) / 2;
        const base = { v: HALF + th / 2, z0, th, rz, level, accent };
        if (!parts) specs.push({ ...base, u: th / 2, len: full });
        for (let k = 0; k < parts; k++) {
          if (rng() < keep) specs.push({ ...base, u: th / 2 + ((k + 0.5) / parts - 0.5) * full, len: (full / parts) * 0.72 });
        }
      }
      this.loop = z0 + gap;
    }
    this.fog(this.loop * 0.4, this.loop); // frames re-enter at the far end fully faded

    const refs = pair(this.scene, new THREE.PlaneGeometry(1, 1), this.look, specs.map((s) => s.accent));
    specs.forEach((s, i) => {
      const ref = refs[i]!;
      dim(ref, ref.accent ? 1 : s.level);
      const cos = Math.cos(s.rz);
      const sin = Math.sin(s.rz);
      this.items.push({ ref, x: cos * s.u - sin * s.v, y: sin * s.u + cos * s.v, z0: s.z0, len: s.len, th: s.th, rz: s.rz });
    });
  }

  protected animate(t: number) {
    for (const s of this.items) {
      const gone = wrap(s.z0 + t * this.speed, this.loop);
      // lines also grow in from nothing at the far end: an inversion pushes the fog away and would show them pop in
      const th = s.th * Math.min(1, (4 * gone) / this.loop);
      place(s.ref, s.x, s.y, gone - this.loop - this.near, s.len, th, 1, 0, 0, s.rz);
    }
    this.camera.rotation.set(0, 0, wrap(this.ph + t * this.roll, Math.PI * 2));
  }
}
