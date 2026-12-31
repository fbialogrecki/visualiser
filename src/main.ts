import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { config } from './config';
import { createLights } from './lights';
import { createPanel } from './panel';
import { makeRng } from './rng';
import { Scheduler, type Slot } from './scheduler';
import { scenes } from './scenes';
import type { Scene } from './scenes/common';
import { settings } from './settings';

const params = new URLSearchParams(location.search);
const speed = Number(params.get('speed')) || 1;
const seed = params.has('seed') ? Number(params.get('seed')) : Date.now();

// Runs unattended: a fault that repeats every frame must not flood the console for hours.
let lastLog = -Infinity;
function report(what: string, e: unknown) {
  if (performance.now() - lastLog < 10_000) return;
  lastLog = performance.now();
  console.error(what, e);
}

function createRenderer() {
  try {
    return new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
  } catch (e) {
    setTimeout(() => location.reload(), 5000); // the GPU may still be resetting after a lost context
    throw e;
  }
}
const renderer = createRenderer();
renderer.toneMapping = THREE.NoToneMapping; // palette colours come out exactly as specified
document.body.appendChild(renderer.domElement);
renderer.domElement.addEventListener('webglcontextlost', () => location.reload());

// Crossfade: both scenes render to their own target and get mixed here.
const mix = new ShaderPass({
  uniforms: { tA: { value: null }, tB: { value: null }, blend: { value: 0 }, vignette: { value: config.vignette } },
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: `
    uniform sampler2D tA; uniform sampler2D tB; uniform float blend; uniform float vignette;
    varying vec2 vUv;
    void main() {
      vec4 c = mix(texture2D(tA, vUv), texture2D(tB, vUv), blend);
      vec2 d = vUv - 0.5;
      gl_FragColor = vec4(c.rgb * (1.0 - vignette * dot(d, d) * 2.0), 1.0);
    }`,
});
const composer = new EffectComposer(renderer);
composer.addPass(mix);
composer.addPass(new OutputPass());

interface Live {
  slot: Slot;
  scene: Scene;
  target: THREE.WebGLRenderTarget;
}
const FALLBACK = 'spheres'; // stands in for a scene that throws
const live = new Map<number, Live>(); // scheduler slot id -> running scene instance
const size = new THREE.Vector2();

function fit(l: Live) {
  l.target.setSize(size.x, size.y);
  l.scene.camera.aspect = size.x / size.y;
  l.scene.camera.updateProjectionMatrix();
}

function build(name: string, seed: number): Scene {
  const scene = scenes[name]!();
  try {
    scene.init(makeRng(seed));
    return scene;
  } catch (e) {
    scene.dispose();
    if (name === FALLBACK) throw e;
    report(`scene ${name} failed to build`, e);
    return build(FALLBACK, seed);
  }
}

/** Replace the scene but keep its render target (about 75 MB with MSAA at 1080p). */
function swap(l: Live, name: string) {
  const scene = build(name, l.slot.seed);
  l.scene.dispose();
  l.scene = scene;
  fit(l);
}

function ensure(slot: Slot): Live {
  let l = live.get(slot.id);
  if (!l) {
    const scene = build(slot.name, slot.seed);
    // 8-bit sRGB storage: cheaper than half-float with MSAA, and no banding in dark fades
    const target = new THREE.WebGLRenderTarget(1, 1, { samples: config.msaa, colorSpace: THREE.SRGBColorSpace });
    l = { slot, scene, target };
    fit(l);
    live.set(slot.id, l);
  }
  return l;
}

function resize() {
  const w = innerWidth;
  const h = innerHeight;
  const dpr = devicePixelRatio;
  // cap the internal resolution; CSS upscales the canvas to the window
  const maxPixels = Number(settings.resolution) ** 2 * (16 / 9);
  const ratio = Math.min(dpr, Math.sqrt(maxPixels / Math.max(1, w * h)));
  renderer.setPixelRatio(ratio);
  renderer.setSize(w, h);
  composer.setPixelRatio(ratio);
  composer.setSize(w, h);
  renderer.getDrawingBufferSize(size);
  live.forEach(fit);
}
addEventListener('resize', resize);
resize();

const sched = new Scheduler(Object.keys(scenes), makeRng(seed), params.get('scene') ?? undefined);

const lights = createLights(renderer);
const panel = createPanel({ lights, resize, rebuild: () => live.forEach((l) => swap(l, l.slot.name)) });

window.addEventListener('keydown', (e) => {
  if (panel.open || e.ctrlKey || e.metaKey || e.altKey) return;
  const key = e.key.toLowerCase();
  if (key === 'n') sched.skip();
  if (key === 'arrowright') sched.step(1);
  if (key === 'arrowleft') sched.step(-1);
  if (key === 'escape') {
    if (document.fullscreenElement) void document.exitFullscreen();
    // The window was started fullscreen (windows.bat), which exitFullscreen() cannot end. Giving it a size does.
    else if (matchMedia('(display-mode: fullscreen)').matches) resizeTo(screen.availWidth * 0.8, screen.availHeight * 0.8);
  }
  if (key === 'f') {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen().catch(() => {});
  }
});

const wakeLock = () => void (navigator as any).wakeLock?.request('screen').catch(() => {});
document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && wakeLock());
wakeLock();

let lastMove = performance.now();
addEventListener('mousemove', () => {
  lastMove = performance.now();
  document.body.style.cursor = '';
  panel.showGear(true);
});

let time = 0; // the single clock
let last = performance.now();

function frame(now: number) {
  requestAnimationFrame(frame);
  const realDt = Math.min(Math.max(now - last, 0) / 1000, config.maxDt);
  const dt = realDt * speed;
  last = now;
  time += dt;
  if (now - lastMove > config.cursorHideMs && !panel.open) {
    document.body.style.cursor = 'none';
    panel.showGear(false);
  }
  try {
    draw(dt, realDt);
  } catch (e) {
    report('frame failed', e);
  }
}

function paint(l: Live, dt: number, inversion: number) {
  l.scene.update(dt, time, inversion);
  renderer.setRenderTarget(l.target);
  renderer.render(l.scene.scene, l.scene.camera);
}

function draw(dt: number, realDt: number) {
  sched.update(dt);
  const { current, next, blend } = sched;
  const inversion = settings.whiteBackground ? sched.inversion : 0;
  for (const [id, l] of live) {
    if (id === current.id || id === next?.id) continue;
    l.scene.dispose();
    l.target.dispose();
    live.delete(id);
  }
  const a = ensure(current);
  const b = next ? ensure(next) : a;
  for (const l of b === a ? [a] : [a, b]) {
    try {
      paint(l, dt, inversion);
    } catch (e) {
      report(`scene ${l.slot.name} failed`, e);
      swap(l, FALLBACK);
      paint(l, dt, inversion);
    }
  }
  mix.uniforms.tA!.value = a.target.texture;
  mix.uniforms.tB!.value = b.target.texture;
  mix.uniforms.blend!.value = blend;
  composer.render();

  // after the picture, so a fault in here can never cost a frame
  try {
    lights.update({
      dt: realDt,
      scene: current.name,
      progress: blend,
      inversion,
      a: a.target.texture,
      b: b.target.texture,
      blend,
      directed: (a.scene.light ? 1 - blend : 0) + (b.scene.light ? blend : 0),
      light: (x, y) => (a.scene.light?.(x, y) ?? 0) * (1 - blend) + (b.scene.light?.(x, y) ?? 0) * blend,
    });
  } catch (e) {
    renderer.setRenderTarget(null);
    report('lights failed', e);
  }
}
requestAnimationFrame(frame);

// debug handle for the console (memory checks etc.); no UI
(window as any).__viz = { renderer, sched, live, lights, settings };
