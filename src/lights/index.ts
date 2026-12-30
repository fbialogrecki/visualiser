import type * as THREE from 'three';
import { revision, settings, ZONES } from '../settings';
import { EdgeSampler } from './edges';
import { Engine } from './engine';
import { Link } from './link';
import type { Config, FrameInfo, Lights } from './types';

const PERIOD = 1 / 25;
const TEST_MS = 30_000;

export function createLights(renderer: THREE.WebGLRenderer): Lights {
  const edges = new EdgeSampler(renderer);
  const engine = new Engine(settings);
  const link = new Link();
  let sinceTick = 0;
  let budget = 0; // keeps 25/s on average when the frame rate is not a multiple of it
  let seen = -1;
  let tested: string | null = null;
  let testEnd = 0;

  const testing = () => (tested !== null && performance.now() < testEnd ? tested : null);

  function update(f: FrameInfo) {
    const l = settings.lights;
    if (!l.on) {
      if (link.status === 'off') return;
      link.stop(engine.darkFrame());
      tested = null;
      for (const z of ZONES) Object.assign(engine.zones[z], { level: 0, active: false });
      return;
    }
    sinceTick += f.dt;
    budget += f.dt;
    if (budget < PERIOD) return;
    const dt = sinceTick;
    sinceTick = 0;
    budget = Math.min(budget - PERIOD, PERIOD);

    if (seen !== revision.n) {
      seen = revision.n;
      const { host, net, subnet, universe } = l;
      link.configure(JSON.stringify({ type: 'config', host, net, subnet, universe, calm: engine.calmFrame() } satisfies Config));
    }
    link.start();
    link.frame(engine.update({ dt, scene: f.scene, progress: f.progress, inversion: f.inversion }, edges.accent, edges.light, testing()));
    edges.sample(f); // last: whatever goes wrong on the GPU, the lamps already have their frame
  }

  return {
    update,
    test(id) {
      tested = settings.lights.on ? id : null;
      testEnd = performance.now() + TEST_MS;
    },
    get testing() {
      return testing();
    },
    get status() {
      return link.status;
    },
    zones: engine.zones,
  };
}
