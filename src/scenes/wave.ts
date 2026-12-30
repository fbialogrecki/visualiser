// A halftone of round dots: slow noise drifting across the frame swells them into winding bands, like contour lines on
// a map, and shrinks them to specks in between. Slow roll around the centre.
import * as THREE from 'three';
import { SimplexNoise } from 'three/addons/math/SimplexNoise.js';
import type { Rng } from '../rng';
import { accentShare, BaseScene, dim, pair, place, wrap, type Ref } from './common';

const TAU = Math.PI * 2;

export class Wave extends BaseScene {
  private noise!: SimplexNoise;
  private dots: { ref: Ref; x: number; y: number }[] = [];
  private dist = 1;
  private pitch = 0.1;
  private scale = 1;
  private bands = 1; // radians per unit of noise: more = more, thinner bands
  private flow = [0, 0];
  private speed = 0;
  private travel = 0;
  private sharp = 1;
  private roll = 0;
  private ph = 0;

  protected build(rng: Rng) {
    this.noise = new SimplexNoise({ random: rng });
    this.dist = 1 / Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)); // the frame is 2 units tall here
    this.pitch = rng.range(0.098, 0.14);
    this.scale = rng.range(0.35, 0.65);
    this.bands = rng.range(4, 8);
    const a = rng.range(0, TAU);
    const v = rng.range(0.03, 0.06);
    this.flow = [Math.cos(a) * v, Math.sin(a) * v];
    this.speed = rng.range(0.012, 0.022);
    this.travel = rng.range(0.12, 0.25) * rng.pick([-1, 1]);
    this.sharp = rng.range(1, 2.2);
    this.roll = rng.range(0.004, 0.01) * rng.pick([-1, 1]);
    this.ph = rng.range(0, TAU);

    const reach = this.cover * this.dist + this.pitch;
    const rowGap = this.pitch * Math.sqrt(0.75); // every other row is shifted by half a dot
    const m = Math.ceil(reach / rowGap);
    const n = Math.ceil(reach / this.pitch);
    const pos: number[][] = [];
    for (let iy = -m; iy <= m; iy++)
      for (let ix = -n; ix <= n; ix++) {
        const x = (ix + (iy & 1) / 2) * this.pitch;
        const y = iy * rowGap;
        if (Math.hypot(x, y) < reach) pos.push([x, y]);
      }
    const share = accentShare(0.05);
    pair(this.scene, new THREE.CircleGeometry(1, 24), this.look, pos.map(() => rng() < share)).forEach((ref, i) => {
      dim(ref, ref.accent ? 1 : rng.range(0.65, 1));
      this.dots.push({ ref, x: pos[i]![0]!, y: pos[i]![1]! });
    });
  }

  protected animate(t: number) {
    const { scale: s, pitch, flow, bands, sharp } = this;
    const fx = t * flow[0]!;
    const fy = t * flow[1]!;
    const w = wrap(t * this.travel, TAU);
    for (const d of this.dots) {
      const h = 0.5 + 0.5 * Math.sin(this.noise.noise3d((d.x - fx) * s, (d.y - fy) * s, t * this.speed) * bands - w);
      place(d.ref, d.x, d.y, -this.dist, pitch * (0.07 + 0.4 * h ** sharp));
    }
    this.camera.rotation.set(0, 0, wrap(this.ph + t * this.roll, TAU));
  }
}
