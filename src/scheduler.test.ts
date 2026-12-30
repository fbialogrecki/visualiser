import { expect, test } from 'bun:test';
import { config } from './config';
import { makeRng } from './rng';
import { Scheduler } from './scheduler';

test('scheduler: no repeats, durations in range, inversion never starts mid-transition', () => {
  const c = config.schedule;
  const dt = 0.05;
  const eps = dt * 2;
  for (let seed = 1; seed <= 5; seed++) {
    const s = new Scheduler(['a', 'b', 'c', 'd', 'e', 'f'], makeRng(seed));
    let sceneStart = 0;
    let transStart = 0;
    let wasTrans = false;
    let wasInverting = false;
    let transitions = 0;
    let inversions = 0;
    for (let t = dt; t < 20000; t += dt) {
      s.update(dt);
      const inTrans = s.next !== null;
      if (inTrans && !wasTrans) {
        expect(s.next!.name).not.toBe(s.current.name);
        const played = t - sceneStart;
        expect(played).toBeGreaterThanOrEqual(c.sceneMin - eps);
        expect(played).toBeLessThanOrEqual(c.sceneMax + eps);
        transStart = t;
      }
      if (!inTrans && wasTrans) {
        const len = t - transStart;
        expect(len).toBeGreaterThanOrEqual(c.transMin - eps);
        expect(len).toBeLessThanOrEqual(c.transMax + eps);
        sceneStart = t;
        transitions++;
      }
      if (s.inverting && !wasInverting) {
        expect(inTrans).toBe(false);
        inversions++;
      }
      expect(s.blend).toBeGreaterThanOrEqual(0);
      expect(s.blend).toBeLessThanOrEqual(1);
      expect(s.inversion).toBeGreaterThanOrEqual(0);
      expect(s.inversion).toBeLessThanOrEqual(1);
      wasTrans = inTrans;
      wasInverting = s.inverting;
    }
    expect(transitions).toBeGreaterThan(50);
    expect(inversions).toBeGreaterThan(20);
  }
});

test('scheduler: step() walks the list both ways with a short crossfade', () => {
  const s = new Scheduler(['a', 'b', 'c'], makeRng(3), 'a');
  s.step(-1);
  expect(s.next!.name).toBe('c');
  s.step(1); // completes a -> c, then heads to a
  expect(s.current.name).toBe('c');
  expect(s.next!.name).toBe('a');
  for (let i = 0; i < 40; i++) s.update(0.05);
  expect(s.next).toBeNull();
  expect(s.current.name).toBe('a');
});

test('scheduler: skip() starts a transition and honours the start scene', () => {
  const s = new Scheduler(['a', 'b', 'c'], makeRng(7), 'b');
  expect(s.current.name).toBe('b');
  s.skip();
  expect(s.next).not.toBeNull();
  expect(s.next!.name).not.toBe('b');
});
