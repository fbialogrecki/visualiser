// Serves the page and forwards its DMX frames (WebSocket /dmx) to the Art-Net node.
// `bun run start` serves dist/, `--dev` serves the sources with hot reload.
// Env: PORT (default 4600), ARTNET_PORT (default 6454, changed only by the test).
import { networkInterfaces } from 'node:os';
import { createForwarder, inNetwork, parseMessage } from './src/artnet';
import { DMX_CHANNELS, REPLACED, type Network } from './src/lights/types';

const dev = process.argv.includes('--dev');
const dist = import.meta.dir + '/dist/';
const artnetPort = Number(process.env.ARTNET_PORT || 6454);

let nextLog = 0;
/** At most one line per 10 s: a lost network fails on every packet, all night. */
function report(what: string, error: unknown) {
  if (performance.now() < nextLog) return;
  nextLog = performance.now() + 10_000;
  console.error(new Date().toLocaleTimeString('en-GB'), what, error);
}

let udp: Bun.udp.Socket<'buffer'> | undefined;
let nextOpen = 0;
async function openUdp() {
  if (performance.now() < nextOpen) return;
  nextOpen = performance.now() + 1000;
  try {
    udp = await Bun.udpSocket({
      // Bun 1.4.4 passes only the error, its types promise (socket, error).
      socket: { error: (...args: unknown[]) => report('Art-Net socket:', String(args.at(-1))) },
    });
  } catch (e) {
    report('Art-Net socket:', String(e));
  }
}

function send(packet: Uint8Array, host: string) {
  try {
    if (!udp || udp.closed) void openUdp(); // this packet is lost, the next one follows in a moment
    else udp.send(packet, artnetPort, host); // false = backpressure: the frame is dropped, never queued
  } catch (e) {
    report(`Art-Net send to ${host}:`, String(e)); // send() throws on OS errors such as "network unreachable"
  }
}

const forwarder = createForwarder(send, () => performance.now());
let client: Bun.ServerWebSocket<undefined> | undefined;

let node = ''; // address of the Art-Net node
let told: boolean | undefined; // what the page knows about the network
/** Tells the page when this computer enters or leaves the network of the node. */
function checkNetwork() {
  if (!client || !node) return;
  const ok = inNetwork(node, networkInterfaces());
  if (ok === told) return;
  told = ok;
  client.send(JSON.stringify({ type: 'network', ok } satisfies Network));
}

const server = Bun.serve({
  port: Number(process.env.PORT || 4600),
  hostname: '127.0.0.1',
  reusePort: false, // with development: false Bun turns it on, and a second server would silently share the port
  development: dev && { hmr: true },
  routes: dev ? { '/': (await import('./index.html')).default } : undefined,
  async fetch(req, server) {
    const path = new URL(req.url).pathname; // URL parsing already collapses ".." segments
    if (path === '/dmx') {
      // Browsers let any website open a WebSocket to localhost, so only our own page may pass.
      if (req.headers.get('origin') !== `http://${req.headers.get('host')}`) return new Response('Forbidden', { status: 403 });
      return server.upgrade(req) ? undefined : new Response('WebSocket only', { status: 426 });
    }
    const file = Bun.file(dist + (path === '/' ? 'index.html' : path.slice(1)));
    return !dev && (await file.exists()) ? new Response(file) : new Response('Not found', { status: 404 });
  },
  websocket: {
    maxPayloadLength: 4096, // the longest valid message is a Config of about 2.2 kB
    open(ws) {
      const old = client;
      client = ws;
      old?.close(REPLACED, 'replaced');
    },
    message(ws, data) {
      if (ws !== client) return; // late messages of a replaced page
      if (typeof data === 'string') {
        const m = parseMessage(data);
        if (m) {
          forwarder.message(m);
          if (m.type !== 'config') return;
          node = m.host;
          told = undefined;
          checkNetwork();
        } else report('Ignored an invalid /dmx message:', data.slice(0, 120));
      } else if (data.length === DMX_CHANNELS) forwarder.frame(data);
    },
    close(ws) {
      if (ws === client) client = undefined; // the forwarder goes on and falls back to the calm frame
    },
  },
});

// Registered after Bun.serve, so a busy port still ends the process with an error.
// Keeping the process alive is safe: the only state is the forwarder's few fields, each replaced as a whole, and every
// packet is built from scratch. A restart would lose the calm frame until the page reconnects.
process.on('uncaughtException', (e) => report('Uncaught:', e));
process.on('unhandledRejection', (e) => report('Unhandled rejection:', e));

await openUdp();
setInterval(forwarder.tick, 20);
setInterval(checkNetwork, 2000);
console.log(`Serving ${dev ? 'sources' : 'dist/'} at ${server.url}`);
