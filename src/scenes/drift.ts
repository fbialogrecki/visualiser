// Lanes of coins standing in line, small and big, drifting past each other. Slow waves swing the coins around: thin
// edges, bright faces, grey backs. The lamps light up one after another as a wave crosses the picture.
import * as THREE from 'three';
import type { Rng } from '../rng';
import { accentShare, BaseScene, dim, pair, place, pulse, shade, wrap, type Ref } from './common';

const TAU = Math.PI * 2;

export class Drift extends BaseScene {
  private items: { ref: Ref; u0: number; span: number; y: number; r: number; th: number; v: number; shift: number }[] = [];
  private dist = 1;
  private k = [0, 0]; // radians of the wave per unit
  private speed = 0;
  private swing = 1;
  private tilt = 0;
  private ph = 0;
  private w = 0;

  protected build(rng: Rng) {
    this.camera.fov = 16; // a long lens, so a lane looks the same at both ends
    this.camera.updateProjectionMatrix();
    this.dist = 1 / Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)); // the frame is 2 units tall here
    const reach = this.cover * this.dist;
    this.k = [(TAU / rng.range(2.4, 4.5)) * rng.pick([-1, 1]), rng.range(0.3, 1.2) * rng.pick([-1, 1])];
    this.speed = TAU / rng.range(7, 10);
    this.swing = rng.range(0.85, 1.05);
    this.tilt = rng.range(-0.2, 0.2);
    this.ph = rng.range(0, TAU);
    const sizes = [rng.range(0.055, 0.075), rng.range(0.11, 0.15), rng.range(0.2, 0.3)]; // three depths
    const spacing = rng.range(0.6, 0.95); // in radii
    const share = accentShare(0.1);

    const specs: { u0: number; span: number; y: number; r: number; th: number; v: number; shift: number; level: number }[] = [];
    for (let y = -reach; y < reach; ) {
      const r = rng.pick(sizes);
      const step = r * spacing;
      const n = Math.ceil((2 * reach + 2 * r) / step);
      const v = rng.range(0.03, 0.08) * rng.pick([-1, 1]);
      const shift = rng.range(-1.1, 1.1);
      const level = rng.range(0.6, 1); // one brightness for a lane: its coins overlap
      for (let i = 0; i < n; i++) specs.push({ u0: i * step, span: n * step, y: y + r, r, th: step * 0.2, v, shift, level });
      y += 2 * r + 0.03;
    }
    const coin = shade(new THREE.CylinderGeometry(1, 1, 1, 48).rotateZ(Math.PI / 2), (x) => (x > 0.5 ? 1 : x < -0.5 ? 0.12 : 0.03));
    const refs = pair(this.scene, coin, this.look, specs.map(() => rng() < share));
    specs.forEach(({ level, ...s }, i) => {
      dim(refs[i]!, refs[i]!.accent ? 1 : level);
      this.items.push({ ...s, ref: refs[i]! });
    });
  }

  light(x: number) {
    return pulse(x * this.k[0]! - this.w, 4);
  }

  protected animate(t: number) {
    this.w = wrap(t * this.speed, TAU);
    for (const c of this.items) {
      const x = wrap(c.u0 + t * c.v, c.span) - c.span / 2;
      // the widest bright faces are on the crest; coins never face the camera fully, so they do not cut each other
      const turn = -this.swing * Math.cos(x * this.k[0]! + c.y * this.k[1]! + c.shift - this.w);
      place(c.ref, x, c.y, -this.dist, c.th, c.r, c.r, 0, turn);
    }
    this.camera.rotation.set(0, 0, this.tilt + Math.sin(t * 0.012 + this.ph) * 0.08);
  }
}
