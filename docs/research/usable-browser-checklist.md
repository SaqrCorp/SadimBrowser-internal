# Sadim: checklist for a usable browser

Date: 2026-12-10. Every check a Sadim build must pass before anyone calls it usable. Each row comes from what Firefox
and Chrome were seen doing in [behaviour.md](behaviour.md) and [content-and-ranking.md](content-and-ranking.md); the
"Reference" column points to the section. Run each check in English and in Arabic, in light and in dark, on Windows
first (the build users get) and on Linux.

Status gives the date, the build's commit and pass or fail. The first run was on Linux on 2026-12-11, on the CI build
of d3b5bcf; rows fixed since were run again on that build with this change's styles, preferences and patches 0046 to
0048 put into it (marked "dev build"). Rows 8, 9, 18, 23, 41, 42, 59 and 60 were run again on the CI build of 497c65f, on 2026-12-11. Rows 61, 70 and 71 were run on the CI builds of c720f1b and 62a9dce, and row 72 on the CI build of 62a9dce, on 2026-12-11. Captures are in pull request #17. Windows was not run. A failed row blocks the release it is listed
for unless the owner signs it off in writing.

## How to run

- Fresh profile for rows marked **fresh**; a profile with a week of browsing (the 14 seeded sites in
  [behaviour.md](behaviour.md) section 1) for the others.
- Test pages: a links page (two links, a `target=_blank` link, an image, a video of at least 45 seconds, a download),
  a login form, a location request and a full-screen button. They are simple HTML files; keep them in `tests/pages/`
  when this checklist is automated.
- Network rows: record traffic for 60 seconds from start, with no clicks.

## Start, window and first run

| # | Check | Pass when | Reference | Status |
| --- | --- | --- | --- | --- |
| 1 | First start, **fresh** | At most three skippable screens; nothing pre-ticked; no account or terms dialog | behaviour 11 | 2026-12-11, d3b5bcf plus this change's styles, prefs and patches 0046 to 0048 (dev build), pass on Linux: no screen before the new tab, nothing ticked, no account or terms dialog. Windows: not run |
| 2 | Second start | The default browser question appears once, in Sadim's words, with "Not now" | behaviour 11 | 2026-12-11, d3b5bcf plus this change's styles, prefs and patches 0046 to 0048 (dev build), pass: the question on the second start with Not now; its line now says what the choice does (l10n overlay) |
| 3 | Third start after two "Not now" | No question | behaviour 11 | 2026-12-11, d3b5bcf plus this change's styles, prefs and patches 0046 to 0048 (dev build), pass: asked on starts 2 and 3, not on start 4 (patches/0044) |
| 4 | Window title, taskbar, About dialog | Say Sadim; no Firefox or Mozilla name or logo | AGENTS.md section 5 | 2026-12-11, d3b5bcf plus this change's styles, prefs and patches 0046 to 0048 (dev build), pass: window title Sadim and «سديم»; About says Sadim, with the source and non-association lines Mozilla's trademark policy needs. Taskbar: not run, Windows |
| 5 | Interface language follows the system | Arabic system gives Arabic, English gives English; Settings switches after a restart | AGENTS.md section 4 | 2026-12-11, d3b5bcf plus this change's styles, prefs and patches 0046 to 0048 (dev build), pass: LANG=ar_EG.UTF-8 on a fresh profile gives Arabic, en_US gives English |
| 6 | Light, dark and system theme | Follows the system; every surface changes, including menus and panels | behaviour 7 | 2026-12-11, d3b5bcf, pass on the frame, menus, the new tab and Settings in light and dark (ui.systemUsesDarkTheme) |
| 68 | Toolbar order on starts 1 to 3, quitting with Ctrl+Q, no WebDriver | Sidebar, back, forward, reload, the address bar, downloads, extensions, every time | AGENTS.md section 7 | 2026-12-11, d3b5bcf CI build and the dev build, pass in English and Arabic: the same order on every start, saved and shown. Stock ESR 153.9.0 with `sidebar.revamp` and `sidebar.verticalTabs` on from the first start fails: start 1 saves the address bar, the spacer, forward and back in that order, with no reload button; start 2 adds the sidebar button at the end. `main` has that bug because it lacks `browser.uiCustomization.state` in `settings/prefs.js` |

## Address bar and search

| # | Check | Pass when | Reference | Status |
| --- | --- | --- | --- | --- |
| 7 | Type "gi" with GitHub in history | `github.com/` fills inline; the first row is it | behaviour 2 | 2026-12-11, d3b5bcf, pass |
| 8 | Type a word | One heuristic row, then up to 6 suggestions, then history; 10 rows at most | content 2.1 | 2026-12-11, d3b5bcf, pass: 'wiki' gives 10 rows, 7 of them Nour's because history had one row (Firefox's flex rules); 2026-12-11, 497c65f (CI build), fail in English and Arabic: 'wiki' gives 10 rows, 7 of them Nour's suggestions, one more than the rule allows |
| 70 | Type a word in a 1440 px window | The list stays inside the content area, clear of the tab column, in English and Arabic | AGENTS.md section 7 | 2026-12-11, c720f1b (CI build), fail: the address bar filled the toolbar (Firefox's springs were missing from the toolbar layout), so its list ran 107 px over the tab column (English 157 to 1355 px, Arabic 80 to 1278 px, the content area 250 to 1440 and 0 to 1190); c720f1b plus this change's prefs (dev build), pass in English and Arabic: 269 to 1243 px and 192 to 1166 px; 2026-12-11, 62a9dce (CI build), pass in English and Arabic: the same positions |
| 9 | Suggestions come from the default engine | Requests go to Nour's suggest address only, after the second character | content 4 | 2026-12-11, d3b5bcf, ar pass; en-US failed on the weather widget's Merino request, fixed in this change (widgets.weather.enabled false); 2026-12-11, 497c65f (CI build), ar pass; en-US fail: with the US region Firefox Suggest switched itself on and its weather suggestions sent two Merino requests (geolocation, accuweather) while typing. Fixed by patches/0049; on 497c65f plus 0049 (dev build) en-US passes: only Nour's suggest address |
| 10 | Focus an empty bar | Top sites and recent searches; no trending searches | content 2.3 | 2026-12-11, d3b5bcf, pass |
| 11 | Type `@` | Bookmarks, Tabs, History, Actions, and the engines with Nour first | behaviour 2 | 2026-12-11, d3b5bcf, pass: Nour first |
| 12 | Escape three times after typing | Closes the list, restores the address, moves focus to the page | behaviour 2 | 2026-12-11, d3b5bcf, pass |
| 13 | Paste an address and use "Paste and Go" | Opens it | behaviour 2 | 2026-12-11, d3b5bcf, pass |
| 14 | Type the address of an open tab | A "Switch to Tab" row; picking it focuses that tab | behaviour 2 | 2026-12-11, d3b5bcf, pass |
| 15 | Arabic text in the bar | Typed Arabic is right to left; addresses stay left to right | behaviour 2 | 2026-12-11, d3b5bcf, visual: typed Arabic is plaintext bidi, addresses left to right |
| 16 | Security sign on `https`, `http` and a certificate error page | Secure, not secure and warning states, in Saqr colours | behaviour 2 | 2026-12-11, d3b5bcf, pass: verified, not secure and certificate error states |

## New tab

| # | Check | Pass when | Reference | Status |
| --- | --- | --- | --- | --- |
| 17 | New tab, **fresh** | The curated tiles, then empty slots and "Add Shortcut"; no sponsored tile | content 3.3 | 2026-12-11, d3b5bcf, pass |
| 18 | Tile icons, **fresh** | Every default tile has a real icon; no letter, no host-name label | content 3.2 | 2026-12-11, d3b5bcf, fail (host-name labels, an @google tile); 2026-12-11, d3b5bcf plus this change's styles, prefs and patches 0046 to 0048 (dev build), pass: Wikipedia, YouTube, Wasl, Al Jazeera, named in the interface language (patches/0047), bundled icons, no search shortcut tile; 2026-12-11, 497c65f (CI build), pass; since 2026-12-11 there are no default tiles (`.agents/memory/new-tab-hero.md`), so this applies to tiles the user adds |
| 19 | No hidden screenshot loads, **fresh** | No request to a default site before the user opens it | content 3.2 | 2026-12-11, d3b5bcf, pass: no request to a default site in 60 s |
| 20 | After a week of browsing | Often-visited sites replace the empty slots; one tile per site | content 3.1 | 2026-12-11, d3b5bcf, pass |
| 21 | Remove, pin and add a tile | Each works and survives a restart | content 3.1 | 2026-12-11, d3b5bcf, pass: pin, dismiss and add survive a restart |
| 22 | Search box | Says Nour; typing moves into the address bar | behaviour 3 | 2026-12-11, d3b5bcf, pass |
| 23 | Only the new tab's own settings on the page | The gear opens one panel for the new tab (layout, background, blocks, regional rows, city), the same rows as Settings, Home; no theme, language or engine control on the new tab (changed 2026-12-11 by the home page, `docs/research/home-page.md`) | README Settings, home-page | 2026-12-11, d3b5bcf, and 497c65f (CI build), pass for the old rule (no control); to test in Sadim for the panel |
| 72 | A shortcut with a long name, English and Arabic | The name stays inside the shortcut on one line and ends in an ellipsis | AGENTS.md section 7 | 2026-12-11, 6a6086d (CI build), pass in English and Arabic: "Saqr Tech ..." and «مكتبة وثائق ...», with `-webkit-line-clamp: none` on the label (on 62a9dce Firefox's two-line clamp suppressed `text-overflow`, so it failed); to check again on the combined build |
| 24 | Arabic new tab | The tile row starts at the right; the wordmark and search box are centred | behaviour 3 | 2026-12-11, d3b5bcf, pass: tiles start at the right; the mark and search box are centred |

## Tabs

| # | Check | Pass when | Reference | Status |
| --- | --- | --- | --- | --- |
| 25 | Open two links in new tabs from one page | They follow the opener, in order | behaviour 4 | 2026-12-11, d3b5bcf, pass |
| 26 | Ctrl+T | The new tab goes to the end | behaviour 4 | 2026-12-11, d3b5bcf, pass |
| 27 | Close a tab opened from a link | Focus returns to the opener | behaviour 4 | 2026-12-11, d3b5bcf, pass |
| 28 | Ctrl+Shift+T | Reopens the last closed tab, 25 deep | behaviour 4 | 2026-12-11, d3b5bcf, pass: 25 deep |
| 29 | 40 tabs | The vertical list scrolls; the active tab stays in view | behaviour 4 | 2026-12-11, d3b5bcf, pass |
| 30 | Hover a tab | A card with title and host | behaviour 4 | 2026-12-11, d3b5bcf, pass |
| 31 | Group two tabs, name and colour the group, collapse it | Works in both languages | behaviour 4 | 2026-12-11, d3b5bcf, pass in both languages |
| 32 | Switch to horizontal tabs and back | One setting; nothing lost | behaviour 4 | 2026-12-11, d3b5bcf, pass |
| 33 | Arabic | The tab sidebar is on the right; the Wasl panel follows `[CONFIRM]` | behaviour 4 | 2026-12-11, d3b5bcf, pass: tab sidebar on the right, Wasl beside it |
| 34 | Tab menu | Firefox's order, no "Send to Device" or "Ask AI chatbot" rows | behaviour 4.1 | 2026-12-11, d3b5bcf, pass |
| 35 | Low memory | Idle background tabs unload; tabs playing sound or in a call do not | behaviour 4 | 2026-12-11, d3b5bcf, partial: unloadOnLowMemory is on (600 s idle); no memory pressure could be made in the sandbox |

## Pages, menus and settings

| # | Check | Pass when | Reference | Status |
| --- | --- | --- | --- | --- |
| 36 | Long press and right click on Back | The tab's history list | behaviour 5 | 2026-12-11, d3b5bcf, pass on right click; long press is off on Linux (Firefox's default) |
| 37 | Right click on a page, link, selection and image | Firefox's items, every row translated in Arabic | behaviour 5 | 2026-12-11, d3b5bcf, pass in both languages |
| 38 | Main menu | Firefox's order; no rows for services Sadim turns off | behaviour 6 | 2026-12-11, d3b5bcf, pass in both languages |
| 39 | Settings opens from the main menu | One click | README Settings | 2026-12-11, d3b5bcf, pass |
| 40 | Search inside Settings for "language", «اللغة», "theme" and "search" | Each finds its section | behaviour 7 | 2026-12-11, d3b5bcf plus this change's styles, prefs and patches 0046 to 0048 (dev build), pass: language, theme and search, and «اللغة», «السمة», «البحث», each find their section |
| 41 | Settings shows no Mozilla card, account, Firefox Labs or "More from Mozilla" | None visible | behaviour 7 | 2026-12-11, d3b5bcf, fail (Labs showed); 2026-12-11, d3b5bcf plus this change's styles, prefs and patches 0046 to 0048 (dev build), pass: Labs is off through sadim.labs.enabled (patches/0046); 2026-12-11, 497c65f (CI build), pass: no Labs, account or Mozilla section; labsEnabled false |
| 69 | Settings' About Sadim row and Languages, Browser language | The Sadim mark, never Firefox's logo | AGENTS.md section 5 | 2026-12-11, dev build, pass in English and Arabic: `scripts/apply.sh` writes the Sadim mark over `browser/themes/shared/sidebar/firefox.svg`, the icon both use; `main` lacks that step |
| 42 | Every string in Settings in Arabic | No English left; «تبويب» everywhere | AGENTS.md section 7 | 2026-12-11, d3b5bcf, fail: one untranslated message (trackers blocked); fixed by an Arabic overlay in this change. The engine keywords (@bing) stay Latin; 2026-12-11, 497c65f (CI build), pass: no English left in Arabic Settings except the engine keywords (@bing, @google), which stay Latin |

## Prompts and page tools

| # | Check | Pass when | Reference | Status |
| --- | --- | --- | --- | --- |
| 43 | Location request | Allow or Block; "Remember" unticked; dismissing stores nothing | behaviour 8 | 2026-12-11, d3b5bcf, pass |
| 44 | Log in on the test form | The save-password panel with Save, Not now and Never | behaviour 8 | 2026-12-11, d3b5bcf, pass |
| 45 | Download a file | Saved to Downloads; the panel opens for the first download | behaviour 8 | 2026-12-11, d3b5bcf, pass |
| 46 | Ctrl+F, Ctrl+G, F3 | Find bar at the bottom; next match works | behaviour 8 | 2026-12-11, d3b5bcf, pass |
| 47 | Ctrl+Plus on one site | The percentage shows in the bar; the zoom stays on that site only | behaviour 8 | 2026-12-11, d3b5bcf, pass |
| 48 | Full screen from a page | A notice with how to exit; Esc exits | behaviour 8 | 2026-12-11, d3b5bcf, pass |
| 49 | Picture in picture on the test video | The toggle appears; the window opens | behaviour 8 | 2026-12-11, d3b5bcf, pass |
| 50 | Reader view on an Arabic and an English article | Right to left for Arabic; dark in dark mode | behaviour 8 | 2026-12-11, d3b5bcf, pass: right to left for Arabic, dark in dark mode |
| 51 | An Arabic page with an English interface | Translation offers itself; the translation runs on the device | behaviour 8 | 2026-12-11, d3b5bcf, pass: on the device; the models download from Mozilla's Remote Settings |

## Sessions and crashes

| # | Check | Pass when | Reference | Status |
| --- | --- | --- | --- | --- |
| 52 | Quit with 5 tabs and start again | The behaviour the owner picks: restored, or offered `[CONFIRM]` | behaviour 10 | 2026-12-11, d3b5bcf, pass: restored (browser.startup.page 3) |
| 53 | Kill the process once | Tabs come back with no prompt | behaviour 10 | 2026-12-11, d3b5bcf, pass |
| 54 | Kill it twice in a row | The restore page in Sadim's words, with tabs to untick | behaviour 10 | 2026-12-11, d3b5bcf, fail: with browser.startup.page 3 the session is resumed after every crash, so the restore page never shows (SessionStartup.sys.mjs). A consequence of the restore default `[CONFIRM]` |

## Wasl panel

| # | Check | Pass when | Reference | Status |
| --- | --- | --- | --- | --- |
| 55 | Ctrl+Alt+X | Opens Wasl in the sidebar (the chatbot entry, which signs in, until Wasl's tab-handoff sign-in lands); no provider picker | content 6 | 2026-12-11, d3b5bcf, pass; check again on the combined build |
| 56 | Select text and right click | One Wasl submenu (Explain, Translate), no Firefox "Ask" chatbot item; nothing is sent until an item is picked, then only the selection | content 6, ai-page-actions | 2026-12-11, d3b5bcf, pass |
| 57 | Open the panel on a page | Wasl receives no page content (check the requests) | content 6 | 2026-12-11, d3b5bcf, pass |
| 71 | The sidebar's two Wasl entries at 16 px, light and dark | Each reads as the Wasl bubble, in the sidebar's icon colour like its neighbours | `.agents/memory/assistant-is-wasl.md` | 2026-12-11, c720f1b (CI build), fail: the gold mark at 16 px showed as two gold squares; c720f1b plus this change (dev build), pass in English and Arabic, light and dark: the bubble and its eyes in the icon colour; 2026-12-11, 62a9dce (CI build), pass in English and Arabic, light and dark |
| 58 | Load the panel 20 times, light and dark | Loads every time (AGENTS.md section 7 has a loading report) | AGENTS.md section 7 | 2026-12-11, d3b5bcf, pass: 20 of 20 in light and dark, about 0.3 s each |

## Network and privacy

| # | Check | Pass when | Reference | Status |
| --- | --- | --- | --- | --- |
| 59 | 60 seconds from a **fresh** start | No sponsored, telemetry, experiment, region or system add-on update request | content 5 | 2026-12-11, d3b5bcf, fail (region lookup, system add-on update); 2026-12-11, d3b5bcf plus this change's styles, prefs and patches 0046 to 0048 (dev build), pass in English and Arabic except the experiments collection, see 60. Widevine and OpenH264 updates stay; 2026-12-11, 497c65f (CI build), pass in English and Arabic: no region, telemetry, sponsored or system add-on request; the experiments collection is row 60 |
| 60 | Remote Settings | Only the collections content 5 keeps | content 5 | 2026-12-11, d3b5bcf plus this change's styles, prefs and patches 0046 to 0048 (dev build), fail: nimbus-desktop-experiments, newtab-frecency-boosted-sponsors, ai-window-prompts and the unused search-config collections still sync, because Firefox ships local copies of them; 2026-12-11, 497c65f (CI build), fail: unchanged, the same collections sync |
| 61 | Private window | No search suggestions; nothing written to history; no card for a Mozilla product | content 2.3 | 2026-12-11, d3b5bcf, pass; 2026-12-11, c720f1b (CI build), fail: the page showed Mozilla's "Download Firefox Focus" card; c720f1b plus this change's prefs (dev build), pass in English and Arabic, light and dark: the card is gone; 2026-12-11, 62a9dce (CI build), pass in English and Arabic, light and dark: no card; the three promotion switches read false |
| 62 | Add an unsigned add-on | Refused | AGENTS.md section 5 | 2026-12-11, d3b5bcf, pass: refused as unsigned |

## Keyboard and accessibility

| # | Check | Pass when | Reference | Status |
| --- | --- | --- | --- | --- |
| 63 | The shortcuts in behaviour 12 | Each does what the table says, on Windows and Linux | behaviour 12 | 2026-12-11, d3b5bcf plus this change's styles, prefs and patches 0046 to 0048 (dev build), partial on Linux: Ctrl+Shift+P, Ctrl+Shift+Y, Ctrl+H and Ctrl+Alt+X pass; F9 did not open reader view on the test article; Ctrl+Alt+R ended the WebDriver session, to recheck by hand. Windows: not run |
| 64 | Tab through the toolbar, sidebar and new tab | Every control is reachable with a visible focus ring | `SAQR_AGENT_INSTRUCTIONS.md` section 2 | not run |
| 65 | Screen reader on the toolbar and tabs | Every button has a name in both languages | `SAQR_AGENT_INSTRUCTIONS.md` section 2 | not run |
| 66 | Reduced motion | No animation beyond Firefox's own | `README.md`, Product UI | not run |

## Speed

| # | Check | Pass when | Reference | Status |
| --- | --- | --- | --- | --- |
| 67 | `tests/bench/bench.py` against stock ESR on the same machine | Within the budgets in [README.md](README.md), Budgets | README Budgets | not run: needs a quiet machine |
