// Horizontal and vertical bands sliding along fixed lanes, crossing over and under each other like cloth.
// A background-coloured margin around whatever is on top cuts the band below it.
import * as THREE from 'three';
import type { Rng } from '../rng';
import { accentShare, BaseScene, dim, instanced, pair, place, wrap, type Ref } from './common';

interface Lane {
  pos: number;
  w: number;
}
interface Band extends Lane {
  ref: Ref;
  u0: number;
  len: number;
  span: number;
  v: number;
}
interface Vertical extends Band {
  over: Lane[]; // horizontal lanes this one passes over
  patches: { ref: Ref; back: Ref }[]; // redrawn on top at those crossings
}

const LAYER = 0.0001; // depth between layers: far above depth-buffer precision, far below a pixel of parallax

export class Weave extends BaseScene {
  private rows: (Band & { back: Ref })[] = [];
  private cols: Vertical[] = [];
  private dist = 1;
  private margin = 0.02;
  private tilt = 0;
  private ph = 0;

  protected build(rng: Rng) {
    this.dist = 1 / Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)); // the frame is 2 units tall here
    this.camera.near = 1; // depth precision for the layers
    const reach = this.cover * this.dist;
    const m = (this.margin = rng.range(0.014, 0.024));
    this.tilt = rng.range(-0.15, 0.15);
    this.ph = rng.range(0, 6.3);
    const share = accentShare(0.14);
    const heavy = rng.range(0.07, 0.2);
    const air = rng.range(0.08, 0.2);

    const lanes = () => {
      const out: Lane[] = [];
      for (let p = -reach; p < reach; ) {
        const w = 0.025 + rng() ** 1.5 * heavy;
        out.push({ pos: p + w / 2, w });
        p += w + 2 * m + air * rng.range(0.4, 1.6);
      }
      return out;
    };
    const maxLen = rng.range(1.2, 3);
    const bands = (lane: Lane) => {
      const v = rng.range(0.045, 0.11) * rng.pick([-1, 1]);
      const out: { u0: number; len: number; level: number; accent: boolean }[] = [];
      let u = 0;
      while (u < 2 * reach + maxLen) {
        const accent = rng() < share;
        // accent bands stay short, so they pass through the frame edges instead of covering them for minutes
        const len = accent ? rng.range(0.3, 0.9) : maxLen * rng.range(0.25, 1);
        out.push({ u0: u + len / 2, len, level: rng.range(0.45, 1), accent });
        u += len + rng.range(0.2, 1.4);
      }
      return out.map((b) => ({ ...b, ...lane, v, span: u })); // wraps only when fully off screen
    };

    const hLanes = lanes();
    const rows = hLanes.flatMap(bands);
    const cols = lanes().flatMap((lane, j) => {
      const over = hLanes.filter((_, i) => (i + j) % 2 === 0);
      return bands(lane).map((b) => {
        // the most crossings this band can touch at once
        const reachable = over.map((a, i) => over.filter((c, k) => k >= i && c.pos - c.w / 2 - a.pos - a.w / 2 < b.len + 4 * m).length);
        return { ...b, over, n: Math.max(...reachable) };
      });
    });

    const flags = [...rows.map((b) => b.accent), ...cols.flatMap((b) => Array<boolean>(1 + b.n).fill(b.accent))];
    const refs = pair(this.scene, new THREE.PlaneGeometry(1, 1), this.look, flags);
    const backs = instanced(this.scene, new THREE.PlaneGeometry(1, 1), this.look.bg, flags.length - cols.length);
    let r = 0;
    let k = 0;
    const next = (level: number) => {
      const ref = refs[r++]!;
      dim(ref, ref.accent ? 1 : level);
      return ref;
    };
    for (const b of rows) this.rows.push({ ...b, ref: next(b.level), back: { m: backs, i: k++ } });
    for (const b of cols) {
      const ref = next(b.level);
      const patches = Array.from({ length: b.n }, () => ({ ref: next(b.level), back: { m: backs, i: k++ } }));
      this.cols.push({ ...b, ref, patches });
    }
  }

  protected animate(t: number) {
    const m = this.margin;
    const z = -this.dist;
    for (const b of this.rows) {
      const x = wrap(b.u0 + t * b.v, b.span) - b.span / 2;
      place(b.back, x, b.pos, z + LAYER, b.len + 2 * m, b.w + 2 * m);
      place(b.ref, x, b.pos, z + 2 * LAYER, b.len, b.w);
    }
    for (const b of this.cols) {
      const y = wrap(b.u0 + t * b.v, b.span) - b.span / 2;
      const lo = y - b.len / 2;
      const hi = y + b.len / 2;
      place(b.ref, b.pos, y, z, b.w, b.len);
      let n = 0;
      for (const c of b.over) {
        const from = c.pos - c.w / 2 - m;
        const to = c.pos + c.w / 2 + m;
        if (hi + m <= from || lo - m >= to || n === b.patches.length) continue;
        const p = b.patches[n++]!;
        const backLo = Math.max(from, lo - m);
        const backHi = Math.min(to, hi + m);
        place(p.back, b.pos, (backLo + backHi) / 2, z + 3 * LAYER, b.w + 2 * m, backHi - backLo);
        // runs a margin past its backing onto its own band, so no seam shows
        const a = Math.max(from - m, lo);
        const e = Math.max(a, Math.min(to + m, hi));
        place(p.ref, b.pos, (a + e) / 2, z + 4 * LAYER, b.w, e - a);
      }
      for (; n < b.patches.length; n++) {
        place(b.patches[n]!.back, 0, 0, 1, 0); // unused: nothing to draw
        place(b.patches[n]!.ref, 0, 0, 1, 0);
      }
    }
    this.camera.rotation.set(0, 0, this.tilt + Math.sin(t * 0.012 + this.ph) * 0.08);
  }
}
