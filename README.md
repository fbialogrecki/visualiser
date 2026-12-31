<div align="center">

# Visualiser

**Slow, abstract 3D visuals for the screen behind a DJ, with stage lamps that follow the picture.**

[![License: AGPL v3](https://img.shields.io/badge/license-AGPL--3.0-blue.svg)](LICENSE)
![Runtime: Bun](https://img.shields.io/badge/runtime-Bun-fbf0df.svg)
![Graphics: three.js](https://img.shields.io/badge/graphics-three.js-black.svg)
![Lights: Art-Net](https://img.shields.io/badge/lights-Art--Net-red.svg)

<img src="screenshots/scenes/shockwave.png" alt="Shockwave: rings of white blocks spreading from the centre of a black screen" width="800">

</div>

Open it in a browser, go fullscreen and leave it running all night. Scenes change by themselves with long crossfades, and
everything works offline. It does not listen to the music: the picture sets the pace, and the lamps can follow it.

**🇵🇱 Instrukcja na imprezę po polsku: [IMPREZA.md](IMPREZA.md)**

## Features

- **Endless show.** Each scene lasts 2 to 4 minutes, then fades into the next one over 15 to 25 seconds.
- **Your colours.** Pick the main colour and two accents, and how often the accents appear. Now and then the picture
  inverts to black on white, which you can turn off.
- **Stage lamps over Art-Net.** Lamps rest in one colour and dim or flash when a coloured shape reaches an edge of the
  picture. In Radar and Shockwave the light travels from lamp to lamp together with the beam or the wave.
- **Made to run unattended.** It keeps the screen awake, recovers from a lost graphics context, replaces a scene that
  fails, and restarts the server if it dies.
- **Settings panel.** Move the mouse and click the gear. The panel is in Polish.

## Scenes

| | | |
|:---:|:---:|:---:|
| <img src="screenshots/scenes/spheres.png" alt="Spheres" width="270"><br>`spheres` | <img src="screenshots/scenes/columns.png" alt="Columns" width="270"><br>`columns` | <img src="screenshots/scenes/bars.png" alt="Bars" width="270"><br>`bars` |
| <img src="screenshots/scenes/stripes.png" alt="Stripes" width="270"><br>`stripes` | <img src="screenshots/scenes/lattice.png" alt="Lattice" width="270"><br>`lattice` | <img src="screenshots/scenes/wave.png" alt="Wave" width="270"><br>`wave` |
| <img src="screenshots/scenes/tunnel.png" alt="Tunnel" width="270"><br>`tunnel` | <img src="screenshots/scenes/arcs.png" alt="Arcs" width="270"><br>`arcs` | <img src="screenshots/scenes/tiles.png" alt="Tiles" width="270"><br>`tiles` |
| <img src="screenshots/scenes/weave.png" alt="Weave" width="270"><br>`weave` | <img src="screenshots/scenes/radar.png" alt="Radar" width="270"><br>`radar` | <img src="screenshots/scenes/shockwave.png" alt="Shockwave" width="270"><br>`shockwave` |

## Quick start

You need [Bun](https://bun.sh) and a Chromium-based browser. The built page is already in `dist/`, so there is nothing to
install or build:

```bash
git clone https://github.com/fbialogrecki/visualiser.git
cd visualiser
bun run start
```

Open <http://127.0.0.1:4600> and press `F` for fullscreen.

**Windows:** double-click `windows.bat`. It starts the server and opens the picture fullscreen in Chrome, or in Edge if
there is no Chrome.

**Linux, for a whole evening:** run `bun run party` in one terminal and `bun run show` in another. The first restarts the
server if it dies, the second opens Chromium in kiosk mode with its own profile.

Settings are stored in the browser per address, so always use the same browser and address.

## Keys

| Key | Action |
|---|---|
| `F` | Toggle fullscreen |
| `Esc` | Leave fullscreen (not in the kiosk opened by `show`, use `Alt+F4` there) |
| `N` | Fade to the next scene now |
| `→` / `←` | Switch quickly to the next / previous scene |

## Stage lamps

The page sends its light levels to the local server, which passes them on as Art-Net to a DMX node in your network. In the
panel, enter the IP address of the node and the DMX address of each lamp, then switch lamp control on.

| Supported lamp | Modes |
|---|---|
| PR Lighting Pilot 250 | 15, 14 or 12 channels |
| Expolite TourLED 50 XCR | ARC.2, AR1.D, AR2.D, AR2.S |
| ADJ Quad Phase HP | 4 channels |
| American DJ Revo 4 | 4 channels |

Run only one lighting controller at a time, because two will overwrite each other. The visuals work just as well without
any lamps.

## Development

```bash
bun install         # once
bun run dev         # sources with hot reload, http://127.0.0.1:4600
bun test            # all tests; add --timeout 60000 on a slower computer
bun run typecheck
bun run build       # static build to dist/
```

`PORT=4601 bun run start` changes the port.

### Debug URL parameters

- `?speed=20` multiplies the clock
- `?scene=stripes` starts with that scene (`spheres`, `columns`, `bars`, `stripes`, `lattice`, `wave`, `tunnel`, `arcs`,
  `tiles`, `weave`, `radar`, `shockwave`, `modular`, `silk`, `drift`, `puzzle`, `velvet`, `infinity`)
- `?seed=42` fixes the random seed

`window.__viz` in the console exposes `renderer`, `sched` and the live scenes (e.g. `__viz.renderer.info.memory`).

### Layout

- `src/config.ts` tunables that are not in the settings panel: durations, inversion timing, accent odds, anti-aliasing
- `src/settings.ts` user settings: defaults, validation, storage
- `src/panel.ts` the settings panel
- `src/lights/` lamps: `edges.ts` measures the picture on the GPU, `engine.ts` turns that into effects, `pack.ts` into DMX
  channels, `link.ts` sends them to the server; `looks.ts` holds the lamp look per scene, `layout.ts` where the lamps hang, `types.ts` the protocol
- `serve.ts`, `src/artnet.ts` web server and Art-Net output
- `src/scheduler.ts` scene order, durations, crossfades, inversion (no Three.js)
- `src/scenes/` scene implementations. Silk and Velvet share `fabric.ts`. `common.ts` holds the shared interface and helpers
- `src/main.ts` renderer, crossfade pipeline, keys, wake lock, fallbacks for faults

### Adding a scene

Create `src/scenes/mything.ts` with a class extending `BaseScene` (implement `build(rng)` and `animate(t, dt)`),
then add one entry to the list in `src/scenes/index.ts`. The tests cover every registered scene.
Optionally give it a lamp look in `src/lights/looks.ts`. A scene can also drive the lamps itself: implement `light(x, y)`,
as `radar` and `shockwave` do. It returns how much light reaches a point around the picture right now.

### Adding a lamp model

Add an entry to `src/lights/models.ts`: one role per DMX channel for each mode. A new kind of channel also needs a line in
`pack()` in `src/lights/pack.ts`.

## License

Copyright © 2026 Filip Bialogrecki

[GNU Affero General Public License v3.0 or later](LICENSE). In short:

- You can use, change and share Visualiser for free, also at paid events.
- If you distribute it, or software built on it, you must release that software under the same licence, with its source code.
- The same applies if you change it and let people use it over a network.

This is only a summary, the [LICENSE](LICENSE) file is what counts. The built page includes [three.js](https://threejs.org)
under the [MIT licence](THIRD_PARTY_LICENSES.txt).
