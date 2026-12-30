// Concentric broken arcs around the centre, solid or dashed, each ring turning slowly at its own speed and
// direction and reaching past the frame edges. Flat; curves are chains of short instanced quads.
import * as THREE from 'three';
import type { Rng } from '../rng';
import { accentShare, BaseScene, dim, pair, place, wrap, type Ref } from './common';

const TAU = Math.PI * 2;

export class Arcs extends BaseScene {
  private items: { ref: Ref; r: number; a0: number; w: number; th: number; v: number }[] = [];
  private dist = 1;

  protected build(rng: Rng) {
    this.dist = 1 / Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)); // the frame is 2 units tall here
    const reach = this.cover * this.dist;
    const heavy = rng.range(0.07, 0.2);
    const air = rng.range(0.03, 0.09);
    const dashed = rng.range(0.1, 0.45);
    const share = accentShare(0.18);

    const specs: { r: number; a0: number; w: number; th: number; v: number; level: number; accent: boolean }[] = [];
    for (let inner = rng.range(0.1, 0.4); inner < reach; ) {
      const th = 0.012 + rng() ** 2 * heavy;
      const outer = inner + th;
      const v = rng.range(0.04, 0.09) * rng.pick([-1, 1]);
      const n = rng.int(1, 3 + Math.round(inner * 2)); // outer rings may break into more arcs
      const start = rng.range(0, TAU);
      for (let k = 0; k < n; k++) {
        const accent = rng() < share;
        // accent arcs stay short, so they keep arriving at the frame edges instead of covering them for minutes
        const span = Math.min((TAU / n) * rng.range(0.3, 0.85), accent ? rng.range(0.35, 1) : TAU);
        const dash = rng() < dashed;
        // a quad spans at most what keeps a solid curve within ~0.3 px of a true circle at 1080p
        const step = dash ? rng.range(0.07, 0.12) / outer : 2 * Math.acos(1 - 0.0006 / outer);
        const count = Math.max(1, Math.round(span / step));
        const w = 2 * outer * Math.sin(span / count / 2) * (dash ? 0.5 : 1); // outer corners of neighbours meet
        const arc = { r: inner + th / 2, w, th, v, level: rng.range(0.45, 1), accent };
        for (let i = 0; i < count; i++) specs.push({ ...arc, a0: start + (TAU * k) / n + (span * (i + 0.5)) / count });
      }
      inner = outer + air * rng.range(0.4, 2.2);
    }
    const refs = pair(this.scene, new THREE.PlaneGeometry(1, 1), this.look, specs.map((s) => s.accent));
    specs.forEach((s, i) => {
      const ref = refs[i]!;
      dim(ref, ref.accent ? 1 : s.level);
      this.items.push({ ref, r: s.r, a0: s.a0, w: s.w, th: s.th, v: s.v });
    });
  }

  protected animate(t: number) {
    for (const s of this.items) {
      const a = wrap(s.a0 + t * s.v, TAU);
      place(s.ref, Math.cos(a) * s.r, Math.sin(a) * s.r, -this.dist, s.th, s.w, 1, 0, 0, a);
    }
  }
}
