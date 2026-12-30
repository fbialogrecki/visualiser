export interface Rng {
  (): number; // [0, 1)
  range(a: number, b: number): number;
  int(a: number, b: number): number; // inclusive
  pick<T>(items: readonly T[]): T;
}

// mulberry32
export function makeRng(seed: number): Rng {
  let s = seed >>> 0;
  const f = (() => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }) as Rng;
  f.range = (a, b) => a + f() * (b - a);
  f.int = (a, b) => Math.floor(f.range(a, b + 1));
  f.pick = (items) => items[Math.floor(f() * items.length)]!;
  return f;
}
