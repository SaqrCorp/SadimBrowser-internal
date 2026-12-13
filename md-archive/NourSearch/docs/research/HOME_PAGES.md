# What a search home page is made of (research of 2026-12-10)

The owner on Nour's home page: "i do not like the current home page of nour its horrible improve it and make it smart
and dynamic and customizable". This document is the evidence for the new home page: what leading search home pages
and two Egyptian portals show, what changes by day, hour, place and reader, what a reader can change and where it is
kept, and how each page stays fast. It ends with a decision map for Nour and the terms of the data sources the new
home would use. It is a companion to [RESULTS_PAGES.md](RESULTS_PAGES.md), which covers the results page.

**Method.** Each claim names its source: a capture in [captures/2026-12-10-home/](captures/2026-12-10-home/) or a page
opened on 2026-12-10 (URL given). **UNVERIFIED** marks what no opened source confirmed. Captures were made between
22:02 and 22:04 UTC on 2026-12-10 (00:02 to 00:04 in Cairo, already Friday 11 December there), one ordinary visit
per page with Chromium at 1366 by 900 (desktop) and 390 by 844 (phone, touch, a phone Chrome user agent), the
browser's locale `ar-EG` or `en-US`, time zone `Africa/Cairo`, no cookies kept. No consent banner was clicked, no
challenge solved and no block worked around. This is a research document and names other engines; the product never
does (`AGENTS.md`, section 5).

**Where the visitor seemed to be.** The sandbox's address is placed in the United States by every page that shows a
place: Bing and MSN show the weather for Atlanta («أتلانتا», `bing-ar-desktop.jpg`, `msn-ar-desktop.jpg`), ya.ru
shows Washington («Вашингтон», `yaru-ru-desktop.jpg`), Masrawy shows a "Do Not Sell or Share My Personal Information"
bar (`masrawy-ar-desktop.jpg`). Naver, which has no place for a foreign address, falls back to Seoul on desktop and
Chuncheon on the phone (`naver-ko-desktop.jpg`, `naver-ko-phone.jpg`). So "dynamic by place" below is what the pages
did for a US address; a reader in Cairo would see Cairo where the page supports it (UNVERIFIED for each page).

**How "fast" was measured.** For each visit: requests and bytes on the wire (Chrome DevTools Protocol
`Network.loadingFinished` `encodedDataLength`, every request, any host) up to the `load` event and in total three
seconds later; `DOMContentLoaded` and `load` from `performance.getEntriesByType('navigation')`; the share of visible
text lines (six characters or more) whose first 40 characters are already in the first HTML response ("first HTML",
a rough sign of server rendering); images with `loading="lazy"`; and the registrable domains the browser contacted (the page's own included).
One visit each, from a data centre in the United States: the times are not what a reader in Cairo would get, but the
counts, bytes and hosts are the pages' own.

Contents: 1. What could be captured. 2. Each home page. 3. Patterns across them. 4. What it means for Nour.
5. Data sources and their terms. 6. Owner decisions.

## 1. What could be captured

Forty-four captures: Arabic and English, phone and desktop, for each page that has both.

| Page | Result | Why |
| --- | --- | --- |
| Bing (`?setlang=ar&cc=EG`, `?setlang=en&cc=EG`) | **All 4** | HTTP 200; Arabic interface right to left |
| Google (`?hl=ar`, `?hl=en`) | **All 4** | HTTP 200; the home page loads although results pages blocked this sandbox (RESULTS_PAGES.md, section 1). No Discover feed for a signed-out visitor on the phone; "Trending searches" on the English phone page only |
| Yandex (`yandex.com`) | **All 4**, no Arabic | HTTP 200; English only (`lang="en"` for both locales); a search box and a cookie notice, no widgets |
| Yandex (`ya.ru`) | Phone and desktop, Russian | HTTP 200; city, weather and dollar rate shown |
| Brave Search | **All 4**, no Arabic | HTTP 200; the page is English for both locales (`lang="en-us"`, identical bytes) |
| DuckDuckGo (`duckduckgo.com`, `start.duckduckgo.com`) | **All 8**, no Arabic | HTTP 200; `kad=ar_EG` and an Arabic browser locale still gave an English page |
| Kagi (`kagi.com`) | 4, **signed-out page only** | Redirected to `kagi.com/welcome`, a page about Kagi with a "Human verification requires your attention" box (Cloudflare Turnstile, not solved). The members' search home could not be seen |
| Ecosia | **All 4**, no Arabic | HTTP 200; English for both locales; cookie banner left unanswered |
| Naver (`www.naver.com`, `m.naver.com`) | Desktop and phone, Korean | HTTP 200; Korean only |
| MSN (`/ar-eg`, `/en-us`) | **All 4** | HTTP 200 |
| Youm7 (`youm7.com`) | Phone and desktop | Phone redirected to `m.youm7.com`. Desktop: the first visit never reached `load` within 30 s (623 requests); the one retry, waiting for `DOMContentLoaded`, gave HTTP 200 and `load` at 1.35 s |
| Masrawy (`masrawy.com`) | Phone and desktop | HTTP 200 |

Where two captures are byte-identical (Brave, DuckDuckGo, Ecosia, Kagi, Yandex), the page ignored the language; both
files are kept so every page has the same four names.

## 2. Each home page

The measurement table first; then one row per page for what is on it, what changes, what a reader can change and
how it stays fast.

| Capture | Requests at `load` / after 3 s | KB at `load` / after 3 s | DCL / `load` (ms) | Lines in first HTML | Lazy images | Domains contacted |
| --- | --- | --- | --- | --- | --- | --- |
| Bing ar desktop | 81 / 368 | 293 / 4,593 | 490 / 507 | 11 of 22 | 3 of 9 | 4 (bing.com, msn.com, linkedin.com, akamaized.net) |
| Bing en desktop | 79 / 363 | 263 / 4,308 | 374 / 374 | 9 of 20 | 3 of 9 | 9 (adds ad exchanges: adnxs, adsrvr, rubiconproject) |
| Bing phone (ar and en) | 6 to 7 / 61 | 89 to 94 / 539 to 558 | 112 to 141 | 3 of 4 | 5 of 7 | 1 (bing.com) |
| Google en desktop | 26 / 37 | 1,192 / 1,283 | 206 / 300 | 12 of 13 | 0 of 7 | 2 (google.com, gstatic.com) |
| Google en phone | 15 / 43 | 885 / 1,246 | 133 / 221 | 8 of 17 | 0 of 1 | 2 (google.com, gstatic.com) |
| Yandex.com desktop | 21 to 23 / 29 to 31 | 335 / 363 | about 1,550 / 2,650 to 2,960 | 6 of 10 | none | 3 (yandex.com, yandex.ru, yastatic.net) |
| ya.ru desktop | 27 / 80 | 621 / 1,490 | 1,480 / 1,480 | city, weather and rate in the first HTML (one `curl`) | 20 of 20 | 4 (ya.ru, yandex.ru, yandex.net, yastatic.net) |
| ya.ru phone | 18 / 49 | 479 / 790 | 1,399 / 1,399 | as desktop | 8 of 8 | 5 (adds icmp0.ru) |
| Brave desktop | 6 / 124 | 306 / 648 | 107 / 107 | 8 of 8 (first HTML is 801 KB) | 0 of 2 | 1 (brave.com) |
| DuckDuckGo desktop | 34 / 72 | 829 / 1,497 | 326 / 328 | 119 of 188 | 0 of 46 | 1 (duckduckgo.com) |
| DuckDuckGo phone | 25 / 62 | 750 / 1,446 | 321 / 322 | 32 of 37 | 0 of 45 | 1 |
| start.duckduckgo.com (all four) | 23 / 35 | 700 / 814 | about 320 / 325 | 29 of 34 | none | 1 |
| Kagi welcome desktop | 41 / 41 | 382 / 382 | 229 to 279 / 335 | 190 of 193 | 81 of 101 | 2 (kagi.com; cloudflare.com for the Turnstile box) |
| Ecosia desktop | 30 / 34 | 504 / 506 | 218 to 236 / 402 to 433 | 55 of 66 | 1 of 2 | 4 (ecosia.org, googletagmanager.com, mountain.com, a bare IP address) |
| Ecosia phone | 26 / 27 | 456 / 457 | 237 to 251 / 404 to 428 | 55 of 66 | 1 of 2 | 2 (ecosia.org, googletagmanager.com) |
| Naver desktop | 19 / 237 | 992 / 5,375 | 546 / 1,680 | 32 of 96 | 14 of 56 | 2 (naver.com, pstatic.net) |
| Naver phone | 32 / 162 | 4,757 / 9,174 | 770 / 909 | 70 of 278 | 0 of 254 | 3 (adds navercorp.com) |
| MSN ar desktop | 15 / 462 | 1,191 / 7,057 | 263 / 473 | none: first HTML is 48 KB, no headline | text in shadow DOM | 47 |
| MSN en desktop | 49 / 476 | 1,733 / 5,676 | 272 / 675 | none: first HTML is 48 KB | text in shadow DOM | 81 |
| MSN ar phone | 99 / 121 | 2,393 / 2,452 | 865 / 1,617 | headlines in the 251 KB first HTML | text in shadow DOM | 12 |
| Masrawy desktop | 133 / 212 | 2,375 / 3,157 | 638 / 834 | 188 of 197 | 91 of 156 | 19 (ads, analytics, push) |
| Masrawy phone | 104 / 174 | 1,782 / 2,615 | 493 / 718 | 154 of 163 | 104 of 155 | 17 |
| Youm7 desktop (retry) | 257 / 412 | 2,638 / 3,474 | 1,036 / 1,351 | 216 of 226 | 0 of 195 | 54 (mostly ad exchanges) |
| Youm7 phone | 118 / 149 | 1,889 / 2,030 | 1,150 / 1,555 | 344 of 353 | 164 of 180 | 38 |

| Page | On it | Dynamic (day, hour, place, reader) | Customizable, and where it is kept | How it stays fast |
| --- | --- | --- | --- | --- |
| **Bing** (`bing-ar-desktop.jpg`, `bing-en-desktop.jpg`, `bing-ar-phone.jpg`, `bing-en-phone.jpg`) | A full-bleed daily picture behind the search box: "Fallow deer at dawn, Cheshire, England", credit "© Ben Hall/Nature Picture Library", an **Info** button and arrows; on desktop a feed below it: weather card (Atlanta, five days, sunset time), top stories, picture cards with source, age and likes, a stock list, sponsored cards (Temu). The phone shows only the picture, the box, Info and the footer | The picture changes daily ("a new homepage image every day", https://support.microsoft.com/en-us/bing/explore-the-homepage); the page's data names the past week ("see the last seven days of images", same page) and strings for "Image of the day", "Learn more", "Quick fact", "Recent Homepage images" and an "On this day" title (first HTML of `bing-en-desktop`). The weather follows the address. In Arabic the interface is Arabic but the picture's title and description stay English (`"Title":"Fallow deer at dawn, Cheshire, England"` in `bing-ar-desktop`'s first HTML) | Settings icon, "Customize your homepage": **Show menu bar**, **Show news and interests**, **Show homepage image** (same help page). Where it is kept: UNVERIFIED (not opened) | The picture and its credit are in the first HTML (`og:image` `OHR.CheshireDeer_ROW9157355390`, the JSON with `Title`, `Copyright`, `Description`, `Downloadable`); the feed is fetched after `load` (81 requests and 293 KB at `load`, 368 and 4.5 MB three seconds later). The phone fetches no feed: 61 requests, 0.5 MB, bing.com only |
| **Google** (`google-*-desktop.jpg`, `google-*-phone.jpg`) | The day's Doodle, the box with AI Mode, voice and Lens; on English desktop "Create images", "Ask about files", "Brainstorm", "I'm Feeling Lucky"; on the English phone **Trending searches**, seven lines, one with a picture; the Arabic pages say «محرّك بحث Google متوفّر باللغة: English» | The Doodle (how often it changes: UNVERIFIED); trending searches by place and hour (a US list for this address). No Discover feed for a signed-out visitor on the phone: Google's help puts it behind "Show Discover on home page" and says "This feature isn't available in all countries or languages" (https://support.google.com/websearch/answer/9504726?hl=en&co=GENIE.Platform%3DAndroid) | Settings, Search settings, Other settings: "Autocomplete with trending searches" off (https://support.google.com/websearch/answer/106230?hl=en&co=GENIE.Platform%3DDesktop); dark theme in the footer. Where a signed-out choice is kept: UNVERIFIED | Everything visible is in the first HTML (12 of 13 lines); 37 requests, all Google's own hosts; no lazy images. About 1.2 MB, most of it script |
| **Yandex** (`yandex-*.jpg`, `yaru-ru-*.jpg`) | yandex.com: only a logo, "Search with Yandex AI" and a cookie notice, in English for both locales. ya.ru: chips for the city (Washington), the weather (+9°) and USD 82.77, a weekend forecast card, the box with Alice AI, and a feed of picture cards (shop items and short videos) | The informers follow the region: "Регион влияет на: результаты поиска; виджеты погоды и курса валют; показ рекламы" (https://yandex.ru/support/search/ru/yaru). Traffic: not shown for a US address; the help names only weather and rates for the informers, traffic appears in Yandex's app widgets (https://yandex.com/support/m-yandex/en/app/widget.html, from a search result, not opened), so traffic on the web home is UNVERIFIED | Settings, Home: what to show; Location: automatic or chosen region, also opened by tapping the region chip; Theme; the services panel pins widgets; the informers themselves cannot be changed ("Изменить состав информеров нельзя"); the feed can be turned off (same page) | City, weather and rate are in the first HTML (one `curl` of `ya.ru`: "Вашингтон", "USD" and "В выходные" present); feed pictures lazy (20 of 20). Slow `DOMContentLoaded` (about 1.5 s) from this sandbox |
| **Brave Search** (`brave-*.jpg`) | Logo, "Ask anything, find anything...", voice, **Ask**, a settings gear, a Brave Browser card, a notice on private usage metrics with a link to Settings | Nothing seen changes by day or place | The gear and https://search.brave.com/settings (page needs script; not read). Where kept: UNVERIFIED | Six requests and 306 KB at `load`; the first HTML is 801 KB and carries the page whole; the rest (124 requests in total) arrives after `load`; one domain only |
| **DuckDuckGo** (`ddg-*.jpg`, `ddgstart-*.jpg`) | duckduckgo.com: the box with **Search** and **Ask AI**, an optional AI chat notice, "Switch to DuckDuckGo", extension and browser offers, "AI Settings". start.duckduckgo.com: logo, Search and Duck.ai switch, the box, "Protection. Privacy. Peace of mind." | Nothing seen changes by day or place | The settings page; "your settings are saved via non-personal browser cookies", each a URL parameter without its "k" (`kl=ca-en` is cookie `l`); a URL with the settings as a bookmark avoids cookies; "Cloud Save" stores them under a passphrase (https://duckduckgo.com/duckduckgo-help-pages/settings/save) | All first-party. start.duckduckgo.com: 35 requests, 814 KB, no images. The longer page 1.5 MB with 46 illustrations, none lazy |
| **Kagi** (`kagi-*.jpg`) | Signed out: a page about Kagi (lenses, ranking, quotes, a comparison table, prices) and a Turnstile box | UNVERIFIED for the members' home | "Custom CSS: Add custom CSS to tweak or totally retheme search and landing pages"; theme and font size "stored for mobile and desktop separately" (https://help.kagi.com/kagi/settings/appearance.html); kept with the account (UNVERIFIED) | 41 requests, 382 KB, 81 of 101 images lazy; nearly all text in the first HTML (190 of 193 lines) |
| **Ecosia** (`ecosia-*.jpg`) | A full-width green aerial picture, "Private by design", the box; counters "259,442,317 trees planted by Ecosia", "€106,987,012 funding climate projects", "€4,041,907 total income this month" with a link to monthly reports; cookie banner | Counters change over time; "Our global tree counter reflects only the trees that make it", and signed-in readers collect "seeds" per day (https://support.ecosia.org/article/844-seed-counter) | Cookie choices only on this page | 34 requests, 0.5 MB, 55 of 66 lines in the first HTML; Google Tag Manager loaded before any cookie answer |
| **Naver** (`naver-ko-*.jpg`) | Desktop: shortcut icons under the box (mail, cafe, blog, shopping, news, finance, real estate, map, webtoon), **News Stand** as a grid of publisher logos, shopping by category, a feed of picture stories, a login box, **weather** (Seoul, 4.2°, cloudy, hourly line, fine dust "좋음"), **stocks** (Dow, Samsung) with a time, and a **widget board** (calendar on "12.11 금", music). Phone: weather (Chuncheon 3.4°) and Nasdaq on one line, swipeable tabs, picture cards, short videos and "숏텐츠", AI-written topic summaries marked "AI가 생성한 결과로 정확하지 않을 수 있어요" and "오전 7시 제공" (provided at 7 a.m.) | Weather and stocks by hour and place; News Stand by publisher; AI topics once a day; the calendar by date | Help lists the home's parts: 메인 상단 영역, MY 영역, 데일리 보드, 위젯 보드, **보기 설정** (view settings), 스페셜 로고; dark mode is set in 보기 설정 at the bottom right (https://help.naver.com/service/30016/contents/21939?osType=PC&lang=ko). On the app, the tab icon opens a page to reorder, add or remove panels ("판을 원하는 순서로 변경하거나, 추가 또는 삭제", https://help.naver.com/service/5630/contents/9733, search snippet; the page needs script) | Only 19 requests and 1 MB at `load` on desktop, then 237 and 5.4 MB; about a third of the visible text in the first HTML (32 of 96); all from Naver's own hosts (`pstatic.net` serves images). The phone is heavy: 9.2 MB, 254 images, none lazy |
| **MSN** (`msn-*.jpg`) | Desktop: box, weather chip (13 °C), settings gear, a row of shortcut tiles (Outlook, Booking.com and AliExpress marked «رعاية», sponsored), a banner ad, tabs (اكتشاف، الأخبار، رياضة، ألعاب تقليدية، المال، الطقس، مشاهدة), **«إضفاء طابع شخصي»** (Personalize), a card grid: lead story carousel, weather card (Atlanta, five days), top stories, games, a stock list, sponsored cards. Phone: "Discover" feed with **Personalize**, source, **+ Follow**, likes and comments | Stories by hour; weather and local news by place: "Your weather settings control your local news experience" (https://support.microsoft.com/en-US/msn/msn-feedback-frequently-asked-questions) | Personalize: "select and deselect topics" and publishers; weather location from the weather icon, "set the new location as your default"; on Edge's new tab "Feed layout", "Show feed", "Expanded and Compact" (same FAQ). Signed out, "MSN can store some settings in cookies ... If the cookies are deleted, your customizations, including content, layout, and themes, will be lost" (https://support.microsoft.com/en-us/topic/customizing-and-personalizing-your-experience-796b8afa-e745-d04c-6508-8642613d8839) | Desktop is rendered by script: the first HTML is 48 KB with no headline, then 462 to 476 requests, 5.7 to 7.1 MB and 47 to 81 domains, most of them ad exchanges. The phone page carries its headlines in the first HTML (251 KB) and contacts 12 domains |
| **Masrawy** (`masrawy-*.jpg`) | The date («الجمعة 11 ديسمبر 2026»), **«أكثر الكلمات انتشاراً»** (trending words as chips: «محمد منير»، «سعر الذهب»، «الطقس»...), lead stories with category labels, «اخترنا لكم», horoscope card, Masrawy TV, a push-notification prompt. The header links to prayer times (`/islameyat/prayer-times`), currency (`/currency`) and gold (`/gold`) | Date by day, trending by hour. No weather, prayer-time or rate numbers on the home itself: the header menus for prayer times and rates hold a loading image and fill when hovered (first HTML: `subMenu prayerTms` with `bugLoaderGrey.gif`); not hovered, so their contents are UNVERIFIED | None seen | Server-rendered (188 of 197 lines); 91 of 156 images lazy; 2.4 MB at `load` and 19 domains (ads, analytics, push, Clarity) |
| **Youm7** (`youm7-*.jpg`) | Phone: lead carousel, «أهم الأخبار» with a time on each, sections. Gold, dollar and weather appear as dated articles («سعر الدولار اليوم الجمعة 11/12/2026 أمام الجنيه المصرى»), not as widgets | By hour | None seen | Server-rendered (344 of 353 lines on the phone); lazy images on the phone (164 of 180) but none on desktop (0 of 195); 54 domains on desktop; the first desktop visit never finished loading in 30 s |

## 3. Patterns across them

**The daily picture and its credit.** Bing puts one picture a day behind the box on both phone and desktop, with its
title and the photographer and agency in one line ("© Ben Hall/Nature Picture Library"), an Info button for the
story, and the last seven days behind arrows (`bing-ar-phone.jpg`; Bing help). The picture, title, credit and
description are in the first HTML, so the page needs no script to show them. Ecosia uses one fixed picture; Naver a
small drawing beside its logo. Google's changing element is the Doodle, not a background.

**News.** Bing (desktop), MSN, Naver, Masrawy and Youm7 lead with picture stories: a wide picture, the outlet's icon
and name, the age ("3 ساعات") and the headline (`bing-ar-desktop.jpg`, `msn-ar-desktop.jpg`). Naver also gives a grid
of publishers' logos (News Stand). The plain search pages (Google, Brave, DuckDuckGo, yandex.com) show no news at all.

**Widgets.** Weather is the common one: Bing, MSN, ya.ru and Naver show the reader's place by address, with a way to
change it (MSN: the weather icon; Yandex: the region chip). Rates: ya.ru (USD), Naver and Bing and MSN (stock lists).
Naver adds a calendar and air quality. On the Egyptian portals prayer times, rates and gold are their own pages,
linked from the header (Masrawy) or written as daily articles (Youm7); neither showed them as numbers on the home in
these captures. Traffic was not shown anywhere for this address (UNVERIFIED).

**Trending.** Google's phone home lists seven trending searches for the address's country; Masrawy shows its
"most spread words" as chips; Naver writes AI summaries of trending topics once a morning and says they may be wrong.

**Shortcuts.** MSN's row of tiles mixes Microsoft's services with sponsored ones; Naver's icons are its own services;
Yandex pins services in a panel. None of the captured pages showed the reader's own most visited sites (that is a
browser new-tab feature).

**Phone and desktop.** The phone page is shorter where the desktop has a feed: Bing's phone home is the picture and
the box only (0.5 MB against 4.5 MB); MSN's phone page is a single column "Discover" feed. Naver goes the other way,
its phone page heavier than desktop (9.2 MB).

**Edit mode or settings page.** Two shapes recur. A **settings page or panel** with toggles: Bing ("Show news and
interests", "Show homepage image"), Google, Yandex (Settings, Home), DuckDuckGo, Kagi. **In place** controls: MSN's
Personalize and Follow, Yandex's region chip and widget pins, Naver's tab management and view settings. Storage:
DuckDuckGo and MSN document cookies for signed-out readers, with a URL (DuckDuckGo) or an account (MSN, Kagi, Yandex)
to carry them further.

**Privacy.** The search-only pages contact their own hosts only (Google, Brave, DuckDuckGo, Naver, Yandex). The feed
pages contact many: Bing's English desktop 9 domains, MSN 47 to 81, Youm7 54, Masrawy 19, mostly ad exchanges
and analytics. Ecosia loads Google Tag Manager before the cookie choice. Kagi's signed-out page loads Cloudflare's
challenge script.

**Fast pages share three habits.** What the reader sees first is in the first HTML (Google, Brave, DuckDuckGo, Bing's
picture, ya.ru's informers, the portals); the feed comes after `load` (Bing, Naver: under 100 requests at `load`, hundreds
after); and pictures below the fold are lazy (Kagi, Masrawy, Youm7 phone, ya.ru). The slow ones render the page with
script (MSN desktop: no headline in 48 KB of HTML) or carry dozens of ad domains.

## 4. What it means for Nour

| Change | Research behind it |
| --- | --- |
| A daily picture behind the box, with its title, author, licence and a link to its page; the last seven days behind arrows | Section 3; Bing's help page and capture; the Picture of the Day fields in section 5 |
| Top stories as picture cards (picture, outlet icon and name, age, headline) | Section 3; `bing-ar-desktop.jpg`, `msn-ar-desktop.jpg`, `naver-ko-desktop.jpg`; RESULTS_PAGES.md section 5 |
| Trending from Nour's own news index, as chips, by hour | Section 3; Google phone, Masrawy chips; nothing from the reader's own searches |
| The date in Hijri and Gregorian at the top | Masrawy's date line; Naver's calendar; computed locally (`Intl` with the `islamic-umalqura` calendar, UNVERIFIED for Egypt's official date) |
| Weather and prayer times for the city from the request's location (`request.cf`), with a way to change the city | Section 3 (Bing, MSN, ya.ru, Naver all use the address and let the reader change it); section 5: MET Norway, Cloudflare `request.cf`, the calculation methods |
| Exchange rates (EGP against USD, EUR, SAR, ...), dated | ya.ru's USD chip; section 5: exchange-api |
| On this day, from Wikipedia | Bing's "On this day" strings; section 5: Wikimedia feeds |
| Shortcuts with real icons, no sponsored tiles | MSN's sponsored tiles (section 2) are what to avoid; RESULTS_PAGES.md section 2 (real favicons) |
| Show, hide and reorder modules | Bing's three toggles; Yandex Settings, Home; Naver's panel management; MSN Personalize |
| A background choice (daily picture, plain, dark) | Bing "Show homepage image"; Kagi and Naver themes |
| Settings in a cookie, a settings form that works without script, and an edit mode on the page that writes the same cookie | DuckDuckGo's cookies and URL parameters; MSN's cookies for signed-out readers; in-place controls at MSN, Yandex, Naver |
| Everything server-rendered and cached at the edge; pictures below the fold lazy | Section 3, "Fast pages"; Google, Brave, Bing's picture, ya.ru in the first HTML; MSN desktop as the counter-example |
| No third-party request from the reader's browser: weather, rates, pictures and Wikipedia fetched and cached by the Worker | Section 3, "Privacy"; MET Norway's terms ask for a proxy for privacy and identification (section 5) |

## 5. Data sources and their terms

All opened on 2026-12-10. Requests from this sandbox used the User-Agent
`NourBot/0.1 (Saqr Tech search; +mailto:saqrcorp@gmail.com)`.

### MET Norway Locationforecast 2.0

- **Licence:** "Norwegian Licence for Open Government Data (NLOD) 2.0 and Creative Commons 4.0 BY International";
  weather icons MIT, "Copyright (c) 2015-2017 Yr.no" (https://api.met.no/doc/License).
- **Attribution:** "Credit should be given to The Norwegian Meteorological Institute, shortened MET Norway ... Some
  suggestions: «Data from MET Norway», «Based on data from MET Norway». A link to the source ... would also be
  appreciated" (License page); the terms quote CC BY 4.0: credit, a link to the licence, and say if changes were made
  (https://api.met.no/doc/TermsOfService, revised 2026-11-05). Not allowed: a name with "Yr" or the Yr logo.
- **User-Agent:** "must ... include an identifying User Agent-string ... with the application/domain name, optionally
  version number ... a company email address or a link"; "fake or random strings" bring a permanent ban; banned
  examples include `okhttp`, `Dalvik`, `Java` (403) (Terms; https://api.met.no/weatherapi/locationforecast/2.0/documentation).
- **Rate and caching:** under 20 requests per second in total; never repeat before the `Expires` header; use
  `If-Modified-Since`; coordinates to at most 4 decimals (5 or more give 403 on new products); spread requests, not on
  the hour; gzip. Locationforecast outside the Nordic region updates every 6 hours; "Identical requests should not be
  repeated more often than ... every 3rd hour for the rest of the world" (documentation). A request for Cairo
  (`/compact?lat=30.0444&lon=31.2357`) returned 200 with `Expires` 30 minutes after `Last-Modified`.
- **Privacy:** "If you call the API directly from an app or browser, the user's IP address will be stored in our
  logs ... we recommend using a proxy gateway"; browsers "should not contact the API directly" (Terms).
- **Commercial use:** allowed by NLOD 2.0 and CC BY 4.0; no SLA. The terms also say they must be "read, understood
  and accepted by a human in authority" when code is written with AI tools: the owner should read them.
- **Fields (compact):** `properties.meta.updated_at`; `properties.timeseries[i].time`;
  `...data.instant.details.air_temperature`, `relative_humidity`, `wind_speed`, `wind_from_direction`;
  `...data.next_1_hours.summary.symbol_code` (matches the icon file names, day and night variants included) and
  `...next_1_hours.details.precipitation_amount`; also `next_6_hours`, `next_12_hours`. 90 time steps for Cairo.

### Exchange rates: fawazahmed0 exchange-api

- **Licence:** CC0 1.0 (the repository's `LICENSE`; GitHub reports `CC0-1.0`). No attribution required; naming the
  source is still honest.
- **Source of the rates:** not stated in the README (UNVERIFIED).
- **URLs:** `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@{date}/v1/currencies/{code}.json` (`date` is
  `latest` or `YYYY-MM-DD`), fallback `https://{date}.currency-api.pages.dev/v1/currencies/{code}.json`; the README
  asks clients to include the fallback (https://github.com/fawazahmed0/exchange-api). "No Rate limits", "Daily Updated".
- **Fields:** `date`, then `usd.egp`, `usd.sar`, `usd.eur` and so on (lower-case codes). At 22:05 UTC jsDelivr's
  `@latest` still served `date` 2026-12-09 (EGP 54.0742; `cache-control: max-age=604800, s-maxage=43200`, age 9.6 h)
  while `latest.currency-api.pages.dev` and jsDelivr's `@2026-12-10` served 2026-12-10 (EGP 54.2410). Ask for the
  dated URL, show the `date`, fall back to the previous day.
- **jsDelivr:** "free for both personal and commercial use", "no limits on bandwidth or number of requests"; content
  "must conform to the terms of the service from which it was retrieved" (npm here); no general file or media hosting
  (Terms of Use, effective 2026-10-05, the text behind https://www.jsdelivr.com/terms, read at
  https://raw.githubusercontent.com/jsdelivr/jsdelivr/master/Terms%20of%20Use.md).
- **currency-api.pages.dev:** a Cloudflare Pages site run by the same author; no terms of its own found
  (UNVERIFIED); `cache-control: max-age=0, must-revalidate`, so Nour's Worker must cache it.

### Wikimedia: On this day and the featured feed

- **Feeds fetched:** `https://ar.wikipedia.org/api/rest_v1/feed/onthisday/selected/12/10` (200, 42 KB, 4 events),
  the same for `en` (200, 184 KB, 21 events), `https://api.wikimedia.org/feed/v1/wikipedia/en/featured/2026/12/10`
  (200, 346 KB) and `.../ar/featured/2026/12/10` (200, 188 KB). Wikimedia's API catalogue lists the per-wiki form
  `https://{project}/api/rest_v1/feed/featured/{yyyy}/{mm}/{dd}` as "Active" and the Wikimedia REST API's status as
  "Unclear" (https://api.wikimedia.org/wiki/Main_Page); `https://ar.wikipedia.org/api/rest_v1/feed/featured/2026/12/10`
  returned the same 188 KB. All four: `cache-control: s-maxage=300, max-age=60`, `access-control-allow-origin: *`.
- **The Arabic on-this-day feed works.** Four events today (1995, 1948, 1902, 1520). One text carries leaked CSS:
  «مارتن لوثر .mw-parser-output .m{font-style:normal;...}(في الصورة) يحرق ...»; strip `.mw-parser-output ...{...}`
  before showing. The Arabic featured feed has no `tfa` and no `news`, only `mostread`, `image`, `onthisday`, `dyk`.
- **On this day fields:** `selected[i].year`, `selected[i].text`, `selected[i].pages[0].titles.normalized` (also
  `titles.canonical`, `titles.display` with `lang` and `dir`), `pages[0].thumbnail.source`, `.width`, `.height` (330 px
  wide), `pages[0].originalimage`, `pages[0].description`, `pages[0].extract`,
  `pages[0].content_urls.desktop.page`. In the featured feed the same list is `onthisday[i]`.
- **Picture of the Day fields** (both languages return the same Commons file): title `image.title`
  ("File:Vegetables Tea Fields Nilgiris Nov25 A7CR 09820-4 HDR1.jpg"); thumbnail `image.thumbnail.source`,
  `image.thumbnail.width`, `image.thumbnail.height` (640 by 427; the URL asks for `960px`); original
  `image.image.source`, `.width`, `.height` (9429 by 6286); file page `image.file_page`; artist `image.artist.html`
  and `image.artist.text`; credit `image.credit.html` and `.text` ("Own work"); licence `image.license.type`
  ("CC BY-SA 4.0"), `image.license.code`, `image.license.url`; description `image.description.html`,
  `image.description.text`, `image.description.lang` ("en"); captions by language `image.structured.captions`
  (no `ar` caption today); `image.wb_entity_id`. Today's `artist.text` includes "Please contact me before commercial
  use": show `artist.text`'s name only (the `licensetpl_attr` span), never the whole HTML.
- **Licences:** each picture carries its own licence in `image.license`; Wikipedia text is CC BY-SA 4.0, attributed
  "Through hyperlink (where possible) or URL to the article" (Terms of Use,
  https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use). Commercial use is allowed within the licences.
- **User-Agent:** "Scripts should use an informative User-Agent string with contact information, or they may be
  blocked without notice"; format `<client name>/<version> (<contact information>) <library>/<version>`; include
  "bot" (https://foundation.wikimedia.org/wiki/Policy:User-Agent_policy, moved there from Meta).
- **Rate:** "Unauthenticated bot requests with a compliant User-Agent header": 200 requests a minute; 10 a minute
  for unidentified clients; "limit the number of concurrent requests to 3 or fewer"; respect `Retry-After` on 429
  (https://www.mediawiki.org/wiki/Wikimedia_APIs/Rate_limits, "new in 2026 and are subject to experimentation and
  change"). Operators must follow the User-Agent policy, rate-limit replies and "the requirements of the content
  licenses when republishing downloaded or cached data" (API usage guidelines,
  https://foundation.wikimedia.org/wiki/Policy:Wikimedia_Foundation_API_Usage_Guidelines). Two feeds a language a
  day, cached, is far below this.

### Cloudflare `request.cf`

- Fields (https://developers.cloudflare.com/workers/runtime-apis/request/): `city` (string or null), `latitude` and
  `longitude` (strings, for example "30.27130"), `country` (two letters, "the same value as ... the CF-IPCountry
  header"), `timezone` (for example "America/Chicago"), also `region`, `regionCode`, `postalCode`, `continent`,
  `colo`. Listed under "All plans have access to". Not available in the dashboard or Playground preview.
- Accuracy: "IP geolocation is an estimate, not an exact science"; "Cloudflare does not provide SLAs for IP
  geolocation accuracy"; for precise uses, "do not use IP geolocation as the sole signal" and combine it with device
  location "with appropriate user consent" (https://developers.cloudflare.com/network/ip-geolocation/). A city from the
  address is a default the reader can change, not a fact to state. Privacy note: the values are derived from the
  reader's address; Nour should use them for the response only and not store them (UNVERIFIED as a Cloudflare
  requirement; it is Nour's own rule).

### Prayer times (computed, no API)

- Methods (https://praytimes.org/docs/calculation; https://praytimes.org/wiki/Calculation_Methods returned an empty
  page): Muslim World League Fajr 18°, Isha 17°; ISNA 15°, 15°; **Egyptian General Authority of Survey 19.5°,
  17.5°**; Umm al-Qura 18.5°, Isha 90 minutes after Maghrib; Karachi 18°, 18°; Tehran 17.7°, 14°. Egypt's default is
  the Egyptian method (also https://github.com/arabeyes-org/ITL/blob/master/prayertime/doc/method-info.md, from a search
  result).
- Formulas (same page): the sun's declination and equation of time from the U.S. Naval Observatory's approximation
  ("to an accuracy of about 1 arcminute within two centuries of 2000"); `Dhuhr = 12 + TimeZone - Lng/15 - EqT`; Fajr
  and Isha as Dhuhr minus or plus the time for the sun to reach the method's angle; sunrise and sunset at 0.833°; Asr
  when a shadow equals the object plus its noon shadow (Hanafi: twice); rules for high latitudes (middle of the night,
  one seventh, angle based). Nour needs only the city's latitude, longitude and time zone, all in `request.cf`.

## 6. Owner decisions

- `[CONFIRM]` **The daily picture's source.** Recommended: Wikimedia Commons' Picture of the Day, shown with its
  author, licence and a link, copied to Nour's own origin; skip a day whose `artist.text` restricts commercial use, as
  today's does, until the owner decides.
- `[CONFIRM]` **The prayer-time method by country.** Recommended: Egyptian General Authority of Survey for Egypt, Umm
  al-Qura for Saudi Arabia, Muslim World League elsewhere, changeable in settings.
- `[CONFIRM]` **A human reads MET Norway's terms.** Their terms ask for it when code is written with AI tools.
