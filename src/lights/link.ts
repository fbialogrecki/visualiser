// WebSocket client to serve.ts. One socket and at most one reconnect timer at any time.
import { REPLACED, type Network, type Status, type Stop } from './types';

const RETRY_MS = 2000;
const MAX_BUFFERED = 4096; // about 8 frames: the server is stalled, so drop frames instead of queueing them

export class Link {
  status: Status = 'off';
  private ws: WebSocket | null = null;
  private timer: ReturnType<typeof setTimeout> | undefined;
  private config = '';
  private goodbye = ''; // a Stop that could not be sent yet

  start() {
    if (this.status !== 'off') return;
    this.drop();
    this.goodbye = '';
    this.connect();
  }

  stop(dark: number[]) {
    const json = JSON.stringify({ type: 'stop', dark } satisfies Stop);
    this.status = 'off';
    const sent = this.ws?.readyState === WebSocket.OPEN;
    if (sent) this.ws!.send(json);
    this.drop();
    if (!sent) {
      // Connection down, or another tab took over: the server may still be lighting the lamps, so keep trying.
      this.goodbye = json;
      this.connect();
    }
  }

  private drop() {
    clearTimeout(this.timer);
    const ws = this.ws;
    this.ws = null; // first, so that its onclose does not reconnect
    ws?.close();
  }

  /** Sent now if it changed, and first after every connect. */
  configure(json: string) {
    if (json === this.config) return;
    this.config = json;
    if (this.ws?.readyState === WebSocket.OPEN) this.ws.send(json);
  }

  frame(data: Uint8Array<ArrayBuffer>) {
    const ws = this.ws;
    if (ws?.readyState === WebSocket.OPEN && ws.bufferedAmount <= MAX_BUFFERED) ws.send(data);
  }

  private connect = () => {
    if (!this.goodbye) this.status = 'connecting';
    const ws = new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/dmx`);
    this.ws = ws;
    ws.onopen = () => {
      if (this.ws !== ws) return;
      if (this.goodbye) {
        ws.send(this.config); // a restarted server does not know the address yet
        ws.send(this.goodbye);
        this.goodbye = '';
        return this.drop();
      }
      this.status = 'connected';
      ws.send(this.config);
    };
    ws.onmessage = (e) => {
      if (this.ws !== ws || this.goodbye) return;
      this.status = (JSON.parse(e.data) as Network).ok ? 'connected' : 'offNetwork';
    };
    ws.onclose = (e) => {
      if (this.ws !== ws) return; // stopped on purpose
      this.ws = null;
      if (e.code === REPLACED) this.status = 'replaced';
      else {
        if (!this.goodbye) this.status = 'connecting';
        this.timer = setTimeout(this.connect, RETRY_MS);
      }
    };
  };
}
