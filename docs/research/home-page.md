# The new tab as a home page

Date: 2026-12-11. Research and the decisions it led to for Sadim's home page (`homepage/`, patches `0120` to `0122`).
Internal research names other products; Sadim's interface never does. Captures are in [img/](../GALLERY.md) (`docs/research/img/` in the gallery zip), named
`<product>-<view>-<en or ar>-<light or dark>-<width>-2026-12-11.png`; those taken at 1920 px are stored 1280 px wide.
They were taken on Linux in a virtual display with fresh profiles, so first-run bars and prompts are visible.

## 1. What the three browsers put on a new tab

| | Edge | Brave | Opera |
| --- | --- | --- | --- |
| Capture | [en light](../GALLERY.md) (`docs/research/img/edge-newtab-en-light-1280-2026-12-11.png`), [ar dark](../GALLERY.md) (`docs/research/img/edge-newtab-ar-dark-1280-2026-12-11.png`) | [en light](../GALLERY.md) (`docs/research/img/brave-newtab-en-light-1280-2026-12-11.png`), [ar dark](../GALLERY.md) (`docs/research/img/brave-newtab-ar-dark-1280-2026-12-11.png`) | [en light](../GALLERY.md) (`docs/research/img/opera-newtab-en-light-1280-2026-12-11.png`), [ar dark](../GALLERY.md) (`docs/research/img/opera-newtab-ar-dark-1280-2026-12-11.png`) |
| Page | A web page (`ntp.msn.com`), not part of the browser | Built in (`chrome://newtab/`) | Built in (Speed Dial) |
| Search | Bing box | The browser's search, labelled "Ask anything" | Google box with a camera button |
| Shortcuts | Six suggested sites (Microsoft 365, MSN, Outlook, Facebook, YouTube, Netflix) as 48 px rounded squares | None on a fresh profile | One "Add a site" tile; a promotion card for Opera's phone app takes the row |
| Background | Plain | A photograph with its photographer's credit at the bottom inline start | Opera's own theme art |
| On by default | Greeting, weather, stock and game chips, a news feed with ads below the fold | Privacy stats (trackers and ads blocked, bandwidth, time saved) and a Rewards card | Promotion card; news and weather off |
| Customise | A gear opens the page settings (Edge's help names the layouts Focused, Inspirational, Informational and Custom; not opened here) | A gear at the top inline end opens the page's settings (not opened here) | "Easy setup" panel from the toolbar: themes, wallpapers, start page toggles ([capture](../GALLERY.md) (`docs/research/img/opera-customise-en-light-1280-2026-12-11.png`)) |
| Prompts on first open | Favourites bar hint, "New look" switch, sign-in | Product analytics bar ("Got it", "Disable") | "Help improve Opera" bar |
| Arabic | The browser frame is Arabic and right to left; the page stays English and left to right (`locale=en-US`) | Fully Arabic, mirrored; the photographer's credit is Arabic | Fully Arabic, mirrored |

What a fresh profile contacts in its first 20 seconds with the new tab open (Chromium net logs, `chrome://net-export`):
Edge, 20 hosts, mostly MSN and Bing for the page and its ads (`assets.msn.com`, `srtb.msn.com`, `c.msn.com`,
`sb.scorecardresearch.com`); Opera, 20 hosts, including shopping and cashback services
(`merchandise.opera-api.com`, `cashback-api-production.operacdn.com`, `rules.opera-shopping.cb.ft-api.com`) and
`www.google-analytics.com`; Brave, 10 hosts, all its own (updates, components, its ad key server, usage ping).

## 2. What users complained about

The org's list of mistakes (`.agents/memory/mistakes-we-wont-make.md` on the browser research branch, with the
evidence in `docs/RESEARCH.md` sections 11 and 12) records the reactions that shape this page: AI features no one
asked for, crypto and rewards schemes, sponsored content on by default, news feeds full of clickbait and ads (Edge's
MSN feed is the most cited), and settings that come back after an update. The captures above show three of them on a
fresh profile: Edge's feed, Brave's Rewards card, Opera's promotion card. All three also open with a bar asking about
data collection.

## 3. Decisions

| Decision | Why |
| --- | --- |
| Firefox's own page stays; Sadim adds blocks after the shortcuts | No change to Firefox's built bundle, so a rebase touches three small patches (`patches/README.md`, `0120` to `0122`) |
| Default: one search box and the shortcuts on a plain page (`#ffffff`, `#14171d` dark) | The owner's rule (2026-12-11, replacing the picture of the day as the default): nothing the user did not turn on, except search and tiles. The picture and the Sadim mark are one click away in the panel |
| Picture of the day from Wikimedia Commons | Free to show with credit (CC licences), changes daily, no account. Landscape rasters only; the credit (title, author, licence, source) sits on one line in the top bar, so it never covers a block. Off by default |
| Three layouts named as Edge names them: Focused, Inspirational, Informational | Words users already know. Focused is search and shortcuts on the plain page; Inspirational adds the picture; Informational adds the clock, privacy, weather and news. Changing a block by hand shows "Custom". A layout never changes a regional row |
| Clock, privacy, weather and news off by default | The owner's rule; news and weather are the most complained-about blocks |
| Privacy shows this week's blocked trackers from Firefox's own count and the time saved at 50 ms each | Brave's figure (`MILLISECONDS_PER_ITEM`, `components/brave_new_tab_ui/containers/newTab/stats.tsx` and `ios/brave-ios/Sources/BraveShields/BraveGlobalShieldStats.swift` in brave-core, where it is 50). The card says it is an estimate counted on this device. UNVERIFIED for Sadim: its own 50-site benchmark found no load time saved per blocked request (IQR -47 to 75 ms, `docs/research/protection-benchmark.md` section 4), and `docs/design/protection.md` shows no time figure. Keep or drop the card's time line `[CONFIRM]` |
| Regional blocks (Hijri date, prayer times and qibla, Ramadan times, Arabic-Indic digits) off everywhere, MENA included; digits Western | Owner, 2026-12-11 |
| Prayer times computed on the device with adhan 4.4.6; "Automatic" picks the method the city's country uses | No network call, and within 2 minutes of the official timetables (section 5) |
| News from Nour, in the interface language, hidden when empty | Saqr Tech's own search engine; no feed, no ads, no tracking images `[CONFIRM]` the endpoint |
| A gear opens a panel with Firefox's controls; the same rows are in Settings, Home | One place on the page, one in Settings, as all three browsers do. Firefox's customise drawer stays hidden |
| Round shortcuts | Owner, 2026-12-11 |
| No prompt, upsell, assistant, rewards or sponsored block on the page | The mistakes list. The one sponsored tile (PR #24) is a separate, labelled, one-click-off shortcut |

## 4. Network per block

Only the new tab's feed, in the parent process, fetches; the page itself never does (tests check it). Requests omit
credentials and carry a `User-Agent` contact address, as Wikimedia's and MET Norway's terms ask
(`sadim.home.contact`, the repository for now `[CONFIRM]`).

| Block | Default | Request | How often |
| --- | --- | --- | --- |
| Picture of the day | Off | `commons.wikimedia.org/w/api.php` for the day's file and credit, then the 1920 px image from `upload.wikimedia.org`, saved in the profile (`wallpaper/sadim-daily-YYYYMMDD`) | Once a day, after the first new tab, never before first paint |
| Weather | Off | `api.met.no/weatherapi/locationforecast/2.0/compact` with the city's position to two decimals (about 1 km) | At most every 30 minutes while a new tab is open |
| News | Off | Nour's search API (`sadim.home.news.endpoint`) | At most every 30 minutes |
| Clock, Hijri date, prayer, qibla, Ramadan, digits | Off | None: computed on the device | |
| City picker | | None: GeoNames' list (6,368 places) ships with Sadim | |
| Privacy | Off | None: Firefox's tracking protection database | |

## 5. Prayer time accuracy

adhan 4.4.6 against the official timetables, at the city's GeoNames position. Minutes are adhan minus published.

| City, method | Date | Fajr | Sunrise | Dhuhr | Asr | Maghrib | Isha | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cairo, Egyptian | 2026-12-11 | 0 | 0 | +1 | 0 | 0 | +1 | Egyptian General Authority for Survey (esa.gov.eg) |
| Cairo, Egyptian | 2027-03-01, 22 Ramadan 1448 | 0 | 0 | +1 | +2 | 0 | 0 | esa.gov.eg's 2026-03-01 table as a stand-in (2027 not yet published) |
| Riyadh, Umm al-Qura | 2026-12-11 | -1 | 0 | -1 | -1 | -1 | -1 | KACST Umm al-Qura service |
| Riyadh, Umm al-Qura | 2027-03-01, 22 Ramadan 1448 | 0 | 0 | -1 | -1 | -1 | -1 with Ramadan's +30 min Isha (-31 without) | KACST Umm al-Qura service |
| Dubai, Dubai | 2026-12-11 | 0 | +1 | 0 | +1 | -1 | 0 | Awqaf API (official_id 69) |
| Dubai, Dubai | 2027-03-01, 22 Ramadan 1448 | 0 | +1 | 0 | +2 | 0 | 0 | Awqaf API |

So Sadim adds 30 minutes to Umm al-Qura's Isha in Ramadan, as the published tables do. Qibla: Cairo 136.25°,
Riyadh 244.15°, Dubai 258.75° from true north; Awqaf's API returns 155.94° for Dubai, which does not point at Mecca
and was treated as their error. IACAD, Egypt's Awqaf and moia.gov.sa did not answer.

## 6. Performance

Method: stock Firefox ESR 153.9.0 and the same build with Sadim's home page files repacked in, default prefs, three
sessions of ten new tabs each (the first of each session discarded), preloading off, on the build machine under
Xvfb. First contentful paint median: stock 68.5 ms (52 to 108), Sadim 71.0 ms (61 to 128); Firefox's shortcuts
painted at 64.0 ms and 69.5 ms; Sadim's blocks were ready in 30 of 30 tabs. The CI build's numbers go in the pull
request when it finishes.

## 7. Open

- The news endpoint and the contact address `[CONFIRM]` with the owner.
- A Ramadan-date capture needs a faked clock in the test browser.
- Firefox's tracking protection counts trackers, not ads, so the privacy card shows fewer than Brave's for the same
  pages.
