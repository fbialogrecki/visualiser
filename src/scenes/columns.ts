// Vertical lanes of dots and rounded dashes, each repeating its own short rhythm like Morse code and scrolling up or
// down. Two big squares (one black, cutting a window into the lanes, one accent) drift between them. Fixed camera.
import * as THREE from 'three';
import type { Rng } from '../rng';
import { accentShare, BaseScene, dim, pair, place, wrap, type Ref } from './common';

const HALF_W = 2.2; // half-width of the widest supported frame, whose height is 2

export class Columns extends BaseScene {
  private marks: { ends: Ref[]; body?: Ref; x: number; w: number; len: number; y0: number; span: number; v: number }[] = [];
  private squares: { mesh: THREE.Mesh; x: number; y: number; z: number; f: number; ph: number; ax: number }[] = [];
  private dist = 1;

  protected build(rng: Rng) {
    this.dist = 1 / Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)); // the frame is 2 units tall here
    const heavy = rng.range(0.1, 0.24);
    const air = rng.range(0.025, 0.07);
    const dashes = rng.range(0.15, 0.5);
    const share = accentShare(0.07);

    const specs: { x: number; w: number; len: number; y0: number; span: number; v: number; level: number; accent: boolean }[] = [];
    for (let x = -HALF_W - rng.range(0, 0.1); x < HALF_W; ) {
      const w = 0.03 + rng() ** 2 * heavy;
      const gap = w * rng.range(0.3, 0.8);
      const motif = Array.from({ length: rng.int(2, 6) }, () => (rng() < dashes ? Math.min(w * rng.range(2, 6), 0.8) : w));
      const length = motif.reduce((a, len) => a + len + gap, 0);
      const span = Math.ceil((2 + 2 * Math.max(...motif)) / length) * length; // wraps only when fully off screen
      const v = rng.range(0.03, 0.085) * rng.pick([-1, 1]);
      const level = rng.range(0.5, 1);
      for (let y0 = 0, i = 0; y0 < span - gap / 2; i++) {
        const len = motif[i % motif.length]!;
        specs.push({ x: x + w / 2, w, len, y0: y0 + len / 2, span, v, level, accent: rng() < share });
        y0 += len + gap;
      }
      x += w + air * rng.range(0.5, 1.8);
    }

    const ends = specs.flatMap((s) => (s.len > s.w ? [s.accent, s.accent] : [s.accent]));
    const discs = pair(this.scene, new THREE.CircleGeometry(0.5, 56), this.look, ends);
    const long = specs.filter((s) => s.len > s.w);
    const bodies = pair(this.scene, new THREE.PlaneGeometry(1, 1), this.look, long.map((s) => s.accent));
    let d = 0;
    let b = 0;
    for (const { level, ...s } of specs) {
      const dash = s.len > s.w;
      const mark = { ...s, ends: discs.slice(d, (d += dash ? 2 : 1)), body: dash ? bodies[b++]! : undefined };
      for (const ref of mark.body ? [...mark.ends, mark.body] : mark.ends) dim(ref, ref.accent ? 1 : level);
      this.marks.push(mark);
    }

    const side = rng.pick([-1, 1]);
    [
      { color: this.look.black, size: rng.range(0.6, 0.95), sx: side },
      { color: this.look.accent, size: rng.range(0.35, 0.65), sx: -side },
    ].forEach(({ color, size, sx }, i) => {
      const mat = new THREE.MeshBasicMaterial();
      mat.color = color;
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(size, size), mat);
      this.scene.add(mesh);
      this.squares.push({
        mesh,
        x: sx * rng.range(0.3, 0.8),
        y: rng.range(-0.3, 0.3),
        z: 0.01 * (i + 1) - this.dist, // in front of the lanes
        f: rng.range(0.015, 0.03),
        ph: rng.range(0, 6.3),
        ax: rng.range(0.4, 0.9),
      });
    });
  }

  protected animate(t: number) {
    const z = -this.dist;
    for (const m of this.marks) {
      const y = wrap(m.y0 + t * m.v, m.span) - m.span / 2;
      const reach = (m.len - m.w) / 2; // from the middle of a dash to the centre of its round end
      place(m.ends[0]!, m.x, y - reach, z, m.w);
      if (!m.body) continue;
      place(m.ends[1]!, m.x, y + reach, z, m.w);
      place(m.body, m.x, y, z, m.w, 2 * reach);
    }
    for (const s of this.squares) {
      s.mesh.position.set(s.x + Math.sin(t * s.f + s.ph) * s.ax, s.y + Math.sin(t * s.f * 0.7 + s.ph) * 0.2, s.z);
    }
  }
}
