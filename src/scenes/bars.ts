// Long horizontal bars of varied thickness sliding sideways at many depths, filling the frame top to bottom.
// Fixed camera with a very slow roll around the screen centre.
import * as THREE from 'three';
import type { Rng } from '../rng';
import { accentShare, BaseScene, dim, pair, place, shadedBox, wrap, type Ref } from './common';

export class Bars extends BaseScene {
  private items: { ref: Ref; x0: number; span: number; y: number; z: number; len: number; th: number; v: number }[] = [];
  private tilt = 0;
  private ph = 0;

  protected build(rng: Rng) {
    const tan = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    this.tilt = rng.range(-0.12, 0.12);
    this.ph = rng.range(0, 6.3);
    const n = rng.int(22, 36);
    const refs = pair(this.scene, shadedBox(), this.look, Array.from({ length: n }, () => rng() < accentShare(0.18)));
    for (const ref of refs) {
      const d = rng.range(8, 45);
      const halfW = d * tan * 2.4; // wider than any 16:9 frame even when rolled
      const len = halfW * rng.range(0.3, 1.2);
      dim(ref, ref.accent ? 1 : rng.range(0.5, 1) * (1 - (0.4 * (d - 8)) / 37));
      this.items.push({
        ref,
        x0: rng.range(0, 1),
        span: 2 * halfW + len, // wraps only when fully off screen
        y: rng.range(-1.1, 1.1) * d * tan,
        z: -d,
        len,
        th: d * (0.003 + rng() ** 2.5 * 0.03),
        v: d * rng.range(0.01, 0.05) * rng.pick([-1, 1]),
      });
    }
  }

  protected animate(t: number) {
    for (const b of this.items) {
      const x = wrap(b.x0 * b.span + t * b.v, b.span) - b.span / 2;
      place(b.ref, x, b.y, b.z, b.len, b.th, b.th);
    }
    this.camera.rotation.set(0, 0, this.tilt + Math.sin(t * 0.012 + this.ph) * 0.08);
  }
}
