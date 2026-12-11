# Sadim: how real browsers behave, tested by hand

Date: 2026-12-10. Research only; nothing here is shipped code. The owner asked that Sadim's interface, behaviour and
logic match real browsers: "its ui does like actual ui of browsers and its behaviour and logic". This file records
what five browsers do in the places a user touches every day, side by side with what Sadim does today and what
Sadim should do.

The rule this file follows: **keep Firefox's tested behaviour; change the look, and change behaviour only where the
research shows a better convention.** Sadim is a Firefox fork. Firefox's behaviour has been tested by many millions
of people for years, and every patch to it costs Sadim a rebase every two weeks (`docs/ROADMAP.md`). So every row
below starts from "keep", and a change needs a reason in the last column.

Companion files: [content-and-ranking.md](content-and-ranking.md) (how the address bar and new tab decide what to
show, and what Nour and Wasl add) and [usable-browser-checklist.md](usable-browser-checklist.md) (every check a
build must pass before it is called usable).

## 1. How this was tested

- **Versions.** Firefox ESR 153.9.0 in English and Arabic (the base Sadim is built from, `upstream.txt`); Firefox
  162.0 in English and Arabic, for vertical tabs and what is coming to ESR; Chrome 159.0.8154.58; Brave 1.101.63
  (Chromium 159); Edge 158.0.4370.61; Vivaldi 8.3.4191.57. All official Linux x86-64 packages.
- **Where.** Linux, a 1366 by 900 virtual display (Xvfb) with the Openbox window manager and software rendering. No
  GPU effects or motion are visible in the captures. Windows and macOS were not run: their rows come from source or
  vendor pages, and say so.
- **Profiles.** Each browser got a seeded profile: 14 real sites in Arabic and English (Wikipedia in both languages,
  Al Jazeera, BBC Arabic, YouTube, GitHub, MDN, Stack Overflow and others), some visited several times, and three
  bookmarks. A fresh profile was used for every first-run and empty-state check. Pages under test were served from
  `127.0.0.1:8086`: a links page (two ordinary links, a `target=_blank` link, an image, a 20-second video and a
  download), a login form, a location request and a full-screen button.
- **Light and dark.** Firefox ran in both. Chrome ran in English light and Arabic dark, so each language was seen in
  one scheme. Arabic runs used the Arabic build (Firefox) or `--lang=ar` (Chromium).
- **Safari and Arc** cannot run on Linux. Their rows come from Apple's Safari guide and Arc's release notes, each
  cited. Arc stops working on 2026-12-22 (its sunset page, cited in section 13), so it is history, not a target.
- **Citations.** `[S]` is our capture, embedded below. `firefox.js:N` and other Firefox paths are lines in the
  unpacked `omni.ja` of the shipped Firefox ESR 153.9.0 Linux build (BuildID 20261202012535); `StaticPrefList.yaml:N`
  is the same revision's source at `hg.mozilla.org/releases/mozilla-esr153`, read with the running browser's default
  prefs. Chromium paths are `main` on 2026-12-10, read through `chromium.googlesource.com`. Web pages are cited by
  URL. **UNVERIFIED** marks the rest.
- **Not captured.** Firefox's Arabic About dialog (the shortcut did not open it), a valid Firefox switch-to-tab row
  (the test reused one tab), Chrome's picture-in-picture window, Firefox's default-browser prompt (it never appeared
  in the virtual display; its rules are read from source in section 11), and a Firefox tab group in Arabic.

Capture names are `<product>-<view>-<en or ar>-<light or dark>-2026-12-10.png`. `firefox-esr` is ESR 153.9.0 and
`firefox` alone is Firefox 162.0.

## 2. Address bar

| Area | Firefox ESR 153 | Chrome 159 | Edge 158 | Safari | Arc | Sadim today | Sadim decision and why |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Rows while typing | Up to 10: 1 heuristic row, then search suggestions, then history and bookmarks, about 2 to 1 (`UrlbarPrefs.sys.mjs:814-952`, `firefox.js:117`) [S] | 8, 9 after `@`, up to 10 with few URLs; at most 7 URL rows; searches above URLs (`autocomplete_result.cc:145-206`, `autocomplete_match.cc:1698-1752`) [S] | Chromium base; not measured | Suggestions with a top hit and an optional preview (support.apple.com/guide/safari/sfrid73436cb) | Command Bar searches tabs, commands and the web (Arc 2024-2026 notes) | Firefox's | **Keep.** Same shape as Chrome: one default row, searches, then pages |
| Inline autocomplete | Origins with a recent typed visit above a frecency threshold; deep URLs only if bookmarked or very frecent; blocked 2 days after 3 backspaces (`UrlbarProviderAutofill.sys.mjs:81-452`) [S: "gi" fills `github.com/`] | Only URLs typed twice, or hosts typed once (`history_url_provider.cc:235-244`) [S] | Chromium base | "Preload Top Hit" loads the top hit while typing (support.apple.com/guide/safari/ibrwe75c2a3c) | Not documented | Firefox's | **Keep.** Both browsers fill only what the user typed before |
| Search suggestions | Remote from the default engine, 500 ms timeout, not under 2 characters, not for URL-like text, not in private windows (`UrlbarProviderSearchSuggestions.sys.mjs:216-457`, `UrlbarUtils.sys.mjs:3417-3458`) | From Google | From Bing | "Include search engine suggestions" switch | Not documented | Google's, because Google is still the default engine | **Change the engine, keep the rules.** Nour as default with its suggest endpoint ([content-and-ranking.md](content-and-ranking.md) section 4) `[CONFIRM]` |
| Focus with nothing typed | Top sites, then "Trending on Google" [S] | 8 trending searches [S] | Not checked | Start Page under the field (Safari guide above) | Not documented | Top sites plus Google's trending searches (`browser.urlbar.suggest.trending` is on) | **Change.** No trending searches: they come from a server and are not the user's. Top sites and recent searches only |
| `@` shortcuts | `@google`, `@bing` and other engines, then `@bookmarks`, `@tabs`, `@history`, `@actions` [S] | `@aimode`, `@gemini`, `@history`, `@bookmarks`, `@tabs` (`template_url_starter_pack_data.cc:28-82`) [S] | Not checked | None found | None found | Firefox's, with Google, Bing and others listed | **Keep the four local ones; list Nour first.** `@wasl` opens the Wasl panel with the typed text, never sends it by itself `[CONFIRM]` |
| Escape | Closes the list; second press restores the page address; third moves focus to the page (`UrlbarController.sys.mjs:358-380`) [S] | The same three steps (`omnibox_edit_model.cc:1475-1553`) [S] | Chromium base | Esc restores the page address (Safari shortcuts guide) | Not documented | Firefox's | **Keep.** The two leaders agree |
| `https://` and full URLs | Hides `https://` and the trailing slash; clicking brings it back (`BrowserUIUtils.sys.mjs:138-167`) | Hides `https://` and `www.`; "Always show full URLs" in the bar's menu (`location_bar_model_impl.cc:67-115`) [S] | Chromium base | "Show full website addresses" in Advanced | Not documented | Firefox's | **Keep.** Add "Always show full addresses" to the bar's menu only if users ask; Firefox has the pref `browser.urlbar.trimURLs` |
| Paste and go | In the bar's menu (`UrlbarInput.mjs:4692-4728`) [S] | "Paste and go to" or "Paste and search for" [S] | Ctrl+Shift+L too (Edge shortcuts page) | Not checked | Not documented | Firefox's | **Keep** |
| Switch to tab | Rows for open tabs; switching focuses the other window (`firefox.js:183`) | Rows marked as open; `@tabs` (`autocomplete_result.cc:1146-1175`) | Not checked | Not checked | Command Bar lists tabs | Firefox's | **Keep.** Our Firefox capture of this row is not valid (section 1) |
| Security sign | Trust panel icon: secure, insecure, warning, breached (`browser-trustPanel.js:428-460`) | Icon; "Not secure" text only when not secure (`location_bar_model_impl.cc:273-317`) | Chromium base | Not checked | Not checked | Firefox's | **Keep.** Recolour with Saqr tokens only |

| | |
| --- | --- |
| [Firefox ESR, typing "gi": github.com autofilled, suggestions, then history](../GALLERY.md) (`docs/research/img/firefox-esr-urlbar-typing-en-light-2026-12-10.png`) Firefox ESR, "gi": `github.com/` fills inline, then Google's suggestions | [Chrome, typing "gi"](../GALLERY.md) (`docs/research/img/chrome-urlbar-typing-en-light-2026-12-10.png`) Chrome, "gi": the same fill, then suggestions with entity rows |
| [Firefox 162 Arabic, typing](../GALLERY.md) (`docs/research/img/firefox-urlbar-typing-ar-light-2026-12-10.png`) Firefox 162 in Arabic: the list mirrors, the URL stays left to right | [Chrome Arabic dark, typing](../GALLERY.md) (`docs/research/img/chrome-urlbar-typing-ar-dark-2026-12-10.png`) Chrome in Arabic, dark |
| [Firefox ESR, empty address bar focused](../GALLERY.md) (`docs/research/img/firefox-esr-urlbar-zeroprefix-en-light-2026-12-10.png`) Firefox ESR, focus with nothing typed: top sites, then "Trending on Google" | [Chrome, empty address bar focused](../GALLERY.md) (`docs/research/img/chrome-urlbar-zeroprefix-en-light-2026-12-10.png`) Chrome: eight trending searches and nothing of the user's |
| [Firefox ESR, @ typed](../GALLERY.md) (`docs/research/img/firefox-esr-urlbar-at-shortcuts-en-light-2026-12-10.png`) Firefox ESR, `@`: engines, then bookmarks, tabs, history, actions | [Chrome, @ typed](../GALLERY.md) (`docs/research/img/chrome-urlbar-at-shortcuts-en-light-2026-12-10.png`) Chrome, `@`: AI Mode and Gemini lead |
| [Firefox ESR, Escape step 1](../GALLERY.md) (`docs/research/img/firefox-esr-urlbar-esc-1-en-light-2026-12-10.png`) Firefox ESR, first Escape: list closed, typed text kept | [Firefox ESR, Escape step 2](../GALLERY.md) (`docs/research/img/firefox-esr-urlbar-esc-2-en-light-2026-12-10.png`) Second Escape: the page address is back |
| [Firefox ESR, address bar context menu](../GALLERY.md) (`docs/research/img/firefox-esr-urlbar-ctx-en-light-2026-12-10.png`) Firefox ESR's address bar menu: Paste and Go | [Chrome, address bar context menu](../GALLERY.md) (`docs/research/img/chrome-urlbar-ctx-en-light-2026-12-10.png`) Chrome's: Paste and go, "Always show full URLs", an AI Mode switch |

More captures: [Firefox ESR "cairo"](../GALLERY.md) (`docs/research/img/firefox-esr-urlbar-search-en-light-2026-12-10.png`),
[Chrome "cairo"](../GALLERY.md) (`docs/research/img/chrome-urlbar-search-en-light-2026-12-10.png`),
[Firefox 162 Arabic "cairo", dark](../GALLERY.md) (`docs/research/img/firefox-urlbar-search-ar-dark-2026-12-10.png`),
[Brave](../GALLERY.md) (`docs/research/img/brave-urlbar-typing-en-light-2026-12-10.png`), [Vivaldi](../GALLERY.md) (`docs/research/img/vivaldi-urlbar-typing-en-light-2026-12-10.png`),
[Firefox ESR before Escape](../GALLERY.md) (`docs/research/img/firefox-esr-urlbar-esc-0-typed-en-light-2026-12-10.png`),
[Chrome Escape 1](../GALLERY.md) (`docs/research/img/chrome-urlbar-esc-1-en-light-2026-12-10.png`), [Chrome Escape 2](../GALLERY.md) (`docs/research/img/chrome-urlbar-esc-2-en-light-2026-12-10.png`).

## 3. New tab

| Area | Firefox ESR 153 | Chrome 159 | Edge 158 | Safari | Arc | Sadim today | Sadim decision and why |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Tiles | 1 row of 8 (`ActivityStream.sys.mjs:651-654`, `topsites/constants.mjs:5-6`) [S] | 8 most visited, or 10 own shortcuts; 6 shown collapsed with "Show more" (`ntp_tiles/constants.cc`, `most_visited.ts:231`) [S] | Quick links; count only from a community answer (UNVERIFIED) | Favorites, then Frequently Visited (support.apple.com/guide/safari/ibrw01514823) | No new tab page: the Command Bar opens | 1 row of 8; three default tiles plus "Add Shortcut" | **Keep 8 in one row.** Both leaders sit at 8 |
| Where tiles come from | Frecent history above "5 visits 30 days ago", then default sites, then sponsored, pins at fixed places, one per host (`TopSitesFeed.sys.mjs:1530-1801`) | Most visited from local history; no seeded sites on desktop (`chrome_most_visited_sites_factory.cc:38-48`) | Not checked | History and bookmarks | n/a | Firefox's, with Sadim's three default sites and no sponsored tiles | **Keep the logic; curate the defaults** ([content-and-ranking.md](content-and-ranking.md) section 3) |
| Tile icons | A 96 px favicon, else a bundled icon, else a page screenshot taken in a hidden tab (`TopSitesFeed.sys.mjs:2051-2068`) [S: rich icons] | Local favicon, else a letter (`most_visited.ts:796-806`) [S] | Not checked | Not checked | n/a | Wikipedia and YouTube have rich icons; Wasl shows a "W" letter tile labelled `wasl.sqr` ([sadim-m1-newtab-en](../GALLERY.md) (`docs/research/img/sadim-m1-newtab-en-2026-12-10.png`)) | **Change.** Bundle Wasl's and Nour's icons and names so no tile is a hostname or a letter |
| Search box | One box; typing moves into the address bar | One box ("Search Google or type a URL", later "Ask Google" with AI chips) [S] | One box with a news feed below | The Smart Search field is the only box | n/a | One box, "Search with Google" | **Keep one box.** Nour's name and icon once it is default |
| Everything else | Stories, weather, wallpapers, sponsored tiles, each a server call (`firefox.js:681-694`) | A doodle, a "Customize Chrome" card, a side panel | A feed and a layout choice at first run [S] | Sections the user turns on: Privacy Report, Reading List, iCloud Tabs | n/a | Sponsored, stories and weather off; the pencil button opens Firefox's customize panel (wallpapers, shortcuts, sections) | **Keep it empty.** Settings live in Settings (see [README](README.md), Settings) |
| Empty profile | 3 sponsored tiles, Wikipedia, YouTube, Reddit, Add-ons, "Add Shortcut" (observed in a fresh profile) | 2 tiles: Web Store and "Add shortcut" [S] | Not checked | Favorites from Apple's defaults | n/a | Wikipedia, YouTube, Wasl, "Add Shortcut" | **Change** to the curated list in [content-and-ranking.md](content-and-ranking.md) section 3 |

| | |
| --- | --- |
| [Firefox ESR new tab, seeded](../GALLERY.md) (`docs/research/img/firefox-esr-newtab-en-light-2026-12-10.png`) Firefox ESR after a week of use: 8 rich icons, one row | [Firefox 162 Arabic new tab](../GALLERY.md) (`docs/research/img/firefox-newtab-ar-light-2026-12-10.png`) Firefox 162 in Arabic: the row starts at the right; the tab is still «لسان جديد» |
| [Chrome new tab, empty profile](../GALLERY.md) (`docs/research/img/chrome-newtab-empty-en-light-2026-12-10.png`) Chrome, fresh profile: Web Store and "Add shortcut" only | [Chrome new tab, seeded](../GALLERY.md) (`docs/research/img/chrome-newtab-seeded-en-light-2026-12-10.png`) Chrome after use: 9 tiles plus "Add shortcut", letter icons where no favicon |
| [Chrome new tab, Ask Google](../GALLERY.md) (`docs/research/img/chrome-newtab-en-light-2026-12-10.png`) Chrome on a later launch: "Ask Google", AI chips, 6 tiles and "Show more" | [Vivaldi start page](../GALLERY.md) (`docs/research/img/vivaldi-newtab-en-light-2026-12-10.png`) Vivaldi: partner tiles (Booking, Walmart), weather and a privacy widget |

More: [Firefox ESR dark](../GALLERY.md) (`docs/research/img/firefox-esr-newtab-en-dark-2026-12-10.png`),
[Firefox 162 Arabic dark](../GALLERY.md) (`docs/research/img/firefox-newtab-ar-dark-2026-12-10.png`), [Chrome Arabic dark](../GALLERY.md) (`docs/research/img/chrome-newtab-ar-dark-2026-12-10.png`),
[Brave](../GALLERY.md) (`docs/research/img/brave-newtab-seeded-en-light-2026-12-10.png`).

## 4. Tabs

| Area | Firefox ESR 153 | Chrome 159 | Edge 158 | Safari | Arc | Sadim today | Sadim decision and why |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A link opened in a new tab | After the opener's last related tab, in order (`firefox.js:311`, `tabbrowser.js:4835-4884`) [S] | Right after the opener, then after its last child (`tab_strip_model.cc:6583-6624`) [S] | Chromium base | Not documented | In the sidebar | Firefox's | **Keep.** Same result in both |
| Ctrl+T | At the end (`insertAfterCurrent` false, `firefox.js:312`) [S] | At the end [S] | Chromium base | Not checked | Opens the Command Bar | Firefox's | **Keep** |
| Closing a tab | Its opener if set (`selectOwnerOnClose`), else the tab after it, else before (`tabbrowser.js:6264-6326`) [S] | A child of the closed tab, a sibling, then the opener (`tab_strip_model.cc:6631-6710`) [S] | Chromium base | Not checked | Not checked | Firefox's | **Keep.** Both return to the opener in the common case |
| Hover | A card with the title and host. The thumbnail prefs are on (`browser.tabs.hoverPreview.*`, `firefox.js:331-332`), but our ESR capture shows none [S] | A card with title, address and a thumbnail (`browser.hovercard.image_previews_enabled`) [S] | Not checked | "Hover a tab to preview it" (Safari tabs guide) | Not documented | Firefox's card | **Keep.** Check on Windows whether the thumbnail shows |
| Memory use on hover | No | Optional; Brave shows it by default [S] | Not checked | No | No | No | **Leave out.** Firefox has `about:processes` (Shift+Esc) |
| Many tabs | Shrink to 76 px, then scroll with arrows (`tabs.js:68-118`) [S] | Shrink to the icon, no scrolling seen [S] | Chromium base | Not checked | Sidebar scrolls | Vertical tabs: the list scrolls | **Keep** vertical tabs, which never shrink |
| Vertical tabs | Off; in Firefox 162 the sidebar starts collapsed and the button expands it (`SidebarManager.sys.mjs:47-245`) [S] | Off; "Show Tabs Vertically" in the strip's menu (`vertical_tabs.enabled`) [S] | Off; a button at the top left (explore.microsoft.com, vertical tabs) | No | The only layout | On, expanded, at the inline start | **Keep on** `[CONFIRM]`; Arc's own numbers say most users never left defaults, so the default matters ([apple-and-sidebar-browsers.md](apple-and-sidebar-browsers.md)) |
| Groups | On, colours and names, smart naming by a model (`firefox.js:333-343`) [S] | Named, coloured, saved when closed (support.google.com/chrome/answer/2391819) | Not checked | Tab Groups in the sidebar | Folders and Spaces | On; smart naming off (its model downloads from Mozilla) | **Keep** |
| Unloading idle tabs | Only on low memory, and only on Windows and macOS; never tabs with sound, video calls or picture in picture, or used in the last 10 minutes (`TabUnloader.sys.mjs`, `firefox.js:354-356`) | Memory Saver, three levels, 2 hours by default (`user_tuning/prefs.h:24-51`) [S] | Sleeping tabs: 2 hours on the support page, 15 minutes on the policy page (both pages cited in section 13) | Not documented | Archives tabs untouched for 12 hours (Arc 2021 notes) | Low-memory unloading on every platform | **Keep.** Unloading only under pressure loses nothing the user is reading |
| Ctrl+Tab order | Strip order (`browser.ctrlTab.sortByRecentlyUsed` false) | Strip order; "Switch between two most recently used tabs" in Appearance [S] | Not checked | Strip order (Safari shortcuts) | Not documented | Firefox's | **Keep** |

| | |
| --- | --- |
| [Firefox ESR, related tabs](../GALLERY.md) (`docs/research/img/firefox-esr-tabs-related-en-light-2026-12-10.png`) Firefox ESR: "Child page 1" and "2" open after the opener, in order | [Chrome, related tabs](../GALLERY.md) (`docs/research/img/chrome-tabs-related-en-light-2026-12-10.png`) Chrome: the same order |
| [Firefox ESR, hover](../GALLERY.md) (`docs/research/img/firefox-esr-tab-hover-en-light-2026-12-10.png`) Firefox ESR hover: title and host, no thumbnail | [Brave, hover card with memory use](../GALLERY.md) (`docs/research/img/brave-tab-hover-en-light-2026-12-10.png`) Brave hover: memory use, and the "isn't your default browser" bar |
| [Firefox ESR, many tabs](../GALLERY.md) (`docs/research/img/firefox-esr-tabs-overflow-en-light-2026-12-10.png`) Firefox ESR with many tabs: shrunk, then scroll arrows | [Chrome, many tabs](../GALLERY.md) (`docs/research/img/chrome-tabs-overflow-en-light-2026-12-10.png`) Chrome with many tabs: icons only |
| [Firefox 162 vertical tabs, expanded](../GALLERY.md) (`docs/research/img/firefox-vtabs-expanded-en-light-2026-12-10.png`) Firefox 162 vertical tabs, expanded | [Firefox 162 vertical tabs, Arabic dark](../GALLERY.md) (`docs/research/img/firefox-vtabs-expanded-ar-dark-2026-12-10.png`) In Arabic the sidebar moves to the right |
| [Firefox 162 tab group](../GALLERY.md) (`docs/research/img/firefox-vtabs-group-en-light-2026-12-10.png`) A named group, "Research", in vertical tabs | [Chrome, vertical tabs option](../GALLERY.md) (`docs/research/img/chrome-ctx-tabstrip-vertical-en-light-2026-12-10.png`) Chrome's strip menu: "Show Tabs Vertically" |

More: [Firefox 162 Arabic related tabs](../GALLERY.md) (`docs/research/img/firefox-tabs-related-ar-light-2026-12-10.png`),
[Firefox ESR Ctrl+T position](../GALLERY.md) (`docs/research/img/firefox-esr-tabs-newtab-position-en-light-2026-12-10.png`),
[Chrome Ctrl+T position](../GALLERY.md) (`docs/research/img/chrome-tabs-newtab-position-en-light-2026-12-10.png`),
[Firefox ESR close returns to opener](../GALLERY.md) (`docs/research/img/firefox-esr-tabs-owner-close-en-light-2026-12-10.png`),
[Chrome close returns to opener](../GALLERY.md) (`docs/research/img/chrome-tabs-owner-close-en-light-2026-12-10.png`),
[Chrome hover](../GALLERY.md) (`docs/research/img/chrome-tab-hover-en-light-2026-12-10.png`),
[Firefox 162 Arabic many tabs](../GALLERY.md) (`docs/research/img/firefox-tabs-overflow-ar-light-2026-12-10.png`),
[Chrome Arabic many tabs](../GALLERY.md) (`docs/research/img/chrome-tabs-overflow-ar-dark-2026-12-10.png`),
[Firefox 162 collapsed](../GALLERY.md) (`docs/research/img/firefox-vtabs-collapsed-en-light-2026-12-10.png`),
[Firefox 162 collapsed, hover](../GALLERY.md) (`docs/research/img/firefox-vtabs-hover-en-light-2026-12-10.png`).

### 4.1 Tab menu

Firefox ESR's order (`browser.xhtml:410-536`): New Tab, groups, split view, Reload, Mute, Pin, Unload, Duplicate, Ask
AI chatbot, Bookmark, Note, Move, Container, Select All, Share, Send to Device, Close, Close Duplicates, Close
Multiple, Reopen Closed. Chrome's (`tab_menu_model.cc:321-710`): New tab to the right, split view, groups, move to
window, Reload, Duplicate, Pin, Mute site, share and AI items, reading list, then the close items. The two agree on
what is there; the order differs. **Sadim keeps Firefox's order** and removes the rows for services it switches off:
Send to Device (Sync is off) and Ask AI chatbot (`browser.ml.chat.menu` is already false; the Wasl panel has its own
attach button).

| | |
| --- | --- |
| [Firefox ESR tab menu](../GALLERY.md) (`docs/research/img/firefox-esr-ctx-tab-en-light-2026-12-10.png`) Firefox ESR's tab menu | [Chrome tab menu](../GALLERY.md) (`docs/research/img/chrome-ctx-tab-en-light-2026-12-10.png`) Chrome's tab menu |

[Firefox 162 Arabic tab menu](../GALLERY.md) (`docs/research/img/firefox-ctx-tab-ar-light-2026-12-10.png`).

## 5. Back, forward and the page menus

- **History behind Back.** In both Firefox and Chrome a long press or a right click on Back lists the tab's history;
  Chrome adds "Show full history" at the end [S]. **Keep.**
- **Page menu (right click on a page).** Firefox: an icon row (Back, Forward, Reload, Bookmark), Save Page As, Select
  All, Take Screenshot, View Page Source, Inspect (`browser.xhtml:1117-1556`). Chrome: Back, Forward, Reload, Save as,
  Print, Cast, Lens, Read anything, Send to your devices, QR code, Translate, then View page source and Inspect
  (`render_view_context_menu.cc:2685-2862`). **Keep Firefox's.**
- **Link menu.** Both lead with "Open Link in New Tab", then window and private window, then save and copy. Firefox adds
  Split View, Container and Preview Link. **Keep**, minus Send Link to Device.
- **Selection menu.** Both offer Copy, then "Search <engine> for ...", then Translate. Firefox's "Ask an AI Chatbot"
  submenu appears here too; in Arabic it and "Send to Mobile" stayed in English [S]. Sadim already hides the AI item.
  **Keep**, with Nour as the engine.
- **Image menu.** The same items in a slightly different order. Firefox adds Copy Text From Image (on-device text
  recognition). **Keep.**

| | |
| --- | --- |
| [Firefox ESR back long press](../GALLERY.md) (`docs/research/img/firefox-esr-back-longpress-en-light-2026-12-10.png`) Firefox ESR: long press on Back | [Chrome back long press](../GALLERY.md) (`docs/research/img/chrome-back-longpress-en-light-2026-12-10.png`) Chrome: the same list with "Show full history" |
| [Firefox ESR link menu](../GALLERY.md) (`docs/research/img/firefox-esr-ctx-link-en-light-2026-12-10.png`) Firefox ESR's link menu | [Chrome link menu](../GALLERY.md) (`docs/research/img/chrome-ctx-link-en-light-2026-12-10.png`) Chrome's link menu |
| [Firefox 162 Arabic link menu](../GALLERY.md) (`docs/research/img/firefox-ctx-link-ar-light-2026-12-10.png`) Firefox 162 in Arabic: «Ask an AI Chatbot» left untranslated | [Chrome Arabic link menu](../GALLERY.md) (`docs/research/img/chrome-ctx-link-ar-dark-2026-12-10.png`) Chrome in Arabic: every row translated |

More: [Firefox ESR page menu](../GALLERY.md) (`docs/research/img/firefox-esr-ctx-page-en-light-2026-12-10.png`),
[Chrome page menu](../GALLERY.md) (`docs/research/img/chrome-ctx-page-en-light-2026-12-10.png`),
[Firefox ESR selection](../GALLERY.md) (`docs/research/img/firefox-esr-ctx-selection-en-light-2026-12-10.png`),
[Chrome selection](../GALLERY.md) (`docs/research/img/chrome-ctx-selection-en-light-2026-12-10.png`),
[Firefox ESR image](../GALLERY.md) (`docs/research/img/firefox-esr-ctx-image-en-light-2026-12-10.png`), [Chrome image](../GALLERY.md) (`docs/research/img/chrome-ctx-image-en-light-2026-12-10.png`).

## 6. The main menu

Firefox ESR (`browser.xhtml:4227-4406`): account, New tab, New window, New private window, Bookmarks, History, Tab
groups, Downloads, Passwords, Extensions and themes, Print, Save page, Find in page, Translate page, Zoom row and full
screen, Settings, More tools, Report broken site, Help, Quit. Chrome (`app_menu_model.cc:2163-2560`): New tab, New
window, New Incognito window, profile, Passwords and autofill, History, Downloads, Bookmarks and lists, Tab groups,
Extensions, Delete browsing data, Zoom, Print, Gemini, Lens, Translate, Find and edit, Cast save and share, More
tools, Help, Settings, Exit. Both lead with "new" items and keep Settings near the end. Vivaldi puts a full menu bar
behind its logo [S].

**Sadim keeps Firefox's menu** and checks that the rows for Mozilla services it turns off (the account row, "Report
broken site") are hidden. Settings stays one click away in this menu.

| | |
| --- | --- |
| [Firefox ESR main menu](../GALLERY.md) (`docs/research/img/firefox-esr-menu-en-light-2026-12-10.png`) Firefox ESR's main menu | [Chrome main menu](../GALLERY.md) (`docs/research/img/chrome-menu-en-light-2026-12-10.png`) Chrome's main menu |
| [Firefox 162 Arabic main menu](../GALLERY.md) (`docs/research/img/firefox-menu-ar-light-2026-12-10.png`) Firefox 162 in Arabic: the menu opens from the left | [Chrome Arabic main menu](../GALLERY.md) (`docs/research/img/chrome-menu-ar-dark-2026-12-10.png`) Chrome in Arabic, dark |

[Vivaldi's menu](../GALLERY.md) (`docs/research/img/vivaldi-menu-en-light-2026-12-10.png`).

## 7. Settings

| Area | Firefox ESR 153 | Chrome 159 | Edge 158 | Safari | Arc | Sadim today | Sadim decision and why |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Shape | A redesigned page ("Same settings, new look!"), about 14 sections; General is gone (`firefox.js:1451`, `preferences.js:163-183`) [S] | A flat list of about 15 sections (`settings_menu.html.ts`) [S] | "System and performance" is one section; the full list UNVERIFIED | 10 panes (support.apple.com/guide/safari/ibrwcd8bc28e) | UNVERIFIED (no help page left) | Firefox's redesign; Mozilla's fox promo card still shows ([sadim-m1-settings-ar](../GALLERY.md) (`docs/research/img/sadim-m1-settings-ar-2026-12-10.png`)) | **Keep the redesign.** Hide every card and section for a service Sadim turns off |
| Search inside Settings | A field at the top; Ctrl+F focuses it; "language" found the Languages section (`findInPage.js`) [S] | A field at the top [S] | Not checked | No search field | n/a | Firefox's | **Keep** |
| Theme and dark mode | Appearance: website appearance and browser theme | Appearance: Mode (Device, Light, Dark) and theme [S] | Not checked | Follows the system (support.apple.com/guide/mac-help/mchl52e1c2d2) | n/a | Firefox's | **Keep.** Follows the system by default |
| Fonts and zoom | Accessibility | Appearance | Not checked | Advanced | n/a | Firefox's | **Keep** |
| Language | Languages | Languages [S] | Not checked | System | n/a | Firefox's; follows the system (`intl.locale.requested` empty) | **Keep** |
| Search engine | Search | Search engine | Not checked | Search | n/a | Firefox's; Google default | **Keep the place; Nour default** `[CONFIRM]` |
| Tabs and layout | Tabs and browsing: vertical or horizontal | Appearance: "Tab position", side panel position [S] | Vertical tabs button | Tabs pane: Separate or Compact | n/a | Firefox's | **Keep** |
| Performance | Tabs and browsing, Performance | Performance: Memory Saver off by default, three levels [S] | System and performance: sleeping tabs | None | n/a | Firefox's | **Keep** |

| | |
| --- | --- |
| [Firefox ESR settings](../GALLERY.md) (`docs/research/img/firefox-esr-settings-en-light-2026-12-10.png`) Firefox ESR's redesigned settings: search at the top, about 14 sections | [Chrome settings, Appearance](../GALLERY.md) (`docs/research/img/chrome-settings-appearance-en-light-2026-12-10.png`) Chrome's Appearance: mode, tab position, side panel position |
| [Firefox 162 Arabic settings](../GALLERY.md) (`docs/research/img/firefox-settings-ar-light-2026-12-10.png`) Firefox 162 in Arabic: mirrored; Mozilla's fox card and «لسان» remain | [Chrome Arabic settings](../GALLERY.md) (`docs/research/img/chrome-settings-ar-dark-2026-12-10.png`) Chrome in Arabic, dark: mirrored, every section translated |

More: [Firefox ESR settings search](../GALLERY.md) (`docs/research/img/firefox-esr-settings-search-en-light-2026-12-10.png`),
[Chrome settings home](../GALLERY.md) (`docs/research/img/chrome-settings-en-light-2026-12-10.png`),
[Chrome Performance](../GALLERY.md) (`docs/research/img/chrome-settings-performance-en-light-2026-12-10.png`),
[Brave Appearance](../GALLERY.md) (`docs/research/img/brave-settings-appearance-en-light-2026-12-10.png`).

The rule for where controls live is in [README.md](README.md), Settings: every preference is in Settings, reached
from one menu control; none sits on the new tab or the toolbar.

## 8. Prompts and in-page interface

| Area | Firefox ESR 153 | Chrome 159 | Edge 158 | Safari | Arc | Sadim today | Sadim decision and why |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Location and other permissions | A panel under the address bar: Allow, Block, "Remember this decision" unticked (`PermissionUI.sys.mjs:858-1000`) [S] | A chip in the address bar after a user gesture, else a bubble: "Allow while visiting the site", "Allow this time", "Never allow" (`permission_prompt_factory.cc:130-281`) [S] | Chromium base | Not checked | Not checked | Firefox's | **Keep.** Firefox's is already "this time" by default |
| Save password | A panel after a real submit with typed input; Not now, Save, a menu with Never (`LoginManagerChild.sys.mjs:2275-2510`) [S] | A bubble with the same three choices and a line on where passwords are kept [S] | Chromium base | Not checked | Not checked | Firefox's; Relay off | **Keep** |
| Downloads | The panel opens for the first download; later ones animate the button; saves to Downloads without asking (`firefox.js:249-258`) [S] | A download bubble by the address bar [S] | Chromium base | Not checked | Not checked | Firefox's | **Keep.** Brave asked where to save; Firefox and Chrome do not |
| Find in page | A bar at the bottom; "Highlight All" off (`tabbrowser.js:1055-1070`) [S] | A small box at the top right; F3 and Ctrl+G for next [S] | F3 | Command-F | Not checked | Firefox's | **Keep.** Recolour only |
| Zoom | Remembered per site; the address bar shows the percentage only when it is not 100% (`ZoomUI.sys.mjs:115-183`) [S] | A bubble that closes after 1.5 seconds, and an icon (`zoom_bubble_view.cc:62-66`) [S] | Chromium base | Not checked | Not checked | Firefox's | **Keep** |
| Full screen | A notice for 3 seconds, "Exit Full Screen (Esc)" (`greprefs.js:1191-1194`) [S] | A notice for 3.8 seconds; hold Esc (`exclusive_access_bubble.h:16-34`) [S] | Chromium base | Not checked | Not checked | Firefox's | **Keep** |
| Picture in picture | A toggle on videos at least 45 seconds long and 140 px (`PictureInPictureChild.sys.mjs:1999-2010`) [S] | A site permission (support.google.com/chrome/answer/114662); window not captured | Not checked | Not checked | Not checked | Firefox's | **Keep** |
| Reader view | An icon in the address bar on articles; F9 on Windows, Ctrl+Alt+R on Linux (`AboutReaderParent.sys.mjs:126-191`) [S] | "Reading mode" in a side panel, from the page menu [S] | Immersive Reader, F9 (Edge shortcuts page) | Reader, Shift-Command-R | Not documented | Firefox's | **Keep** |
| Translation | Offers itself on a page in another language, on the device [S: Arabic page, English interface] | In the cloud ([README.md](README.md)) | In the cloud (same) | Not checked | Not checked | Firefox's; models download from Mozilla `[CONFIRM]` | **Keep** on-device translation |

| | |
| --- | --- |
| [Firefox ESR location prompt](../GALLERY.md) (`docs/research/img/firefox-esr-permission-location-en-light-2026-12-10.png`) Firefox ESR: Allow or Block; "Remember this decision" unticked | [Chrome location prompt](../GALLERY.md) (`docs/research/img/chrome-permission-location-en-light-2026-12-10.png`) Chrome: three choices, "Allow while visiting the site" first |
| [Firefox ESR save password](../GALLERY.md) (`docs/research/img/firefox-esr-password-save-en-light-2026-12-10.png`) Firefox ESR's save-password panel | [Chrome save password](../GALLERY.md) (`docs/research/img/chrome-password-save-en-light-2026-12-10.png`) Chrome's bubble says where passwords go |
| [Firefox ESR downloads](../GALLERY.md) (`docs/research/img/firefox-esr-downloads-panel-en-light-2026-12-10.png`) Firefox ESR's downloads panel | [Chrome downloads](../GALLERY.md) (`docs/research/img/chrome-downloads-panel-en-light-2026-12-10.png`) Chrome's download bubble |

More: [Firefox 162 Arabic location prompt](../GALLERY.md) (`docs/research/img/firefox-permission-location-ar-light-2026-12-10.png`),
[Brave downloads](../GALLERY.md) (`docs/research/img/brave-downloads-panel-en-light-2026-12-10.png`),
[Firefox ESR find](../GALLERY.md) (`docs/research/img/firefox-esr-find-en-light-2026-12-10.png`), [Chrome find](../GALLERY.md) (`docs/research/img/chrome-find-en-light-2026-12-10.png`),
[Firefox ESR zoom](../GALLERY.md) (`docs/research/img/firefox-esr-zoom-en-light-2026-12-10.png`), [Chrome zoom](../GALLERY.md) (`docs/research/img/chrome-zoom-en-light-2026-12-10.png`),
[Firefox ESR full screen](../GALLERY.md) (`docs/research/img/firefox-esr-fullscreen-notice-en-light-2026-12-10.png`),
[Chrome full screen](../GALLERY.md) (`docs/research/img/chrome-fullscreen-notice-en-light-2026-12-10.png`),
[Firefox ESR picture in picture](../GALLERY.md) (`docs/research/img/firefox-esr-pip-en-light-2026-12-10.png`),
[Firefox ESR reader](../GALLERY.md) (`docs/research/img/firefox-esr-reader-en-light-2026-12-10.png`),
[Firefox 162 Arabic reader, dark](../GALLERY.md) (`docs/research/img/firefox-reader-ar-dark-2026-12-10.png`),
[Chrome reading mode](../GALLERY.md) (`docs/research/img/chrome-reading-mode-en-light-2026-12-10.png`).

## 9. Side panels and the assistant

| Area | Firefox ESR 153 | Chrome 159 | Edge 158 | Safari | Arc | Sadim today | Sadim decision and why |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Assistant panel | The chatbot sidebar asks the user to pick an outside provider (Claude, ChatGPT, Copilot, Gemini, Le Chat and others) [S] | Gemini, Lens and reading mode in a side panel | Copilot in the sidebar; reads the page, tabs and history unless turned off (support.microsoft.com, Copilot in Edge) | None | None | Wasl only, in the same sidebar; no page sent unless attached | **Keep.** Brave's Leo attaches the page on open [S]; Sadim's attach-only rule stays |
| Split view | On (`firefox.js:1039`) | Shift+Alt+N [S] | Not checked | No | Option-click (Arc 2021 notes) | On | **Keep** |
| History and bookmarks | Sidebar (Ctrl+H, Ctrl+B) and the Library window | Full pages in a tab (Ctrl+H, Ctrl+Shift+O) | Pages (Ctrl+H) | Sidebar | Sidebar | Sidebar | **Keep** |

| | |
| --- | --- |
| [Firefox ESR chatbot sidebar](../GALLERY.md) (`docs/research/img/firefox-esr-chatbot-sidebar-en-light-2026-12-10.png`) Stock Firefox ESR: pick one of five outside chatbots | [Brave Leo side panel](../GALLERY.md) (`docs/research/img/brave-sidepanel-en-light-2026-12-10.png`) Brave: Leo opens with the page already attached |

[Chrome split view](../GALLERY.md) (`docs/research/img/chrome-splitview-en-light-2026-12-10.png`).

## 10. Sessions and crashes

| Area | Firefox ESR 153 | Chrome 159 | Edge 158 | Safari | Arc | Sadim today | Sadim decision and why |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Start | Home page; the last session is kept for "Restore previous session" in History (`firefox.js:80`, `SessionStartup.sys.mjs:414-431`) | New tab; "Continue where you left off" offered in a banner [S] | Not checked | Not checked | Keeps the sidebar | Firefox's | **Change** `[CONFIRM]`: restore the previous session (`browser.startup.page` 3). Chrome offers it and a sidebar of tabs implies it |
| After one crash | Restores silently (`resume_from_crash` true) [S] | A "Restore pages?" bubble with a Restore button (`session_crashed_bubble_view.cc:239-308`) [S] | Not checked | Not checked | Not checked | Firefox's | **Keep** |
| After a second crash in a row | Shows "Sorry. We're having trouble getting your pages back." with a list of tabs to untick (`SessionStore.sys.mjs:7452-7500`, `max_resumed_crashes` 1) [S] | The same bubble | Not checked | Not checked | Not checked | Firefox's page, in Mozilla's words | **Keep the logic;** rewrite the page's text in Sadim's voice |

| | |
| --- | --- |
| [Firefox ESR, after one crash](../GALLERY.md) (`docs/research/img/firefox-esr-crash-autorestore-en-light-2026-12-10.png`) Firefox ESR after one crash: the tabs are simply back | [Firefox ESR, after a second crash](../GALLERY.md) (`docs/research/img/firefox-esr-crash-sessionrestore-en-light-2026-12-10.png`) After a second crash: choose tabs to restore |
| [Chrome, after a crash](../GALLERY.md) (`docs/research/img/chrome-crash-restore-en-light-2026-12-10.png`) Chrome: "Restore pages?" | [Chrome, continue where you left off](../GALLERY.md) (`docs/research/img/chrome-startup-en-light-2026-12-10.png`) Chrome's banner offering to restore tabs on every start |

## 11. Default browser prompt and first run

- **Firefox.** Never on the first start; from the second start a dialog over the window: "Make Firefox your default
  browser?", "Set as default browser", "Not now", and "Don't show this message again". In release and ESR there is no
  cap on how often it returns (`DefaultBrowserCheck.sys.mjs:130-224`, `firefox.js:73-78`). Not seen in our virtual
  display; read from source.
- **Chrome.** An infobar, "isn't your default browser", that returns after 21 days, at most 5 times
  (`default_browser_prompt_manager.cc:48-92`). Brave showed it at once and it pushed the page about 50 px down
  [S: [brave-startup](../GALLERY.md) (`docs/research/img/brave-startup-en-light-2026-12-10.png`)].
- **First run.** Chrome on Linux showed a terms dialog, then a dialog with "Make Google Chrome the default browser" and
  "Automatically send usage statistics" both ticked, then a sign-in screen. Edge asked for a new tab layout, then
  pitched sync. Firefox ESR showed its welcome and terms dialog [S].
- **Sadim decision.** Ask once, on the second start, in the same dialog as Firefox, and stop after the user says "Not
  now" twice (Chrome's cap is kinder than Firefox's none). Nothing pre-ticked, no account, no terms dialog
  ([README.md](README.md), Installation, already says at most three skippable screens). `[CONFIRM]` the cap.

| | |
| --- | --- |
| [Chrome first-run dialog, two boxes ticked](../GALLERY.md) (`docs/research/img/chrome-firstrun-dialog-en-light-2026-12-10.png`) Chrome: both boxes ticked before the user reads them | [Edge first run, layout choice](../GALLERY.md) (`docs/research/img/edge-firstrun-step2-en-light-2026-12-10.png`) Edge: choose a new tab layout |

More: [Chrome terms](../GALLERY.md) (`docs/research/img/chrome-firstrun-terms-en-light-2026-12-10.png`),
[Edge sync pitch](../GALLERY.md) (`docs/research/img/edge-firstrun-step3-en-light-2026-12-10.png`),
[Firefox ESR welcome](../GALLERY.md) (`docs/research/img/firefox-esr-firstrun-en-light-2026-12-10.png`).

## 12. Keyboard shortcuts

Firefox's shortcuts come from `browser.xhtml:243-404`; Chrome's from support.google.com/chrome/answer/157179; Edge's
from its shortcuts page (section 13). Most match. The rows that differ:

| Action | Firefox (Windows / Linux) | Chrome | Edge | Safari (Mac) | Sadim decision and why |
| --- | --- | --- | --- | --- | --- |
| Private window | Ctrl+Shift+P | Ctrl+Shift+N | Ctrl+Shift+N | Not checked | **Keep** Firefox's; Ctrl+Shift+N reopens a closed window in Firefox |
| Downloads | Ctrl+J / Ctrl+Shift+Y | Ctrl+J | Ctrl+J | Not checked | **Keep** |
| History | Ctrl+H sidebar | Ctrl+H page | Ctrl+H | Not checked | **Keep** |
| Reader | F9 / Ctrl+Alt+R | none listed | F9 | Shift-Command-R | **Keep** |
| Tab 1 to 8 | Ctrl+1..8 / Alt+1..8 on GNOME | Ctrl+1..8 | Not checked | Command-1..8 | **Keep** |
| Assistant | Ctrl+Alt+X opens the chatbot sidebar | none listed | Not checked | Not checked | **Keep** Ctrl+Alt+X for Wasl; Ctrl+Shift+J stays the Browser Console (AGENTS.md section 7) |
| Find next | Ctrl+G or F3 | Ctrl+G; F3 opens find | F3 opens find | Not checked | **Keep** |

## 13. Sources opened for this file

Firefox ESR 153.9.0 files are in the shipped `omni.ja` and in
`https://hg.mozilla.org/releases/mozilla-esr153/raw-file/f358a201fbf6d2eac0fbb60c7b3cc5a44a864fc2/<path>`; Mozilla's
ranking page is https://firefox-source-docs.mozilla.org/browser/urlbar/ranking.html. Chromium files are
`https://chromium.googlesource.com/chromium/src/+/main/<path>`. Other pages:

- https://support.google.com/chrome/answer/157179?hl=en&co=GENIE.Platform%3DDesktop (Chrome shortcuts)
- https://support.google.com/chrome/answer/2391819?hl=en&co=GENIE.Platform%3DDesktop (Chrome tabs)
- https://support.google.com/chrome/answer/11032183?hl=en&co=GENIE.Platform%3DDesktop (Chrome new tab)
- https://support.google.com/chrome/answer/12929150?hl=en (Memory Saver)
- https://support.google.com/chrome/answer/114662?hl=en&co=GENIE.Platform%3DDesktop (site settings)
- https://support.apple.com/guide/safari/search-the-internet-sfrid73436cb/mac
- https://support.apple.com/guide/safari/customize-searching-ibrwe75c2a3c/mac
- https://support.apple.com/guide/safari/customize-your-start-page-ibrw01514823/mac
- https://support.apple.com/guide/safari/use-tabs-for-webpages-sfri11576/mac
- https://support.apple.com/guide/safari/keyboard-shortcuts-and-gestures-cpsh003/mac
- https://support.apple.com/guide/safari/change-safari-settings-ibrwcd8bc28e/mac
- https://support.apple.com/guide/mac-help/use-a-light-or-dark-appearance-mchl52e1c2d2/mac
- https://support.microsoft.com/en-us/topic/learn-about-performance-features-in-microsoft-edge-7b36f363-2119-448a-8de6-375cfd88ab25
- https://learn.microsoft.com/en-us/deployedge/microsoft-edge-browser-policies/sleepingtabstimeout
- https://explore.microsoft.com/en-us/edge/features/vertical-tabs
- https://support.microsoft.com/en-us/microsoft-edge/keyboard-shortcuts-in-microsoft-edge-50d3edab-30d9-c7e4-21ce-37fe2713cfad
- https://support.microsoft.com/en-us/microsoft-copilot/getting-started-with-copilot-in-microsoft-edge
- https://resources.arc.net/hc/en-us/articles/44412972248471-Arc-Sunset-Key-Dates-and-What-to-Expect
- https://resources.arc.net/hc/en-us/articles/20498463803799-Arc-for-macOS-2021-Release-Notes
- https://resources.arc.net/hc/en-us/articles/20498293324823-Arc-for-macOS-2024-2026-Release-Notes
- https://help.vivaldi.com/desktop/tabs/tab-bar/ and https://vivaldi.com/blog/new-tab-opening-closing-behavior-vivaldi/
- https://brave.com/blog/vertical-tabs/

UNVERIFIED in this file: Edge's quick link count, its settings sections and its sleeping-tab default (its two pages
disagree); Chrome's tab strip scrolling and its picture-in-picture window; Safari's password pane; every Arc setting.
