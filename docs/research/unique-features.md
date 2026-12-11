# Features that set Sadim apart

Research for the first Sadim features beyond Firefox's own: address bar actions, tab search, split view, reader view
for Arabic, Hijri dates and Arabic as a language with regional features as options. Written 2026-12-10 against Firefox ESR 153.9.0 (`upstream.txt`),
with hands-on runs of stock Firefox ESR 153.9.0, Zen 1.26b and Vivaldi on Linux (Xvfb, 1440 by 900, fresh
profiles, English and Arabic). Source paths are in the Firefox ESR 153.9.0 tree unless named otherwise. A claim
without a source or a run is marked UNVERIFIED. Other browsers are named here for research only; their names never
appear in Sadim's interface or copy.

The general browser and fork research is in `docs/research/` from #13 (`firefox-forks.md`,
`apple-and-sidebar-browsers.md`, `chromium-browsers.md`); this page depends on it and does not repeat it.

## Summary

| Feature | Sadim's choice | Status (this branch) |
| --- | --- | --- |
| Command palette | Extend Firefox's address bar actions; F2 and ">" list them all | Built, unit-tested, run inside stock ESR |
| Tab search | An action that enters Firefox's "%" open-tabs mode | Built, run inside stock ESR |
| Split view | Actions to open and end it; gold splitter, footer on Saqr surfaces | Built; styling checked only in the CI build |
| Reader view for Arabic | IBM Plex Sans Arabic, larger, more line space, no italics; Saqr colours | Built; checked only in the CI build |
| Publication date in reader | Gregorian, plus Hijri when the user turns it on | Built, unit-tested |
| Hijri dates in the frame | One setting in Regional, off by default; history, downloads, page details | Built for mozIntl users; sidebar and Firefox View headings deferred |
| Workspaces | Not built: tab groups and profiles cover it | Deferred, reason below |
| Arabic spell check | Not bundled: Firefox's dictionary link stays | Deferred, `[CONFIRM]` |

## 1. Command palette (address bar actions)

### How others do it

- **Firefox ESR 153** already has one. `browser/components/urlbar/ActionsProviderQuickActions.sys.mjs` matches the
  typed text against each action's words (every prefix of each word list entry, and exact keywords) and shows
  matching actions as buttons under the first result ("Press tab to select"). Typing ">" (`RESTRICT_TOKENS.ACTION`,
  `browser/components/urlbar/content/UrlbarShared.mjs:54`) enters an Actions search mode that lists every action as
  a button (`UrlbarProviderActionsSearchMode.sys.mjs`). The default list is in
  `QuickActionsLoaderDefault.sys.mjs` (`DEFAULT_ACTIONS`): add-ons, bookmarks, clear history, downloads, extensions,
  help, Firefox View, inspector, colour picker, library, passwords, mute, print, private window, refresh, restart,
  save as PDF, screenshot, settings, themes, translate, update, view source, Labs. Mozilla documents it at
  https://support.mozilla.org/en-US/kb/quick-actions-firefox-search-bar and announced the "@actions" entry point at
  https://blog.mozilla.org/en/firefox/address-bar/. Prefs: `browser.urlbar.suggest.quickactions` (true),
  `browser.urlbar.shortcuts.actions` (true), `browser.urlbar.quickactions.minimumSearchString` (3).
  Run 2026-12-10: ">" lists 24 actions; typing "scre" offers "Take a screenshot". Two of them, help and Labs, open
  Mozilla's pages (`support.mozilla.org`, `about:preferences#experimental`).
- **Zen 1.26b** (a Firefox fork, MPL-2.0, https://github.com/zen-browser/desktop) replaces it with its own provider:
  `modules/ZenUBActionsProvider.sys.mjs` and `ZenUBGlobalActions.sys.mjs` in its omni.ja, with fuzzy scoring and the
  pref `zen.urlbar.suggestions.quick-actions`. Its Arabic strings (`zen-command-palette.ftl` under `ar`) are the
  English text, untranslated. In both runs (English and Arabic) typing "split" or "new split" showed only a web
  search, no action (cause UNVERIFIED; possibly a minimum score). The address bar floats centred when typing.

  [Zen 1.26b in Arabic: typing "new split" offers only a web search](../GALLERY.md) (`docs/research/img/zen-actions-ar-2026-12-10.png`)
- **Vivaldi** has Quick Commands, a centred overlay on F2 (macOS: ⌘E), searching commands, tabs, history and
  bookmarks (https://help.vivaldi.com/desktop/shortcuts/quick-commands/). Run 2026-12-10: "split" gave a web search
  and "Create note", no tiling command, in English and in Arabic; the Arabic interface translates the labels but
  keeps the window left to right (panel bar on the left, tabs from the left).
- **Arc** opens a Command Bar on ⌘T (https://start.arc.net/command-bar-actions,
  https://resources.arc.net/hc/en-us). Arc runs only on macOS and Windows, so it was not run here; The Browser
  Company announced the end of Arc (secondary reports, for example
  https://www.unite.ai/the-browser-company-will-sunset-arc-and-shift-focus-to-dia/; the original announcement is
  UNVERIFIED here).

### Threats

An action runs browser code. Sadim's actions run only on the user's pick in the address bar, which is chrome; no
web page can reach them. They add no window actor, message listener or Experiment API (security rule R2.1 in #15).
Each action calls an existing Firefox command (`View:ReaderView`, `cmd_translate`, `BrowserCommands.addTabSplitView`,
`gBrowser.removeAllDuplicateTabs`, `SidebarController.toggleVerticalTabs`, `openPreferences`). Closing duplicate
tabs goes through `warnAboutClosingTabs`, Firefox's own confirmation.

The Wasl and Tor actions call hooks other Sadim features put on the window (`SadimWasl.run(action, window)`,
`SadimTor.openWindow(window)`). They appear only when the hook exists (checked with `typeof`), so a build without
those features shows nothing broken.

### Cost and licence

No dependency. Firefox's provider is MPL-2.0 and used as is. Picking an action records Firefox's Glean metric
`urlbarQuickaction.picked`; telemetry is compiled out and turned off in Sadim (`settings/prefs.js`), so nothing is
sent.

### Sadim's choice

Extend Firefox's actions instead of adding an overlay: one place to type, the address bar Sadim already styles, and
Firefox's own keyboard handling and accessibility. Sadim adds 13 actions (privacy, search, language and home
settings, Hijri date settings, search open tabs, close duplicate tabs, tabs in the sidebar or above the address bar,
open and end split view, reader view, translate this page), one Tor action and four Wasl actions behind hooks, and
removes help and Labs. Translating a whole page is Firefox Translations (`cmd_translate`, on the device); Wasl's
"Translate the selection" and "Explain the selection" are offered only when the page has selected text in its top
frame, the part Wasl reads, as in Wasl's own menu (#17): typed words show them only then, and the full list (">" or
F2) leaves them out, as it leaves out every action that cannot run now. Run inside stock ESR
153.9.0 on 2026-12-10 with a stand-in Wasl hook: "transl" and "expl" offered nothing on example.com, then the two
Wasl actions once a paragraph was selected, and nothing again once it was cleared. Sadim learns that from Firefox's Finder actor, the query the find
bar uses to fill its field, when the address bar gets focus or F2 is pressed; only whether there is text is kept. F2 opens the full list, as in Vivaldi. The Firefox window binds no F2; the one F2 in the frame's code
renames a search shortcut in Settings, Search (`browser/components/preferences/search.js:836`), and on that page the
key goes to the page first. Ctrl+K is web search and Ctrl+Shift+K the web console. Every label and word list is in Fluent, in English and Arabic; the
Arabic lists include the English words so either language finds an action. Run inside stock ESR 153.9.0 on
2026-12-10 (modules loaded from the branch): F2 entered Actions mode (`searchMode.source` 8), "dupl" offered "Close
duplicate tabs" with two identical tabs open, and "Search open tabs" entered open-tabs mode (`source` 4).

The list (owner, 2026-12-11): Firefox draws Actions mode as rows of pill buttons that wrap, which the owner
rejected. Sadim shows one action per row, the name at the start and the shortcut at the end in muted text, grouped
under Firefox's own row headings (Tabs, Page, Sadim, Settings; «التبويبات»، «الصفحة»، «سديم»، «الإعدادات»), about
eight rows tall with the rest scrolling, the selected row on a flat background, no icons and no pills
(`features/SadimActionsList.sys.mjs`, `patches/0095`, `features.css`). Shortcuts come from Firefox's own `<key>`
elements through `ShortcutUtils.prettifyShortcut`, so they read as Firefox's menus do. The typed-word buttons
("Press tab to select") are flat with a hairline edge. Checked on 2026-12-11 in the build of `3226634` with the new
files put into its omni.ja, English and Arabic, light and dark: 26 rows in four groups, arrows move the selection and
keep it in view, typing narrows the list and starts it at the top.

Rebase cost: a three-line hook in `QuickActionsLoaderDefault.load()` (`patches/0090`); the provider's `addAction`
and `removeAction` have been stable since quick actions shipped, but a rename fails the patch or the build, not
silently. `patches/0095` touches four places in the 123-line actions-mode provider; a change there fails the patch.

Not done: about:keyboard lists only the keys named in `browser/components/customkeys/CustomKeysParent.sys.mjs`, so
F2 cannot be changed there yet.

## 2. Tab search

- **Firefox** has an open-tabs mode: "%" in the address bar, or the "List all tabs" menu's search. Run: "%" lists
  open tabs by title and address.
- **Chrome** has Tab Search in the tab strip
  (https://support.google.com/chrome/answer/2391819?hl=en&co=GENIE.Platform%3DDesktop).
- **Vivaldi** finds tabs from Quick Commands.

Sadim's choice: an action, "Search open tabs" («ابحث في التبويبات المفتوحة»), that enters Firefox's "%" mode. No
new list or index, no new data. Rebase cost: none beyond section 1.

## 3. Split view

- **Firefox ESR 153** has split view on by default (`browser.tabs.splitView.enabled`, `firefox.js:2707`), two tabs
  side by side with a splitter, opened from the tab context menu or `BrowserCommands.addTabSplitView()`. Its styles
  are in `browser/themes/shared/tabbrowser/content-area.css`: the splitter turns `--focus-outline-color` on hover,
  the active panel has a `--focus-outline`, and the other panel shows `split-view-footer` with its address. Run:
  the outline was Firefox blue; Sadim's tokens already make it gold.
- **Zen** tiles 2 to 4 tabs in a grid (https://docs.zen-browser.app/user-manual/split-view).
- **Edge** has Split screen from its menu (https://explore.microsoft.com/en-us/edge/features/split-screen).

Sadim's choice: keep Firefox's two-panel split view; add "Open split view" and "End split view" actions; style the
splitter gold under the pointer and while dragged, and the footer on Saqr's raised surface and line colours
(`theme/browser/themes/shared/sadim/features.css`); the colour changes at once: `features.css` sets the splitter's
transition to none, since Firefox fades it over 0.5 s when `browser.nova.enabled` is on (`content-area.css`, measured
in the 16f656c build with the pref turned on) and hover colours are instant or 100 ms (`docs/design/SYSTEM.md` on #28). The chosen panel's outline
is the bright gold `#DAA842` in both themes; the light theme's gold text colour read as brown on a 2 px outline
(owner, 2026-12-11). Firefox's picker for the second tab (`about:opentabs`) is a pastel purple to pink gradient;
`patches/0096` puts it on Sadim's neutral surface and draws its list as a flat panel with Firefox's radius and
padding. Grids of more than two tabs
are not built: Firefox's split view is two panels, and a grid is a layout fork to carry on every rebase. Rebase
cost: selectors only (`.split-view-splitter`, `split-view-footer`); a renamed class drops the style, not the feature.

## 4. Reader view for Arabic

- **Firefox ESR 153**: `toolkit/components/reader/AboutReader.sys.mjs` sets `lang` and `dir` on the article from
  the page or a language guess, and styles it with `toolkit/themes/shared/aboutReader.css` (generic `sans-serif`,
  20 px at the default size 5, line height 1.6 em). Run on a BBC Arabic article (2026-12-10): right to left and
  `lang="ar"`, but the generic font, an italic byline, the reading time in English ("5 to 7 minutes", written with a range dash) with an English
  interface, and no publication date, although the page shows one. Readability already extracts it as
  `publishedTime` (`toolkit/components/reader/readability/Readability.js`, from JSON-LD `datePublished`,
  `article:published_time` or `parsely-pub-date`); Firefox does not display it.

  [Stock ESR reader view on an Arabic article: generic font, italic byline, no date](../GALLERY.md) (`docs/research/img/firefox-esr-reader-ar-2026-12-10.png`)
- **Safari Reader** finds a date near the title (https://www.ctrl.blog/entry/browser-reading-mode-metadata.html,
  a third-party study).

Sadim's choice (`theme/toolkit/themes/shared/sadim/reader.css`, `features/SadimDates.sys.mjs`,
`patches/0091`):

- Arabic articles in the sans-serif setting use IBM Plex Sans Arabic, 10% larger, with 12.5% more line space,
  scaling whatever size and spacing the user picks; the byline loses its italics (`docs/DESIGN.md` checklist: no
  italics in Arabic). A serif choice stays the user's.
- The light and dark themes take Saqr surfaces and gold links; sepia, gray, contrast, custom and high contrast keep
  Firefox's colours.
- The header shows the publication date above the reading time: «نُشر في 10 ديسمبر 2026، الموافق 1 رجب 1448 هـ» or
  "Published December 10, 2026". The Hijri date is added only when the user turned on Hijri dates in Settings,
  Regional; an Arabic article or an Arabic interface alone does not add it (owner, 2026-12-11). A date without a time ("2026-12-10") is formatted in UTC so the day matches what the site
  wrote in every time zone.

Threats: the date comes from page metadata and is shown as text in a `<time>` element through Fluent, never as
markup. A missing or unparseable date shows nothing. Rebase cost: one stylesheet link, one Fluent link and one call
in `_showContent()`.

## 5. Hijri dates

### What exists

- ICU 78.3 in Firefox ESR 153 (the same ICU as Node 24 used for the unit tests) ships the Umm al-Qura calendar,
  `islamic-umalqura` (CLDR's name, https://cldr.unicode.org/development/development-process/design-proposals/islamic-calendar-types).
  Run inside stock ESR: `new Services.intl.DateTimeFormat("ar", {dateStyle: "long", calendar: "islamic-umalqura"})`
  gives «1 رجب 1448 هـ» for 10 December 2026; `ar-SA` gives Arabic-Indic digits («١ رجب ١٤٤٨ هـ»).
- CLDR 48's default calendar for `ar-SA` is Gregorian, so a Saudi locale alone does not give Hijri dates.
- Firefox formats chrome dates through mozIntl (`toolkit/components/mozintl/mozIntl.sys.mjs`, `MozDateTimeFormat`),
  which applies the operating system's date pattern when no locale is given. Users include page info
  (`pageInfo.js`), the Library and history (`places/treeView.js`, `places.js`), site data settings, the password
  manager, crash reports and downloads (`toolkit/mozapps/downloads/DownloadUtils.sys.mjs`, `getReadableDates`).
- Firefox already follows the operating system's regional format when its language matches the interface
  (`intl/locale/LocaleService.cpp`, `GetRegionalPrefsLocales`), so digits already follow the region; Sadim changes
  nothing there.
- The sidebar history and Firefox View group headings format dates through Fluent's `DATETIME()`
  (`intl/l10n/FluentBundle.cpp`), in C++.

### Sadim's choice

One setting in the Regional group of Settings, Languages («إقليمي» / "Regional"): «اعرض التواريخ بالتقويم الهجري
(أم القرى)» / "Show dates in the Hijri calendar (Umm al-Qura)", with today's Hijri date under it
(`features/sadim-regional.mjs`, `patches/0093`). It sets `sadim.regional.hijri.enabled`, off by default for every user
and every interface language, Arabic included: regional features are optional and off, and the interface language
following the system is localisation, not a regional feature (owner, 2026-12-11,
`.agents/memory/international-defaults.md` on #13). When on, `MozDateTimeFormat` adds `calendar: "islamic-umalqura"`
unless the caller asked for another calendar, and skips the OS pattern, which is Gregorian (`patches/0092`); the
downloads list's month and day go through mozIntl too. A quick action, "Open Hijri date settings", leads to it.

Checked in the CI build of this branch (Linux, 2026-12-10): with the setting on, the Library's "Most recent visit"
column reads "6/11/1448 AH, 9:15 AM" for 21 November 2026 and «11/6/1448 هـ، 9:15 ص» in Arabic. The Library's month
folders ("November", «نوفمبر») keep Gregorian names: `nsNavHistory::GetMonthName` and `GetMonthYear`
(`toolkit/components/places/nsNavHistory.cpp:2653`) are C++.

Deferred: Fluent `DATETIME()` headings (sidebar history, Firefox View) and the Library's month folders need C++
changes in `FluentBundle.cpp` and `nsNavHistory.cpp` and a compiled test; web pages are never changed (a page's dates are the page's).

Rebase cost: a few lines in two toolkit files. Threats: none new; the calendar changes only how dates are written.

## 6. Arabic as a language, regional features as options

Already in Sadim: Arabic built in, the interface following the system language, «تبويب» throughout, IBM Plex Sans
Arabic (AGENTS.md section 7). Added here: Arabic words for every action, Arabic reader typography. Defaults are
international for everyone, MENA included; the Hijri date is off until the user turns it on (owner, 2026-12-11). Checked and left alone: regional digits (already follow the OS, section 5).

Arabic spell check is not bundled. The Arabic dictionary on addons.mozilla.org (`ar@dictionaries.addons.mozilla.org`,
https://addons.mozilla.org/en-US/firefox/addon/arabic-spell-checking-dictiona/, version 3.2.20120321.2resigned1,
xpi sha256 `7cf87a40476d55ac07876ead7e3f56642dd52250044579cd35394e974bf5b9d3`, 39,533 daily users on 2026-12-10) is
GPL-2.0-or-later (`dictionaries/Copyright` in the xpi: Aspell dictionary for Arabic, Copyright 2006 Google, word
list from the Buckwalter Arabic Morphological Analyzer 1.0) and dated 2012 by its version. Bundling GPL data inside an MPL-2.0 browser is allowed as a separate add-on but needs the GPL text and source
offer shipped with it. Firefox's Settings already links to its dictionaries page ("downloadDictionaries" in
`browser/components/preferences/config/languages.mjs`). Bundling is `[CONFIRM]`.

## 7. Workspaces

Not built. The Browser Company's May 2025 letter to Arc members said 5.52% of Arc's daily users regularly used more
than one Space (reported at https://www.unite.ai/the-browser-company-will-sunset-arc-and-shift-focus-to-dia/ and
https://www.aboutchromebooks.com/ai-browser-statistics-arc-dia-comet/; the letter itself UNVERIFIED here). Firefox
ESR 153 has tab groups (on in Sadim) and profiles; together they cover separate sets of tabs without a new model to
carry on every rebase.

## 8. Measured

| What | Number | Method |
| --- | --- | --- |
| Sadim actions | 13 always, 1 Tor and 4 Wasl behind hooks; 2 of Firefox's removed | `features/SadimQuickActions.sys.mjs` |
| Unit tests | 18 passing | `node --test 'features/tests/*.test.mjs'`, Node 24.22.1 (ICU 78.3), TZ America/Los_Angeles |
| Firefox lines patched | 34 added and 4 replaced, in 11 files | `+` and `-` lines in `patches/0090` to `0094` |
| Arabic dictionary users | 39,533 average daily | addons.mozilla.org API v5, 2026-12-10 |
| Strings | 40 messages, English and Arabic | `features/locales/*/features.ftl` |
