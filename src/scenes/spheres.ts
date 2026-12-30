// Moons packed in a sunflower spiral: they are born in the centre and spread outwards past the frame edges, while
// waves of moon phases travel through the pattern. Slow roll of the view.
import * as THREE from 'three';
import type { Rng } from '../rng';
import { accentShare, BaseScene, dim, pair, place, shadedSphere, wrap, type Ref } from './common';

const TAU = Math.PI * 2;
const GOLDEN = 0.381966; // of a turn between neighbours: the packing without visible spokes

export class Spheres extends BaseScene {
  private items: { ref: Ref; cos: number; sin: number }[] = [];
  private dist = 1;
  private edge = 1; // radius where a moon goes back to the centre, off screen
  private power = 1; // how strongly moons spread and grow on the way out
  private size = 1;
  private rate = 0; // moons born per second
  private k = [0, 0]; // plane wave of phases: radians per unit
  private ring = 0; // ring wave of phases: radians per unit
  private phase = 0;
  private roll = 0;
  private ph = 0;

  protected build(rng: Rng) {
    this.camera.fov = 16; // a long lens, so moons near the edges stay round
    this.dist = 1 / Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)); // the frame is 2 units tall here
    this.edge = this.cover * this.dist * 1.12;
    this.power = rng.range(0.8, 1.15);
    const n = rng.int(260, 520);
    this.size = 0.5 * Math.sqrt((TAU * this.power) / n) * rng.range(0.66, 0.88); // share of the local spacing
    this.rate = (rng.range(0.04, 0.07) * n) / (this.edge * this.power);
    const b = rng.range(0, TAU);
    const wave = rng.pick([0, 1]) * (TAU / rng.range(2.4, 4.5));
    this.k = [Math.cos(b) * wave, Math.sin(b) * wave];
    this.ring = wave ? 0 : TAU / rng.range(1.6, 3.2);
    this.phase = rng.range(0.15, 0.28) * rng.pick([-1, 1]);
    this.roll = rng.range(0.004, 0.012) * rng.pick([-1, 1]);
    this.ph = rng.range(0, TAU);

    const share = accentShare(0.09);
    const step = (TAU * Math.round(GOLDEN * n)) / n; // whole turns after n moons, so the spiral has no seam
    pair(this.scene, shadedSphere(0.02), this.look, Array.from({ length: n }, () => rng() < share)).forEach((ref, i) => {
      dim(ref, ref.accent ? 1 : rng.range(0.7, 1));
      this.items.push({ ref, cos: Math.cos(i * step), sin: Math.sin(i * step) });
    });
  }

  protected animate(t: number) {
    const { items, edge, power, size, k, ring } = this;
    const n = items.length;
    const w = wrap(t * this.phase, TAU);
    items.forEach((s, i) => {
      const age = wrap(t * this.rate - i, n); // 0 = just born, n = off screen
      const rho = edge * (age / n) ** power;
      const x = s.cos * rho;
      const y = s.sin * rho;
      const r = edge * size * (age / n) ** (power - 0.5) * Math.min(1, age / 8);
      // the lit pole turns from one side over the front to the other: crescent, full, crescent, new
      place(s.ref, x, y, -this.dist, r, r, r, 0, x * k[0]! + y * k[1]! + rho * ring - w, Math.PI / 2);
    });
    this.camera.rotation.set(0, 0, wrap(this.ph + t * this.roll, TAU));
  }
}
