# Site shortcut tiles under a search box: Chrome/Google, Edge/Bing, Brave, DuckDuckGo

Research for Nour (bilingual Arabic/English search, server-rendered, CSS plus a small script, 50 KB page budget).
Gathered 2026-12-11. Source files were fetched from each project's default branch that day; line numbers can drift.
Anything not checked against a primary source is marked UNVERIFIED.

Source snapshots used:

- Chromium: `refs/heads/main` of https://chromium.googlesource.com/chromium/src (head was `9a2ec75f4ffb` then `79d662bb4cf1` during the session). Browse the same paths on https://source.chromium.org/chromium/chromium/src/+/main: .
- Brave: brave/brave-core at `f1299605f9f08a65c0a2a3484246b2b39e367bc3`.
- DuckDuckGo: duckduckgo/content-scope-scripts at `58ffaf0b5b257c753eaa707abe7c15a46c502aab` (this repo holds the DuckDuckGo browser's New Tab page for macOS and Windows).
- Edge: the live page `https://ntp.msn.com/edge/ntp?locale=en-us` loaded in Playwright Chromium with an Edge user agent and a fresh profile, plus Microsoft Learn policy pages.

Abbreviations used for Chromium paths:

- `MV/` = `ui/webui/resources/cr_components/most_visited/`
- `CG/` = `https://chromium.googlesource.com/chromium/src/+/refs/heads/main/`

## 1. Google: Chrome New Tab Page shortcuts (google.com itself shows no tiles)

google.com has no shortcut tiles (screenshot `google-home.jpg`: logo, search box, chips, nothing below). The tiles live
in Chrome's New Tab Page (NTP), implemented by the `cr-most-visited` web component.

| Item | Finding | Citation |
| --- | --- | --- |
| Tile box | `--tile-size: var(--most-visited-tile-size, 112px)`; `.tile` is `width` and `height: var(--tile-size)`, `border-radius: 4px`, flex column, centred. | `CG/MV/most_visited.css` L14-24 (vars), L124-146 (`.tile`) |
| Icon circle | `--icon-size: var(--most-visited-icon-size, 48px)`; `.tile-icon` is 48 x 48, `border-radius: 50%`, `margin-top: 16px`, background `--tile-background-color: rgb(229, 231, 232)` (light). Favicon inside is 24 x 24. | `CG/MV/most_visited.css` L17-19, L257-267, L269-272 |
| Name under the icon | `.tile-title`: `height: var(--title-height)` (32px), `margin-top: 6px`, `max-width: calc(var(--tile-size) - 10px)` (102px), `padding: 2px 8px`, rounded pill (`border-radius: calc(32px / 2 + 2px)`), `font-size: inherit`, `line-height` 16px. Span: `font-weight: 400`, `white-space: nowrap`, `overflow: hidden`, `text-overflow: ellipsis`, centred. One line; only query tiles clamp to 2 lines (`-webkit-line-clamp: 2`). Title direction is set per item (`.title-rtl` / `.title-ltr`). | `CG/MV/most_visited.css` L294-330 |
| Base font size | The page body uses `font-size: 81.25%` (13px at a 16px default), which the title inherits. | `CG/ui/webui/resources/css/text_defaults_md.css` L41 |
| Hover | `.tile:hover` (when not reordering) gets `background-color: var(--tile-hover-color)`, default `rgba(var(--google-grey-900-rgb), .1)`; the NTP overrides it with the theme colour `--color-new-tab-page-add-shortcut-background-hovered`. The three-dot button fades in: `opacity 100ms ease-in-out`, `transition-delay: 400ms` on tile hover, 0s when the button itself is hovered or focused. Button is 28px, `margin: 4px 2px`, top right (top left in RTL). | `CG/MV/most_visited.css` L20, L181-187, L360-390; `CG/chrome/browser/resources/new_tab_page/app.css` L101-115 |
| Spacing | Tiles touch: `column-gap: var(--most-visited-gap, 0)`; the 112px box itself provides the spacing. Container `height: calc(var(--row-count) * var(--tile-size))`, `padding: 2px` (so focus rings are not clipped). | `CG/MV/most_visited.css` L38-56 |
| Max tiles | `kMaxNumCustomLinks = 10` on desktop (8 on Android and iOS); `kMaxNumMostVisited = 8`. In the component: `maxShortcutsInExpandedState = 10`, `maxMostVisitedTilesInExpandedState = 8`, `maxTilesInCollapsedState = 6` (the "Show more" collapsed view, behind a redesign flag). | `CG/components/ntp_tiles/constants.cc` L11-19; `CG/MV/most_visited.ts` L231-235, L382-388; `CG/components/search/ntp_features.cc` L668-687 |
| Rows and columns | Classic layout: at most 5 columns, 2 rows (so 8 most visited or 10 shortcuts, with the "Add shortcut" tile filling a slot when there is room). With `single-row` (set by the current NTP, together with `reflow-on-overflow`) up to 10 columns, wrapping by count. N columns need a window at least (N + 1) x 112 px wide; never fewer than 3. | `CG/MV/most_visited.ts` L465-518 (`computeColumnCount_`, `computeRowCount_`), L829-860 (`onSingleRowChange_`); `CG/chrome/browser/resources/new_tab_page/app.html` L132-142 |
| "Add shortcut" tile | A `cr-button#addShortcut` styled as a tile: same 48px circle with a 24px "+" mask icon, title "Add shortcut". Shown only in My shortcuts mode, while there are fewer than 10 custom links and a free slot. | `CG/MV/most_visited.html.ts` L64-75; `CG/MV/most_visited.ts` L520-536; string `IDS_NTP_CUSTOM_LINKS_ADD_SHORTCUT_TITLE` = "Add shortcut" in `CG/chrome/app/generated_resources.grd` L7175-7177 |
| Edit dialog | `cr-dialog` titled "Add shortcut" or "Edit shortcut", two `cr-input` fields: **Name** (autofocus) and **URL** (`type="url"`), buttons **Cancel** and **Done**. URL is validated on blur: "Type a valid URL", "Shortcut already exists". Dialog body is 160px high; Tab cycles inside the dialog. | `CG/MV/most_visited.html.ts` L102-139; `CG/MV/most_visited.ts` L863-872, L921-974; strings in `generated_resources.grd` L7178-7248 |
| Action menu | Three-dot button "More actions for {title} shortcut" opens `cr-action-menu` with **Edit shortcut** (or view details for managed ones), **Rearrange** (only with the `NtpShortcutsReorder` flag, off by default), **Remove**. In Most visited mode there is no menu: an X button removes ("Don't show on this page" style). | `CG/MV/most_visited.html.ts` L31-46, L140-156; `CG/components/search/ntp_features.cc` L361; Google help (below) |
| Drag to reorder | Tiles are `draggable` in My shortcuts mode (mouse and touch). The dragged tile follows the pointer; others slide with `transition: left, top 300ms ease-in-out`; a transparent 1 x 1 drag image replaces the ghost. Most visited tiles cannot be reordered. | `CG/MV/most_visited.css` L141-143, L354-358; `CG/MV/most_visited.ts` L602-800, L993-1045, L1314-1350 |
| Keyboard | Arrow keys move focus between tiles (left and right swap in RTL); **Delete** removes the focused tile; **Ctrl+Z** (Cmd+Z on Mac) undoes while the toast is open. Keyboard reorder exists only behind the Rearrange flag: choose Rearrange, then Left/Right arrows move the tile, Enter, Escape or Tab finish; a live region announces "moved to position n of m"; tooltip "Drag or use arrow keys to rearrange". There is no Ctrl+Arrow binding. | `CG/MV/most_visited.ts` L976-992, L1160-1230; `generated_resources.grd` L7202-7207 |
| Undo toast | After removal: toast "Shortcut removed" with **Undo** and **Restore default shortcuts**; `cr-toast-manager duration="10000"` (10 s). Also "Shortcut added" and "Shortcut edited" messages. | `CG/MV/most_visited.html.ts` L167-176; `CG/MV/most_visited.ts` L1373-1394; `generated_resources.grd` L7238-7252 |
| Letter fallback | Favicons come from `chrome://favicon2/?size=24&scaleFactor=..&showFallbackMonogram=&pageUrl=..`: when no favicon exists, Chrome draws a monogram (first letter) on a circle. Default fallback colour `#787878` with white text; when a larger icon exists, its dominant colour is used, with HSL lightness clamped between 0.15 and 0.67 so white text stays readable. | `CG/MV/most_visited.ts` L796-806; `CG/components/favicon_base/fallback_icon_style.cc` L16-62 |
| Setting choices | Customize Chrome, "Shortcuts": **Show shortcuts** (on/off), then **My shortcuts** ("Shortcuts are curated by you") or **Most visited sites** ("Shortcuts are suggested based on websites you visit often"). | https://support.google.com/chrome/answer/11032183 ; strings `generated_resources.grd` L7358-7381 |
| Storage of My shortcuts | Kept in the profile preference `custom_links.list`, registered as `SYNCABLE_PREF` (follows Chrome Sync when signed in). On first edit the list is seeded from the current most visited tiles. One level of undo (`previous_links_`). | `CG/components/ntp_tiles/custom_links_pref_names.h` L19-20; `CG/components/ntp_tiles/custom_links_store.cc` L95-101; `CG/components/ntp_tiles/custom_links_manager_impl.cc` L57-72, L110-181 |
| Help page wording | "To remove or edit a site: Point to its icon. At the top right of the icon, click More. Select either Edit shortcut or Remove." | https://support.google.com/chrome/answer/11032183 |

### How "Most visited" is computed (Chromium TopSites)

| Item | Finding | Citation |
| --- | --- | --- |
| Data source | Local browsing history only: the `segment_usage` table (visits per URL segment per day). | `CG/components/history/core/browser/visitsegment_database.cc` L263-300 |
| Score per site | Sum over days of `recency_factor(days_ago) x day_score`, where `day_score = 1 + ln(visits that day)` (0 for no visits). Desktop default recency factor ("classic"): `1 + 2 / (1 + days_ago / 7)`, which "boosts today's visits by 3x, week-ago visits by 2x, 3-week-ago visits by 1.5x, falling off to 1x". No daily cap on desktop (`INT_MAX`); Android uses a "decay_staircase" factor and caps 10 visits a day. | `CG/components/history/core/browser/segment_scorer.cc` L48-52, L76-81, L116-147; `CG/components/history/core/browser/features.cc` L82-109 |
| How many | `kTopSitesNumber = 10` cached; the NTP shows up to 8 (`kMaxNumMostVisited`). Blocked (removed) URLs are excluded and more are requested to compensate. | `CG/components/history/core/browser/top_sites_constants.h` L11-12; `CG/components/history/core/browser/top_sites_impl.cc` L243, L292-298, L440, L557-558 |
| Refresh | First query 15 s after startup, then every 60 minutes on desktop (5 minutes on mobile). | `top_sites_impl.cc` L86-96 |
| Where kept | Locally, in the profile's TopSites database (`kTopSitesFilename`) built from local history. Removed sites are kept in a local preference list of blocked URLs. Not sent anywhere by this code path. | `top_sites_impl.cc` L98-100; `CG/components/history/core/browser/history_constants.h` L16 |

## 2. Microsoft: Edge new tab "Quick links" (bing.com shows none)

bing.com in a fresh profile shows no quick links (screenshot `bing-home.jpg`: search box over the daily image, then
news cards). Edge's new tab page is served from `ntp.msn.com`, which did render quick links in Playwright; every value
below marked "measured" comes from computed styles on that page (`edge-ntp-msn.jpg`). Real Edge may differ in detail,
since it also feeds top sites from the browser's history.

| Item | Finding | Citation |
| --- | --- | --- |
| Tile geometry (measured) | Icon box 50 x 50 rounded square, `border-radius: 12px`, `padding: 12px`, favicon 24 x 24, background `rgba(255,255,255,.7)` on the photo. Tiles 40px apart horizontally (`gap: 32px 40px`), so a 90px pitch. Not a circle. | Measured on https://ntp.msn.com/edge/ntp?locale=en-us (2026-12-11) |
| Name (measured) | 12px, weight 450, line-height 16px, Segoe UI family, `white-space: nowrap`, `text-overflow: ellipsis`, one line, 6px side padding, about 5px under the box. | Same |
| Hover (measured) | Box background goes from white at 0.7 to white at 0.8; a "..." **More Options** button (24 x 24) appears at the box's top right corner. Computed `transition-duration` was 0s (no animated hover found). | Same; `edge-quick-links-hover.jpg` |
| Count | Fresh profile showed 6 default links (MSN, Microsoft 365, Outlook, Facebook, YouTube, Netflix) plus "Add shortcut". Container class `ruby-twenty-sites` suggests up to 20 (UNVERIFIED). Admins can set up to three managed links. | `edge-ntp-msn.jpg`; https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/newtabpagemanagedquicklinks |
| Add | "Add shortcut" tile opens dialog **Add a website** with fields **Name** and **URL**, buttons **Add** (disabled until valid) and **Cancel**, plus a close X. | `edge-add-shortcut-dialog.jpg` (measured 2026-12-11) |
| Edit and remove | More Options menu: **Rename**, **Remove**, **Hide promoted links**. | `edge-quick-links-menu.jpg` |
| Reorder | Drag and drop (the Add tile carries class `drag-locked`, implying other tiles are draggable). Not exercised; UNVERIFIED. | Measured class names |
| Setting choices | Page settings: **Quick links** on/off, then **1 row** or **2 rows**; also **Show sponsored links**. Third-party guides describe the same as "Off, 1 row, 2 rows"; a 2024 Microsoft Q&A thread reports a period when 2 rows was replaced by a slider arrow. | `edge-page-settings.jpg`; https://learn.microsoft.com/en-us/answers/questions/2398469/need-help-restoring-two-rows-of-quick-links-in-ms |
| What fills them | "By default, Microsoft Edge displays quick links on the new tab page from user-added shortcuts and top sites based on browsing history." Non-pinned links "are pushed off the list if other websites are visited more frequently." | https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/newtabpagemanagedquicklinks |
| Admin switch | Policy `NewTabPageQuickLinksEnabled`: disabling hides quick links and the control in the settings flyout, and also hides Top Sites in the Edge search bar. | https://learn.microsoft.com/en-us/deployedge/microsoft-edge-browser-policies/newtabpagequicklinksenabled |
| Privacy and storage | Top sites come from browsing history in the browser; whether quick links sync with a Microsoft account was not found in an official page. UNVERIFIED. | |

## 3. Brave: new tab "Top sites" (Favorites or Frequently visited)

search.brave.com shows no tiles (`brave-search-home.jpg`). The tiles are in the Brave browser's New Tab Page. Brave
ships two NTP code bases in brave-core (the older `components/brave_new_tab_ui` and `brave_new_tab_page_refresh`);
which one is default in the current release is UNVERIFIED. Geometry below is from the refresh code; the help page
describes the older layout.

| Item | Finding | Citation |
| --- | --- | --- |
| Tile and icon | Tile 72 x 82; icon 56 x 56 rounded square, `border-radius: 16px`, `padding: 12px` (image 32px), background `rgba(217,217,222,.56)` with `backdrop-filter: blur(50px)` and a gradient 1px border. Not a circle. | brave-core `browser/resources/brave_new_tab_page_refresh/components/top_sites/top_sites.style.ts` L14-28, L96-137 |
| Name | One line, `nowrap`, `ellipsis`, Leo `font.small.semibold`, white with text shadow, centred, full tile width (72px). | same file L148-158 |
| Hover | Icon background goes to `rgba(217,217,222,.66)`; same on keyboard focus. Grid and menu transitions use `--self-transition-duration: 180ms`. | same file L28, L139-147, L63, L88-93 |
| Columns and rows | Collapsed: 7 columns x 1 row. Expanded: up to 12 columns x 2 rows per page, minimum 4 columns, extra tiles go to further pages with nav dots. | same file L14-21; `top_sites_grid.tsx` L46-74, L220-240 |
| Max | Brave overrides Chromium: `kMaxNumCustomLinks = 120`, `kMaxNumMostVisited = 12`; `kTopSitesNumber` patched to 12 on desktop (15 on Android). | brave-core `chromium_src/components/ntp_tiles/constants.cc` L10-11; `rewrite/components/history/core/browser/top_sites_constants.h.yaml`; `browser/ui/webui/brave_new_tab_page_refresh/new_tab_page_initializer.cc` L251 |
| Help page counts (older UI) | Frequently Visited: up to 6 tiles, "Show more items" expands to 9, extra on next page. Favorites: 6 by default, expanded "up to two rows containing 12 tiles each", beyond 24 on the next page. | https://support.brave.app/hc/en-us/articles/360057909891-How-do-I-Customize-Top-Sites-on-the-New-Tab-Page |
| Add, edit, remove | Favorites: "Add Site" opens an Add/Edit window with a custom name and URL, "Save changes". Right-click a tile: **Edit Site** or **Remove**. Frequently Visited: tiles cannot be added; right-click to remove. Each view keeps its own list. Refresh code: remove toast with **Undo**, auto-closes after 4000 ms. | Brave help (above); `top_sites/top_site_edit_modal.tsx` L43-96; `top_sites/remove_toast.tsx` L22-56 |
| Reorder | Drag and drop to any position. Keyboard reorder not documented (UNVERIFIED). | Brave help (above); `top_sites/tile_drag_handler.ts` |
| Setting choices | Customize, Top Sites: **Show Top Sites** on/off, then **Favorites** ("top sites curated by you") or **Frequently Visited** ("auto-populate based on websites you visit the most"); also a sponsored sites toggle in the refresh code. | https://support.brave.app/hc/en-us/articles/360040912932-How-do-I-customize-my-New-Tab-Page ; `components/settings/top_sites_panel.tsx` L50-125 |
| Storage | Uses Chromium's MostVisitedSites and custom links (`TopSitesFacade` calls `AddCustomLink`, `ReorderCustomLink`, `UndoCustomLinkAction`), so the same local history scoring and the same pref store as Chrome. | `browser/ui/webui/brave_new_tab_page_refresh/top_sites_facade.cc` L51-131 |

## 4. DuckDuckGo: new tab "Favorites" in the DuckDuckGo browser

duckduckgo.com shows no tiles (`duckduckgo-home.jpg`). The DuckDuckGo browser (macOS, Windows) shows Favorites on its
New Tab page; the page is open source in content-scope-scripts. Whether the browser extension's new tab shows favorites
was not found in an official page (UNVERIFIED).

| Item | Finding | Citation |
| --- | --- | --- |
| Tile and icon | Item 96px high with 12px side padding (`--sp-3`); icon `--icon-width: 4rem` (64px) rounded square (`--border-radius-lg`), white surface with a light shadow, 6px below to the text. Favicon fetched at 64px. Not a circle. | content-scope-scripts `special-pages/pages/new-tab/app/favorites/components/Tile.module.css` L1-32; `favorites/constants.js` L7 |
| Name | 64px wide, 10px font, 13px line-height, weight 400, centred, up to **2 lines** (`-webkit-line-clamp: 2`), `overflow-wrap: anywhere`. | `Tile.module.css` L79-92 |
| Hover | Icon `transform: scale(1.08)` with `transition: transform .2s`; pressed `scale(0.95)` and opacity .75. | `Tile.module.css` L42-77 |
| Rows and count | `ROW_CAPACITY = 6` per row; row height 96 + 8px gap. Collapsed shows 1 row; **Show more ({count} remaining)** and **Show less** toggle. No fixed maximum found; rows are virtualised. | `favorites/components/Favorites.js` L23-55, L119-215; `Favorites.module.css` L39-44; `favorites/strings.json` |
| Letter fallback | No favicon: the first two characters of the eTLD+1 (for example "ex" for example.com) on a colour chosen from 16 colours by a djb2-style hash of the domain; if no domain, a generic globe icon. | `special-pages/shared/components/FaviconWithState.js` L42-140; `special-pages/shared/getColorForString.js` |
| Add | **Add Favorite** tile (dashed placeholder with "+"), message `favorites_add`; or add from a page's menu. | `favorites/strings.json`; `favorites/favorites.service.js` L140; `Tile.module.css` L94-114 |
| Edit and remove | Right-click opens a native context menu (`favorites_openContextMenu`); its items are drawn by the browser, not this page. Third-party guides mention Edit and Remove. UNVERIFIED. | `favorites.service.js` L122 |
| Reorder | Drag and drop (Pragmatic drag and drop), a 2px drop indicator on the target edge, dragged tile at opacity .4; message `favorites_move`. Keyboard reorder not found. | `favorites/components/PragmaticDND.js`; `Tile.module.css` L116-143 |
| What favorites are | "The DuckDuckGo browser lets you mark certain bookmarks as a favorites ... displayed in convenient locations, such as the New Tab page." Curated only; there is no most-visited mode. | https://duckduckgo.com/duckduckgo-help-pages/sync-and-backup/syncing-favorites |
| Privacy and storage | Stored in the browser; with Sync & Backup on, "Unify Favorites Across Devices" is opt-in. Icons for synced bookmarks are opt-in ("Auto-Download Icons") because "downloading bookmark icons from the web will expose knowledge of your bookmarks to your network". | same help page |

## 5. Motion: documented durations

| Source | Element | Duration and easing | Citation |
| --- | --- | --- | --- |
| Chrome NTP | Tiles container fade in | `opacity 300ms ease-in-out` | `CG/MV/most_visited.css` L51-60 |
| Chrome NTP | Tiles sliding while another is dragged | `left, top 300ms ease-in-out` (none on the dragged tile) | `CG/MV/most_visited.css` L141-143, L354-358 |
| Chrome NTP | Three-dot button on hover | `opacity 100ms ease-in-out`, 400ms delay; 0s delay on direct hover or focus | `CG/MV/most_visited.css` L360-390 |
| Chrome NTP | Tile hover fill | No transition declared (instant) | `CG/MV/most_visited.css` L181-187 |
| Chromium `cr-toast` | Show and hide | `transition: opacity 300ms, transform 300ms`, slides from `translateY(100px)`; min height 52px, min width 288px, radius 8px | `CG/ui/webui/resources/cr_elements/cr_toast/cr_toast.css` L20-53 |
| Chromium `cr-toast-manager` | Undo toast lifetime on the NTP | 10000 ms, timer paused while focus is inside | `CG/MV/most_visited.html.ts` L167; `CG/ui/webui/resources/cr_elements/cr_toast/cr_toast.ts` L41-75 |
| Chromium `cr-dialog` | Open and close | No open or close animation in `cr_dialog.css` (native `<dialog>` `showModal`); 512px wide, radius 8px (12px in the 2027 refresh) | `CG/ui/webui/resources/cr_elements/cr_dialog/cr_dialog.css` L14-54 |
| Chromium `cr-dialog` | Click outside a modal | Pulse `scale(1) to 1.02 to 1`, 180 ms, ease-in-out | `CG/ui/webui/resources/cr_elements/cr_dialog/cr_dialog.ts` L315-334 |
| Brave NTP refresh | Grid and menu | 180 ms | `top_sites.style.ts` L28 |
| Brave NTP refresh | Remove toast | 100 ms opacity and transform; auto-close 4000 ms | `top_sites/remove_toast.style.ts` L27-31; `remove_toast.tsx` L35 |
| DuckDuckGo NTP | Tile hover scale | `transform .2s` (200 ms) | `Tile.module.css` L50 |
| Edge (measured) | Tile hover | 0s (instant) | ntp.msn.com computed styles |
| Material 3 | Duration tokens | short1-4 = 50, 100, 150, 200 ms; medium1-4 = 250, 300, 350, 400 ms; long1-4 = 450-600 ms | https://m3.material.io/styles/motion/easing-and-duration/tokens-specs |
| Material 3 | Easing | Emphasized decelerate `cubic-bezier(0.05, 0.7, 0.1, 1.0)`; emphasized accelerate `cubic-bezier(0.3, 0.0, 0.8, 0.15)`; standard `cubic-bezier(0.2, 0.0, 0, 1.0)`; standard decelerate `cubic-bezier(0, 0, 0, 1)`; standard accelerate `cubic-bezier(0.3, 0, 1, 1)`. Web is told to use the standard set as fallback for emphasized. | same page |
| Material 3 | Suggested pairs | Emphasized 500 ms; emphasized decelerate 400 ms (enter); emphasized accelerate 200 ms (exit); standard 300 ms; standard decelerate 250 ms (enter); standard accelerate 200 ms (exit). "Transitions that exit, dismiss, or collapse an element use shorter durations." | https://m3.material.io/styles/motion/easing-and-duration/applying-easing-and-duration |
| Material 3 | Status | "In the expressive update, components and motion now use the motion physics system ... The easing and duration system is still used for transitions ... but is no longer maintained." | same pages |

## 6. Screenshots and figures

Folder: `docs/design/shortcuts/research/` (JPEG, quality 80, 1280 px wide or less, each under 150 KB).

| File | What it shows |
| --- | --- |
| `google-home.jpg` | google.com: no shortcut tiles |
| `bing-home.jpg` | bing.com (top 560 px): no quick links in a fresh profile |
| `duckduckgo-home.jpg` | duckduckgo.com: no tiles (they are in the DuckDuckGo browser's New Tab page) |
| `brave-search-home.jpg` | search.brave.com: no tiles (they are in the Brave browser's New Tab page) |
| `edge-ntp-msn.jpg` | Edge new tab page (ntp.msn.com) with 6 quick links and "Add shortcut" under the search box |
| `edge-quick-links-hover.jpg` | Hovered quick links with the "..." More Options buttons |
| `edge-quick-links-menu.jpg` | More Options menu: Rename, Remove, Hide promoted links |
| `edge-add-shortcut-dialog.jpg` | "Add a website" dialog: Name, URL, Add, Cancel |
| `edge-page-settings.jpg` | Page settings: Quick links on/off, 1 row or 2 rows, Show sponsored links |
| `reconstruction-tiles-from-source.jpg` | Not a product screenshot: Chrome, Edge, Brave and DuckDuckGo tiles drawn at the sizes quoted above, for side-by-side comparison (Chrome hover, monogram and Add tile; DuckDuckGo two-letter fallback) |

The Chrome New Tab Page and the Brave and DuckDuckGo browser new tab pages cannot be opened from Playwright; their
geometry comes from source only. No site blocked the screenshots; the Brave help center returned 403 to a plain fetch
and was read through Playwright instead.

## 7. Recommendation for Nour

Fits a server-rendered page: the tiles are a list of links, styled by CSS, with a small script only for edit, remove,
reorder and undo.

- **Tile**: 96 x 96 px box (between Chrome's 112 and Brave's 72; eight fit in 768 px), `border-radius` 12 px for the hover fill.
  Icon **circle 48 px** (Chrome's size, the only one of the four that uses a circle; reads well at a glance) with a
  **24 px** favicon. Name below: 6 px gap, 13 px text, 16 px line height, **one line with ellipsis**, max width
  tile minus 10 px; `dir="auto"` on the name so Arabic and English names each run their own way. Hover: a fill on
  the whole tile (Chrome) rather than a scale (DuckDuckGo), which avoids layout shimmer.
- **Count**: up to **10** tiles in My shortcuts (Chrome's desktop cap), **8** in Most visited (Chrome's
  `kMaxNumMostVisited`), one or two rows of up to 5 on a phone and up to 10 in one row on a wide screen, using
  Chrome's rule that N columns need (N + 1) x tile width. Show an "Add shortcut" tile while there is room.
- **Letter fallback**: no favicon, then the first letter of the name (Arabic or Latin) in white on a colour chosen by a
  stable hash of the domain (DuckDuckGo's approach), with the colour's lightness kept at or below 0.67 so white text
  stays readable (Chrome's clamp). Never fetch favicons from a third party at page load; store a cached copy or use
  the letter, since DuckDuckGo notes icon downloads reveal a user's list to the network.
- **Edit dialog**: title "Add shortcut" or "Edit shortcut" (Arabic written natively), fields **Name** and **URL**,
  buttons **Cancel** and **Done** (Save); validate the URL on blur ("Type a valid URL", "Shortcut already exists");
  focus Name on open, return focus to the tile on close; a native `<dialog>` keeps the script small.
- **Menu**: a three-dot button on hover and on focus: **Edit shortcut**, **Move** (keyboard reorder), **Remove**.
  **Delete** removes the focused tile. Removal shows a toast "Shortcut removed" with **Undo**, kept for 10 s and paused
  while focused (Chrome); Ctrl+Z or Cmd+Z also undoes.
- **Reorder**: drag with mouse, pen or touch; by keyboard, Move then Left and Right arrows (swapped in RTL, as Chrome
  does), Enter or Escape to finish, with a polite live region "Moved to position 3 of 8". Avoid Ctrl+Arrow, which
  browsers and screen readers already use.
- **Settings**: three choices, as Chrome: **Most visited** (from Nour's own on-device record of results opened, scored
  with Chrome's classic rule `sum over days of (1 + 2 / (1 + days_ago / 7)) x (1 + ln(visits))`), **My shortcuts**
  (curated; seeded from the most visited list on first edit, as Chrome does), **Hidden**. Keep both lists in
  `localStorage` on the device, never on the server, unless the user later turns on an account sync.
- **Motion**: dialog open 200 ms with standard decelerate `cubic-bezier(0, 0, 0, 1)`, close 150 ms with standard
  accelerate `cubic-bezier(0.3, 0, 1, 1)` (Material 3 short3 and short4, shorter on exit); toast in 200 ms and out
  150 ms; tiles sliding during reorder 200 ms standard `cubic-bezier(0.2, 0, 0, 1)`; hover and focus colour 100 ms
  (Material short2; Chrome uses 100 ms for its button fade). Under `prefers-reduced-motion: reduce`, drop movement and
  keep only the colour change. Chrome's own 300 ms is slower than this range and its dialog has no animation; the
  recommendation follows the requested 150 to 250 ms window.

## 8. Not verified

- Which Brave NTP (older or refresh) ships by default, and whether Brave has keyboard reorder.
- Edge's maximum number of quick links (the `ruby-twenty-sites` class hints at 20), drag reorder, and whether quick links sync with a Microsoft account; Edge's real browser NTP may differ from ntp.msn.com in a plain Chromium.
- DuckDuckGo's context menu items for a favorite, any maximum count, and whether the browser extension's new tab shows favorites.
- Chrome's exact title font family on desktop (inherits the page font; 13px from `text_defaults_md.css`).
