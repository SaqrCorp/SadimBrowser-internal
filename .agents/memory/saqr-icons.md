---
name: saqr-icons
description: Every interface icon in Sadim is a Saqr Icons outline icon, fetched at a pinned commit; no other set, no emoji.
---

# Every interface icon is a Saqr Icons icon

**Rule.** Every icon Sadim adds or replaces comes from Saqr Icons (`SaqrCorp/icons.saqrtech.github.io`), outline
style, 24 grid, 1.75 stroke, square caps, coloured by the context (owner, 2026-12-10). No other icon set and no emoji
as icons. Icons mirror right to left only when they point a direction.

**Why.** One icon language across Saqr Tech's products, with tracked licences (CC BY 4.0, Lucide ISC, Feather MIT).

**How to apply.**

- Add an icon by name to `ICONS` in `scripts/sync-icons.mjs` (pinned commit, fails on a missing name) and commit the
  regenerated `theme/`; never hand-draw or hand-edit an icon.
- Sadim's own pages (new tab, search choice, settings and privacy, the Wasl panel, the catalogue) use only Saqr Icons.
- Firefox's own icons are replaced by file overlay in `theme/`, which must be checked on every rebase; the frame's
  toolbar is done, the rest is M2 (`docs/ROADMAP.md`).
- Details: `docs/ICON-LICENSES.md`, `docs/DEPENDENCIES.md`.
