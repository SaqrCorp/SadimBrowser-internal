---
name: decisions-2026-12-18
description: The owner's decisions of 2026-12-18 on how Sadim updates: partial MARs on beta and release with the complete MAR as fallback; the menu button's update dot and restart row as soon as an update has downloaded; the menu button is three lines labelled Menu; the update log opens once after every update to a higher version.
---

# Owner decisions, 2026-12-18

**Rule.**

- **Partial updates** (owner: "make download the new changes properly and merge like real browsers not
  redownloading from scratch the 100MBs"). Beta and release offer a partial MAR made from the release the channel
  offered before, first, and the complete MAR second; Firefox takes the complete one when the partial does not fit
  the install. Dev stays complete only. Partials are signed and verified like every MAR (`update-signing.md`).
- **The update dot at once** (owner: "there is no update tag behind the sadim menu"). `app.update.badgeWaitTime` is
  0, so the menu button shows its dot as soon as an update has downloaded, and the menu's first row reads "Restart to
  update Sadim" («أعِد التشغيل لتحديث سديم»). The 8 day restart prompt (`app.update.promptWaitTime` 691200) stays. The
  dot, the row and the prompt's icon are `--sadim-accent`, not Firefox's green; the icon is Saqr Icons'
  `circle-arrow-up`.
- **The menu button is three lines** (owner: "why sadim menu is just sadim logo?"): Saqr Icons' `menu`, labelled
  "Menu" and "Open menu" («القائمة», «افتح القائمة»), not Sadim's mark. With a dot, the top line stops short of it on
  the dot's side, mirrored in Arabic.
- **The update log after every update** (owner: "it also does not open whats new page after restart after update").
  The first start after an update to a higher Sadim version on beta or release opens that version's update log once,
  in its own tab beside the restored session. A rebuild of the same version, a downgrade, and dev and test builds open
  nothing. This replaces rule 16 of `docs/RELEASE_ENGINEERING.md` section 6 (feature releases only, never after a
  security point release) and `openURL` in the update files.

**Why.** On beta 153.9.0.1b3 every update downloaded the whole browser (97,287,681 bytes on Linux, where the b2 to b3
partial is 8,648,215), nothing on the menu said an update was waiting (Mozilla's release timing, which Sadim used,
waits 4 days for the dot), the menu button was Sadim's mark, and no page opened after the restart: Firefox opens a
post-update page, `openURL` included, only when Gecko's version changes (`needHomepageOverride` in
`BrowserContentHandler.sys.mjs`), and every Sadim release on ESR 153.9.0 keeps Gecko 153.9.0. The research, with
sources and captures of Zen and Brave, is SadimBrowser's `docs/research/2026-12-18-updates-partial-badge-whatsnew.md`.

**How to apply.** Built in SaqrCorp/SadimBrowser #130, not ported here yet: the `partials` and `stage-partials` jobs
of `release.yml`, `scripts/make-partial-mar.sh`, `scripts/make-update-xml.py partials` and `add-partial`,
`components/sadimupdate` with `patches/0032`, `startup.homepage_override_url` in `settings/prefs.js`, the l10n
overlays of `appmenu.ftl` and `appMenuNotifications.ftl`, and the menu button rules in `browser.css`. Decide the
update log from Sadim's own version (`Services.appinfo.version` against `lastAppVersion`), never Gecko's. Record a
partial only when it was made from the channel's previous release.
