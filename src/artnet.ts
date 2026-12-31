// Art-Net output without any I/O, so the timing can be tested. The WebSocket contract is in lights/types.ts.
import { isIPv4 } from 'node:net';
import type { NetworkInterfaceInfo } from 'node:os';
import { DMX_CHANNELS, type Config, type Stop } from './lights/types';

const HEADER = 18;
const SILENCE_MS = 3000;
const CALM_MS = 1000;
const DARK_MS = 100;
const DARK_REPEATS = 5; // UDP over Wi-Fi may lose a packet

export function artDmx(frame: ArrayLike<number>, to: Pick<Config, 'net' | 'subnet' | 'universe'>): Uint8Array {
  const packet = new Uint8Array(HEADER + DMX_CHANNELS);
  packet.set(new TextEncoder().encode('Art-Net\0'));
  // Sequence (byte 12) stays 0 = disabled: after a restart a counter would make new packets look like old ones.
  packet.set([0x00, 0x50, 0, 14, 0, 0, (to.subnet << 4) | to.universe, to.net, DMX_CHANNELS >> 8, DMX_CHANNELS & 255], 8);
  packet.set(frame, HEADER);
  return packet;
}

const int = (v: unknown, max: number) => Number.isInteger(v) && (v as number) >= 0 && (v as number) <= max;
const bytes = (v: unknown) => Array.isArray(v) && v.length === DMX_CHANNELS && v.every((n) => int(n, 255));

function isLocal(host: unknown): boolean {
  if (typeof host !== 'string' || !isIPv4(host)) return false;
  const [a, b] = host.split('.').map(Number) as [number, number];
  return (
    a === 10 || a === 127 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 169 && b === 254)
  );
}

const bits = (ip: string) => ip.split('.').reduce((n, part) => ((n << 8) | Number(part)) >>> 0, 0);

/** Whether one of this computer's networks contains the node. Art-Net over UDP gives no answer that would tell. */
export function inNetwork(host: string, interfaces: Record<string, NetworkInterfaceInfo[] | undefined>): boolean {
  return Object.values(interfaces).some((list) =>
    list?.some((i) => i.family === 'IPv4' && ((bits(i.address) ^ bits(host)) & bits(i.netmask)) === 0),
  );
}

export function parseMessage(text: string): Config | Stop | null {
  let m: any;
  try {
    m = JSON.parse(text);
  } catch {
    return null;
  }
  if (m?.type === 'stop') return bytes(m.dark) ? m : null;
  const ok =
    m?.type === 'config' && isLocal(m.host) && int(m.net, 127) && int(m.subnet, 15) && int(m.universe, 15) && bytes(m.calm);
  return ok ? m : null;
}

/** Decides what goes out and when. Call `tick` from one steady timer; it sends at most one packet per call. */
export function createForwarder(send: (packet: Uint8Array, host: string) => void, now: () => number) {
  let config: Config | undefined;
  let pending: Uint8Array | undefined; // only the newest frame, so a burst after a stall collapses into one packet
  let stopped: Stop | undefined;
  let darkLeft = 0;
  let due: number | undefined; // when the next calm or dark packet goes out

  return {
    message(m: Config | Stop) {
      if (m.type === 'stop') {
        stopped = m;
        pending = undefined;
        darkLeft = DARK_REPEATS;
        due = now();
      } else {
        // Also starts the watchdog, for a page that connects but never draws. After Stop only a frame ends the silence.
        config = m;
        due ??= now() + SILENCE_MS;
      }
    },
    frame(data: Uint8Array) {
      pending = data;
      stopped = undefined;
      due = now() + SILENCE_MS;
    },
    tick() {
      if (!config) return;
      let data: ArrayLike<number>;
      if (pending) {
        data = pending;
        pending = undefined;
      } else if (now() < due!) {
        return;
      } else if (stopped) {
        data = stopped.dark;
        due = --darkLeft > 0 ? now() + DARK_MS : Infinity;
      } else {
        data = config.calm;
        due = now() + CALM_MS;
      }
      send(artDmx(data, config), config.host);
    },
  };
}
