---
name: Drawings run inline in the preview frame, on a budget
description: How ```canvas and animated SVG blocks are drawn in answers, and the limits that keep a chat smooth.
---
Rule: a finished ```canvas (or ```animation) block, and an ```svg that moves, run in place in the answer in the
`/preview/` frame (sandboxed-previews.md), never in the page. Frames are made near the view and let go far from it;
at most three play at once (`RUNNING_CAP` in `drawingScheduler.ts`), none in a hidden tab, and motion starts paused
under `prefers-reduced-motion`. The frame only plays when the parent says so. Everything the frame sends is read
through `frameMessage` (known types, short text, Blobs of the asked type under a cap). The canvas runtime is written
on one line before the model's script, so error lines are the model's lines. The prompt names ```canvas only through
`CANVAS_NOTE` (a drawing request, with the workspace) and one line in `WORKSPACE_SECTION`, never the always-on
formats list.

Design rule (2026-12-08, after "no AI slop"): the frame is the card. No header bar, no coloured stripes, tinted boxes,
pills or icon rows; controls float in the bottom end corner (Play or Pause and one More menu) and show on hover,
focus, touch or pause; the title is a muted caption under the frame; an error is quiet text in the frame. Drawings
use the theme's colours only (`drawingEnv`), checked against Amie, Sunsama and Notion screenshots.

Why (2026-12-08): answers can hold several animations; running each without limits would burn battery and CPU in a
long chat. The always-on prompt has about 20 tokens of headroom under `TURN_LIMITS.tokens` in `run.test.ts`, so the
canvas helpers live in a per-request note.

How to apply: a new drawing kind runs through the same frame, `useDrawingFrame` and the scheduler. Keep the helper
names in `CANVAS_NOTE` and `drawingRuntime.ts` in step (canvasNote.test.ts checks the note). A drawing over
`DRAWING_LIMITS.codeChars`, or on the desktop, stays code.
