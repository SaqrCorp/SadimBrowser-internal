# Board: real search products, first screen, 2026-12-11

What Google, Bing, DuckDuckGo, Brave Search, Kagi, Startpage and Nour show on the screens Nour has or plans: the home,
results (All), News, Images, an article or knowledge panel, an instant answer, settings (with region and language)
and a phone. It feeds `docs/design/SYSTEM.md` ("What the board and the references showed") and the mockups in
`docs/design/mockups/`.

## Method

- Captured 2026-12-11 between 01:02 and 01:14 UTC from a sandbox in a data centre, not signed in to anything. Engines
  treat data-centre traffic differently: several refused it, and what the others show is not what a reader at home in
  Cairo or London sees.
- Playwright 1.61.1 (Chromium). Desktop 1280x900 at 1x with a Chrome 141 user agent; phone 390x844 at 2x with an
  iPhone user agent, touch and `isMobile`, scaled to 1x for this folder. Light scheme unless the name says `dark`
  (the browser's `prefers-color-scheme: dark`, no product setting changed). Locale `en-US`, or `ar-EG` where the name
  says `ar`. First screen only, JPEG quality 72, every file under 600 KB (78 files, 4.6 MB).
- One page at a time, round-robin across products, at most 4 loads per product a minute, no sleeps, no retries,
  nothing clicked or accepted. A product that showed a captcha or a login wall twice was stopped. This board's own
  run made 47 outside loads: Google 2 (both captchas, stopped), Bing 9, DuckDuckGo 4 (2 blocks, stopped), Brave 8
  (1 captcha), Kagi 4 (a captcha and a login wall, stopped), Startpage 9.
- Reused, not loaded again: the comparison gallery's captures (`/tmp/codesmith/compare/`, 01:02 to 01:08 UTC: Bing
  results, Brave phone results, Brave's desktop captcha) and the Google study's (`/tmp/codesmith/google-i18n/`:
  Google's home, results, panel, instant answer, settings and phone, loaded with `pws=0` before Google started
  refusing the sandbox).
- Nour: `iiGreenFOXYT/quiet-results` (97b7d5a) on http://127.0.0.1:8792 (Arabic Wikipedia and the news index) and the
  same design with the 20,000-article English Wikipedia sample on http://127.0.0.1:8794, a unique `cf-connecting-ip`
  per capture, the `nour_home` cookie set to Cairo.
- Queries: "climate change" (results, News, Images), "Naguib Mahfouz" and «نجيب محفوظ» (panel), "10 km to miles"
  (instant answer; Google's is "what time is it"), «الذكاء الاصطناعي» (Arabic results), «مصر» (Nour's Arabic News).

## Products x screens

`blocked` means the product refused the sandbox (the capture is kept as evidence where named); `not loaded` means the
product had been stopped or the screen does not exist for a visitor.

| Screen | Google | Bing | DuckDuckGo | Brave Search | Kagi (visitor) | Startpage | Nour |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home | `google-home-desktop` | `bing-home-desktop` | `duckduckgo-home-desktop` | `brave-home-desktop` | `kagi-home-desktop` (`kagi.com/welcome`: a visitor's landing page; a search goes through a human check, and Kagi needs an account to search) | `startpage-home-desktop` | `nour-home-desktop` |
| Home, dark | not loaded (stopped) | `bing-home-dark-desktop` (unchanged: the home did not follow the device) | `duckduckgo-home-dark-desktop` | `brave-home-dark-desktop` | not loaded | `startpage-home-dark-desktop` | `nour-home-dark-desktop`, `nour-home-ar-dark-desktop` |
| Home, Arabic (RTL) | `google-home-ar-desktop` | `bing-home-ar-desktop` | not loaded | no Arabic interface tried | not loaded | not loaded | `nour-home-ar-desktop` |
| Results, All | `google-all-desktop` (AI Overview first), `google-all-news-query-desktop` | `bing-all-desktop`, `bing-all-ar-desktop` (RTL) | blocked: `duckduckgo-all-desktop-blocked` (418, "Unexpected error"), twice | desktop blocked: `brave-all-desktop-captcha` (429, six of six in the gallery) | blocked: `kagi-all-desktop-captcha` (Cloudflare Turnstile) | `startpage-all-desktop` (an ad first) | `nour-all-desktop`, `nour-all-ar-desktop`, `nour-all-dark-desktop`, `nour-all-ar-dark-desktop` |
| News | blocked: `google-news-desktop-captcha` | `bing-news-desktop` | not loaded (stopped) | phone blocked: `brave-news-phone-captcha` (429) | needs an account | `startpage-news-desktop` | `nour-news-desktop`, `nour-news-ar-desktop` |
| Images | blocked (captcha, second in a row: Google stopped) | `bing-images-desktop` | not loaded (stopped) | `brave-images-phone` | needs an account | `startpage-images-desktop` (tiles still loading when captured) | `nour-images-desktop`: no Images tab; the address answers "Nour could not read this search" |
| Panel | `google-panel-ar-desktop` (RTL, from the Google study) | `bing-panel-desktop` (no side panel was shown to the sandbox) | not loaded (stopped) | `brave-panel-phone` | needs an account | `startpage-panel-desktop` (a places panel) | `nour-panel-desktop` (English page, Arabic article), `nour-panel-ar-desktop` |
| Instant answer | `google-instant-desktop` (the time) | `bing-instant-desktop` (no converter, results only) | not loaded (stopped) | `brave-instant-phone` (a converter) | needs an account | `startpage-instant-desktop` (a converter) | `nour-instant-desktop`, `nour-instant-ar-desktop` |
| Settings, region and language | `google-settings-desktop`, `google-settings-region-desktop` | `bing-settings-desktop` (country or region list) | `duckduckgo-settings-desktop` (region, language, toggles) | `brave-settings-desktop` (language, region, safe search, AI answers switch) | login wall: `kagi-settings-desktop-login` | `startpage-settings-desktop` (language, region filter) | `nour-settings-desktop`, `nour-settings-ar-desktop`, `nour-home-settings-desktop`, `nour-home-settings-ar-desktop` |
| Phone | `google-all-phone`, `google-instant-phone` | `bing-all-phone`, `bing-home-phone` | not loaded (stopped) | `brave-all-phone`, `brave-home-phone` | `kagi-home-phone` | `startpage-all-phone` | `nour-home-phone`, `nour-home-ar-phone`, `nour-all-phone`, `nour-all-ar-phone`, `nour-news-ar-phone`, `nour-panel-ar-phone`, `nour-instant-phone`, `nour-settings-phone` |
| No results | | | | | | | `nour-noresults-desktop` |

Every name above is a `.jpg` in this folder.

## What blocked the sandbox

| Product | What it showed | Where |
| --- | --- | --- |
| Google | `/sorry/` page with reCAPTCHA, "unusual traffic", on two searches in a row (News, Images); stopped. The Google study's earlier loads with `pws=0` got through. | `google-news-desktop-captcha.jpg` |
| DuckDuckGo | The home loads; every search redirects to `home-error/418.html` ("Unexpected error. Please try again."); stopped after two | `duckduckgo-all-desktop-blocked.jpg` |
| Brave Search | Desktop searches: HTTP 429, "Verifying you're not a bot". Phone searches mostly passed; the phone News search got the same page once | `brave-all-desktop-captcha.jpg`, `brave-news-phone-captcha.jpg` |
| Kagi | A search goes to `kagi.com/turnstile` (Cloudflare Turnstile); Settings goes to the sign-in page. Kagi needs an account to search, so a visitor sees the sign-up home only | `kagi-all-desktop-captcha.jpg`, `kagi-settings-desktop-login.jpg` |
| Bing, Startpage | Nothing blocked | |

These pages belong to their products and are kept for internal study of layout only (see
`docs/design/inspiration/README.md` for the same rule on designers' work). The repository is private.
