// One endless band of slats that crosses over and under itself and twists on the way: bright front, grey back. Swells
// run along it, and the lamps light up as a swell passes the part of the band closest to them.
import * as THREE from 'three';
import type { Rng } from '../rng';
import { accentShare, BaseScene, dim, pair, pulse, shade, wrap, type Ref } from './common';

const TAU = Math.PI * 2;
const SAMPLES = 720;

// Closed curves as wide as the picture; z keeps the strands apart where they cross.
const curves: ((a: number, out: THREE.Vector3) => THREE.Vector3)[] = [
  (a, out) => out.set(1.6 * Math.sin(a), 0.8 * Math.sin(2 * a), 0.55 * Math.cos(a)),
  (a, out) => out.set(0.6 * (2 * Math.sin(2 * a) - Math.sin(a)), 0.34 * (2 * Math.cos(2 * a) + Math.cos(a)), -0.4 * Math.sin(3 * a)),
  (a, out) => out.set(1.65 * Math.sin(2 * a), 0.8 * Math.sin(3 * a), 0.4 * Math.cos(5 * a)),
];

export class InfinityLoop extends BaseScene {
  private slats: { ref: Ref; s0: number; lane: number; v: number; len: number }[] = [];
  private path: { p: THREE.Vector3; along: THREE.Vector3; side: THREE.Vector3; up: THREE.Vector3 }[] = [];
  private dist = 1;
  private speed = 0;
  private swells = 1;
  private pace = 0;
  private twists = 0;
  private spin = 0;
  private wide = 0.1; // of a lane
  private ph = 0;
  private w = 0;
  private m = new THREE.Matrix4();
  private x = new THREE.Vector3();
  private y = new THREE.Vector3();
  private z = new THREE.Vector3();
  private p = new THREE.Vector3();

  protected build(rng: Rng) {
    this.camera.fov = 40;
    this.camera.updateProjectionMatrix();
    this.dist = 1 / Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)); // the frame is 2 units tall here
    const curve = rng.pick(curves);
    // evenly spaced points along the curve
    const raw = Array.from({ length: SAMPLES * 4 + 1 }, (_, i) => curve((TAU * i) / SAMPLES / 4, new THREE.Vector3()));
    const len = [0];
    for (let i = 1; i < raw.length; i++) len.push(len[i - 1]! + raw[i]!.distanceTo(raw[i - 1]!));
    const total = len.at(-1)!;
    for (let i = 0, j = 0; i < SAMPLES; i++) {
      while (len[j + 1]! < (total * i) / SAMPLES) j++;
      this.path.push({ p: raw[j]!, along: new THREE.Vector3(), side: new THREE.Vector3(), up: new THREE.Vector3() });
    }
    this.path.forEach((q, i) => {
      q.along.subVectors(this.path[(i + 2) % SAMPLES]!.p, this.path[(i + SAMPLES - 2) % SAMPLES]!.p).normalize();
      q.side.set(-q.along.y, q.along.x, 0).normalize();
      q.up.crossVectors(q.along, q.side);
    });

    const lanes = rng.int(3, 6);
    this.wide = rng.range(0.45, 0.65) / lanes;
    this.speed = rng.range(0.03, 0.05) * rng.pick([-1, 1]) / total;
    this.swells = Math.max(2, Math.round(total / rng.range(2.5, 4)));
    this.pace = TAU / rng.range(6.5, 9);
    this.twists = rng.pick([1, 2, 2, 3]); // whole turns, so the band closes without a seam
    this.spin = rng.range(0.05, 0.1) * rng.pick([-1, 1]);
    this.ph = rng.range(0, TAU);

    const share = accentShare(0.1);
    const specs: { s0: number; lane: number; v: number; len: number; level: number }[] = [];
    for (let lane = 0; lane < lanes; lane++) {
      const n = Math.round(total / rng.range(0.05, 0.13));
      const v = this.speed * rng.range(0.6, 1.6);
      for (let i = 0; i < n; i++)
        specs.push({ s0: i / n, lane: lane - (lanes - 1) / 2, v, len: (total / n) * 0.74, level: rng.range(0.6, 1) });
    }
    const slat = shade(new THREE.BoxGeometry(1, 1, 1), (_x, _y, z) => (z > 0.5 ? 1 : z < -0.5 ? 0.16 : 0.06));
    const refs = pair(this.scene, slat, this.look, specs.map(() => rng() < share));
    specs.forEach(({ level, ...s }, i) => {
      dim(refs[i]!, refs[i]!.accent ? 1 : level);
      this.slats.push({ ...s, ref: refs[i]! });
    });
  }

  private swell(s: number, sharp: number) {
    return pulse(s * TAU * this.swells - this.w, sharp);
  }

  light(x: number, y: number) {
    let near = 0;
    let best = Infinity;
    this.path.forEach(({ p }, i) => {
      const d = Math.hypot(p.x - x, p.y - y);
      if (d < best) [best, near] = [d, i];
    });
    return this.swell(near / SAMPLES, 3);
  }

  protected animate(t: number) {
    const { m, x, y, z, p, wide } = this;
    this.w = wrap(t * this.pace, TAU);
    const spin = wrap(this.ph + t * this.spin, TAU);
    for (const b of this.slats) {
      const s = wrap(b.s0 + t * b.v, 1);
      const q = this.path[Math.floor(s * SAMPLES) % SAMPLES]!;
      const a = s * TAU * this.twists + spin;
      const k = 0.3 + 0.7 * this.swell(s, 1);
      y.copy(q.side).multiplyScalar(Math.cos(a)).addScaledVector(q.up, Math.sin(a));
      z.crossVectors(q.along, y);
      p.copy(q.p).addScaledVector(y, b.lane * wide);
      p.z -= this.dist;
      m.makeBasis(x.copy(q.along).multiplyScalar(b.len), y.multiplyScalar(wide * 0.84 * k), z.multiplyScalar(0.012)).setPosition(p);
      b.ref.m.setMatrixAt(b.ref.i, m);
      b.ref.m.instanceMatrix.needsUpdate = true;
    }
    this.camera.rotation.set(0, 0, 0.08 * Math.sin(t * 0.012 + this.ph));
  }
}
