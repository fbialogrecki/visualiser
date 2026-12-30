import { expect, test } from 'bun:test';
import { channelsOf } from './lights/models';
import { defaults, isLocalIPv4, sanitize } from './settings';

test('settings: garbage falls back to the defaults', () => {
  for (const bad of [null, undefined, 5, 'x', [], {}]) expect(sanitize(bad)).toEqual(defaults());
});

test('settings: a round trip keeps everything', () => {
  const s = defaults();
  s.lights.on = true;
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
  s.fixtures[1].params.wheel = 'NaN';
  s.fixtures[2].mode = 'nope';
  s.fixtures[3].id = s.fixtures[2].id;
  s.fixtures[4].model = 'toString';
  const r = sanitize(s);
  const d = defaults();
  expect(r.colors.second).toBe(d.colors.second);
  expect(r.lights.host).toBe(d.lights.host);
  expect(r.lights.brightness).toBe(d.lights.brightness);
  expect(r.lights.gap).toBe(15);
  expect(r.fixtures.length).toBe(5); // only the unknown model is dropped
  expect(r.fixtures[0]!.address).toBe(512);
  expect(r.fixtures[1]!.params.wheel).toBe(d.fixtures[1]!.params.wheel!);
  expect(r.fixtures[2]!.mode).toBe('ARC.2');
  expect(new Set(r.fixtures.map((f) => f.id)).size).toBe(5);
});

test('settings: the default addresses do not overlap', () => {
  const used = defaults().fixtures.flatMap((f) => channelsOf(f).map((_, i) => f.address + i));
  expect(new Set(used).size).toBe(used.length);
});

test('settings: only local addresses without leading zeros are accepted, as on the server', () => {
  for (const ok of ['192.168.4.1', '10.0.0.255', '172.16.0.1', '127.0.0.1', '169.254.1.1']) expect(isLocalIPv4(ok)).toBe(true);
  for (const bad of ['8.8.8.8', '192.168.004.001', '192.168.4', '192.168.4.1.', '192.168.4.256', '172.32.0.1', '', 'x'])
    expect(isLocalIPv4(bad)).toBe(false);
});
