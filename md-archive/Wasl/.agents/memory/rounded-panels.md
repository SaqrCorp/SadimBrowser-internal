---
name: Rounded panels on a frame ground
description: The sidebar, chat, side panels and Settings are rounded cards with concentric radii; what keeps them clean.
---
Rule:
- The frame (`.app`) is `--bg-frame` with `--panel-gap` padding and gap; the sidebar, the chat, the artifact and
  document panels and Settings' panes are panels with `--panel-radius` (24 px), and cards inside them use
  `--panel-radius-inner` (16 px). Inner = outer - gap (24 - 8 = 16), so the corners stay concentric. Change
  them together.
- A rounded scroller keeps its scrollbar off the corners with a transparent `border-block` of `--panel-gap`
  (`.sidebar__list`, `.document__scroll`, `.artifact__code`, `.settings__panel`); `.chat` clips with
  `overflow: clip` and `.home` keeps a transparent end border.
- On a narrow screen or a phone on its side (the `DRAWER` media) the chat is full-bleed: no radius, no gap,
  `.app` on `--bg`. The drawer rounds only its inline-end corners.
- Tokens and logical properties only; open and close keyframes of the side panels include the gap so they do
  not jump.

Why (2026-12-07): the owner asked for nested rounded panels like Claude and Gemini, using the existing radius
scale.

How to apply: a new panel takes `--panel-radius` and sits in the frame's gap; anything rounded inside it takes
`--panel-radius-inner`; a scroller in it gets the transparent border-block.
