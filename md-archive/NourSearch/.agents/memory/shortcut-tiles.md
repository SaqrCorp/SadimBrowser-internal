---
name: Shortcut tiles under the hero, kept in the browser
description: The home shows shortcut tiles by default (Most visited or My shortcuts, as Chrome's new tab); both lists live in localStorage and never leave the browser; the server only learns the mode.
---

**Rule:** the home draws shortcut tiles right under the hero by default: a 48 px circle with the site's icon and a
one-line name in a 112 px tile, Add shortcut last. Most visited (the default) counts sites opened from Nour in this
browser (`nour.visits`); My shortcuts is the reader's own list (`nour.tiles`, ten at most). Both are `localStorage`
only; the cookie carries just the mode (`t:y` in `nour_home`). Edit, Remove with a 10 second Undo, Delete, drag and
Shift with an arrow are in `worker/public/nour.js`; without script the curated sites show and Add opens Settings.

**Why:** the owner asked for shortcut tiles on 2026-12-11, reversing round 3's "nothing below the hero" for the tiles
alone; the shape follows Chrome's new tab (`docs/design/shortcuts/RESEARCH.md`; docs/DESIGN.md, "Shortcuts").

**How to apply:** never send either list to the server or count a visit there; do not count Nour's own pages. Keep
tile hover to a fill (no scale or lift). A site with no icon shows its first letter on the neutral circle, the one
lettermark Nour draws, `[CONFIRM]` with the owner; results still get no letter tile. Never a test or placeholder
site (RFC 2606 and 6761 names) as a default or a counted visit; two rows at most (a phone draws eight cells, so Add
never wraps alone); boards come from a clean profile with every change made through the page.
