// A corridor seen from a low camera: dashed stripes on the floor and ceiling converge to the centre and flow
// away from the viewer, with black blocks passing by and occluding them. Slow roll only.
import * as THREE from 'three';
import type { Rng } from '../rng';
import { accentShare, BaseScene, dim, instanced, pair, place, wrap, type Ref } from './common';

const FAR = 120;
const NEAR = 8; // everything starts this far behind the camera and slides in past the screen edge
const LOOP = FAR + 12; // everything loops beyond the fog end, so nothing pops out

export class Stripes extends BaseScene {
  private dashes: { ref: Ref; x: number; y: number; w: number; len: number; z0: number; loop: number }[] = [];
  private boxes: { ref: Ref; x: number; y: number; z0: number; w: number; h: number; d: number }[] = [];
  private speed = 0;
  private ph = 0;

  protected build(rng: Rng) {
    this.fog(FAR * 0.55, FAR);
    this.speed = rng.range(2, 5);
    this.ph = rng.range(0, 6.3);
    const height = rng.range(3, 7);
    this.camera.position.y = height * rng.range(0.25, 0.45);

    const specs: { x: number; y: number; w: number; len: number; z0: number; loop: number; level: number; accent: boolean }[] = [];
    for (const y of [0, height]) {
      const half = rng.range(14, 30);
      for (let x = -half; x < half; ) {
        const w = rng.range(0.1, 0.8);
        const accent = rng() < accentShare(0.85);
        const solid = rng() < 0.25; // some stripes are long rails, the rest dashed
        const len = solid ? LOOP : rng.range(4, 30);
        const period = solid ? LOOP : len + rng.range(2, 14);
        const count = Math.ceil((LOOP + len) / period); // the whole length has to pass the fog end
        const z0 = rng.range(0, period);
        const rail = rng.range(0.55, 1); // one brightness, so the joints of a rail do not show
        for (let k = 0; k < count; k++) {
          const level = solid ? rail : rng.range(0.55, 1);
          specs.push({ x: x + w / 2, y, w, len, z0: z0 + k * period, loop: count * period, level, accent });
        }
        x += w + rng.range(1, 4.5);
      }
    }
    const refs = pair(this.scene, new THREE.BoxGeometry(1, 1, 1), this.look, specs.map((s) => s.accent));
    specs.forEach((s, i) => {
      dim(refs[i]!, s.level);
      this.dashes.push({ ref: refs[i]!, x: s.x, y: s.y, w: s.w, len: s.len, z0: s.z0, loop: s.loop });
    });

    const n = rng.int(10, 20);
    const mesh = instanced(this.scene, new THREE.BoxGeometry(1, 1, 1), this.look.black, n);
    for (let i = 0; i < n; i++) {
      const w = rng.range(0.6, 3.5);
      const h = rng.range(0.4, height * 0.5);
      const onFloor = rng() < 0.6;
      // keep a corridor clear so the camera never passes through a block
      const x = (w / 2 + 2 + rng() * 14) * rng.pick([-1, 1]);
      this.boxes.push({ ref: { m: mesh, i }, x, y: onFloor ? h / 2 : height - h / 2, z0: rng.range(0, LOOP), w, h, d: rng.range(0.6, 4) });
    }
  }

  protected animate(t: number) {
    const go = t * this.speed;
    for (const s of this.dashes) {
      const z = NEAR - wrap(s.z0 + go, s.loop); // the leading end; the rest follows behind the camera
      place(s.ref, s.x, s.y, z + s.len / 2, s.w, 0.02, s.len);
    }
    for (const b of this.boxes) place(b.ref, b.x, b.y, NEAR - wrap(b.z0 + go, LOOP), b.w, b.h, b.d);
    this.camera.rotation.set(0, 0, Math.sin(t * 0.01 + this.ph) * 0.1);
  }
}
