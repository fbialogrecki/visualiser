// A corridor seen from a low camera: dashed stripes on the floor and ceiling converge to the centre and flow
// away from the viewer, with black blocks passing by and occluding them. Slow roll only.
import * as THREE from 'three';
import type { Rng } from '../rng';
import { accentShare, BaseScene, dim, instanced, pair, place, wrap, type Ref } from './common';

const FAR = 120;
const NEAR = 8; // everything starts this far behind the camera and slides in past the screen edge
const LOOP = FAR + 12; // everything loops beyond the fog end, so nothing pops out

export class Stripes extends BaseScene {
  private dashes: { ref: Ref; x: number; y: number; w: number; len: number; z0: number; loop: number }[] = [];
  private boxes: { ref: Ref; x: number; y: number; z0: number; w: number; h: number; d: number }[] = [];
  private speed = 0;
  private ph = 0;

  protected build(rng: Rng) {
    this.fog(FAR * 0.55, FAR);
    this.speed = rng.range(2, 5);
    this.ph = rng.range(0, 6.3);
    const height = rng.range(4, 7);
    const heavy = rng.range(0.7, 1.7);
    // a shared beat: all dashes have one length and are shifted lane by lane, so they line up into arrowheads
    const beat = rng() < 0.5 ? { len: rng.range(5, 12), gap: rng.range(4, 9), skew: rng.range(0.4, 1.6) * rng.pick([-1, 1]) } : null;
    this.camera.position.y = height * rng.range(0.25, 0.45);

    const specs: { x: number; y: number; w: number; len: number; z0: number; loop: number; level: number; accent: boolean }[] = [];
    const share = accentShare(0.08);
    for (const y of [0, height]) {
      const half = rng.range(12, 22);
      for (let x = -half; x < half; ) {
        const w = 0.12 + rng() ** 2 * heavy;
        const solid = !beat && rng() < 0.25; // some stripes are long rails, the rest dashed
        const len = solid ? LOOP : (beat?.len ?? rng.range(4, 30));
        const period = solid ? LOOP : len + (beat?.gap ?? rng.range(2, 14));
        const count = Math.ceil((LOOP + len) / period); // the whole length has to pass the fog end
        const z0 = beat ? Math.abs(x + w / 2) * beat.skew : rng.range(0, period);
        // one brightness and colour, so the joints of a rail do not show
        const rail = { level: rng.range(0.55, 1), accent: rng() < share };
        for (let k = 0; k < count; k++) {
          const { level, accent } = solid ? rail : { level: rng.range(0.55, 1), accent: rng() < share };
          // coloured dashes are few, so none of them is a mere hairline
          specs.push({ x: x + w / 2, y, w: accent ? Math.max(w, 0.4) : w, len, z0: z0 + k * period, loop: count * period, level, accent });
        }
        x += w + rng.range(0.4, 2.4);
      }
    }
    const refs = pair(this.scene, new THREE.BoxGeometry(1, 1, 1), this.look, specs.map((s) => s.accent));
    specs.forEach((s, i) => {
      dim(refs[i]!, s.level);
      this.dashes.push({ ref: refs[i]!, x: s.x, y: s.y, w: s.w, len: s.len, z0: s.z0, loop: s.loop });
    });

    const n = rng.int(10, 20);
    const mesh = instanced(this.scene, new THREE.BoxGeometry(1, 1, 1), this.look.black, n);
    for (let i = 0; i < n; i++) {
      const w = rng.range(0.6, 3.5);
      const h = rng.range(0.4, height * 0.5);
      const onFloor = rng() < 0.6;
      // keep a corridor clear so the camera never passes through a block
      const x = (w / 2 + 2 + rng() * 14) * rng.pick([-1, 1]);
      this.boxes.push({ ref: { m: mesh, i }, x, y: onFloor ? h / 2 : height - h / 2, z0: rng.range(0, LOOP), w, h, d: rng.range(0.6, 4) });
    }
  }

  protected animate(t: number) {
    const go = t * this.speed;
    for (const s of this.dashes) {
      const gone = wrap(s.z0 + go, s.loop); // of the leading end; the rest follows behind the camera
      // dashes also thin out at the far end: an inversion pushes the fog away and would show them pop out
      const w = s.w * Math.min(1, (s.loop - gone) / 20);
      place(s.ref, s.x, s.y, NEAR - gone + s.len / 2, w, 0.02, s.len);
    }
    for (const b of this.boxes) place(b.ref, b.x, b.y, NEAR - wrap(b.z0 + go, LOOP), b.w, b.h, b.d);
    this.camera.rotation.set(0, 0, Math.sin(t * 0.01 + this.ph) * 0.1);
  }
}
