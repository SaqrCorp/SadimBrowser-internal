# Before and after: Nour's main screens

**Before** is Nour as served on 2026-12-11 (`iiGreenFOXYT/quiet-results`, 97b7d5a). **After** is the same page with the
changes `docs/design/SYSTEM.md` proposes, so every word, picture and number in it is Nour's own: the after pages are
the real pages from the local Nour, changed in the DOM and given `system-after.css` (in this folder) on top of the real
`nour.css` and `home.css` and the real fonts. Nothing here is product code; each change waits for the owner.

How they were made: a Playwright 1.61.1 script loaded each page from http://127.0.0.1:8792 (the Arabic index) or
http://127.0.0.1:8794 (the same design with the English Wikipedia sample), wrote it as static HTML with its assets
beside it (before), applied the changes and wrote it again (after), then rendered both at 1280x900 (desktop) or
390x844 at 2x scaled to 1x (phone), light unless the name says `dark`, first screen except Settings (whole page). The
mockups follow the owner's decisions of 2026-12-11: international defaults, a Regional section in Settings with every
switch off, and the approved search features where they will live.

Limits: the English results come from a 20,000-article sample of one dump file; the news is the local index of
2026-12-10; the Images grid uses the lead pictures of twelve Arabic Wikipedia articles as a stand-in for the Commons
picture index `docs/ROADMAP.md` plans.

## Pairs

| Screen | Before | After | What changed and why |
| --- | --- | --- | --- |
| Home, English | ![](home-en-before.png) | ![](home-en-after.png) | The Hijri date leaves the date line and prayer times leave the modules (Regional switches, off); the shortcuts are the international set and sit in the box's column, as on the Chrome and Brave new tab pages (inspiration 01, 02) |
| Home, Arabic | ![](home-ar-before.png) | ![](home-ar-after.png) | The same defaults in Arabic: Wikipedia, OpenStreetMap, Wiktionary, UN News, BBC Arabic and the Internet Archive, six in one row; Western digits |
| Results, English | ![](all-en-before.png) | ![](all-en-after.png) | Each result gets an options button (Show more, Show less, Block, kept on the device); Ask Wasl is a word at the end of the tabs row, never automatic; Top stories rows lose the browser's `h3` margins and sit as tight as results (SYSTEM.md, Findings 1) |
| Results, Arabic | ![](all-ar-before.png) | ![](all-ar-after.png) | The same in Arabic; the menu opens from the reading start and its words are native («أظهر المزيد من…»، «احجب…») |
| Results, English, dark | ![](all-en-dark-before.png) | ![](all-en-dark-after.png) | The menu on `--raised` with a hairline and no shadow; contrast from the dark column of SYSTEM.md's table |
| News, English | ![](news-en-before.png) | ![](news-en-after.png) | Filter gains a third group, Words: "Similar words too" or "Exact words only" (the verbatim choice) beside Time and Results in, one link per choice, no script; the lone " · " after a story's time is gone (Findings 2) |
| News, Arabic | ![](news-ar-before.png) | ![](news-ar-after.png) | The same Filter in Arabic: «الكلمات ومشتقاتها» or «الكلمات كما كُتبت فقط» |
| Images, English | ![](images-en-before.png) | ![](images-en-after.png) | Today the address answers "Nour could not read this search"; after, an Images tab and a grid of equal 4:3 tiles with the title and site under each, calmer than the masonry walls on Bing and Startpage (board: `bing-images-desktop`, `startpage-images-desktop`) |
| Images, Arabic | ![](images-ar-before.png) | ![](images-ar-after.png) | The same grid right to left, its credit line in Arabic |
| Panel, English | ![](panel-en-before.png) | ![](panel-en-after.png) | On the English page the panel is headed in English ("Albert Einstein") with the Arabic title and its source under it; the heading takes `--text-panel` (24 px), a step above result titles; facts in two columns so "Citizenship" no longer wraps alone (Findings 4) |
| Panel, Arabic | ![](panel-ar-before.png) | ![](panel-ar-after.png) | The same heading size and two-column facts in Arabic |
| Instant answer, English | ![](instant-en-before.png) | ![](instant-en-after.png) | One muted line of equivalents (metres, feet, yards) under the answer; Brave and Startpage draw a converter form (board: `brave-instant-phone`, `startpage-instant-desktop`), Nour keeps a plain answer that needs no script |
| Instant answer, Arabic | ![](instant-ar-before.png) | ![](instant-ar-after.png) | The same line in Arabic, Western digits |
| Settings, English | ![](settings-en-before.png) | ![](settings-en-after.png) | One page in sections of rows, label and hint at the start and the control at the end, as every engine's settings that loaded (board: Bing, DuckDuckGo, Brave, Startpage) and inspiration 16 to 19; new rows for the sites you raised, lowered or blocked, Hide Ask Wasl, and Regional with its seven switches off |
| Settings, Arabic | ![](settings-ar-before.png) | ![](settings-ar-after.png) | The same in Arabic, «إقليمي» last |
| Phone, results | ![](phone-all-en-before.png) | ![](phone-all-en-after.png) | The options button grows to a 44 px target on touch; Ask Wasl and Filter share the scrolling tabs row |
| Phone, home, Arabic | ![](phone-home-ar-before.png) | ![](phone-home-ar-after.png) | The date line without the Hijri date; nothing else is above the fold but the mark and the box |
| Phone, settings, Arabic | ![](phone-settings-ar-before.png) | ![](phone-settings-ar-after.png) | Rows stack to one column below 46rem; the Regional switches are 44 px rows |
