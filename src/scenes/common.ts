// Shared scene interface, palette handling and instancing helpers.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { config } from '../config';
import type { Rng } from '../rng';
import { settings } from '../settings';

export interface Scene {
  readonly scene: THREE.Scene;
  readonly camera: THREE.PerspectiveCamera;
  init(rng: Rng): void;
  /** dt: seconds since last frame, t: global accumulated time, inversion: 0..1 */
  update(dt: number, t: number, inversion: number): void;
  dispose(): void;
  /** Light this scene sends to a lamp at a point around the picture (units: see lights/layout.ts), 0..1, for the last
   * update. A scene without it moves the lamps through coloured shapes at the frame edges instead. */
  light?(x: number, y: number): number;
}

export type Accent = keyof typeof config.accents;

const P = config.palette;
type RGB = { r: number; g: number; b: number };
const _hex = new THREE.Color();
const srgb = (hex: string, out: RGB = { r: 0, g: 0, b: 0 }): RGB => _hex.set(hex).getRGB(out, THREE.SRGBColorSpace);
const BG = srgb(P.bg);
const INV_BG = srgb(P.invBg);
const INV_SHAPE = srgb(P.invShape);
const shape: RGB = { r: 0, g: 0, b: 0 }; // scratch: the default shape colour, re-read from the settings every frame
// Mix in sRGB (roughly perceptual) space: a linear-light mix would brighten the frame far too fast at the start of an inversion.
const mix = (out: THREE.Color, a: RGB, b: RGB, k: number) =>
  out.setRGB(a.r + (b.r - a.r) * k, a.g + (b.g - a.g) * k, a.b + (b.b - a.b) * k, THREE.SRGBColorSpace);

/** The colours of one scene instance. Materials share these Color objects, so set() recolours everything. */
export class Look {
  readonly bg = new THREE.Color();
  readonly fg = new THREE.Color(); // default-colour shapes
  readonly black = new THREE.Color(); // occluders
  readonly accent = new THREE.Color();

  constructor(readonly accentName: Accent) {
    this.set(0);
  }

  set(inversion: number) {
    mix(this.bg, BG, INV_BG, inversion);
    mix(this.fg, srgb(settings.colors.default, shape), INV_SHAPE, inversion);
    mix(this.black, BG, INV_SHAPE, inversion);
    const a = this.accentName;
    // accents keep their colour during an inversion; one switched off mid-scene turns into a default shape
    if (a === 'none' || !settings[`${a}On`]) this.accent.copy(this.fg);
    else this.accent.set(settings.colors[a]);
  }
}

function pickAccent(rng: Rng): Accent {
  const w = config.accents;
  const second = settings.secondOn ? w.second : 0;
  const third = settings.thirdOn ? w.third : 0;
  const r = rng() * (second + third + w.none * 2 * (1 - settings.accentFreq));
  if (settings.accentFreq === 0) return 'none';
  return r < second ? 'second' : r < second + third ? 'third' : 'none';
}

/** Share of accent shapes in a scene, scaled by the frequency slider (0.5 = `base`). */
export const accentShare = (base: number) => Math.min(1, base * 2 * settings.accentFreq);

export abstract class BaseScene implements Scene {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(50, 16 / 9, 0.1, 500);
  protected look!: Look;
  private fogRange = [0, 0];

  init(rng: Rng) {
    this.look = new Look(pickAccent(rng));
    this.scene.background = this.look.bg;
    this.build(rng);
  }

  update(dt: number, t: number, inversion: number) {
    this.look.set(inversion);
    const fog = this.scene.fog as THREE.Fog | null;
    if (fog) {
      const k = 1 + (config.invFogReach - 1) * inversion;
      fog.near = this.fogRange[0]! * k;
      fog.far = this.fogRange[1]! * k;
    }
    this.animate(t, dt);
  }

  dispose() {
    this.scene.traverse((o) => {
      const m = o as THREE.InstancedMesh;
      m.geometry?.dispose();
      (m.material as THREE.Material | undefined)?.dispose();
      if (m.isInstancedMesh) m.dispose();
    });
  }

  /** Field of view helper: half-size of the area that must be covered at distance 1 so the frame stays full
   * at any roll angle and for aspect ratios up to 2.2:1. */
  protected get cover() {
    return Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)) * Math.hypot(1, 2.2);
  }

  /** Linear fog towards the background colour. Used only as a far fade-in, never as haze. */
  protected fog(near: number, far: number) {
    const fog = new THREE.Fog(0, near, far);
    fog.color = this.look.bg;
    this.fogRange = [near, far];
    this.scene.fog = fog;
  }

  protected abstract build(rng: Rng): void;
  protected abstract animate(t: number, dt: number): void;
}

/** Bake flat per-vertex brightness from the normal: hard-edged shading without lights. */
export function shade<G extends THREE.BufferGeometry>(geo: G, f: (x: number, y: number, z: number) => number): G {
  const n = geo.getAttribute('normal');
  const col = new Float32Array(n.count * 3);
  for (let i = 0; i < n.count; i++) col.fill(f(n.getX(i), n.getY(i), n.getZ(i)), i * 3, i * 3 + 3);
  return geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
}

// Two hemispheres of uniform brightness: lit top, almost black bottom, so the terminator is a hard edge like a
// moon in sunlight. Tilt the instance to aim the light.
export function shadedSphere(dark = 0.05) {
  const half = (start: number, level: number) =>
    shade(new THREE.SphereGeometry(1, 40, 10, 0, Math.PI * 2, start, Math.PI / 2), () => level);
  return mergeGeometries([half(0, 1), half(Math.PI / 2, dark)])!;
}

export function instanced(parent: THREE.Object3D, geo: THREE.BufferGeometry, color: THREE.Color, count: number) {
  const mat = new THREE.MeshBasicMaterial({ vertexColors: geo.hasAttribute('color') });
  mat.color = color; // shared with Look
  const mesh = new THREE.InstancedMesh(geo, mat, Math.max(count, 1));
  mesh.count = count;
  mesh.frustumCulled = false; // instances move every frame
  parent.add(mesh);
  return mesh;
}

export interface Ref {
  m: THREE.InstancedMesh;
  i: number;
  accent?: boolean;
}

/** One white and one accent InstancedMesh over the same geometry; returns where each item lives. */
export function pair(parent: THREE.Object3D, geo: THREE.BufferGeometry, look: Look, isAccent: boolean[]): Ref[] {
  const n = isAccent.filter(Boolean).length;
  const fg = instanced(parent, geo, look.fg, isAccent.length - n);
  const ac = instanced(parent, geo, look.accent, n);
  let a = 0;
  let b = 0;
  return isAccent.map((acc) => (acc ? { m: ac, i: a++, accent: true } : { m: fg, i: b++ }));
}

const _m = new THREE.Matrix4();
const _p = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _s = new THREE.Vector3();
const _e = new THREE.Euler();
const _c = new THREE.Color();

export function place(r: Ref, x: number, y: number, z: number, sx: number, sy = sx, sz = sx, rx = 0, ry = 0, rz = 0) {
  r.m.setMatrixAt(r.i, _m.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz)), _s.set(sx, sy, sz)));
  r.m.instanceMatrix.needsUpdate = true;
}

/** Per-instance brightness multiplier (0..1). */
export function dim(r: Ref, level: number) {
  r.m.setColorAt(r.i, _c.setRGB(level, level, level));
}

/** Positive modulo, for looping positions. */
export const wrap = (v: number, span: number) => ((v % span) + span) % span;

/** A smooth bump, 1 at every whole turn of `angle`. Higher `sharp` = shorter bump, longer rest. */
export const pulse = (angle: number, sharp: number) => (0.5 + 0.5 * Math.cos(angle)) ** sharp;
