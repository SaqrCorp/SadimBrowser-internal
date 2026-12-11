---
name: decisions-2026-12-11
description: The owner's decisions on the combined pull request (2026-12-11): folder icons for sidebar tab groups, tab motion, --line-strong, the Arc importer first, the blocker stays a design and then SShield built in, the benchmark figures, the feature ranking, the native Arabic review deferred.
---

# Owner decisions, 2026-12-11

**Rule.** These were open `[CONFIRM]` items until the owner decided them on 2026-12-11, when pull requests #13 to #30
were combined into one. Do not reopen them without a new owner decision.

- **Wasl.** The built-in add-on is the Wasl panel to keep; Firefox's chatbot entry stays beside it until Wasl's
  tab-handoff sign-in lands (follow-up on the Wasl side). See `assistant-is-wasl.md`.
- **Sidebar tab groups show the folder icon**, open or closed, in the group's colour (`tabs/tabs.css`), not a chevron.
- **Tab motion.** Horizontal tabs keep Firefox's 100 ms open and close; vertical tab rows stay instant
  (`docs/design/SYSTEM.md` section 10).
- **`--line-strong`** is `#6f7682` light and `#7d8390` dark (`theme/toolkit/themes/shared/sadim/tokens.css`), so
  control edges reach 3:1 on every surface.
- **The Arc importer comes first among the features** (`docs/ROADMAP.md`, rank 1; `arcimport/`).
- **The blocker stays a design** (`docs/design/protection.md`): uBlock Origin is not bundled and the address bar gets
  no shield. **Superseded later on 2026-12-11** by the next entry for the blocker itself; the two "no" parts stand.
- **SShield is built into Sadim** (owner, 2026-12-11, relayed by the parent session of the combined pull
  request): a content blocker inside the browser, not an add-on, on the adblock crate Firefox already vendors, with
  signed list bundles that update without an app update or restart, an emergency rule channel, a "SShield updates"
  feed, a section in the site panel and a Settings group (`docs/SHIELD.md`). Still no bundled uBlock Origin, no
  address-bar shield and no count badge. No lists ship until the owner makes the signing key.
- **DuckDuckGo is the second engine** (`search/nour.json`): the default for interface languages Nour does not serve,
  the first one-off button elsewhere, without Mozilla's partner code.
- **Horizontal tabs are preselected on first run** (`settings/firstrun.json`), matching `two-tab-layouts.md`; the
  bookmarks toolbar is never shown by default.
- **The new tab** is a photo hero with the clock and Nour's weather and no default tiles; see `new-tab-hero.md`.
- **Benchmark figures** (`docs/research/protection-benchmark.md`): data saved, a median of 232 KiB per blocked request,
  is verified; time saved stays UNVERIFIED (its IQR includes zero), so the design shows no time figure and the home
  page's privacy card shows the blocked count only (its 50 ms time line is removed).

- **The feature ranking** (`docs/ROADMAP.md`, Features) is accepted as recommended: rank 2, the quiet-by-default
  "what's on" list, in M2 with the privacy page; rank 4, tab sleep then a "Later" list, after #22's memory work and
  off by default; rank 5, workspaces on containers and tab groups, after the Arc importer; rank 6, Ask Wasl with
  paragraph citations, in M4; rank 7, offline translation, kept; rank 8, low-data mode, later; ranks 9 (full-text
  history), 10 (page watch) and 11 (focus timer), not for now. Rank 3, uBlock Origin at first run, is superseded by
  SShield, built into Sadim (above).
- **A native Arabic review is deferred.** The current Arabic stands. Every Arabic item marked `[CONFIRM]` for a native
  read stays marked, for a later review; it does not block the combined pull request.

**Why.** Each one closes a question the combined pull request would otherwise ship open.

**How to apply.** Cite this file when a change touches one of these. A change that reverses one needs the owner.
- **The name is exactly "SShield"** (owner, 2026-12-11, final, relayed by the parent session): capital S, capital S,
  then "hield", superseding "Sadim Shield", «درع سديم», "Protection" and the Arabic word for protection as the
  feature's name. Arabic pages use the same Latin word between Unicode isolates, with no Arabic translation
  (`-sshield-brand` in `components/sadimshield/locales/ar/shield.ftl`); the Arabic form is **[CONFIRM]** with the
  owner. The website address stays `/{lang}/shield/`. Code names (`SadimShield`, `sadim-shield`, `sadim.shield.*`)
  are unchanged.
- **Sadim warns about dangerous sites with its own list** (owner, 2026-12-11, relayed by the parent session): SShield
  ships a phishing list (Phishing.Database, MIT, cleaned against `shield/allowlist.txt`), and Firefox's deceptive-site
  page shows its warning. Google Safe Browsing stays optional, on top, once Google allows commercial use. The release
  rule of 2026-12-10, "no release without Sadim's own Safe Browsing key", becomes "no release without dangerous-site
  protection": `release.yml` runs `scripts/check-protection.mjs`. The `urlhaus` source stays as it is; a list hosted on
  abuse.ch, openphish.com or safebrowsing.googleapis.com is refused by its host (`docs/SHIELD.md` section 12,
  `docs/SECURITY.md` H1).
