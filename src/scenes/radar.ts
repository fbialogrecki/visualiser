// A polar grid of small plates. One to three beams sweep around and swell the plates they touch, which then shrink
// back slowly; coloured plates keep glowing longer, like contacts on a radar. The lamps light up as a beam points at them.
import * as THREE from 'three';
import type { Rng } from '../rng';
import { accentShare, BaseScene, dim, pair, place, wrap, type Ref } from './common';

const TAU = Math.PI * 2;
const HALF_W = 2.3; // a bit more than the widest supported frame, whose height is 2
const HALF_H = 1.1;

export class Radar extends BaseScene {
  private items: { ref: Ref; x: number; y: number; a: number; w: number; h: number; fade: number }[] = [];
  private dist = 1;
  private eye = 0; // height of the centre
  private sector = TAU; // angle between two beams
  private speed = 0;
  private fade = 1;
  private beam = 0;

  protected build(rng: Rng) {
    this.dist = 1 / Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)); // the frame is 2 units tall here
    this.eye = rng.pick([0, 0, -0.85]);
    const beams = rng.pick(this.eye ? [2, 3] : [1, 2, 2, 3]); // a low centre needs a beam to be up at all times
    this.sector = TAU / beams;
    this.speed = rng.range(0.38, 0.55) * rng.pick([-1, 1]);
    this.fade = rng.range(1.1, 1.8);
    const heavy = rng.range(0.08, 0.2);
    const share = accentShare(0.06);

    const specs: { x: number; y: number; a: number; w: number; h: number; accent: boolean }[] = [];
    const reach = Math.hypot(HALF_W, HALF_H - this.eye);
    for (let r = 0.12; r < reach; ) {
      const h = 0.05 + rng() ** 2 * heavy; // ring height
      const mid = r + h / 2;
      const n = Math.max(6, Math.round((TAU * mid) / (Math.max(h, 0.08) * rng.range(0.9, 1.8))));
      const shift = rng.range(0, TAU);
      for (let i = 0; i < n; i++) {
        const a = shift + (TAU * i) / n;
        const x = Math.cos(a) * mid;
        const y = Math.sin(a) * mid + this.eye;
        if (Math.abs(x) > HALF_W || Math.abs(y) > HALF_H) continue;
        specs.push({ x, y, a, w: (TAU * mid) / n, h, accent: rng() < share });
      }
      r += h + 0.012;
    }
    const refs = pair(this.scene, new THREE.PlaneGeometry(1, 1), this.look, specs.map((s) => s.accent));
    specs.forEach(({ accent, ...s }, i) => {
      dim(refs[i]!, accent ? 1 : rng.range(0.6, 1));
      this.items.push({ ...s, ref: refs[i]!, fade: this.fade * (accent ? 0.4 : 1) });
    });
  }

  /** 1 right under a beam, fading with the angle the beam has moved on since. */
  private glow(a: number, fade: number) {
    return Math.exp(-fade * wrap(Math.sign(this.speed) * (this.beam - a), this.sector));
  }

  light(x: number, y: number) {
    return this.glow(Math.atan2(y - this.eye, x), this.fade);
  }

  protected animate(t: number) {
    this.beam = wrap(t * this.speed, TAU);
    for (const s of this.items) {
      const g = this.glow(s.a, s.fade);
      place(s.ref, s.x, s.y, -this.dist, s.h * (0.12 + 0.88 * g), s.w * (0.12 + 0.76 * g), 1, 0, 0, s.a);
    }
  }
}
