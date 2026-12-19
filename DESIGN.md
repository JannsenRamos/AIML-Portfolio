# Design

A calm, colourless frame that hands all of its colour to four numbered project covers, like a box set. The frame never competes with the work. Direction contract: `.impeccable/surfaces/src-pages-index-astro.md`.

## Frame tokens (`src/styles/global.css`)

| Token | Value | Use |
|---|---|---|
| `paper` | `#fafaf9` | page ground |
| `ink` | `#121212` | text, primary buttons, contact band, selection |
| `muted` | `#5f5f5c` | secondary text (AA on paper) |
| `line` | `#e4e4e0` | hairlines, ghost-button borders |
| `card` | `#ffffff` | tags, ghost buttons |

No frame accent colour. Focus rings use `currentColor` so they read on every cover.

## Type

- **Geist Variable** for everything: display (tracking -0.025em, leading 1.0), headings, body.
- **Geist Mono Variable** only for numbers, code and measurements: cover numbers, metrics, emblem labels, tags.
- Hero h1 4.75rem desktop / 2.75rem mobile, max 15ch. Section titles 2.25rem. Body 15–18px, measure ≤ 70ch.

## Project worlds (cover data in each `src/content/projects/*.md` → `cover`)

| No. | Project | bg | fg | accent | muted | Emblem |
|---|---|---|---|---|---|---|
| 01 | ArcSync | `#0e1512` | `#ecf3ee` | `#4cc76a` | `#a9bcae` | `diff`: + express, − postgres, + mongodb |
| 02 | ClearScore | `#f2b705` | `#14213d` | `#14213d` | `#3f4558` | `calibration`: real held-out bins, raw vs calibrated |
| 03 | LARF | `#0a3a9e` | `#f6f4ea` | `#fcd116` | `#c3cdea` | `section`: a large §, "Employment Ordinance · s.8" |
| 04 | SAVE Engine | `#e8efe4` | `#1d2a1f` | `#a31d1d` | `#4d5a4f` | `ledger`: 3,711 / 4,615 / 16,413 |

Rules:
- A world appears in three places only: the home cover, the case-study header band, and the "Next project" strip. The rest of each case study stays in the frame.
- The accent marks the headline result. Emblem labels carry only real project values.
- The covers are passed as CSS variables (`--bg --fg --accent --muted`), never hard-coded in components.

## Components

- **Cover** (`src/components/Cover.astro`): portrait, radius 22px, min-height 34rem. Number and notes (Live, Team) in mono at the top, emblem in the middle, then name, headline line (2-line slot so names align), sub-line, Watch demo (solid fg pill) and Case study. The whole cover links to the case study; the demo button sits above the link.
- **Emblem** (`src/components/Emblem.astro`): 240×240 SVG, labels 13–15px mono.
- **DemoPlayer** (`src/components/DemoPlayer.astro`): one native modal `<dialog>` per page. `data-demo`, `data-demo-poster` and `data-demo-title` on any element open it. Esc, Close or a backdrop click closes it, stops the video and returns focus.
- **Buttons**: `btn-primary` (ink pill), `btn-ghost` (white pill, hairline). On covers and bands: `cover-btn` / `band-btn` built from the world's variables.
- **Contact**: the page's close, an ink band with paper text.

## Motion

One authored moment: the four covers are dealt in on load (staggered 80ms, slight tilt, expo ease-out). The player fades and rises in. Hover: covers lift 6px, emblems scale 1.03. All of it is off under `prefers-reduced-motion`.

## Video

Serve H.264 `.mp4` only. Edge fails to decode the VP9 `.webm` files (2026-12-19).
