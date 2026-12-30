// Vertical columns of small spheres scrolling up or down across the whole frame, with two big squares
// (one black occluder, one accent) drifting sideways between them. Fixed camera.
import * as THREE from 'three';
import type { Rng } from '../rng';
import { accentShare, BaseScene, dim, pair, place, wrap, type Ref } from './common';

export class Columns extends BaseScene {
  private dots: { ref: Ref; x: number; z: number; r: number; y0: number; span: number; v: number }[] = [];
  private squares: { mesh: THREE.Mesh; x: number; y: number; z: number; f: number; ph: number; ax: number }[] = [];

  protected build(rng: Rng) {
    const tan = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    const n = rng.int(10, 16);
    const cols = Array.from({ length: n }, (_, i) => {
      const d = rng.range(12, 42);
      const half = d * tan * 1.15; // a bit beyond the top/bottom edge
      const gap = d * rng.range(0.025, 0.09); // spacing and size scale with depth, so screen density varies
      return {
        // spread across the full width (up to 2.2:1) at the column's own depth
        x: ((i + rng.range(0.15, 0.85)) / n - 0.5) * 2 * d * tan * 2.2,
        z: -d,
        r: d * rng.range(0.004, 0.008),
        gap,
        count: Math.ceil((2 * half) / gap),
        v: d * rng.range(0.004, 0.02) * rng.pick([-1, 1]),
        level: rng.range(0.45, 1),
      };
    });
    const total = cols.reduce((a, c) => a + c.count, 0);
    // a few chains of larger accent dots, so something coloured visibly reaches the frame edges (the squares rarely do)
    let chain = 0;
    const flags = Array.from({ length: total }, () => {
      if (chain === 0 && rng() < accentShare(0.01)) chain = 8;
      return chain > 0 && chain-- > 0;
    });
    const refs = pair(this.scene, new THREE.SphereGeometry(1, 14, 10), this.look, flags);
    let i = 0;
    for (const c of cols) {
      for (let j = 0; j < c.count; j++) {
        const ref = refs[i++]!;
        dim(ref, ref.accent ? 1 : c.level);
        this.dots.push({ ref, x: c.x, z: c.z, r: ref.accent ? Math.min(c.r * 2, c.gap * 0.42) : c.r, y0: j * c.gap, span: c.count * c.gap, v: c.v });
      }
    }

    const side = rng.pick([-1, 1]);
    for (const [color, size, sx] of [
      [this.look.black, rng.range(5, 8), side],
      [this.look.accent, rng.range(3, 5.5), -side],
    ] as const) {
      const mat = new THREE.MeshBasicMaterial();
      mat.color = color;
      const sq = new THREE.Mesh(new THREE.PlaneGeometry(size, size), mat);
      this.scene.add(sq);
      this.squares.push({
        mesh: sq,
        x: sx * rng.range(2, 6),
        y: rng.range(-2, 2),
        z: -rng.range(17, 24),
        f: rng.range(0.015, 0.03),
        ph: rng.range(0, 6.3),
        ax: rng.range(3, 7),
      });
    }
  }

  protected animate(t: number) {
    for (const d of this.dots) place(d.ref, d.x, wrap(d.y0 + t * d.v, d.span) - d.span / 2, d.z, d.r);
    for (const s of this.squares) {
      s.mesh.position.set(s.x + Math.sin(t * s.f + s.ph) * s.ax, s.y + Math.sin(t * s.f * 0.7 + s.ph) * 1.5, s.z);
    }
  }
}
