# Visualiser

Slow, abstract 3D background visuals for a TV behind a DJ. Runs forever in a browser, fully offline. It can also drive
stage lamps over Art-Net: they rest in one colour and dim or flash when a coloured shape reaches an edge of the picture.
Instructions for the party, in Polish: [IMPREZA.md](IMPREZA.md).

## Commands

```bash
bun install      # once
bun run dev      # sources with hot reload, http://127.0.0.1:4600
bun run build    # static build to dist/
bun run start    # serve dist/ on the same address (PORT=4601 bun run start to change the port)
bun run party    # like start, but restarts the server if it ever dies; run build first
bun run show     # open it fullscreen in Chromium, with its own profile (and settings)
bun test         # all tests
```

Open the URL in Chromium and press `F` for fullscreen. Settings are stored per address, so always use the same one.
On Windows run `windows.bat` instead of `party` and `show`; it needs Bun and the built `dist/`, not `bun install`.

## Keys

Moving the mouse shows a gear in the corner that opens the settings.

- `F` toggle fullscreen, `Esc` leave it (also in the window opened by `windows.bat`, but not in the kiosk of `show`)
- `N` crossfade to the next scene now
- `→` / `←` switch to the next / previous scene in list order (1.5 s crossfade, for testing)

## Debug URL parameters

- `?speed=20` multiplies the clock
- `?scene=stripes` starts with that scene (`spheres`, `columns`, `bars`, `stripes`, `lattice`, `wave`, `tunnel`, `arcs`,
  `tiles`, `weave`, `radar`, `shockwave`)
- `?seed=42` fixes the random seed

`window.__viz` in the console exposes `renderer`, `sched` and the live scenes (e.g. `__viz.renderer.info.memory`).

## Layout

- `src/config.ts` tunables that are not in the settings panel: durations, inversion timing, accent odds, anti-aliasing
- `src/settings.ts` user settings: defaults, validation, storage
- `src/panel.ts` the settings panel
- `src/lights/` lamps: `edges.ts` measures the picture on the GPU, `engine.ts` turns that into effects, `pack.ts` into DMX
  channels, `link.ts` sends them to the server; `looks.ts` holds the lamp look per scene, `layout.ts` where the lamps hang, `types.ts` the protocol
- `serve.ts`, `src/artnet.ts` web server and Art-Net output
- `src/scheduler.ts` scene order, durations, crossfades, inversion (no Three.js)
- `src/scenes/` one file per scene; `common.ts` holds the shared interface and helpers
- `src/main.ts` renderer, crossfade pipeline, keys, wake lock, fallbacks for faults

## Adding a scene

Create `src/scenes/mything.ts` with a class extending `BaseScene` (implement `build(rng)` and `animate(t, dt)`),
then add one entry to the list in `src/scenes/index.ts`. The tests cover every registered scene.
Optionally give it a lamp look in `src/lights/looks.ts`. A scene can also drive the lamps itself: implement `light(x, y)`,
as `radar` and `shockwave` do. It returns how much light reaches a point around the picture right now.

## Adding a lamp model

Add an entry to `src/lights/models.ts`: one role per DMX channel for each mode. A new kind of channel also needs a line in
`pack()` in `src/lights/pack.ts`.
