// Bursts race from the centre past the frame edges: a heavy coloured ring in front, behind it row after row of shards
// that get ever thinner. The disc in the middle swells before each burst. The lamps light up as the front reaches them.
import * as THREE from 'three';
import type { Rng } from '../rng';
import { accentShare, BaseScene, dim, pair, place, wrap, type Ref } from './common';

const TAU = Math.PI * 2;
const PARTS = 96; // quads in the front ring: it stays within a pixel of a true circle at 1080p
const BIRTH = 0.2; // seconds from the collapse of the disc to the front leaving the centre
const LIGHT_FADE = 1.1; // seconds

interface Row {
  behind: number; // distance to the outer edge of the front
  th: number;
  fill: number; // share of the circle covered
  turn: number;
}

export class Shockwave extends BaseScene {
  private rows: (Row & { burst: number; shards: { ref: Ref; a: number }[] })[] = [];
  private core!: Ref;
  private coreSize = 0.1;
  private dist = 1;
  private bursts = 1;
  private gap = 6; // seconds between bursts
  private speed = 0.4;
  private spin = 0;
  private t = 0;

  protected build(rng: Rng) {
    this.dist = 1 / Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)); // the frame is 2 units tall here
    this.speed = rng.range(0.34, 0.46);
    this.gap = rng.range(5, 6.5);
    this.coreSize = rng.range(0.14, 0.24);
    this.spin = rng.range(0.01, 0.03) * rng.pick([-1, 1]);
    const front = rng.range(0.1, 0.17);
    const n = rng.pick([24, 30, 36]); // shards per row
    const skew = rng.pick([0.5, 0.5, 0.2, -0.2, 0.35, -0.35]) * (TAU / n); // 0.5: staggered rows, others: spiral arms
    const tail = this.speed * this.gap - front; // up to the next front
    const first = rng.range(0.15, 0.24); // length of the longest shards
    const air = rng.range(0.025, 0.05);

    const rows: Row[] = [{ behind: 0, th: front, fill: 1, turn: 0 }];
    for (let at = front + air; at < tail; ) {
      const k = at / tail;
      const th = first * (1 - 0.75 * k);
      rows.push({ behind: at, th, fill: 0.85 * (1 - k) ** 0.8 + 0.06, turn: rows.length * skew });
      at += th + air;
    }
    // from the centre until the last row is off screen at any aspect ratio
    this.bursts = Math.ceil(BIRTH / this.gap + (this.cover * this.dist + tail + first) / this.speed / this.gap);

    const share = accentShare(0.05);
    const specs = Array.from({ length: this.bursts }, (_, burst) => rows.map((r) => ({ ...r, burst }))).flat();
    const count = (r: Row) => (r.behind ? n : PARTS);
    const flags = specs.flatMap((r) => Array.from({ length: count(r) }, () => !r.behind || rng() < share));
    const refs = pair(this.scene, new THREE.PlaneGeometry(1, 1), this.look, flags);
    let k = 0;
    for (const r of specs) {
      const shards = Array.from({ length: count(r) }, (_, i) => ({ ref: refs[k++]!, a: (TAU * i) / count(r) + r.turn }));
      const level = r.behind ? rng.range(0.65, 1) : 1; // the front is one shape, so it has one brightness
      for (const s of shards) dim(s.ref, s.ref.accent ? 1 : level);
      this.rows.push({ ...r, shards });
    }
    this.core = pair(this.scene, new THREE.CircleGeometry(1, 64), this.look, [false])[0]!;
    dim(this.core, 1);
  }

  /** How far the front of a burst has come. */
  private reach(burst: number) {
    return (wrap(this.t - burst * this.gap, this.bursts * this.gap) - BIRTH) * this.speed;
  }

  light(x: number, y: number) {
    let past = Infinity; // distance the latest front has moved on since it ran through this point
    for (let b = 0; b < this.bursts; b++) {
      const d = this.reach(b) - Math.hypot(x, y);
      if (d >= 0 && d < past) past = d;
    }
    return Math.exp(-past / this.speed / LIGHT_FADE);
  }

  protected animate(t: number) {
    this.t = t;
    const turn = wrap(t * this.spin, TAU);
    for (const row of this.rows) {
      const outer = this.reach(row.burst) - row.behind;
      const th = Math.min(row.th, outer / 2); // grows out of the centre
      const mid = outer - th / 2;
      const w = 2 * outer * Math.tan(Math.PI / row.shards.length) * row.fill;
      for (const s of row.shards) {
        const a = s.a + turn;
        if (outer <= 0) place(s.ref, 0, 0, 1, 0); // not born yet
        else place(s.ref, Math.cos(a) * mid, Math.sin(a) * mid, -this.dist, th, w, 1, 0, 0, a);
      }
    }
    const beat = wrap(t, this.gap) / this.gap; // swells slowly, collapses into the burst
    const size = this.coreSize * (0.25 + 0.75 * (beat < 0.94 ? beat / 0.94 : (1 - beat) / 0.06) ** 1.5);
    place(this.core, 0, 0, 0.001 - this.dist, size);
  }
}
