---
name: Story cards and framed site icons
description: Top stories on a results page are picture cards in a row; a result's site icon is 18 px in a 30 px round hairline frame.
---

**Rule:** on the first page of All, top stories are up to three picture cards in a row (a 16:9 picture or the
outlet's icon in its place, the outlet, the headline in three lines at most, the time), one link per card, with no
box, border, shadow, button or carousel control; on a phone the row scrolls and snaps and nothing moves by itself.
A result's site icon is the site's own, 18 px in a 30 px round hairline frame with a white fill; a site with no icon
gets nothing, never a letter tile or a globe.

**Why:** the owner settled both on 2026-12-11 for PR #49, replacing his earlier choices of three plain story rows
and 16 px bare icons (`docs/design/RESULTS.md`, R3 and R7, "The owner's decisions").

**How to apply:** keep `story` and `stories` in `worker/src/page.ts` and the `.story*` and `.favicon` rules in
`worker/public/nour.css` as they are; `worker/test/index.test.ts` checks the story card's markup and the icon's
18 px size. Do not add arrows, dots or autoplay to the row. A paid result, if `SPONSORS` is ever on, must not wear
the same framed icon head as an ordinary result.
