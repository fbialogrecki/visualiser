// Measures the coloured shapes at the frame edges on the GPU: 4 pixels, one per zone, read back asynchronously.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { config } from '../config';
import { settings } from '../settings';
import type { FrameInfo } from './types';

const STALE_MS = 1000;
const RETRY_MS = 5000; // three leaks the pixel buffer of a rejected read, so do not fail 25 times per second

const FRAGMENT = `
  uniform sampler2D tA; uniform sampler2D tB; uniform float blend;
  uniform vec3 plain; uniform vec3 inverted; uniform vec3 second; uniform vec3 third;
  uniform bool secondOn; uniform bool thirdOn;

  float dist(vec3 a, vec3 b) { vec3 d = a - b; return dot(d, d); }

  // x: 1 for an accent colour, y: brightness
  vec2 classify(vec3 c) {
    float m = max(c.r, max(c.g, c.b));
    if (m < 0.03) return vec2(0.0, m); // also skips the near-black shapes of an inverted scene
    c /= m;
    float other = min(dist(c, plain), dist(c, inverted));
    float accent = min(secondOn ? dist(c, second) : 9.0, thirdOn ? dist(c, third) : 9.0);
    return vec2(accent < other ? 1.0 : 0.0, m);
  }

  void main() {
    int zone = int(gl_FragCoord.x); // left, right, topLeft, topRight
    bool top = zone > 1;
    vec2 size = top ? vec2(0.5, 0.15) : vec2(0.15, 1.0);
    vec2 origin = zone == 0 ? vec2(0.0) : zone == 1 ? vec2(0.85, 0.0) : zone == 2 ? vec2(0.0, 0.85) : vec2(0.5, 0.85);
    vec2 sum = vec2(0.0);
    for (int i = 0; i < 64; i++)
      for (int j = 0; j < 16; j++) {
        vec2 p = (vec2(float(i), float(j)) + 0.5) / vec2(64.0, 16.0);
        vec2 uv = origin + size * (top ? p : p.yx);
        vec2 s = classify(texture2D(tA, uv).rgb);
        if (blend > 0.0) s = mix(s, classify(texture2D(tB, uv).rgb), blend);
        sum += s;
      }
    gl_FragColor = vec4(sqrt(sum / 1024.0), 0.0, 1.0); // sqrt: a few small dots would vanish in 8 linear bits
  }`;

export class EdgeSampler {
  /** Share of each zone covered by an accent colour, in ZONES order. */
  readonly accent = new Float64Array(4);
  /** Mean brightness of all zones. */
  light = 0;

  private target = new THREE.WebGLRenderTarget(4, 1, { depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
  private uniforms = {
    tA: { value: null as THREE.Texture | null },
    tB: { value: null as THREE.Texture | null },
    blend: { value: 0 },
    plain: { value: new THREE.Color() },
    inverted: { value: chroma(new THREE.Color(), config.palette.invBg) },
    second: { value: new THREE.Color() },
    third: { value: new THREE.Color() },
    secondOn: { value: false },
    thirdOn: { value: false },
  };
  private quad = new FullScreenQuad(
    new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: FRAGMENT,
      blending: THREE.NoBlending,
      depthTest: false,
      depthWrite: false,
    }),
  );
  private pixels = new Uint8Array(16);
  private busy = false;
  private lastResult = 0;
  private retryAt = 0;

  constructor(private renderer: THREE.WebGLRenderer) {}

  /** Starts a measurement unless one is running; the result arrives a few frames later. */
  sample(f: Pick<FrameInfo, 'a' | 'b' | 'blend'>) {
    const now = performance.now();
    if (now - this.lastResult > STALE_MS) {
      this.accent.fill(0);
      this.light = 0;
    }
    if (this.busy || now < this.retryAt) return;

    const u = this.uniforms;
    u.tA.value = f.a;
    u.tB.value = f.b;
    u.blend.value = f.blend;
    chroma(u.plain.value, settings.colors.default);
    chroma(u.second.value, settings.colors.second);
    chroma(u.third.value, settings.colors.third);
    u.secondOn.value = settings.secondOn;
    u.thirdOn.value = settings.thirdOn;
    try {
      this.renderer.setRenderTarget(this.target);
      this.quad.render(this.renderer);
    } finally {
      this.renderer.setRenderTarget(null);
      u.tA.value = u.tB.value = null; // do not keep a disposed scene target alive
    }
    this.busy = true;
    this.renderer
      .readRenderTargetPixelsAsync(this.target, 0, 0, 4, 1, this.pixels)
      .then(this.done)
      .catch(this.failed)
      .finally(this.free);
  }

  private done = () => {
    this.lastResult = performance.now();
    this.light = 0;
    for (let i = 0; i < 4; i++) {
      this.accent[i] = (this.pixels[i * 4]! / 255) ** 2;
      this.light += (this.pixels[i * 4 + 1]! / 255) ** 2 / 4;
    }
  };

  private failed = (e: unknown) => {
    this.retryAt = performance.now() + RETRY_MS;
    console.warn('lights: edge readback failed, retrying in 5 s', e);
  };

  private free = () => {
    this.busy = false;
  };
}

/** Linear colour scaled so its largest channel is 1. */
function chroma(out: THREE.Color, hex: string) {
  out.set(hex);
  return out.multiplyScalar(1 / (Math.max(out.r, out.g, out.b) || 1));
}
