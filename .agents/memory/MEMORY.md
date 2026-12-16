# Memory index

Durable product and UX decisions that are easy to regress. One line each:
`- [Decision title](decision-file.md): one-line summary of the invariant to preserve.`
See SAQR_AGENT_INSTRUCTIONS.md §7.1 for the file format.

- [Sadim is a Firefox fork on Gecko](engine-gecko-fork.md): Gecko, not Chromium or Tauri (2026-12-10); an add-ons store; Mozilla's security releases ship before features; small patch set; signing stays on.
- [Every interface icon is a Saqr Icons icon](saqr-icons.md): Saqr Icons outline at a pinned commit (2026-12-10); no other set, no emoji; mirror only directional icons.
- [The assistant panel is Wasl](assistant-is-wasl.md): named Wasl, with the Wasl mark from SaqrCorp/Wasl (2026-12-10); the built-in add-on, plus Firefox's chatbot entry until Wasl's tab-handoff sign-in lands (2026-12-11); never draw a new one; the Zaki mark is not used in Sadim.
- [Mistakes we won't make](mistakes-we-wont-make.md): no unasked AI, crypto, default ads, default-browser grabs, pre-ticked extras or silent removals; ad blockers keep working; data survives updates; regional features off by default (2026-12-11).
- [Defaults are international](international-defaults.md): international defaults everywhere (2026-12-11); Hijri, prayer times, Ramadan mode, Arabic-Indic digits, Franco-Arabic help, Arabic news and regional tiles are optional and off; the UI language follows the system.
- [Sadim's updates are signed with Sadim's keys only](update-signing.md): update files on Sadim's GitHub Releases and Sadim's certificates on every channel (2026-12-10, 2026-12-11); private keys never in the repository or a pull request build; no fallback key; roll back with the next build number, never an older version.
- [Sadim's ads: one signed, contextual sponsored shortcut](sponsored-content.md): country and language only (2026-12-10); nothing about the reader sent; labelled «إعلان»; at most one; never on sensitive topics; Mozilla's ads off.
- [Two tab layouts](two-tab-layouts.md): the Arc-style sidebar on glass by default (owner, 2026-12-16), tabs above the address bar one switch away; both stay (2026-12-11), checked in both.
- [Owner decisions, 2026-12-11](decisions-2026-12-11.md): folder icons for sidebar groups; horizontal tabs 100 ms, vertical rows instant; `--line-strong` #6f7682 / #7d8390; Arc importer first; the blocker a design only (no bundled uBO, no shield), then SShield built in the same day (`docs/SHIELD.md`); data saved 232 KiB verified, time saved UNVERIFIED.
- [The new tab is focused](new-tab-hero.md): the picture of the day, one search box, the clock and Nour weather, nothing else by default, every surface glass, customise behind one button (owner, 2026-12-16); no default or pinned tiles; weather is one request to Nour's `/api/v1/here`, only while visible, never in private or Tor windows (2026-12-11).
- [No Saqr Tech colour in Sadim](no-saqr-colours.md): colours from Sadim's own mark, steel `#3a5a7a` and violet `#6c4f98` (2026-12-11); no gold or Saqr ink; only the Wasl panel and Wasl's chatbot entry keep Wasl's colours; `tests/identity/` enforces it.
- [Every build runs on GitHub-hosted runners](github-runners.md): `ubuntu-24.04` for every job, no Blacksmith label or action (owner, 2026-12-11); disk freed, 16 GB swap, peak memory recorded; the 10 GB Actions cache sizes sccache; PGO and LTO release-only.
- [Product sites: one outcome headline, the task first](site-headline.md): one fixed outcome headline that never lists products or rotates; the download first with a real picture; no waitlist, specs or counts above the fold; action headings; other products in the footer only; fills; a language menu; about four phone screens (owner, 2026-12-16).
