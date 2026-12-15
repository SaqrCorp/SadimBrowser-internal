---
name: decisions-2026-12-13
description: The owner's decisions on SaqrCorp/SadimBrowser#42 round 3 (2026-12-13): primary buttons in steel everywhere, the About window's version without "esr", Arabic About buttons without access key underlines, Retype in Arabic and English on by default.
---

# Owner decisions, 2026-12-13

**Rule.** Decided by the owner on 2026-12-13 after round 3 of SaqrCorp/SadimBrowser#42. Do not reopen them without a
new owner decision.

- **Primary buttons are steel everywhere.** `tokens.css` `--sadim-primary`: light `#3a5a7a` with white words (7.18:1),
  dark `#899caf` with `#14151b` words (6.45:1), hover and press 14% and 26% away from the page. The shared
  `--button-background-color-primary` uses it, so every screen follows; it was ink. Violet stays the accent for links,
  the chosen control and progress. Exceptions: the Wasl panel keeps Wasl's own buttons, and the deceptive-site page
  keeps white on red. Applied in #42, #41 and #45; `tests/identity` checks it.
- **The About window shows the version without "esr"**: `153.9.0.1`, a beta's `153.9.0.1b<n>`. Only the window drops
  it (`patches/0172`, `aboutDialog.js`); the build's display version keeps "esr" so it stays an ESR build
  (`scripts/sadim-version.py`).
- **Arabic About buttons without access key underlines are approved.** The keys still work (rule C).
- **Retype in Arabic and English is on by default** (`sadim.regional.layoutFix.enabled` true). It shows only when a
  text field holds text typed in the wrong layout. It stays in Settings, Languages, Regional, the one switch there that
  starts on; the other regional features stay off (`international-defaults.md`).

**Why.** Steel is the mark's second colour and reads as Sadim's without competing with the violet accent. "esr" is
Mozilla's release label, not part of Sadim's version. Retype adds nothing until it can help.
