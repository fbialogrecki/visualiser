// A wall of interlocking pieces. Waves run from the middle to both sides, each side at its own pace: pieces slide back
// out of the wall, showing its dark insides, and lock again. The lamps follow the waves.
import * as THREE from 'three';
import type { Rng } from '../rng';
import { accentShare, BaseScene, dim, pair, place, pulse, shade, wrap, type Ref } from './common';

const TAU = Math.PI * 2;
const DEPTH = 1.8; // how far the pieces slide at most

export class Puzzle extends BaseScene {
  private blocks: { ref: Ref; x: number; y: number; w: number; h: number; side: number; at: number; depth: number }[] = [];
  private dist = 1;
  private wave = 1; // radians per unit
  private speed = [0, 0];
  private tilt = 0;
  private ph = 0;
  private w = [0, 0];

  protected build(rng: Rng) {
    this.camera.fov = 60; // a wide lens shows the sides of the holes
    this.camera.updateProjectionMatrix();
    this.dist = 1 / Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)); // the frame is 2 units tall here
    this.wave = TAU / rng.range(2.4, 4);
    const pace = TAU / rng.range(7, 9);
    this.speed = [pace, pace * rng.pick([0.84, 1.16])];
    this.tilt = rng.range(-0.25, 0.25);
    this.ph = rng.range(0, TAU);
    const cell = rng.range(0.24, 0.36);
    const gap = 0.022;
    const most = rng.int(4, 6); // cells in a piece

    const n = 2 * Math.ceil((this.cover * (this.dist + 0.4)) / cell);
    const owner = new Int32Array(n * n).fill(-1);
    const own = (x: number, y: number) => (x < 0 || y < 0 || x >= n || y >= n ? -2 : owner[y * n + x]!);
    // a full 2 x 2 square would not lock into anything
    const square = (x: number, y: number, id: number) =>
      [-1, 1].some((dx) => [-1, 1].some((dy) => own(x + dx, y) === id && own(x, y + dy) === id && own(x + dx, y + dy) === id));
    const pieces: number[][][] = [];
    for (let i = 0; i < n * n; i++) {
      if (owner[i] !== -1) continue;
      const id = pieces.length;
      const piece = [[i % n, Math.floor(i / n)]];
      owner[i] = id;
      while (piece.length < most) {
        const free = piece
          .flatMap(([x, y]) => [[x! + 1, y!], [x! - 1, y!], [x!, y! + 1], [x!, y! - 1]])
          .filter(([x, y]) => own(x!, y!) === -1 && !square(x!, y!, id));
        if (!free.length) break;
        const next = rng.pick(free);
        owner[next[1]! * n + next[0]!] = id;
        piece.push(next);
      }
      pieces.push(piece);
    }

    const share = accentShare(0.09);
    const holes = rng.range(0.1, 0.22);
    const specs = pieces.flatMap((piece, id) => {
      if (rng() < holes) return []; // a missing piece
      const mid = (piece.reduce((a, c) => a + c[0]! + 0.5, 0) / piece.length - n / 2) * cell;
      const own4 = {
        side: mid < 0 ? 0 : 1,
        at: Math.abs(mid) * this.wave + rng.range(-0.7, 0.7),
        depth: DEPTH * rng.range(0.25, 1),
        level: rng.range(0.5, 1),
        accent: rng() < share,
      };
      return piece.flatMap(([x, y]) => {
        const cx = (x! + 0.5 - n / 2) * cell;
        const cy = (y! + 0.5 - n / 2) * cell;
        const s = cell - gap;
        // each cell reaches over the gap to the next cell of its piece
        const out = [{ ...own4, x: cx, y: cy, w: s, h: s }];
        if (own(x! + 1, y!) === id) out.push({ ...own4, x: cx + cell / 2, y: cy, w: 2 * gap, h: s });
        if (own(x!, y! + 1) === id) out.push({ ...own4, x: cx, y: cy + cell / 2, w: s, h: 2 * gap });
        return out;
      });
    });
    // the front face lies at z = 0
    const block = shade(new THREE.BoxGeometry(1, 1, 1), (x, _y, z) => (z > 0.5 ? 1 : x ? 0.09 : 0.03)).translate(0, 0, -0.5);
    const refs = pair(this.scene, block, this.look, specs.map((s) => s.accent));
    specs.forEach(({ level, accent, ...s }, i) => {
      dim(refs[i]!, accent ? 1 : level);
      this.blocks.push({ ...s, ref: refs[i]! });
    });
  }

  light(x: number) {
    return pulse(this.w[x < 0 ? 0 : 1]! - Math.abs(x) * this.wave, 3);
  }

  protected animate(t: number) {
    this.w = this.speed.map((v) => wrap(t * v, TAU));
    for (const b of this.blocks) {
      const open = pulse(this.w[b.side]! - b.at, 1.3);
      place(b.ref, b.x, b.y, -this.dist - open * b.depth, b.w, b.h, 0.9);
    }
    this.camera.rotation.set(0, 0, this.tilt + Math.sin(t * 0.012 + this.ph) * 0.1);
  }
}
