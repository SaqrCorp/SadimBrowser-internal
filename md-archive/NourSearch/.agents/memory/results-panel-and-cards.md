---
name: Results panel after the first result, phone cards and city cards
description: Below 64rem the Wikipedia panel follows the first result, in the source as on screen; phone results are hairline cards; a city's time and weather cards stay in the panel; from 64rem the panel is one hairline card.
---

**Rule:** below 64rem the results page shows the first result, then the panel, then the other results, and the
page's source has the same order (`.flow-top`, `aside.side`, `.flow-rest` inside `main.with-panel`; `PANEL_AFTER` in
`worker/src/page.ts`). From 64rem one grid puts the panel in the side column across two rows; no `order` property
moves it. Below 46rem each result is a card with a hairline, `--radius-lg`, no fill or shadow. A city named by the
query keeps the home's time card (and, with `INSTANT_WEATHER` on, its weather card) in the panel. These are the only
cards on the results page, with one more since 2026-12-12: from 64rem the panel in the side column is one card with a
hairline and `--radius-xl`, no fill or shadow (the owner's ask for a livelier results page; `docs/research/INTERFACE.md`,
I17). Below 64rem the panel has no card.

**Why:** the owner settled them on 2026-12-11 for PR #49 after round 10 had put the panel above the results on a
phone, which moved the first result to y 603 to 787 of 844 on the 13 captured states with a panel. After the first
result it is at y 256 to 430 (`docs/design/RESULTS.md`, R12, R15, R16 and "The owner's decisions").

**How to apply:** do not move the panel above the results on any width, and do not reorder it with `order`: a screen
reader and the keyboard must meet it where it is seen. Keep `.with-panel`, `.flow-top`, `.flow-rest` and the narrow
`.result` card rule in `worker/public/nour.css`; `worker/test/index.test.ts` checks the order ("puts the panel after
the first result"). Do not add other cards, fills or shadows to the results page; `docs/DESIGN.md` "Not allowed"
names these, and the wide panel's card, as the exceptions.
