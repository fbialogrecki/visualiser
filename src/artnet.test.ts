import { afterAll, expect, test } from 'bun:test';
import { artDmx, createForwarder, inNetwork, parseMessage } from './artnet';
import type { Config, Stop } from './lights/types';

const fill = (n: number) => new Array<number>(512).fill(n);
const config: Config = { type: 'config', host: '127.0.0.1', net: 1, subnet: 2, universe: 3, calm: fill(7) };
const stop: Stop = { type: 'stop', dark: fill(9) };

test('inNetwork: only a network that contains the node counts', () => {
  const on = (address: string, netmask: string) => ({ 'Wi-Fi': [{ address, netmask, family: 'IPv4' } as any], gone: undefined });
  expect(inNetwork('192.168.4.1', on('192.168.4.101', '255.255.255.0'))).toBe(true);
  expect(inNetwork('192.168.4.1', on('10.81.42.165', '255.255.0.0'))).toBe(false);
  expect(inNetwork('192.168.4.1', on('192.168.5.101', '255.255.255.0'))).toBe(false);
  expect(inNetwork('192.168.4.1', on('192.168.5.101', '255.255.0.0'))).toBe(true);
  expect(inNetwork('192.168.4.1', {})).toBe(false);
});

test('ArtDmx packet bytes', () => {
  const frame = Uint8Array.from({ length: 512 }, (_, i) => i & 255);
  const p = artDmx(frame, { net: 0x7f, subnet: 0xa, universe: 0xb });
  expect(p.length).toBe(530);
  // prettier-ignore
  expect([...p.slice(0, 18)]).toEqual([
    0x41, 0x72, 0x74, 0x2d, 0x4e, 0x65, 0x74, 0, // "Art-Net\0"
    0x00, 0x50, 0, 14, 0, 0, 0xab, 0x7f, 0x02, 0x00,
  ]);
  expect(p.slice(18)).toEqual(frame);
});

test('parseMessage accepts only valid messages for local hosts', () => {
  const parse = (over: object) => parseMessage(JSON.stringify({ ...config, ...over }));
  expect(parse({})).toEqual(config);
  expect(parseMessage(JSON.stringify(stop))).toEqual(stop);
  for (const host of ['10.0.0.1', '172.16.0.1', '172.31.9.9', '192.168.4.1', '127.0.0.1', '169.254.1.1'])
    expect(parse({ host })).not.toBeNull();
  for (const host of ['8.8.8.8', '172.15.0.1', '172.32.0.1', '192.169.0.1', '255.255.255.255', '10.0.0', '10.0.0.256', '010.0.0.1', '10.0.0.1 ', 'localhost', '::1', '', 10, null])
    expect(parse({ host })).toBeNull();
  for (const over of [
    { net: 128 }, { net: -1 }, { net: 1.5 }, { net: '1' }, { subnet: 16 }, { universe: 16 }, { universe: null },
    { calm: fill(0).slice(1) }, { calm: fill(256) }, { calm: fill(-1) }, { calm: fill(0.5) }, { calm: 'x' }, { type: 'x' },
  ])
    expect(parse(over)).toBeNull();
  for (const text of ['', '{', 'null', '1', '[]', '{"type":"stop"}']) expect(parseMessage(text)).toBeNull();
});

/** Runs the forwarder on a fake clock and records the first channel of every packet with its time. */
function setup() {
  let t = 0;
  const log: [number, number][] = [];
  const f = createForwarder((p) => void log.push([t, p[18]!]), () => t);
  const run = (ms: number) => {
    for (const end = t + ms; t < end; ) {
      t += 10;
      f.tick();
    }
    return log.splice(0);
  };
  return { f, run, frame: (n: number) => f.frame(new Uint8Array(fill(n))) };
}

test('only the newest frame goes out, once', () => {
  const { f, run, frame } = setup();
  frame(1);
  expect(run(5000)).toEqual([]); // no target yet
  f.message(config);
  frame(2);
  frame(3);
  expect(run(1000)).toEqual([[5010, 3]]);
});

test('calm frame after 3 s of silence, once per second, until frames return', () => {
  const { f, run, frame } = setup();
  f.message(config);
  frame(1);
  expect(run(5500)).toEqual([[10, 1], [3000, 7], [4000, 7], [5000, 7]]);
  frame(2);
  expect(run(3000)).toEqual([[5510, 2], [8500, 7]]);
  f.message({ ...config, calm: fill(8) });
  expect(run(1000)).toEqual([[9500, 8]]);
});

test('calm frame also when a page connects but never sends a frame', () => {
  const { f, run } = setup();
  f.message(config);
  expect(run(3500)).toEqual([[3000, 7]]);
});

test('stop: dark a few times, then silence until the next frame', () => {
  const { f, run, frame } = setup();
  f.message(config);
  frame(1); // still pending when the lights go off, must not come after the dark frames
  f.message(stop);
  expect(run(10_000)).toEqual([[10, 9], [110, 9], [210, 9], [310, 9], [410, 9]]);
  f.message({ ...config, calm: fill(8) });
  expect(run(10_000)).toEqual([]);
  frame(2);
  expect(run(3500)).toEqual([[20_010, 2], [23_000, 8]]);
});

test('a throwing send does not stop the forwarder', () => {
  let t = 0;
  let calls = 0;
  const f = createForwarder(() => {
    calls++;
    throw new Error('EACCES');
  }, () => t);
  f.message(config);
  for (t = 3000; t <= 5000; t += 1000) expect(() => f.tick()).toThrow('EACCES');
  expect(calls).toBe(3);
});

// ---- the real server ----

const cleanup: (() => void)[] = [];
afterAll(() => cleanup.forEach((f) => f()));

const until = async <T>(get: () => T | undefined, ms = 5000): Promise<T> => {
  for (const end = Date.now() + ms; Date.now() < end; await Bun.sleep(5)) {
    const v = get();
    if (v !== undefined) return v;
  }
  throw new Error('timeout');
};

test('server: frame to packet, newest page wins, foreign origin rejected', async () => {
  const packets: Uint8Array[] = [];
  const listen = (port: number) =>
    Bun.udpSocket({ hostname: '127.0.0.1', port, socket: { data: (_, d) => void packets.push(new Uint8Array(d)) } });
  let node = await listen(0);
  const { port } = node;
  cleanup.push(() => node.close());
  const proc = Bun.spawn(['bun', 'serve.ts'], {
    cwd: import.meta.dir + '/..',
    env: { ...process.env, PORT: '0', ARTNET_PORT: String(port) },
    stdout: 'pipe',
  });
  cleanup.push(() => proc.kill());
  const { value } = await proc.stdout.getReader().read();
  const origin = new TextDecoder().decode(value).match(/http:\/\/127\.0\.0\.1:\d+/)![0];

  const busy = Bun.spawn(['bun', 'serve.ts'], {
    cwd: import.meta.dir + '/..',
    env: { ...process.env, PORT: new URL(origin).port },
    stdout: 'ignore',
    stderr: 'pipe',
  });
  cleanup.push(() => busy.kill());
  expect(await busy.exited).not.toBe(0);
  expect(await new Response(busy.stderr).text()).toContain('EADDRINUSE');

  const connect = async () => {
    const ws = new WebSocket(origin.replace('http', 'ws') + '/dmx', { headers: { Origin: origin } } as any);
    const closed = new Promise<number>((r) => (ws.onclose = (e) => r(e.code)));
    await new Promise((r) => (ws.onopen = r));
    ws.send(JSON.stringify(config));
    return { ws, closed };
  };
  const received = (n: number) => until(() => packets.find((p) => p[18] === n));

  const first = await connect();
  first.ws.send(new Uint8Array(511).fill(5)); // wrong size, ignored
  first.ws.send(new Uint8Array(512).fill(1));
  expect(await received(1)).toEqual(artDmx(fill(1), config));
  expect(packets.some((p) => p[18] === 5)).toBe(false);

  const second = await connect();
  expect(await first.closed).toBe(4000);
  second.ws.send(new Uint8Array(512).fill(2));
  await received(2);

  for (const headers of [new Headers({ Origin: 'http://evil.example' }), new Headers()])
    expect((await fetch(origin + '/dmx', { headers })).status).toBe(403);
  expect((await fetch(origin + '/dmx', { headers: { Origin: origin } })).status).toBe(426);

  // The node loses power and comes back: refused packets must not end the output.
  node.close();
  for (let i = 0; i < 20; i++, await Bun.sleep(25)) second.ws.send(new Uint8Array(512).fill(3));
  node = await listen(port);
  second.ws.send(new Uint8Array(512).fill(4));
  await received(4);

  second.ws.close();
  await received(7); // the calm frame, after the page is gone
}, 15_000);
