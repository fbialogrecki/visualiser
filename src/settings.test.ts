import { expect, test } from 'bun:test';
import { channelsOf } from './lights/models';
import { defaults, isLocalIPv4, readdress, sanitize, widen } from './settings';

test('settings: the show starts with the red lighting preset', () => {
  expect(defaults().lights).toMatchObject({
    on: true, color: '#ff0000', brightness: 0.75, effect: 'dim', strength: 0.9,
    sensitivity: 0.7, gap: 3, movement: 0.8, pulse: 0.75, symmetry: false,
    wave: true, perScene: true, counter: true, breathing: true,
  });
});

test('settings: garbage falls back to the defaults', () => {
  for (const bad of [null, undefined, 5, 'x', [], {}]) expect(sanitize(bad)).toEqual(defaults());
});

test('settings: a round trip keeps everything', () => {
  const s = defaults();
  s.resolution = '1440';
  s.lights.on = false;
  s.fixtures[2]!.address = 100;
  expect(sanitize(JSON.parse(JSON.stringify(s)))).toEqual(s);
  expect(sanitize({ ...s, fixtures: [] }).fixtures).toEqual([]);
});

test('settings: one bad field does not lose the rest', () => {
  const s = JSON.parse(JSON.stringify(defaults()));
  s.colors.second = 'red';
  s.lights.host = '999.1.1.1';
  s.lights.brightness = null;
  s.lights.gap = 1e9;
  s.fixtures[0].address = 9999;
  s.fixtures[5].params.wheel = 'NaN';
  s.fixtures[1].mode = 'nope';
  s.fixtures[2].id = s.fixtures[1].id;
  s.fixtures[3].model = 'toString';
  const r = sanitize(s);
  const d = defaults();
  expect(r.colors.second).toBe(d.colors.second);
  expect(r.lights.host).toBe(d.lights.host);
  expect(r.lights.brightness).toBe(d.lights.brightness);
  expect(r.lights.gap).toBe(15);
  expect(r.fixtures.length).toBe(5); // only the unknown model is dropped
  expect(r.fixtures[0]!.address).toBe(512);
  expect(r.fixtures[4]!.params.wheel).toBe(d.fixtures[5]!.params.wheel!);
  expect(r.fixtures[1]!.mode).toBe('ARC.2');
  expect(new Set(r.fixtures.map((f) => f.id)).size).toBe(5);
});

test('settings: the default addresses do not overlap', () => {
  const used = defaults().fixtures.flatMap((f) => channelsOf(f).map((_, i) => f.address + i));
  expect(new Set(used).size).toBe(used.length);
});

test('settings: saved lamps move to the new addresses only from a complete old set, keeping their other values', () => {
  const saved = (list: Record<string, number>) => {
    const s = defaults();
    s.fixtures = Object.entries(list).map(([id, address]) => ({ ...s.fixtures.find((f) => f.id === id)!, address }));
    s.fixtures[0]!.params.wheel = 77;
    return s;
  };
  for (const old of [
    { 'pilot-l': 1, 'pilot-r': 16, 'par-l': 31, 'par-r': 35, quad: 39, revo: 43 },
    { 'pilot-l': 1, 'par-l': 2, quad: 3, revo: 4, 'par-r': 5, 'pilot-r': 6 },
  ]) {
    const s = saved(old);
    expect(readdress(s)).toBe(true);
    expect(s.fixtures.map((f) => [f.id, f.address])).toEqual(defaults().fixtures.map((f) => [f.id, f.address]));
    expect(s.fixtures[0]!.params.wheel).toBe(77);
    const own = saved({ ...old, quad: 100 });
    const copy = structuredClone(own);
    expect(readdress(own)).toBe(false);
    expect(own).toEqual(copy);
  }
});

test('settings: only heads with the old narrow range get the wider one', () => {
  const s = defaults();
  const [left, right] = [s.fixtures[0]!.params, s.fixtures[5]!.params];
  Object.assign(left, { panRange: 12, tiltRange: 10, panCenter: 90 });
  Object.assign(right, { panRange: 12, tiltRange: 7 }); // changed by hand
  expect(widen(s)).toBe(true);
  expect(left).toEqual({ ...defaults().fixtures[0]!.params, panCenter: 90 });
  expect([right.panRange, right.tiltRange]).toEqual([12, 7]);
  expect(widen(s)).toBe(false);
});

test('settings: only local addresses without leading zeros are accepted, as on the server', () => {
  for (const ok of ['192.168.4.1', '10.0.0.255', '172.16.0.1', '127.0.0.1', '169.254.1.1']) expect(isLocalIPv4(ok)).toBe(true);
  for (const bad of ['8.8.8.8', '192.168.004.001', '192.168.4', '192.168.4.1.', '192.168.4.256', '172.32.0.1', '', 'x'])
    expect(isLocalIPv4(bad)).toBe(false);
});
