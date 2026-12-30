// Owns scene order, durations, transitions and inversion. No Three.js in here.
import { config } from './config';
import type { Rng } from './rng';

export interface Slot {
  id: number; // unique per scene instance
  name: string;
  seed: number;
}

const smooth = (x: number) => x * x * (3 - 2 * x);

export class Scheduler {
  current: Slot;
  next: Slot | null = null; // non-null while a transition is running
  blend = 0; // eased 0..1 mix from current to next
  inversion = 0; // eased 0..1
  inverting = false;

  private ids = 0;
  private sceneLeft: number;
  private transT = 0;
  private transDur = 0;
  private invWait: number;
  private invT = 0;
  private invHold = 0;

  constructor(
    private names: readonly string[],
    private rng: Rng,
    start?: string,
    private cfg = config.schedule,
  ) {
    this.current = this.slot(start !== undefined && names.includes(start) ? start : rng.pick(names));
    this.sceneLeft = rng.range(cfg.sceneMin, cfg.sceneMax);
    this.invWait = rng.range(cfg.invWaitMin, cfg.invWaitMax);
  }

  private slot(name: string): Slot {
    return { id: this.ids++, name, seed: this.rng.int(0, 0x7fffffff) };
  }

  /** Start a normal crossfade now (no-op if one is already running). */
  skip() {
    if (this.next) return;
    this.next = this.slot(this.rng.pick(this.names.filter((n) => n !== this.current.name)));
    this.transT = 0;
    this.transDur = this.rng.range(this.cfg.transMin, this.cfg.transMax);
  }

  /** Manual switch (arrow keys): short crossfade to the next/previous scene in list order. */
  step(dir: 1 | -1) {
    if (this.next) this.finish(); // a running transition completes at once
    const n = this.names.length;
    this.next = this.slot(this.names[(this.names.indexOf(this.current.name) + dir + n) % n]!);
    this.transT = 0;
    this.transDur = this.cfg.jump;
  }

  private finish() {
    this.current = this.next!;
    this.next = null;
    this.blend = 0;
    this.sceneLeft = this.rng.range(this.cfg.sceneMin, this.cfg.sceneMax);
  }

  update(dt: number) {
    const c = this.cfg;
    if (this.next) {
      this.transT += dt;
      const p = Math.min(1, this.transT / this.transDur);
      this.blend = smooth(p);
      if (p >= 1) this.finish();
    } else if ((this.sceneLeft -= dt) <= 0) {
      this.skip();
    }

    if (!this.inverting) {
      // an inversion due during a transition waits for it to end
      if ((this.invWait -= dt) <= 0 && !this.next) {
        this.inverting = true;
        this.invT = 0;
        this.invHold = this.rng.range(c.invHoldMin, c.invHoldMax);
      }
    } else {
      this.invT += dt;
      const total = 2 * c.invRamp + this.invHold;
      const p = Math.max(0, Math.min(1, Math.min(this.invT, total - this.invT) / c.invRamp));
      // mostly linear with a little easing: peak slope 1.125, so a 4 s ramp never changes faster than a 3.5 s linear one
      this.inversion = 0.75 * p + 0.25 * smooth(p);
      if (this.invT >= total) {
        this.inverting = false;
        this.inversion = 0;
        this.invWait = this.rng.range(c.invWaitMin, c.invWaitMax);
      }
    }
  }
}
