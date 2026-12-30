// Horizontal slats of varied height filling the frame like a blind. Every lane slides sideways, and slow waves turn the
// slats around their long axis: bright front, thin edge, grey back. Very slow roll around the screen centre.
import * as THREE from 'three';
import type { Rng } from '../rng';
import { accentShare, BaseScene, dim, pair, place, shade, wrap, type Ref } from './common';

const TAU = Math.PI * 2;

export class Bars extends BaseScene {
  private items: { ref: Ref; u0: number; span: number; y: number; len: number; h: number; v: number }[] = [];
  private dist = 1;
  private k = [0, 0]; // radians of turn per unit
  private speed = 0;
  private tilt = 0;
  private ph = 0;

  protected build(rng: Rng) {
    this.dist = 1 / Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)); // the frame is 2 units tall here
    const reach = this.cover * this.dist;
    this.tilt = rng.range(-0.15, 0.15);
    this.ph = rng.range(0, 6.3);
    this.k = [rng.range(0.4, 1.1) * rng.pick([-1, 1]), rng.range(0.7, 2) * rng.pick([-1, 1])];
    this.speed = rng.range(0.14, 0.26);
    const heavy = rng.range(0.12, 0.3);
    const gap = rng.range(0.015, 0.04);
    const maxLen = rng.range(1, 2.6);
    const share = accentShare(0.13);

    const specs: { u0: number; span: number; y: number; len: number; h: number; v: number; accent: boolean }[] = [];
    for (let y = -reach; y < reach; ) {
      const h = 0.03 + rng() ** 1.5 * heavy;
      const v = rng.range(0.03, 0.08) * rng.pick([-1, 1]);
      const lane: { u0: number; len: number; accent: boolean }[] = [];
      let u = 0;
      while (u < 2 * reach + maxLen) {
        const accent = rng() < share;
        // accent slats stay short, so they pass through the frame edges instead of covering them for minutes
        const len = accent ? rng.range(0.3, 0.9) : maxLen * rng.range(0.2, 1);
        lane.push({ u0: u + len / 2, len, accent });
        u += len + (rng() < 0.3 ? rng.range(0.2, 0.9) : gap);
      }
      for (const s of lane) specs.push({ ...s, span: u, y: y + h / 2, h, v }); // wraps only when fully off screen
      y += h + gap;
    }
    const slat = shade(new THREE.BoxGeometry(1, 1, 1), (_x, y, z) => (z > 0.5 ? 1 : z < -0.5 ? 0.1 : y ? 0.5 : 0.1));
    const refs = pair(this.scene, slat, this.look, specs.map((s) => s.accent));
    specs.forEach((s, i) => {
      const ref = refs[i]!;
      dim(ref, ref.accent ? 1 : rng.range(0.6, 1));
      this.items.push({ ...s, ref });
    });
  }

  protected animate(t: number) {
    const w = wrap(t * this.speed, TAU);
    for (const b of this.items) {
      const x = wrap(b.u0 + t * b.v, b.span) - b.span / 2;
      place(b.ref, x, b.y, -this.dist, b.len, b.h, 0.012, x * this.k[0]! + b.y * this.k[1]! + w);
    }
    this.camera.rotation.set(0, 0, this.tilt + Math.sin(t * 0.012 + this.ph) * 0.08);
  }
}
