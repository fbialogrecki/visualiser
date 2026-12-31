// A wall of cubes seen corner-on, packed without a gap. Waves travel through it: the cubes shrink apart, make a quarter
// turn and lock again with their light and dark sides swapped. The lamps light up as a wave passes them. Slow roll.
import * as THREE from 'three';
import type { Rng } from '../rng';
import { accentShare, BaseScene, dim, pair, place, pulse, shade, wrap, type Ref } from './common';

const TAU = Math.PI * 2;
const PITCH = Math.atan(Math.SQRT1_2); // with an eighth of a turn: a corner of the cube points at the camera

export class Modular extends BaseScene {
  private cubes: { ref: Ref; x: number; y: number }[] = [];
  private dist = 1;
  private size = 1;
  private k = [0, 0]; // plane wave: radians per unit
  private ring = 0; // ring wave: radians per unit
  private speed = 0;
  private open = 1; // how far the cubes shrink
  private sharp = 1;
  private roll = 0;
  private ph = 0;
  private w = 0;

  protected build(rng: Rng) {
    this.camera.fov = 12; // a long lens, so the cubes pack without gaps
    this.camera.updateProjectionMatrix();
    this.dist = 1 / Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)); // the frame is 2 units tall here
    const step = rng.range(0.2, 0.36);
    this.size = step / Math.SQRT2;
    const b = rng.range(0, TAU);
    const wave = rng.pick([0, 1]) * (TAU / rng.range(2.6, 4));
    this.k = [Math.cos(b) * wave, Math.sin(b) * wave];
    this.ring = wave ? 0 : TAU / rng.range(2.2, 3.4);
    this.speed = TAU / rng.range(7, 9.5);
    this.open = rng.range(0.6, 0.8);
    this.sharp = rng.range(1.2, 2.2);
    this.roll = rng.range(0.003, 0.008) * rng.pick([-1, 1]);
    this.ph = rng.range(0, TAU);

    const reach = this.cover * this.dist + step;
    const rowGap = step * Math.sqrt(0.75);
    const m = Math.ceil(reach / rowGap);
    const n = Math.ceil(reach / step);
    const pos: number[][] = [];
    for (let iy = -m; iy <= m; iy++)
      for (let ix = -n; ix <= n; ix++) {
        const x = (ix + (iy & 1) / 2) * step;
        const y = iy * rowGap;
        if (Math.hypot(x, y) < reach) pos.push([x, y]);
      }
    const share = accentShare(0.07);
    const cube = shade(new THREE.BoxGeometry(1, 1, 1), (x, y) => (y ? 1 : x ? 0.04 : 0.3));
    pair(this.scene, cube, this.look, pos.map(() => rng() < share)).forEach((ref, i) => {
      dim(ref, ref.accent ? 1 : rng.range(0.6, 1));
      this.cubes.push({ ref, x: pos[i]![0]!, y: pos[i]![1]! });
    });
  }

  /** Phase of the wave at a point, 0 on its crest. */
  private at(x: number, y: number) {
    return this.w - x * this.k[0]! - y * this.k[1]! - Math.hypot(x, y) * this.ring;
  }

  light(x: number, y: number) {
    return pulse(this.at(x, y), 3);
  }

  protected animate(t: number) {
    this.w = wrap(t * this.speed, 2 * TAU); // two quarter turns bring a cube back
    for (const c of this.cubes) {
      const a = this.at(c.x, c.y);
      const turns = Math.floor(a / TAU + 0.5);
      const part = a / TAU + 0.5 - turns; // 0.5 on the crest
      const turn = THREE.MathUtils.smoothstep(part, 0.2, 0.8);
      const s = this.size * (0.97 - this.open * pulse(a, this.sharp));
      place(c.ref, c.x, c.y, -this.dist, s, s, s, PITCH, ((turns + turn) * Math.PI) / 2 - Math.PI / 4);
    }
    this.camera.rotation.set(0, 0, wrap(this.ph + t * this.roll, TAU));
  }
}
