---
name: No glowing dots; skeletons and transform-only motion
description: How the web app shows work in progress and loading, and which properties may animate.
---
Rule: no pulsing or glowing status dots and no `--gold-glow` halos (removed). Work in progress is an icon and words, a
`.shimmer`, `.pulse` (now a short line with a band sliding in the reading direction, beside words) or Wasl's own
state; a whole surface loading is a `Skeleton` (`components/Skeleton.tsx`, `styles/skeleton.css`) drawn in that
surface's layout classes so nothing jumps, shown after 180 ms, the real content fading in. Per frame only transform
and opacity animate: a layout change is FLIPped (`components/flip.ts` `useFlip`), a removed list row stays drawn
through its exit (`components/useLeavingRows.ts`) and the list, never the row, drops it; a sheet's scrim is its own
fixed layer that only fades, never a `100vmax` box-shadow.

Why (2026-12-07): the owner called the glowing dot design "AI slop" and asked for better loading and more, proper
animation (Material 3 motion, NN/g on skeletons, FLIP). The open items of PR #116's motion audit were reflows and
repaints every frame.

How to apply: a new loading state reuses `Skeleton`/`Bone`; a new status gets an icon and words; check a new
animation in DevTools' Performance panel for layout or paint per frame. Left for later: the document and workspace
panels still animate `margin-inline-end` (docs/UI_PRINCIPLES.md, "Seen and left for later").
