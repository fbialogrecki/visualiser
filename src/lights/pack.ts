// Turns the state of one fixture into DMX channels. No Three.js, no DOM.
import type { Fixture } from '../settings';
import { channelsOf } from './models';

/** What one fixture should show. */
export interface Output {
  level: number; // 0..1
  white: number; // 0..1, extra white during a flash
  highlight?: number; // 0..1, crossfade from the base colour to pure white
  lit: boolean; // for fixtures without a dimmer
  pan: number; // 0..255, fractions go to the fine channel
  tilt: number;
  fast?: boolean; // the head goes there as fast as it can, also without fine channels
  rotation: number;
  pattern: number;
}

export const clamp = (x: number, min: number, max: number) => Math.min(max, Math.max(min, x));
/** NaN becomes 0. */
export const clamp01 = (x: number) => (x > 0 ? Math.min(1, x) : 0);
const byte = (x: number) => (x > 0 ? Math.min(255, Math.round(x)) : 0);
export const param = (f: Fixture, key: string, def: number) => {
  const v = f.params[key];
  return Number.isFinite(v) ? v! : def;
};

// Both colour channels use the same 15 LED combinations in the same order, 17 DMX steps apart.
const BANDS = ['R', 'G', 'B', 'W', 'RG', 'RB', 'RW', 'GB', 'GW', 'BW', 'RGB', 'RGW', 'RBW', 'GBW', 'RGBW'];
const QUAD_FIRST = 8; // middle of 0-16
const REVO_FIRST = 9; // middle of 0-17
const REVO_PATTERNS = [10, 31, 53, 76, 98, 119, 140, 161, 183, 204, 225, 245]; // band middles
const FLASH_WHITE = 0.3; // share of the white LED a full flash adds on RGBW pars; more would wash out the hue
const FLASH_BAND = 0.25; // fixtures without a dimmer show "base + white" while the flash is above this

export class BaseColor {
  r = 0;
  g = 0;
  b = 0;
  band = 0;
  flashBand = 0;
  private hex = '';

  set(hex: string) {
    if (hex === this.hex) return;
    this.hex = hex;
    const n = parseInt(hex.slice(1), 16) || 0;
    // LEDs are driven linearly, so an sRGB colour has to be linearised to look like the one in the panel
    this.r = ((n >> 16) / 255) ** 2.2;
    this.g = (((n >> 8) & 255) / 255) ** 2.2;
    this.b = ((n & 255) / 255) ** 2.2;
    const max = this.max || 1;
    let best = Infinity;
    BANDS.forEach((name, i) => {
      const w = name.includes('W') ? 1 : 0;
      const c = [...'RGB'].map((k) => w + (name.includes(k) ? 1 : 0));
      const top = Math.max(...c);
      const d = Math.hypot(this.r / max - c[0]! / top, this.g / max - c[1]! / top, this.b / max - c[2]! / top);
      if (d < best) {
        best = d;
        this.band = i;
      }
    });
    const name = BANDS[this.band]!;
    this.flashBand = name.includes('W') ? this.band : BANDS.indexOf(name + 'W');
  }

  get max() {
    return Math.max(this.r, this.g, this.b);
  }
}

/** 5..7 held for 5 s resets the Pilot 250. */
const wheel = (f: Fixture) => {
  const v = byte(param(f, 'wheel', 0));
  return v >= 5 && v <= 7 ? 4 : v;
};

export function pack(out: Uint8Array, f: Fixture, o: Output, c: BaseColor) {
  const roles = channelsOf(f) ?? [];
  const scale = 255 * (roles.includes('dim') ? 1 : clamp01(o.level));
  const fine = roles.includes('panFine');
  const white = o.highlight ?? 0;
  const band = white > 0.5 ? 3 : o.white > FLASH_BAND ? c.flashBand : c.band;
  const rgb = scale * (1 - white);
  const neutral = roles.includes('w') ? 0 : scale * white;
  const coarse = (x: number) => (fine ? Math.floor(clamp(x, 0, 255)) : byte(x));
  for (let i = 0; i < roles.length; i++) {
    let v = 0;
    switch (roles[i]!) {
      case 'zero': break;
      case 'open': v = 255; break;
      case 'dim': v = 255 * o.level; break;
      case 'r': v = c.r * rgb + neutral; break;
      case 'g': v = c.g * rgb + neutral; break;
      case 'b': v = c.b * rgb + neutral; break;
      case 'w': v = o.white * FLASH_WHITE * 255 * (1 - white) + white * scale; break;
      case 'wheel': v = wheel(f); break;
      case 'pan': v = coarse(o.pan); break;
      case 'tilt': v = coarse(o.tilt); break;
      case 'panFine': v = Math.floor((clamp(o.pan, 0, 255) % 1) * 256); break;
      case 'tiltFine': v = Math.floor((clamp(o.tilt, 0, 255) % 1) * 256); break;
      case 'focus': v = param(f, 'focus', 128); break;
      case 'speed': v = fine || o.fast ? param(f, 'speed', 0) : 120; break; // without fine channels the head itself has to smooth the coarse steps
      case 'quadColor': v = QUAD_FIRST + 17 * band; break;
      case 'quadRotation': v = Math.min(245, o.rotation); break; // 250+ is sound mode
      case 'quadShutter': v = o.lit ? 255 : 0; break;
      case 'revoOn': v = o.lit ? 50 : 0; break;
      case 'revoPattern': v = REVO_PATTERNS[clamp(Math.round(o.pattern), 1, 12) - 1] ?? 0; break;
      case 'revoColor': v = REVO_FIRST + 17 * band; break;
    }
    out[f.address - 1 + i] = byte(v); // a typed array ignores writes outside 0..511
  }
}

/** Call after packing all fixtures: overlapping addresses must not reset a Pilot or switch its lamp or a strobe. */
export function guard(out: Uint8Array, fixtures: readonly Fixture[]) {
  for (const role of ['wheel', 'zero'] as const)
    for (const f of fixtures) {
      const roles = channelsOf(f) ?? [];
      for (let i = 0; i < roles.length; i++) if (roles[i] === role) out[f.address - 1 + i] = role === 'zero' ? 0 : wheel(f);
    }
}
