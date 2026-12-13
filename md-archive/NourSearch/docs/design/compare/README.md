# Nour against five engines: first-screen gallery, 2026-12-11

42 first-screen captures (JPEG, quality 72) of six queries on Google, Bing, DuckDuckGo, Brave Search, Kagi and Nour,
desktop and phone, with one record per capture in `notes.json`.

## Method

- Date: 2026-12-11, 01:02 to 01:08 UTC.
- Where: a sandbox in a data centre (Google's block page shows the address 192.240.242.251). Engines treat data-centre
  traffic differently, so these pages are not what a user at home in Cairo or London sees: three engines refused the
  sandbox outright, and Bing's desktop page for one Arabic query came back on the wrong subject.
- Browser: Playwright 1.61.1, Chromium, light scheme. Desktop 1280x900 at 1x with a Chrome 141 user agent; phone
  390x844 at 2x, `isMobile`, touch, an iPhone Safari user agent. Locale `ar-EG` for Arabic queries, `en-US` for
  English ones. A new browser context per capture, no cookies carried over.
- URLs: Google `?q=&hl=<lang>`, Bing `?q=&setlang=<lang>`, DuckDuckGo `?q=&kl=wt-wt`, Brave `?q=`, Kagi `?q=`, Nour
  `http://127.0.0.1:8794/search?q=` with no language parameter (the page language comes from the browser and the
  query) and a unique `cf-connecting-ip` (10.39.x.y) per capture.
- Nour build: a local merge at d7ddd62 (the quiet design plus
  the English Wikipedia sample, never pushed). Merging `origin/iiGreenFOXYT/quiet-results` (97b7d5a) conflicted in
  `CHANGELOG.md` and `worker/src/page.ts`, so the merge was aborted and Nour was captured as it was. The English index
  is a 20,000-article sample from 1 of 69 dump files, so most English queries have no good article in it.
- Load order: one page at a time, round-robin over the engines (query, then viewport, then engine). Bing, Brave and
  Nour got 12 loads each, Google, DuckDuckGo and Kagi 2 each; the script refused any load that would have been an
  engine's seventh in 60 seconds and never had to. No sleeps, no retries, nothing clicked: no cookie or consent banner
  covered results on any page. Brave's pinned "private usage metrics" notice was left in place.
- Measures: the first organic title's distance from the page top comes from the DOM where the selector matched, else
  it is estimated from the image and marked so in `notes.json` (all six Brave phone captures). Ads, AI answers,
  results language and other blocks were read from each image. Page weight is bytes on the wire from Chrome DevTools
  Protocol events.
- The script: `gallery.mjs` (kept in the sandbox, not committed); raw page text, HTML and logs: the sandbox (not committed). The first
  run was stopped by hand after its first query because it did not count DuckDuckGo's 418 page as a block; the second
  run left out the three stopped engines and the captures already taken.

## What blocked the sandbox

| Engine | Query, viewport | What was shown | Result |
| --- | --- | --- | --- |
| Google | ar-mahfouz, desktop and phone | `/sorry/` page: reCAPTCHA and "unusual traffic from your computer network" (in Arabic) | Stopped after 2 |
| DuckDuckGo | ar-mahfouz, desktop and phone | Redirect to `home-error/418.html`: "Unexpected error. Please try again." | Stopped after 2 |
| Kagi | ar-mahfouz, desktop and phone | `kagi.com/turnstile`: "Verifying you're human" with a Cloudflare Turnstile box; a visitor never reaches the search or the sign-in page (Kagi needs an account to search in any case) | Stopped after 2 |
| Brave | all six queries, desktop | HTTP 429, "Verifying you're not a bot" with a Verify button | Phone loads all got results, so never two in a row |

So the comparison below rests on Bing (desktop and phone), Brave (phone only) and Nour.

## Results per query

Cells are desktop / phone. "First organic" is px from the page top to the first organic title; `~` marks an estimate
from the image. Language is that of the first three organic results.

### ar-mahfouz: نجيب محفوظ

| Engine | Status | Ads above first organic | AI answer | First organic | Results language |
| --- | --- | --- | --- | --- | --- |
| Google | captcha / captcha | | | | |
| Bing | ok / ok | 0 / 0 | no / no | 220 / 1116 | English, off topic / Arabic |
| DuckDuckGo | blocked / blocked | | | | |
| Brave | captcha / ok | 0 (phone) | no (phone) | ~800 (phone) | Arabic (phone) |
| Kagi | captcha / captcha | | | | |
| Nour | ok / ok | 0 / 0 | no / no | 171 / 227 | Arabic / Arabic |

### ar-koshari: طريقة عمل الكشري

| Engine | Status | Ads above first organic | AI answer | First organic | Results language |
| --- | --- | --- | --- | --- | --- |
| Google | not loaded (stopped) | | | | |
| Bing | ok / ok | 0 / 0 | no / no | 220 / 1391 | Arabic / Arabic |
| DuckDuckGo | not loaded (stopped) | | | | |
| Brave | captcha / ok | 0 (phone) | yes, "AI-generated answer" (phone) | ~525 (phone) | Arabic (phone) |
| Kagi | not loaded (stopped) | | | | |
| Nour | ok / ok | 0 / 0 | no / no (extract from Wikipedia above the list) | 345 / 401 | Arabic / Arabic |

### ar-ai: الذكاء الاصطناعي

| Engine | Status | Ads above first organic | AI answer | First organic | Results language |
| --- | --- | --- | --- | --- | --- |
| Google | not loaded (stopped) | | | | |
| Bing | ok / ok | 0 / 1 | no / yes, "AI Overview" | 220 / 1061 | Arabic / Arabic |
| DuckDuckGo | not loaded (stopped) | | | | |
| Brave | captcha / ok | 0 (phone) | no (phone) | ~190 (phone) | Arabic (phone) |
| Kagi | not loaded (stopped) | | | | |
| Nour | ok / ok | 0 / 0 | no / no | 171 / 227 | Arabic / Arabic |

### en-climate: climate change

| Engine | Status | Ads above first organic | AI answer | First organic | Results language |
| --- | --- | --- | --- | --- | --- |
| Google | not loaded (stopped) | | | | |
| Bing | ok / ok | 0 / 0 | no / no | 220 / 207 | English / English |
| DuckDuckGo | not loaded (stopped) | | | | |
| Brave | captcha / ok | 0 (phone) | yes, "AI-generated answer" (phone) | ~525 (phone) | English (phone) |
| Kagi | not loaded (stopped) | | | | |
| Nour | ok / ok | 0 / 0 | no / no | 167 / 223 | English / English |

### en-tie: how to tie a tie

| Engine | Status | Ads above first organic | AI answer | First organic | Results language |
| --- | --- | --- | --- | --- | --- |
| Google | not loaded (stopped) | | | | |
| Bing | ok / ok | 0 / 0 | no / no | 220 / 881 | English / English |
| DuckDuckGo | not loaded (stopped) | | | | |
| Brave | captcha / ok | 1 (phone) | yes, "AI-generated answer" (phone) | ~800 (phone) | English (phone) |
| Kagi | not loaded (stopped) | | | | |
| Nour | ok / ok | 0 / 0 | no / no | 167 / 223 | English / English |

### en-league: premier league table

| Engine | Status | Ads above first organic | AI answer | First organic | Results language |
| --- | --- | --- | --- | --- | --- |
| Google | not loaded (stopped) | | | | |
| Bing | ok / ok | 0 / 0 | no / no | 220 / 900 | English / English |
| DuckDuckGo | not loaded (stopped) | | | | |
| Brave | captcha / ok | 0 (phone) | no (phone) | ~800 (phone) | English (phone) |
| Kagi | not loaded (stopped) | | | | |
| Nour | ok / ok | 0 / 0 | no / no | 167 / 223 | English / English |

## Page weight

Means over the captures that showed results (KB on the wire). "Before first result" is everything finished when the
first organic title appeared in the DOM.

| Engine, viewport | HTML | CSS | Until network idle | Before first result |
| --- | --- | --- | --- | --- |
| Bing, desktop | 98 | 156 | 699 (max 767) | 686 (max 739) |
| Bing, phone | 177 | 0 (inline) | 731 (max 925) | 243 (max 376) |
| Brave, phone | 55 | 191 | 1,734 (max 2,149) | not measured (selector did not match) |
| Nour, desktop | 5 | 6 | 206 (max 364) | 92 (max 135) |
| Nour, phone | 5 | 6 | 206 (max 364) | 146 (max 329) |

No engine measured passed 1 MB before its first result. Brave's phone page passes 1 MB by network idle on every
query (1.5 to 2.1 MB); its results are in the HTML, so they likely show well before that, but this run could not time
it. Nour's weight beyond its 11 KB of HTML and CSS is fonts, favicons and thumbnails.

## Observations

1. **Nour's English results are not usable yet.** For "how to tie a tie" Nour lists a film, a chess tie-break rule and
   a song (`nour-en-tie-desktop.jpg`) where Bing lists wikiHow, ties.com and YouTube (`bing-en-tie-desktop.jpg`). For
   "climate change" it has no "Climate change" article (`nour-en-climate-desktop.jpg`); Bing and Brave lead with NASA
   and the UN. This is mostly the 1-in-69 sample, but how-to and sports queries need sources beyond Wikipedia even with
   the full dump.
2. **Queries that want live data get nothing from Nour.** "premier league table" gets a standings table on Bing's and
   Brave's phone pages (`bing-en-league-phone.jpg`, `brave-en-league-phone.jpg`) and four other countries' leagues on
   Nour (`nour-en-league-desktop.jpg`).
3. **A Nour snippet shows raw wikitext.** The Tamil Nadu Premier League result starts with
   `%5B%5BWikipedia%3ATemplates+for+discussion...{{{CRITERION}}}` (`nour-en-league-desktop.jpg`,
   `nour-en-league-phone.jpg`). The English sample's snippet cleaning misses this pattern.
4. **Nour's top stories in English are off topic and regional.** Under "climate change" the two stories are about
   Guggenheim Abu Dhabi and US deportation protections for Lebanese nationals (`nour-en-climate-phone.jpg`). For an
   international reader this is regional news on a query that did not ask for it, and the matching is too loose.
5. **For the Arabic recipe query Nour answers the question but lists the wrong pages.** The Wikipedia extract on how to
   make koshari sits on top, then the list goes to an actress and a footballer nicknamed Koshary
   (`nour-ar-koshari-desktop.jpg`). Bing lists five recipe sites (`bing-ar-koshari-desktop.jpg`) and Brave adds a
   recipe card (`brave-ar-koshari-phone.jpg`).
6. **On Arabic entity queries Nour held up better than Bing from the same sandbox.** Bing's desktop page for
   نجيب محفوظ was entirely about the Prime Minister of Bulgaria (`bing-ar-mahfouz-desktop.jpg`); Nour put the Arabic
   Wikipedia article first, with a panel giving Gregorian dates and the CC BY-SA credit (`nour-ar-mahfouz-desktop.jpg`).
   Bing's phone card gave the birth and death dates in Hijri only (`bing-ar-mahfouz-phone.jpg`), which is the kind of
   regional default the owner's decision of 2026-12-11 keeps off in Nour.
7. **Nour's first result is the highest on the page everywhere.** 167 to 171 px on desktop and 223 to 227 px on the
   phone (345 and 401 when the Wikipedia extract comes first), against 220 px for Bing's desktop and 881 to 1,391 px
   for five of Bing's six phone pages, where cards, an AI Overview and an ad come first (`bing-ar-ai-phone.jpg`).
   That only helps when the results are right; on observations 1 and 2 the cards that push Bing's and Brave's results
   down are the answer.
8. **No ads and no AI text on Nour; the others put both first on the phone.** Brave's phone page put an
   "AI-generated answer" on three of six queries and an Amazon tie listing marked Sponsored above the first organic
   result (`brave-en-tie-phone.jpg`); Bing put an "AI Overview" and an ad for a third-party GPT site first
   (`bing-ar-ai-phone.jpg`). Brave also pins a usage-metrics notice over the bottom of every phone first screen
   (`brave-ar-mahfouz-phone.jpg`).
9. **Results come in the query's language without a language parameter.** Nour, given no `hl`, drew Arabic queries
   right to left with Arabic results and English ones left to right with English results
   (`nour-ar-ai-phone.jpg`, `nour-en-climate-phone.jpg`), as Bing and Brave did with their language settings.
10. **Nour's page is light.** 5 KB of HTML and 6 KB of CSS, under 340 KB before the first result, against about
    690 KB for Bing's desktop page and 1.5 to 2.1 MB for Brave's phone page by network idle.
