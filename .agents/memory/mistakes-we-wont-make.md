---
name: mistakes-we-wont-make
description: The mistakes other browsers and search engines made that users hated, and the Sadim rule that avoids each one.
---

# Mistakes we won't make

**Rule.** Sadim does not repeat the mistakes users hated most in 2025 and 2026 (research of 2026-12-11; evidence
and the full tables are in `docs/RESEARCH.md` sections 11 and 12). Items marked **new** have no file enforcing them
yet; this file is where they are recorded. Regional features show only in MENA, each with an off switch (owner,
2026-12-18; `regional-by-os-region.md`).

International:

1. No AI that users did not ask for. Wasl reads a page only after Attach, and Mozilla's AI stays blocked
   (`settings/prefs.js`).
2. **New:** no crypto, wallet, token or rewards scheme.
3. Nothing sponsored on by default. Anything sponsored is labelled and one click from gone (`settings/prefs.js`,
   `sponsored-content.md` once #24 lands).
4. Never change the default browser without a click, and ask at most twice.
5. Nothing is ticked in advance, and every extra Sadim adds can be turned off in Settings.
6. Full ad blockers keep working: stay on Gecko (`engine-gecko-fork.md`).
7. No telemetry. **New:** any future terms of use claim no licence over what users browse or type.
8. **New:** a changed default or a removed feature is named in the release notes, with a way back for one ESR.
9. Tabs and sign-ins survive updates and crashes; uninstalling keeps the profile.
10. No speed or memory regression over 5% against the ESR base (`tests/bench/bench.py`).
11. Open source with a standard Firefox profile, so users can always leave with their data.
12. **New:** sync, when it comes, is opt-in and encrypted on the device.

Regional:

13. Arabic is written natively and is never partial, and directional icons mirror.
14. Arabic is set in IBM Plex Sans Arabic, a step larger than Latin text.
15. Regional features such as Hijri dates and prayer times show only in MENA, by the system's regional format or
    the Region choice in Settings, never the IP address, and each has an off switch; there only the Hijri date and
    Franco-Arabic help start on (owner, 2026-12-18, replacing "off by default" of 2026-12-11).

**Why.** Each item has a measured backlash behind it. Examples: Firefox's AI features (16,354 and 14,046 points on
r/technology), Brave's crypto and add-ons, Edge resetting the default browser, Chrome removing Manifest V2, Zen
losing tabs on update, and Arc shutting down.

**How to apply.** Before adding a feature, default or sponsor slot, check it against this list. Changing an item
needs an owner decision and an update to `docs/RESEARCH.md` section 12. Recommendations for Nour are in
`docs/RESEARCH.md` 12.2 and belong to `SaqrCorp/NourSearch`.
