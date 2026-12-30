// A field of dots seen straight from above, riding slow simplex-noise waves that travel across the frame.
// Height reads as dot size and brightness (higher = closer = bigger, brighter). Slow roll around the centre.
import * as THREE from 'three';
import { SimplexNoise } from 'three/addons/math/SimplexNoise.js';
import type { Rng } from '../rng';
import { accentShare, BaseScene, pair, place, type Ref } from './common';

export class Wave extends BaseScene {
  private noise!: SimplexNoise;
  private dots: { ref: Ref; x: number; z: number }[] = [];
  private r = 0.1;
  private amp = 1;
  private scale = 0.1;
  private flow = [0, 0];
  private speed = 0.05;
  private roll = 0;
  private ph = 0;

  protected build(rng: Rng) {
    this.noise = new SimplexNoise({ random: rng });
    const height = rng.range(16, 24);
    this.amp = rng.range(2, 4.5);
    this.scale = rng.range(0.04, 0.09);
    this.speed = rng.range(0.03, 0.06);
    const a = rng.range(0, Math.PI * 2);
    const v = rng.range(0.6, 1.4);
    this.flow = [Math.cos(a) * v, Math.sin(a) * v];
    this.roll = rng.range(0.004, 0.01) * rng.pick([-1, 1]);
    this.ph = rng.range(0, 6.3);
    this.fog(height - this.amp, height + this.amp * 1.6); // low dots fade towards black
    this.camera.position.set(0, height, 0);

    const reach = this.cover * (height + this.amp);
    const gap = Math.max(reach * 0.045, rng.range(1.3, 2)); // keeps the field under ~1800 dots
    this.r = gap * rng.range(0.07, 0.12); // >= 4 px across at the lowest point on 1080p
    const n = Math.ceil(reach / gap);
    const flags: boolean[] = [];
    const pos: number[][] = [];
    const lines = Array.from({ length: 2 * n + 1 }, () => rng() < accentShare(0.1));
    for (let ix = -n; ix <= n; ix++)
      for (let iz = -n; iz <= n; iz++) {
        if (Math.hypot(ix, iz) * gap > reach) continue;
        pos.push([ix * gap, iz * gap]);
        flags.push(lines[iz + n]!);
      }
    const refs = pair(this.scene, new THREE.SphereGeometry(1, 12, 8), this.look, flags);
    refs.forEach((ref, i) => this.dots.push({ ref, x: pos[i]![0]!, z: pos[i]![1]! }));
  }

  protected animate(t: number) {
    const { scale: s, amp, r, flow } = this;
    const w = t * this.speed;
    const fx = t * flow[0]! * s;
    const fz = t * flow[1]! * s;
    for (const d of this.dots) place(d.ref, d.x, amp * this.noise.noise3d(d.x * s - fx, d.z * s - fz, w), d.z, r);
    this.camera.rotation.set(-Math.PI / 2, 0, this.ph + t * this.roll); // straight down, rolled about the view axis
  }
}
