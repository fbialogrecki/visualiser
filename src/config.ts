// Every tunable that is not in the settings panel (src/settings.ts) lives here. Times are in seconds unless noted.
export const config = {
  palette: {
    bg: '#000000',
    invBg: '#c9d6d8', // background at inversion = 1
    invShape: '#0a0d0f', // white/black shapes at inversion = 1
  },
  // which colour a scene uses for its accent shapes -> weight at the default frequency; none = only default-colour shapes
  accents: { second: 0.6, none: 0.3, third: 0.1 },
  schedule: {
    sceneMin: 120,
    sceneMax: 240,
    transMin: 15,
    transMax: 25,
    invWaitMin: 300,
    invWaitMax: 600,
    invRamp: 4,
    invHoldMin: 8,
    invHoldMax: 15,
    jump: 1.5, // crossfade length for manual arrow-key switching
  },
  vignette: 0.15, // 0 = off; darkening factor at the frame corners
  invFogReach: 2.5, // fog distances are multiplied by up to this at inversion = 1, so shapes stay near-black/red
  // Internal render resolution cap; native below it. 2560*1440 is sharper on big screens but measured ~35 FPS
  // during transitions on an Intel Iris Xe.
  maxPixels: 1920 * 1080,
  msaa: 4, // anti-aliasing samples on the per-scene render targets (0, 2, 4, 8); lower it if a weak GPU drops frames
  maxDt: 0.1, // frame delta clamp
  cursorHideMs: 3000,
};
