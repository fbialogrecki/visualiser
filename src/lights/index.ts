import type * as THREE from 'three';
import { revision, settings, ZONES } from '../settings';
import { EdgeSampler } from './edges';
import { Engine } from './engine';
import { Link } from './link';
import type { Aim, Config, FrameInfo, Lights } from './types';

const PERIOD = 1 / 25;
const TEST_MS = 120_000; // long enough to walk over to the lamp and look

export function createLights(renderer: THREE.WebGLRenderer): Lights {
  const edges = new EdgeSampler(renderer);
  const engine = new Engine(settings);
  const link = new Link();
  let sinceTick = 0;
  let budget = 0; // keeps 25/s on average when the frame rate is not a multiple of it
  let seen = -1;
  let tested: string | null = null;
  let aim: Aim | null = null;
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
      if (testing() !== null) testEnd = performance.now() + TEST_MS; // still being set up
      const { host, net, subnet, universe } = l;
      link.configure(JSON.stringify({ type: 'config', host, net, subnet, universe, calm: engine.calmFrame() } satisfies Config));
    }
    link.start();
    link.frame(engine.update({ ...f, dt }, edges.accent, edges.light, testing(), aim));
    edges.sample(f); // last: whatever goes wrong on the GPU, the lamps already have their frame
  }

  return {
    update,
    test(id, at) {
      tested = settings.lights.on ? id : null;
      aim = at ?? null;
      testEnd = performance.now() + TEST_MS;
    },
    get testing() {
      return testing();
    },
    get aim() {
      return testing() === null ? null : aim;
    },
    get status() {
      return link.status;
    },
    zones: engine.zones,
  };
}
