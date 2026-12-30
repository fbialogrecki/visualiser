// Contracts between the lights module, the settings panel, main.ts and serve.ts.
import type * as THREE from 'three';
import type { Zone } from '../settings';

export const DMX_CHANNELS = 512;

/**
 * WebSocket /dmx, page -> server:
 * - text   `Config` as JSON: first message after connecting, and again whenever the target or the calm frame changes
 * - text   `Stop` as JSON: lights were switched off in the panel
 * - binary exactly 512 bytes: one DMX frame, about 25 per second, sent even when nothing changes
 *
 * The server forwards frames to the Art-Net node. After 3 s without a frame (tab hidden, page hung or closed) it sends
 * `calm` once per second until frames come back. After `Stop` it sends `dark` a few times and then nothing at all,
 * so another controller can take over the node. A newer page replaces an older one: the old socket is closed with
 * code REPLACED and that page must not reconnect.
 */
export interface Config {
  type: 'config';
  host: string; // private or loopback IPv4
  net: number; // 0..127
  subnet: number; // 0..15
  universe: number; // 0..15
  calm: number[]; // 512 values: resting colour, heads at the centre of their range
}
export interface Stop {
  type: 'stop';
  dark: number[]; // 512 values: everything dimmed out, heads stay where they are
}
export const REPLACED = 4000;

/** off: disabled in the panel; replaced: another tab took over */
export type Status = 'off' | 'connecting' | 'connected' | 'replaced';

export interface FrameInfo {
  dt: number; // real seconds since the last frame, NOT multiplied by ?speed
  scene: string; // name of the current scene
  progress: number; // 0..1 crossfade to the next scene, 0 when there is none
  inversion: number; // 0..1, already 0 when the white background is disabled
  a: THREE.Texture; // current scene (linear values when sampled)
  b: THREE.Texture; // next scene, or the same texture as `a`
  blend: number; // 0..1 mix from a to b
  /** 0..1: how much the scenes drive the lamps themselves, through `light`, instead of through the frame edges. */
  directed: number;
  /** Light the scenes send to a point around the picture, see layout.ts. */
  light(x: number, y: number): number;
}

export interface Lights {
  /** Once per rendered frame, after composer.render(). Leaves the renderer's render target as null. */
  update(f: FrameInfo): void;
  /** Light only this fixture (fixture id), or null to stop. Ends by itself after 30 s. */
  test(id: string | null): void;
  readonly testing: string | null;
  readonly status: Status;
  /** Live per-zone signal for the meters in the panel. level 0..1 is the raw coverage signal scaled for display. */
  readonly zones: Readonly<Record<Zone, { level: number; active: boolean }>>;
}
