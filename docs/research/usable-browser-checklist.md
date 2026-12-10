# Sadim: checklist for a usable browser

Date: 2026-12-10. Every check a Sadim build must pass before anyone calls it usable. Each row comes from what Firefox
and Chrome were seen doing in [behaviour.md](behaviour.md) and [content-and-ranking.md](content-and-ranking.md); the
"Reference" column points to the section. Run each check in English and in Arabic, in light and in dark, on Windows
first (the build users get) and on Linux.

Status is "to test in Sadim" for every row: no row has been run on a Sadim build yet. Replace it with the date, the
build's commit and pass or fail, and link a capture for anything visual. A failed row blocks the release it is listed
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
| 1 | First start, **fresh** | At most three skippable screens; nothing pre-ticked; no account or terms dialog | behaviour 11 | to test in Sadim |
| 2 | Second start | The default browser question appears once, in Sadim's words, with "Not now" | behaviour 11 | to test in Sadim |
| 3 | Third start after two "Not now" | No question | behaviour 11 | to test in Sadim |
| 4 | Window title, taskbar, About dialog | Say Sadim; no Firefox or Mozilla name or logo | AGENTS.md section 5 | to test in Sadim |
| 5 | Interface language follows the system | Arabic system gives Arabic, English gives English; Settings switches after a restart | AGENTS.md section 4 | to test in Sadim |
| 6 | Light, dark and system theme | Follows the system; every surface changes, including menus and panels | behaviour 7 | to test in Sadim |

## Address bar and search

| # | Check | Pass when | Reference | Status |
| --- | --- | --- | --- | --- |
| 7 | Type "gi" with GitHub in history | `github.com/` fills inline; the first row is it | behaviour 2 | to test in Sadim |
| 8 | Type a word | One heuristic row, then up to 6 suggestions, then history; 10 rows at most | content 2.1 | to test in Sadim |
| 9 | Suggestions come from the default engine | Requests go to Nour's suggest address only, after the second character | content 4 | to test in Sadim |
| 10 | Focus an empty bar | Top sites and recent searches; no trending searches | content 2.3 | to test in Sadim |
| 11 | Type `@` | Bookmarks, Tabs, History, Actions, and the engines with Nour first | behaviour 2 | to test in Sadim |
| 12 | Escape three times after typing | Closes the list, restores the address, moves focus to the page | behaviour 2 | to test in Sadim |
| 13 | Paste an address and use "Paste and Go" | Opens it | behaviour 2 | to test in Sadim |
| 14 | Type the address of an open tab | A "Switch to Tab" row; picking it focuses that tab | behaviour 2 | to test in Sadim |
| 15 | Arabic text in the bar | Typed Arabic is right to left; addresses stay left to right | behaviour 2 | to test in Sadim |
| 16 | Security sign on `https`, `http` and a certificate error page | Secure, not secure and warning states, in Saqr colours | behaviour 2 | to test in Sadim |

## New tab

| # | Check | Pass when | Reference | Status |
| --- | --- | --- | --- | --- |
| 17 | New tab, **fresh** | The curated tiles, then empty slots and "Add Shortcut"; no sponsored tile | content 3.3 | to test in Sadim |
| 18 | Tile icons, **fresh** | Every default tile has a real icon; no letter, no host-name label | content 3.2 | to test in Sadim |
| 19 | No hidden screenshot loads, **fresh** | No request to a default site before the user opens it | content 3.2 | to test in Sadim |
| 20 | After a week of browsing | Often-visited sites replace the empty slots; one tile per site | content 3.1 | to test in Sadim |
| 21 | Remove, pin and add a tile | Each works and survives a restart | content 3.1 | to test in Sadim |
| 22 | Search box | Says Nour; typing moves into the address bar | behaviour 3 | to test in Sadim |
| 23 | No settings on the page | No theme, language, layout or engine control on the new tab | README Settings | to test in Sadim |
| 24 | Arabic new tab | The tile row starts at the right; the wordmark and search box are centred | behaviour 3 | to test in Sadim |

## Tabs

| # | Check | Pass when | Reference | Status |
| --- | --- | --- | --- | --- |
| 25 | Open two links in new tabs from one page | They follow the opener, in order | behaviour 4 | to test in Sadim |
| 26 | Ctrl+T | The new tab goes to the end | behaviour 4 | to test in Sadim |
| 27 | Close a tab opened from a link | Focus returns to the opener | behaviour 4 | to test in Sadim |
| 28 | Ctrl+Shift+T | Reopens the last closed tab, 25 deep | behaviour 4 | to test in Sadim |
| 29 | 40 tabs | The vertical list scrolls; the active tab stays in view | behaviour 4 | to test in Sadim |
| 30 | Hover a tab | A card with title and host | behaviour 4 | to test in Sadim |
| 31 | Group two tabs, name and colour the group, collapse it | Works in both languages | behaviour 4 | to test in Sadim |
| 32 | Switch to horizontal tabs and back | One setting; nothing lost | behaviour 4 | to test in Sadim |
| 33 | Arabic | The tab sidebar is on the right; the Wasl panel follows `[CONFIRM]` | behaviour 4 | to test in Sadim |
| 34 | Tab menu | Firefox's order, no "Send to Device" or "Ask AI chatbot" rows | behaviour 4.1 | to test in Sadim |
| 35 | Low memory | Idle background tabs unload; tabs playing sound or in a call do not | behaviour 4 | to test in Sadim |

## Pages, menus and settings

| # | Check | Pass when | Reference | Status |
| --- | --- | --- | --- | --- |
| 36 | Long press and right click on Back | The tab's history list | behaviour 5 | to test in Sadim |
| 37 | Right click on a page, link, selection and image | Firefox's items, every row translated in Arabic | behaviour 5 | to test in Sadim |
| 38 | Main menu | Firefox's order; no rows for services Sadim turns off | behaviour 6 | to test in Sadim |
| 39 | Settings opens from the main menu | One click | README Settings | to test in Sadim |
| 40 | Search inside Settings for "language", «اللغة», "theme" and "search" | Each finds its section | behaviour 7 | to test in Sadim |
| 41 | Settings shows no Mozilla card, account, Firefox Labs or "More from Mozilla" | None visible | behaviour 7 | to test in Sadim |
| 42 | Every string in Settings in Arabic | No English left; «تبويب» everywhere | AGENTS.md section 7 | to test in Sadim |

## Prompts and page tools

| # | Check | Pass when | Reference | Status |
| --- | --- | --- | --- | --- |
| 43 | Location request | Allow or Block; "Remember" unticked; dismissing stores nothing | behaviour 8 | to test in Sadim |
| 44 | Log in on the test form | The save-password panel with Save, Not now and Never | behaviour 8 | to test in Sadim |
| 45 | Download a file | Saved to Downloads; the panel opens for the first download | behaviour 8 | to test in Sadim |
| 46 | Ctrl+F, Ctrl+G, F3 | Find bar at the bottom; next match works | behaviour 8 | to test in Sadim |
| 47 | Ctrl+Plus on one site | The percentage shows in the bar; the zoom stays on that site only | behaviour 8 | to test in Sadim |
| 48 | Full screen from a page | A notice with how to exit; Esc exits | behaviour 8 | to test in Sadim |
| 49 | Picture in picture on the test video | The toggle appears; the window opens | behaviour 8 | to test in Sadim |
| 50 | Reader view on an Arabic and an English article | Right to left for Arabic; dark in dark mode | behaviour 8 | to test in Sadim |
| 51 | An Arabic page with an English interface | Translation offers itself; the translation runs on the device | behaviour 8 | to test in Sadim |

## Sessions and crashes

| # | Check | Pass when | Reference | Status |
| --- | --- | --- | --- | --- |
| 52 | Quit with 5 tabs and start again | The behaviour the owner picks: restored, or offered `[CONFIRM]` | behaviour 10 | to test in Sadim |
| 53 | Kill the process once | Tabs come back with no prompt | behaviour 10 | to test in Sadim |
| 54 | Kill it twice in a row | The restore page in Sadim's words, with tabs to untick | behaviour 10 | to test in Sadim |

## Wasl panel

| # | Check | Pass when | Reference | Status |
| --- | --- | --- | --- | --- |
| 55 | Ctrl+Alt+X | Opens Wasl in the sidebar; no provider picker | content 6 | to test in Sadim |
| 56 | Select text and right click | One Wasl submenu (Explain, Translate), no Firefox "Ask" chatbot item; nothing is sent until an item is picked, then only the selection | content 6, ai-page-actions | to test in Sadim |
| 57 | Open the panel on a page | Wasl receives no page content (check the requests) | content 6 | to test in Sadim |
| 58 | Load the panel 20 times, light and dark | Loads every time (AGENTS.md section 7 has a loading report) | AGENTS.md section 7 | to test in Sadim |

## Network and privacy

| # | Check | Pass when | Reference | Status |
| --- | --- | --- | --- | --- |
| 59 | 60 seconds from a **fresh** start | No sponsored, telemetry, experiment, region or system add-on update request | content 5 | to test in Sadim |
| 60 | Remote Settings | Only the collections content 5 keeps | content 5 | to test in Sadim |
| 61 | Private window | No search suggestions; nothing written to history | content 2.3 | to test in Sadim |
| 62 | Add an unsigned add-on | Refused | AGENTS.md section 5 | to test in Sadim |

## Keyboard and accessibility

| # | Check | Pass when | Reference | Status |
| --- | --- | --- | --- | --- |
| 63 | The shortcuts in behaviour 12 | Each does what the table says, on Windows and Linux | behaviour 12 | to test in Sadim |
| 64 | Tab through the toolbar, sidebar and new tab | Every control is reachable with a visible focus ring | `SAQR_AGENT_INSTRUCTIONS.md` section 2 | to test in Sadim |
| 65 | Screen reader on the toolbar and tabs | Every button has a name in both languages | `SAQR_AGENT_INSTRUCTIONS.md` section 2 | to test in Sadim |
| 66 | Reduced motion | No animation beyond Firefox's own | `README.md`, Product UI | to test in Sadim |

## Speed

| # | Check | Pass when | Reference | Status |
| --- | --- | --- | --- | --- |
| 67 | `tests/bench/bench.py` against stock ESR on the same machine | Within the budgets in [README.md](README.md), Budgets | README Budgets | to test in Sadim |
