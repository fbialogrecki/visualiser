import { afterAll, expect, test } from 'bun:test';
import * as THREE from 'three';
import { makeRng } from '../rng';
import { xOf, yOf } from '../lights/layout';
import { defaults, settings } from '../settings';
import type { Scene } from './common';
import { scenes } from './index';

const MAX_INSTANCES = 2400; // per scene, over every seed
const MAX_DRAWS = 6;

const freq = settings.accentFreq;
afterAll(() => {
  settings.accentFreq = freq;
});

const meshes = (s: { scene: THREE.Scene }) => s.scene.children.filter((o) => (o as THREE.InstancedMesh).isInstancedMesh) as THREE.InstancedMesh[];
const finite = (a: ArrayLike<number>) => {
  for (let i = 0; i < a.length; i++) if (!Number.isFinite(a[i]!)) return false;
  return true;
};

for (const [name, make] of Object.entries(scenes)) {
  test(`${name}: 200 seeds stay finite, bounded and disposable`, () => {
    let most = 0;
    let draws = 0;
    for (let seed = 0; seed < 200; seed++) {
      settings.accentFreq = [0, 0.5, 1][seed % 3]!;
      const s = make();
      s.init(makeRng(seed * 7919));
      const list = meshes(s);
      for (const t of [0, 1000, 1e6]) {
        for (const inversion of [0, 1]) s.update(0.016, t, inversion);
        s.camera.updateMatrixWorld();
        if (!finite(s.camera.matrixWorld.elements)) throw new Error(`camera, seed ${seed}, t ${t}`);
        for (const m of list) if (!finite(m.instanceMatrix.array)) throw new Error(`matrix, seed ${seed}, t ${t}`);
      }
      for (const m of list) if (m.instanceColor && !finite(m.instanceColor.array)) throw new Error(`colour, seed ${seed}`);
      most = Math.max(most, list.reduce((a, m) => a + m.count, 0));
      draws = Math.max(draws, s.scene.children.length);

      let freed = 0;
      const all = s.scene.children.filter((o): o is THREE.Mesh => o instanceof THREE.Mesh);
      for (const m of all) {
        m.geometry.addEventListener('dispose', () => freed++);
        (m.material as THREE.Material).addEventListener('dispose', () => freed++);
        if (m instanceof THREE.InstancedMesh) m.addEventListener('dispose', () => freed++);
      }
      s.dispose();
      expect(all.length).toBeGreaterThan(0);
      expect(freed).toBeGreaterThanOrEqual(all.length * 2 + list.length);
    }
    console.log(`${name}: up to ${most} instances, ${draws} draw calls`);
    expect(most).toBeLessThanOrEqual(MAX_INSTANCES);
    expect(draws).toBeLessThanOrEqual(MAX_DRAWS);
  });
}

// Estimate for the stage lamps: an accent instance centre enters the left/right 15% or top 15% (two halves) of a 16:9
// frame. Entries into one zone less than 3 s apart (the default gap between lamp effects) count as one.
function arrivals(make: () => Scene, seed: number, minutes: number) {
  const s = make();
  s.init(makeRng(seed));
  const accents = meshes(s).filter((m) => (m.material as THREE.MeshBasicMaterial).color === (s as any).look.accent);
  const inside = accents.map((m) => new Uint8Array(m.count));
  const last = [-9, -9, -9, -9];
  const view = new THREE.Matrix4();
  const p = new THREE.Vector3();
  const step = 0.25;
  let n = 0;
  for (let t = 0; t < minutes * 60; t += step) {
    s.update(step, 1000 + t, 0);
    s.camera.updateMatrixWorld();
    view.multiplyMatrices(s.camera.projectionMatrix, s.camera.matrixWorldInverse);
    accents.forEach((m, j) => {
      const e = m.instanceMatrix.array;
      for (let i = 0; i < m.count; i++) {
        p.set(e[i * 16 + 12]!, e[i * 16 + 13]!, e[i * 16 + 14]!).applyMatrix4(view);
        const visible = p.z < 1 && Math.abs(p.x) <= 1 && Math.abs(p.y) <= 1;
        const zones = !visible ? 0 : (p.x < -0.7 ? 1 : 0) | (p.x > 0.7 ? 2 : 0) | (p.y > 0.7 ? (p.x < 0 ? 4 : 8) : 0);
        const fresh = zones & ~inside[j]![i]!;
        inside[j]![i] = zones;
        for (let z = 0; z < 4; z++) {
          if (!(fresh & (1 << z))) continue;
          if (t > 0 && t - last[z]! > 3) n++;
          last[z] = t;
        }
      }
    });
  }
  s.dispose();
  return n / minutes;
}

for (const [name, make] of Object.entries(scenes)) {
  if (make().light) continue; // direct light is checked below
  test(`${name}: accent arrivals at the frame edges`, () => {
    settings.accentFreq = 0.5;
    const rates: number[] = [];
    for (let seed = 1; rates.length < 12; seed++) {
      const probe = make();
      probe.init(makeRng(seed));
      const coloured = (probe as any).look.accentName !== 'none';
      probe.dispose();
      if (coloured) rates.push(arrivals(make, seed, 3));
    }
    rates.sort((a, b) => a - b);
    const mean = rates.reduce((a, b) => a + b) / rates.length;
    console.log(`${name}: ${mean.toFixed(1)} arrivals/min (${rates[0]!.toFixed(1)} to ${rates.at(-1)!.toFixed(1)})`);
    // often enough for the stage lamps to live, rarely enough for single effects to read
    expect(mean).toBeGreaterThan(4);
    expect(mean).toBeLessThan(20);
  });
}

// Looping shapes jump from one end of their path to the other. Both ends must be out of sight (off screen, behind the
// camera or at least 90% faded by the fog), or the shape pops in or out of the picture.
function pops(make: () => Scene, seed: number) {
  const s = make();
  s.init(makeRng(seed));
  const list = meshes(s);
  const before = list.map((m) => new Float32Array(m.instanceMatrix.array.length));
  const m4 = new THREE.Matrix4();
  const p = new THREE.Vector3();
  const visible = (m: THREE.InstancedMesh, e: ArrayLike<number>, i: number) => {
    const box = m.geometry.boundingBox!;
    const fog = s.scene.fog as THREE.Fog | null;
    m4.fromArray(e, i * 16);
    for (let k = 0; k < 33 * 9; k++) {
      p.set((k % 3) / 2, (Math.floor(k / 3) % 3) / 2, Math.floor(k / 9) / 32); // z is the long side of the stripes
      p.multiply(box.max.clone().sub(box.min)).add(box.min).applyMatrix4(m4).applyMatrix4(s.camera.matrixWorldInverse);
      const depth = -p.z;
      if (depth < s.camera.near || (fog && depth > fog.near + (fog.far - fog.near) * 0.9)) continue;
      p.applyMatrix4(s.camera.projectionMatrix);
      if (Math.abs(p.x) < 1 && Math.abs(p.y) < 1) return true;
    }
    return false;
  };
  for (const m of list) m.geometry.computeBoundingBox();
  let n = 0;
  for (let t = 0; t < 120; t += 0.1) {
    s.update(0.1, 1000 + t, 0);
    s.camera.updateMatrixWorld();
    list.forEach((m, j) => {
      const now = m.instanceMatrix.array;
      const old = before[j]!;
      for (let i = 0; t > 0 && i < m.count; i++) {
        const c = i * 16 + 12;
        const far = Math.hypot(now[c]! - old[c]!, now[c + 1]! - old[c + 1]!, now[c + 2]! - old[c + 2]!) > 5;
        if (far && (visible(m, old, i) || visible(m, now, i))) n++;
      }
      old.set(now);
    });
  }
  s.dispose();
  return n;
}

for (const [name, make] of Object.entries(scenes)) {
  test(`${name}: nothing pops in or out when it loops`, () => {
    let n = 0;
    for (let seed = 1; seed <= 12; seed++) n += pops(make, seed);
    expect(n).toBe(0);
  }, 30_000);
}

for (const [name, make] of Object.entries(scenes)) {
  if (!make().light) continue;
  test(`${name}: its light reaches every lamp at a steady, calm pace`, () => {
    for (let seed = 1; seed <= 30; seed++) {
      const s = make();
      s.init(makeRng(seed));
      const lamps = defaults().fixtures.map((f) => ({ x: xOf(f), y: yOf(f), hits: [] as number[], on: false }));
      for (let t = 0; t < 120; t += 0.05) {
        s.update(0.05, 1000 + t, 0);
        for (const l of lamps) {
          const v = s.light!(l.x, l.y);
          if (!(v >= 0 && v <= 1)) throw new Error(`light ${v}, seed ${seed}, t ${t}`);
          if (v > 0.8 && !l.on && t > 0) l.hits.push(t);
          // A gradual rise must reach 0.8 before it counts, then fall below 0.5 to rearm.
          l.on = v > (l.on ? 0.5 : 0.8);
        }
      }
      s.dispose();
      for (const l of lamps) {
        expect(l.hits.length).toBeGreaterThan(5);
        for (let i = 1; i < l.hits.length; i++) expect(l.hits[i]! - l.hits[i - 1]!).toBeGreaterThan(3);
      }
    }
  }, 30_000);
}
