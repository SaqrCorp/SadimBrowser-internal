# Sadim: how real browsers are built and how they look

Date: 2026-12-10. Research only: nothing here is shipped code. This folder is the study the owner asked for before
the next build work ("research first how the actual real examples are developed and work and their visual
appearances and UX"). Every build pull request after it cites the section it follows.

Internal research names other products; public copy and Sadim's interface never do (`SAQR_AGENT_INSTRUCTIONS.md`
section 1.5 and 1.6). Every claim cites a page that was opened, a package that was unpacked, a source file, or a
capture taken here; **UNVERIFIED** marks the rest. Screenshots were taken on 2026-12-10 on Linux, in a virtual display
with software rendering, so motion and GPU effects are not visible in them.

## Files

| File | What it covers |
| --- | --- |
| [firefox-engineering.md](firefox-engineering.md) | How Mozilla builds, packages (NSIS, MSIX, APT, Flatpak, Snap), signs (Authenticode, MAR, GPG), updates (update.xml, Balrog rules, staged rollout, rollback by build ID) and releases Firefox and ESR, with the Firefox 153.9.0 source lines |
| [firefox-forks.md](firefox-forks.md) | Zen, Floorp, LibreWolf, Waterfox, Tor Browser and Mullvad Browser: rebase method, patch-set size, updater and keys, locked defaults, how fast each shipped Mozilla's 2026-12-08 security release, and their UI in English and Arabic |
| [chromium-browsers.md](chromium-browsers.md) | Chrome, Edge, Brave, Opera and Vivaldi: install and update, privacy defaults, vertical tabs, sidebars, assistant panels, new tab, settings, first run, offline state, and how each mirrors in Arabic |
| [apple-and-sidebar-browsers.md](apple-and-sidebar-browsers.md) | Safari, Arc, Dia and Orion; Apple's design philosophy as 23 checkable rules mapped to Saqr Tech's own look; which icons flip in Arabic |
| [behaviour.md](behaviour.md) | Firefox ESR 153, Firefox 162, Chrome, Brave, Edge and Vivaldi tested by hand, with Safari and Arc from their guides: address bar, new tab, tabs, menus, settings, prompts, sessions, first run, shortcuts; what Sadim does today and what it should do |
| [content-and-ranking.md](content-and-ranking.md) | How Firefox and Chrome rank address bar results and new tab tiles, where tile icons come from, what a fresh profile fetches, Nour as the search engine, the Wasl panel, and a curated empty state |
| [usable-browser-checklist.md](usable-browser-checklist.md) | 67 checks a Sadim build must pass before it is called usable, each tied to the research |
| [ai-page-actions.md](ai-page-actions.md) | Brave Leo, Edge Copilot, Opera AI and Firefox ESR's chatbot tested by hand: where the page and selection actions live, what each sends, whether the user confirms, and the labels in English and Arabic; Sadim's Wasl page actions beside them |
| [home-page.md](home-page.md) | The new tab as a home page: what Edge, Brave and Opera show and fetch on a fresh profile, the decisions for Sadim's blocks, the network each block uses, prayer time accuracy against official timetables, and the page's paint time against stock ESR |
| [performance-sources.md](performance-sources.md) | Sources for making Sadim lighter on old machines: Firefox's tools and prefs with their ESR 153 defaults, other browsers, outside benchmarks, user reports, the method, seven candidates |
| [browser-ux-feedback.md](browser-ux-feedback.md) | Users' praise and complaints about other browsers' chrome and about Arabic and right to left, with links, checked against `docs/design/IDENTITY.md` |
| [img/](../GALLERY.md) (`docs/research/img/` in the gallery zip) | 267 captures. The first 40 are named `<product>-<view>-<en or ar>-2026-12-10.png`; the hands-on set adds the scheme: `<product>-<view>-<en or ar>-<light or dark>-2026-12-10.png`, where `firefox-esr` is ESR 153.9.0 and `firefox` is Firefox 162.0. The 118 WebP files dated 2026-12-11 are Edge 158, Brave 1.101 and Opera 142 one feature at a time (new tab and customise panel, layouts, sidebar, tab groups, workspaces, split view, shields, screenshot, PDF, reader, AI, VPN) for `docs/RESEARCH.md` section 14 |

`docs/RESEARCH.md` (AI browsers, the Firefox fork decision, stores, Android, the feature matrix) stays the overview;
this folder goes deeper on engineering, UI and UX. Feature parity with Edge, Brave and Opera, in an international and
a regional track, is `docs/RESEARCH.md` section 14; the screens side by side are
[../design/compare/](../design/compare/README.md).

## Ten findings that change the plan

1. **The update host is compiled in.** `build/moz.build:95` hard-codes `aus5.mozilla.org`; no configure option
   changes it, and setting it with `policies.json` makes Settings say the browser is managed by an organisation.
   Sadim patches the line ([firefox-engineering.md](firefox-engineering.md) section 4).
2. **A channel named `dev` would reject Sadim's own updates.** The updater picks its built-in MAR certificates by
   channel name, and any name other than release, esr, beta or nightly gets Mozilla's test keys
   (`toolkit/mozapps/update/updater/moz.build:67`). Sadim patches that file so every channel trusts Sadim's keys.
3. **Rollback is the old code with a newer build ID.** The client and the updater refuse a lower version but accept
   the same version with a newer build ID. Staged rollout is a per-check dice roll that "Check for updates" bypasses;
   a free Worker can copy it ([firefox-engineering.md](firefox-engineering.md) 7.4).
4. **A per-user install needs one pref for background updates.** Without the maintenance service,
   `app.update.background.allowUpdatesForUnelevatedInstallations` must be true (`firefox.js:197`).
5. **sccache is allowed because Sadim has no PGO on Windows.** Mozilla forbids sccache with PGO; Sadim's Windows
   build has neither PGO nor LTO, so it can cache release builds too.
6. **Forks that ship fast keep a branch per ESR point release.** Tor and Mullvad shipped Mozilla's 2026-12-08 security
   release the same day; Zen took two days and Waterfox had not shipped by 2026-12-10
   ([firefox-forks.md](firefox-forks.md) summary table). Zen's weekly workflow checks that every patch still applies
   and opens a pull request for a person to merge.
7. **Two forks weakened update or add-on checks.** Floorp's shipped build accepts any MAR channel and no MAR signing
   step was found (UNVERIFIED but likely); Zen, LibreWolf and Waterfox switch off the build rule that add-ons must be
   signed. Sadim keeps both checks.
8. **Assistant panels read the page by default elsewhere.** Brave's Leo attaches the current page when it opens and
   Opera AI's page access is on ([chromium-browsers.md](chromium-browsers.md) section 7). Sadim's attach-only rule is
   the opposite and stays.
9. **Arabic is weak across the field.** Chrome, Edge, Brave and Safari mirror their whole window. Vivaldi does not
   mirror and translates under a fifth of its strings; Opera has no Arabic interface; Zen and Floorp leave their own
   strings in English, and Floorp breaks dates and punctuation direction. No browser ships its own Arabic interface
   font. Bundling IBM Plex Sans Arabic and writing every string natively is where Sadim can lead.
10. **Novelty costs users.** Arc's own numbers: 5.52% of daily users used more than one Space; 0.4% used calendar
    previews; the CEO called it a "novelty tax". Apple reverted Safari 15's compact tab bar in 15.1 after testers
    lost controls that moved and resized. Sadim adds no new concept a user must learn, and controls keep their place
    and size in every state ([apple-and-sidebar-browsers.md](apple-and-sidebar-browsers.md) rule R9).

## Behaviour, tested by hand

The owner asked that Sadim's interface, behaviour and logic match real browsers. [behaviour.md](behaviour.md) puts
each daily action side by side across browsers, and its rule is: keep Firefox's tested behaviour, change the look, and
change behaviour only where the research shows a better convention. Most rows end in "keep": Firefox and Chrome
already agree on where a new tab opens, which tab gets focus on close, what Escape does in the address bar, and what
the menus hold. The changes it proposes are few:

- No trending searches in an empty address bar; Nour as the engine `[CONFIRM]`
  ([content-and-ranking.md](content-and-ranking.md) sections 2 and 4).
- A curated new tab list in both languages with bundled icons, so no tile is a letter or a host name, and no hidden
  page loads for a screenshot (same file, section 3).
- No rows or cards for Mozilla services Sadim turns off, in menus and Settings.
- Restore the previous session on start `[CONFIRM]`, and ask about the default browser at most twice `[CONFIRM]`.
- Cut the region lookup and system add-on update calls `[CONFIRM]` (same file, section 5).

## Settings

Every preference lives in Settings, and Settings opens from one control: the main menu, as in Firefox and Chrome
([behaviour.md](behaviour.md) sections 6 and 7). Language, theme, search engine and appearance are Settings rows,
never controls on the new tab or the toolbar. The leaders differ here: Chrome puts mode and colour on its new tab
("Customize Chrome") and Firefox puts a wallpaper button there; Safari takes appearance from the system and keeps
ten panes. Sadim follows Safari's restraint with Firefox's sections:

| Setting | Where it lives in Sadim | Default |
| --- | --- | --- |
| Interface language | Languages | The system's (`intl.locale.requested` empty) |
| Light or dark | Appearance | The system's |
| Browser theme and colours | Appearance | Saqr Tech's tokens (`theme/toolkit/themes/shared/sadim/tokens.css`) |
| Fonts, size and zoom | Accessibility, linked from Appearance | Firefox's; IBM Plex Sans Arabic for Arabic |
| Search engine and suggestions | Search | Nour `[CONFIRM]`; suggestions on |
| Tab layout (vertical or horizontal) | Tabs and browsing | Vertical |
| New tab tiles and wallpaper | Home and startup | The curated list; no wallpaper |
| Startup | Home and startup | Restore the previous session `[CONFIRM]` |

The new tab's pencil button, which opens Firefox's customize panel (wallpapers, shortcuts, sections), goes `[CONFIRM]`;
its choices are rows in Home and startup. Settings keeps Firefox's search field and its Ctrl+F.

## Captures

| | |
| --- | --- |
| [Stock Firefox ESR 153.9.0, first run with vertical tabs](../GALLERY.md) (`docs/research/img/firefox-esr-firstrun-vtabs-en-2026-12-10.png`) Stock ESR's first run: a terms dialog and a promo card over the tabs | [Sadim M1, Arabic settings](../GALLERY.md) (`docs/research/img/sadim-m1-settings-ar-2026-12-10.png`) Sadim M1 in Arabic: mirrored, «تبويب», but Mozilla's fox and «فهمت» promo card remain |
| [Edge, Arabic, Copilot and vertical tabs](../GALLERY.md) (`docs/research/img/edge-copilot-ar-2026-12-10.png`) Edge in Arabic: vertical tabs move right, the assistant opens left | [Brave, Arabic, Leo](../GALLERY.md) (`docs/research/img/brave-leo-ar-2026-12-10.png`) Brave in Arabic: Leo attaches the page on open |
| [Chrome, Arabic offline page](../GALLERY.md) (`docs/research/img/chrome-offline-ar-2026-12-10.png`) Chrome's offline state in Arabic: one line, one action | [Zen, Arabic new tab](../GALLERY.md) (`docs/research/img/zen-newtab-ar-2026-12-10.png`) Zen in Arabic: Firefox strings translate, Zen's own stay English |
| [Vivaldi, Arabic settings](../GALLERY.md) (`docs/research/img/vivaldi-settings-ar-2026-12-10.png`) Vivaldi in Arabic: partial translation, no mirroring | [LibreWolf, Arabic new tab with vertical tabs](../GALLERY.md) (`docs/research/img/librewolf-newtab-ar-2026-12-10.png`) LibreWolf in Arabic with vertical tabs |

## Decisions mapped to the research

Each row is a decision in the build plan, the research behind it, and what Sadim does differently in its own style.
`[CONFIRM]` marks an owner decision; the recommended default is taken until the owner says otherwise.

### Security and correctness

| Decision | Research | Sadim's version |
| --- | --- | --- |
| Lock privacy and security defaults with `policies.json` in `distribution/` plus locked prefs, not autoconfig scripts | LibreWolf's `policies.json` and `librewolf.cfg` (94 locked prefs); Mullvad shows a locked setting checked and greyed ([firefox-forks.md](firefox-forks.md)); Firefox's policy engine ([firefox-engineering.md](firefox-engineering.md) section 6) | Lock only what protects the user (add-on signing, telemetry off, update channel, attach-only); everything else stays a default the user can change |
| Keep `xpinstall.signatures.required` true and MAR checks on | Floorp, Zen, LibreWolf, Waterfox weaken one or the other ([firefox-forks.md](firefox-forks.md)) | Both locked; CI fails if a build accepts an unsigned MAR |
| Pin toolchains and check every download's hash and signature | Mozilla's toolchain artifacts and `get_vs.py` with hashes; Tor's reproducible `tor-browser-build` | Source tarball checked against Mozilla's GPG key (already done), every other download by SHA-256 in the repository |
| Assistant reads only an attached page; no page can call chrome | Leo and Opera AI read the page by default ([chromium-browsers.md](chromium-browsers.md) 3, 4) | Attach is an explicit action with a visible chip; the add-on answers no page message |
| Check for upstream names left in packaging | Brave's Linux package still has a cron script for Google's repository ([chromium-browsers.md](chromium-browsers.md) 3) | A CI grep for Mozilla and Firefox names in Sadim's packaging and `brand.ftl` |

### Installation

| Decision | Research | Sadim's version |
| --- | --- | --- |
| Mozilla's NSIS installer, per user, no UAC prompt, no maintenance service | `installer.nsi:161`, `common.nsh:5516`, `defines.nsi.in:56` ([firefox-engineering.md](firefox-engineering.md) 7.1); Chrome's per-user installer ([chromium-browsers.md](chromium-browsers.md) 1) | `%LOCALAPPDATA%\Programs\Sadim` `[CONFIRM]`; header bitmaps in Saqr ink and gold, a mirrored header for Arabic |
| One installer per language, Arabic and English | Mozilla builds one per locale (`AB_CD`); `ar_rtl` already exists | `sadim-<version>-ar.exe` and `-en-US.exe`; Arabic installer strings written by a native writer |
| Uninstall keeps the profile unless asked | Firefox's uninstaller rule | Same, with a plain "Also delete my browsing data" choice |
| No install telemetry, no stub installer | `telemetry.nsh`, stub not shipped for ESR | Removed by patch |
| Linux: tarball first; Flatpak later | Flathub gets only Mozilla's release and beta from Mozilla's CI; LibreWolf and Zen use Flathub ([firefox-forks.md](firefox-forks.md)) | Tarball with a `.desktop` file now; a Flatpak manifest once there is a public release |
| First run: at most three skippable screens, no account | Arc's 28 screens with an account; Edge pre-ticks diagnostics; Vivaldi asks about assistive technology first; Chrome shows terms before any window ([apple-and-sidebar-browsers.md](apple-and-sidebar-browsers.md) 7, [chromium-browsers.md](chromium-browsers.md) 7) | Language and look, default browser, done; nothing pre-ticked; nothing sent |

### Auto updater

| Decision | Research | Sadim's version |
| --- | --- | --- |
| Firefox's updater with Sadim's own MAR keys | Zen, Tor, Mullvad, Waterfox do the same ([firefox-forks.md](firefox-forks.md)) | Public certificates in the repository; primary private key only as a GitHub secret; secondary offline for rotation |
| Patch the update host and the certificate choice | Findings 1 and 2 above | `build/moz.build:95` and `toolkit/mozapps/update/updater/moz.build:67` |
| A small Worker serves `update.xml`; dev and release channels | Balrog's rules, rate and `force=1` ([firefox-engineering.md](firefox-engineering.md) 4, 7.3); Zen publishes by commit and rolls back by revert | `updates/channels.json` edited by pull request, so review is the sign-off; 100,000 free requests a day covers about 25,000 daily installs |
| Staged rollout 25% then 100% after 48 hours; rollback by rate 0 and a respin | Mozilla's schedule; finding 3 | Same arithmetic, written in the release checklist |
| CI tests a real N to N+1 update on release candidates | Mozilla's `testing/update/test_apply_update.py` | Adapted under MPL-2.0 into `tests/update/` |

### Product UI

| Decision | Research | Sadim's version |
| --- | --- | --- |
| Vertical tabs on by default, pinned above a line | Edge and Chrome offer them off by default; Arc's kept and temporary split ([chromium-browsers.md](chromium-browsers.md), [apple-and-sidebar-browsers.md](apple-and-sidebar-browsers.md) 7.1) | On `[CONFIRM]`, one shortcut to switch back; no auto-closing unless the user picks it (default never) |
| The sidebar sits at the inline start and mirrors in Arabic; the Wasl panel shares it | Chrome, Edge and Brave mirror the whole window; Edge puts Copilot opposite the tabs | Panel follows the sidebar's side, mirrored in Arabic `[CONFIRM]` |
| Address bar stays for addresses and search | Dia routes typed text to chat by a model ([apple-and-sidebar-browsers.md](apple-and-sidebar-browsers.md) 3) | Nothing typed goes to Wasl by guesswork; Wasl is one explicit action away |
| New tab: one search field, a few rounded tiles, a quiet wallpaper, no feed | Chrome and Safari's sparse start pages; Brave and Opera's busy ones; Firefox ESR's stories ([chromium-browsers.md](chromium-browsers.md), [firefox-forks.md](firefox-forks.md)) | Tiles rounded per Saqr tokens `[CONFIRM]`; wallpaper from the palette `[CONFIRM]`; Nour as search once its health check passes, with a fallback engine `[CONFIRM]` |
| Settings: one search field, plain section names, every state finished | Chrome's settings search; Safari's restraint; Floorp and LibreWolf show Mozilla strings in odd places | Rebrand the data-collection section and the About links (AGENTS.md section 7) |
| States: empty, loading, error, offline each have one line and one action | Chrome's offline page; Apple's HIG on feedback | Saqr Tech's voice (Wasl `docs/VOICE.md`) |
| Motion only to show where something came from or went; none under reduced motion | Apple's HIG motion rules (R14 to R16); Safari 15's moving controls | Saqr motion tokens; no loops |
| Arabic type: IBM Plex Sans Arabic, about 10% larger than Latin beside it, no letter spacing, more line height | Apple's WWDC22 Arabic guidance; no browser ships its own Arabic UI font | Already bundled in `theme/`; sizes move to tokens |
| Icons that show direction flip in Arabic; others do not | Apple's flip table ([apple-and-sidebar-browsers.md](apple-and-sidebar-browsers.md) 6) | Back, forward, reload, menu chevrons and the speaker icon reviewed against it |
| Keep Firefox Translations on the device | Chrome, Edge and Brave translate in the cloud | Mozilla's on-device models `[CONFIRM]` |

### Maintenance

| Decision | Research | Sadim's version |
| --- | --- | --- |
| A branch per ESR point release, a rebase script, Mozilla's security releases first | Tor and Mullvad's `tor-browser-153.x` branches; Zen's weekly upstream check ([firefox-forks.md](firefox-forks.md)) | `scripts/rebase.sh` plus a weekly workflow that tries the next ESR and opens a pull request; target: ship within two days of Mozilla |
| Keep the patch set small, settings in prefs | LibreWolf: 61 patches and one settings file; Zen: 287 patches ([firefox-forks.md](firefox-forks.md)) | One reason per patch in `patches/README.md`; anything a pref can do is a pref |
| sccache on CI | Finding 5; Zen's GitHub Actions cache setup | Measure a cold build first, then compare |
| A release checklist and engineering docs | Mozilla's release-management sign-offs ([firefox-engineering.md](firefox-engineering.md) 5) | `docs/RELEASING.md` and `docs/ENGINEERING.md` |

## Budgets proposed from the research

Section 1.6 of `SAQR_AGENT_INSTRUCTIONS.md` asks for written budgets that block a release. The leader for Sadim is the
Firefox ESR it is built on, measured on the same machine and the same day.

| Measure | Budget | Method | Last measured |
| --- | --- | --- | --- |
| Cold start to first window | No more than 5% slower than stock ESR | `tests/bench/bench.py`, median of 7, interleaved | 688 ms against 753 ms (2026-12-10, Linux, `256ec39`) |
| Memory (PSS) with five sites | No more than 5% above stock ESR | Same script, median of 3 | 1,202 MB against 1,218 MB |
| Page load (Speedometer 3.1) | No more than 5% below stock ESR | Same script, median of 3 | 28.7 against 27.7 |
| Windows installer size | No more than 10% above Mozilla's ESR installer for the same version | File size of the built installer | Not measured yet (no installer built) |
| Mozilla security release to Sadim release | Two days | Release dates | No release yet |
