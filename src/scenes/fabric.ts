// Two cloths drawn as flat stripes. `silk`: folds lying over each other, striped along their edges. `velvet`: pleats
// running out of a turning hole. Stripes swell as a crest passes, and the same phase drives the lamps.
import * as THREE from 'three';
import type { Rng } from '../rng';
import { accentShare, BaseScene, wrap } from './common';

const TAU = Math.PI * 2;
const LOOP = 64; // dashes along a stripe before its pattern repeats

// Both write into `color` with stripe(): v counts the stripes, u the dashes along them, fill is the stripe's share of its lane.
const silk = `
  for (int i = 0; i < 7; i++) {
    float k = float(i);
    float edge = 1.15 - 0.34 * k + 0.17 * sin(p.x * bend.x - phase + 1.9 * k) + 0.1 * sin(p.x * bend.y + drift.x + 2.6 * k);
    float d = edge - p.y;
    float cover = smoothstep(-0.5, 0.5, d / fwidth(d));
    float crest = 0.5 + 0.5 * cos(p.x * 2.25 - phase + 0.5 * k);
    // stripes get denser down in the shadow of the next fold
    vec3 fold = stripe(density * d * (1.0 + 0.9 * d), p.x * 1.6 + 7.3 * k, 0.12 + 0.72 * crest * exp(-1.3 * max(d, 0.0)), k, 1e4);
    color = mix(color, fold, cover);
  }`;

const velvet = `
  float c = cos(phase * 0.5), s = sin(phase * 0.5);
  vec2 q = mat2(c, -s, s, c) * (p - 0.14 * drift) * vec2(0.8 + 0.08 * drift.x, 1.35 + 0.12 * drift.y);
  float r = length(q);
  float depth = log(max(r, 0.01) / 0.3);
  float a = atan(q.y, q.x) / ${TAU};
  float pleat = bend.x * 0.022 * sin(depth * bend.y * 1.6 - phase) + 0.05 * depth;
  float crest = 0.5 + 0.5 * cos(2.0 * atan(p.y, p.x) - phase);
  float d = r - 0.3;
  color = mix(color, stripe((a + pleat) * density, depth * 3.0, 0.16 + 0.64 * crest, 0.0, density),
    smoothstep(-0.5, 0.5, d / fwidth(d)));`;

export class Fabric extends BaseScene {
  private phase = 0;
  private offset = 0;
  private speed = 0;
  private slide = 0;
  private uniforms = {
    phase: { value: 0 },
    drift: { value: new THREE.Vector2() },
    aspect: { value: 1 },
    slide: { value: 0 },
    bend: { value: new THREE.Vector2() },
    density: { value: 1 },
    share: { value: 0 },
  };

  constructor(private kind: 'silk' | 'velvet') {
    super();
  }

  protected build(rng: Rng) {
    const u = this.uniforms;
    this.offset = rng.range(0, TAU);
    this.speed = rng.range(0.47, 0.68) * rng.pick([-1, 1]);
    this.slide = rng.range(0.05, 0.1) * rng.pick([-1, 1]);
    u.bend.value.set(rng.range(1.3, 2.2), rng.range(2.4, 3.6));
    u.density.value = this.kind === 'silk' ? rng.range(15, 24) : rng.int(40, 72);
    u.share.value = accentShare(0.08);
    const material = new THREE.ShaderMaterial({
      uniforms: {
        ...u,
        fg: { value: this.look.fg },
        accent: { value: this.look.accent },
        bg: { value: this.look.bg },
      },
      vertexShader: `
        varying vec2 coord;
        void main() {
          coord = position.xy;
          gl_Position = vec4(coord, 0., 1.);
        }`,
      fragmentShader: `
        varying vec2 coord;
        uniform float phase, aspect, slide, density, share;
        uniform vec2 drift, bend;
        uniform vec3 fg, accent, bg;

        float hash(vec3 v) {
          v = fract(v * vec3(0.1031, 0.1130, 0.0973));
          v += dot(v, v.yzx + 33.33);
          return fract((v.x + v.y) * v.z);
        }

        vec3 dash(float n, float id, float seed, vec3 plain) {
          float kind = hash(vec3(id, mod(n, ${LOOP}.0), seed + 3.0));
          return kind > 0.93 ? bg : kind < share ? accent : plain;
        }

        // Hard edges, softened over one pixel only.
        vec3 stripe(float v, float u, float fill, float seed, float count) {
          float soft = max(1e-5, min(fwidth(v), fwidth(fract(v / count + 0.5) * count))); // atan() jumps at its seam
          float id = mod(floor(v), count);
          float on = clamp((0.5 * fill - abs(fract(v) - 0.5)) / soft + 0.5, 0.0, 1.0);
          on = mix(on, fill, smoothstep(0.5, 1.2, soft)); // too fine to resolve: its average instead of moire
          float pace = 1.0 + floor(3.0 * hash(vec3(id, seed, 1.0)));
          float along = u + pace * slide + 40.0 * hash(vec3(id, seed, 2.0));
          vec3 plain = fg * (0.5 + 0.5 * hash(vec3(id, seed, 4.0)));
          // colour of this dash and of the closest next one, blended over the pixel where they meet
          float part = fract(along) - 0.5;
          float near = clamp((0.5 - abs(part)) / max(1e-5, fwidth(u)) + 0.5, 0.0, 1.0);
          vec3 ink = mix(dash(floor(along) + (part < 0.0 ? -1.0 : 1.0), id, seed, plain), dash(floor(along), id, seed, plain), near);
          return mix(bg, ink, on);
        }

        void main() {
          vec2 p = coord * vec2(aspect, 1.);
          vec3 color = bg;
          ${this.kind === 'silk' ? silk : velvet}
          gl_FragColor = vec4(color, 1.);
          #include <colorspace_fragment>
        }`,
    });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    plane.frustumCulled = false;
    this.scene.add(plane);
  }

  protected animate(t: number) {
    const u = this.uniforms;
    const a = t * 0.127 + this.offset;
    const b = t * 0.073 - this.offset;
    const travel = this.speed * t + this.offset + 0.83 * Math.sin(a) + 0.64 * Math.cos(b);
    this.phase = u.phase.value = wrap(travel, TAU * 2);
    u.aspect.value = this.camera.aspect;
    u.slide.value = wrap(t * this.slide, LOOP);
    u.drift.value.set(Math.sin(a), Math.cos(b));
  }

  light(x: number, y: number) {
    const crest = this.kind === 'silk' ? 2.25 * x : 2 * Math.atan2(y, x);
    return (0.5 + 0.5 * Math.cos(this.phase - crest)) ** 6;
  }
}
