import { expect, test } from 'bun:test';
import { Link } from './link';
import { REPLACED } from './types';

test('link: config first, reconnects after a drop, gives up when replaced, stops cleanly', async () => {
  const got: string[] = [];
  let opened = 0;
  let socket: { close(code?: number): void; send(text: string): unknown } | undefined;
  const server = Bun.serve({
    port: 0,
    hostname: '127.0.0.1',
    fetch: (req, s) => (s.upgrade(req) ? undefined : new Response('', { status: 400 })),
    websocket: {
      open(ws) {
        opened++;
        socket = ws;
      },
      message: (_, m) => void got.push(typeof m === 'string' ? m : `frame ${m.length}`),
    },
  });
  const until = async (ok: () => boolean) => {
    for (let i = 0; i < 400 && !ok(); i++) await Bun.sleep(10);
    expect(ok()).toBe(true);
  };
  const before = globalThis.location;
  globalThis.location = { protocol: 'http:', host: `127.0.0.1:${server.port}` } as Location;
  try {
    const link = new Link();
    link.configure('one');
    link.start();
    link.frame(new Uint8Array(512)); // not open yet: dropped
    await until(() => link.status === 'connected');
    for (const [ok, status] of [[false, 'offNetwork'], [true, 'connected']] as const) {
      socket!.send(JSON.stringify({ type: 'network', ok }));
      await until(() => link.status === status);
    }
    link.start();
    link.frame(new Uint8Array(512));
    link.configure('one'); // unchanged: not sent again
    link.configure('two');
    await until(() => got.length === 3);
    expect(got).toEqual(['one', 'frame 512', 'two']);

    socket!.close();
    await until(() => link.status === 'connecting');
    await until(() => link.status === 'connected');
    await until(() => got.length === 4);
    expect([opened, got[3]]).toEqual([2, 'two']);

    socket!.close(REPLACED);
    await until(() => link.status === 'replaced');
    link.start();
    await Bun.sleep(2300);
    expect([opened, link.status]).toEqual([2, 'replaced']);

    link.stop([0]);
    link.start(); // lights switched off and on again
    await until(() => link.status === 'connected');
    link.stop([1, 2]);
    await until(() => got.length === 6);
    expect(JSON.parse(got[5]!)).toEqual({ type: 'stop', dark: [1, 2] });
    await Bun.sleep(2300);
    expect([opened, link.status]).toEqual([3, 'off']);

    // switched off while the connection is down: the Stop still arrives, without the panel showing a connection
    link.start();
    await until(() => link.status === 'connected');
    socket!.close();
    await until(() => link.status === 'connecting');
    link.stop([3]);
    expect(link.status).toBe('off');
    await until(() => got.at(-1) === '{"type":"stop","dark":[3]}');
    await Bun.sleep(2300);
    expect([opened, link.status]).toEqual([5, 'off']);
  } finally {
    globalThis.location = before;
    void server.stop(true);
  }
}, 20_000);
