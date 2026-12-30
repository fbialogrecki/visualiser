// A grid of flat squares filling the frame; their size breathes with slow waves travelling across the grid, while
// the whole grid drifts and rolls slowly around the centre.
import * as THREE from 'three';
import type { Rng } from '../rng';
import { accentShare, BaseScene, dim, pair, place, wrap, type Ref } from './common';

const TAU = Math.PI * 2;

export class Tiles extends BaseScene {
  private items: { ref: Ref; x0: number; y0: number }[] = [];
  private dist = 1;
  private span = 1;
  private pitch = 0.3;
  private drift = [0, 0];
  private k = [0, 0]; // plane wave: radians per unit
  private eye = [0, 0]; // centre of the ring wave
  private ring = 0; // ring wave: radians per unit
  private blend = 0; // 0 = plane wave only, 1 = ring wave only
  private speed = 0;
  private sharp = 1;
  private roll = 0;
  private ph = 0;

  protected build(rng: Rng) {
    this.dist = 1 / Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)); // the frame is 2 units tall here
    this.pitch = rng.range(0.17, 0.32);
    const n = Math.ceil((2 * this.cover * this.dist) / this.pitch) + 2; // tiles wrap around off screen
    this.span = n * this.pitch;
    const a = rng.range(0, TAU);
    const v = rng.range(0.025, 0.045);
    this.drift = [Math.cos(a) * v, Math.sin(a) * v];
    const b = rng.range(0, TAU);
    const wave = TAU / rng.range(1.4, 3.2);
    this.k = [Math.cos(b) * wave, Math.sin(b) * wave];
    this.eye = [rng.range(-1.2, 1.2), rng.range(-0.7, 0.7)];
    this.ring = TAU / rng.range(1.2, 2.6);
    this.blend = rng.pick([0, 0.5, 1]);
    this.speed = rng.range(0.2, 0.4);
    this.sharp = rng.range(1.2, 2.6);
    this.roll = rng.range(0.003, 0.008) * rng.pick([-1, 1]);
    this.ph = rng.range(0, TAU);

    const flags = Array.from({ length: n * n }, () => rng() < accentShare(0.06));
    pair(this.scene, new THREE.PlaneGeometry(1, 1), this.look, flags).forEach((ref, i) => {
      dim(ref, ref.accent ? 1 : rng.range(0.6, 1));
      this.items.push({ ref, x0: (i % n) * this.pitch, y0: Math.floor(i / n) * this.pitch });
    });
  }

  protected animate(t: number) {
    const { span, pitch, drift, k, eye, ring, blend, sharp } = this;
    const dx = wrap(t * drift[0]!, span);
    const dy = wrap(t * drift[1]!, span);
    const w = wrap(t * this.speed, TAU);
    for (const s of this.items) {
      const x = wrap(s.x0 + dx, span) - span / 2;
      const y = wrap(s.y0 + dy, span) - span / 2;
      const plane = Math.sin(x * k[0]! + y * k[1]! - w);
      const rings = Math.sin(Math.hypot(x - eye[0]!, y - eye[1]!) * ring - w);
      const h = 0.5 + 0.5 * (plane + (rings - plane) * blend);
      place(s.ref, x, y, -this.dist, pitch * (0.1 + 0.76 * h ** sharp));
    }
    this.camera.rotation.set(0, 0, wrap(this.ph + t * this.roll, TAU));
  }
}
