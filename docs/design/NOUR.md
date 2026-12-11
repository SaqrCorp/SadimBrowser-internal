# Nour: before and after

Nour (`SaqrCorp/NourSearch`) is Sadim's search engine. This page is a proposal for Nour's pages on Sadim's design
system (`docs/design/SYSTEM.md`); it belongs in NourSearch once the owner agrees, and changes nothing there yet.

Nour today is v0.1 at https://search.nourengine.workers.dev: news from 27 feeds and the Arabic Wikipedia dump of
2026-12-06. It has no images view and fetches no site icons, so it marks sources with a letter tile (news) or a book
icon (Wikipedia). The live site shows no version; NourSearch `main` is `882d296` and its deploy runs are skipped, so
which commit is live is unknown.

Before: captured from the live site on 2026-12-11 (`before/nour/`). After: HTML mockups on Sadim's tokens
(`mockups/nour-*.html`). Result text in the mockups, other than Wikipedia's lead sentences, is sample text written
for them; the sites are real.

## Pairs

| View | Before (live, 2026-12-11) | After (mockup) |
| --- | --- | --- |
| Home, English, light | [nour-home-en-light-1440x900-2026-12-11.webp](../GALLERY.md) (`docs/design/before/nour/nour-home-en-light-1440x900-2026-12-11.webp`) | [nour-home-en-light.webp](../GALLERY.md) (`docs/design/mockups/nour-home-en-light.webp`) |
| Home, Arabic, dark | [nour-home-ar-dark-1440x900-2026-12-11.webp](../GALLERY.md) (`docs/design/before/nour/nour-home-ar-dark-1440x900-2026-12-11.webp`) | [nour-home-ar-dark.webp](../GALLERY.md) (`docs/design/mockups/nour-home-ar-dark.webp`) |
| Web, English, light | [nour-web-en-light-1440x900-2026-12-11.webp](../GALLERY.md) (`docs/design/before/nour/nour-web-en-light-1440x900-2026-12-11.webp`) | [nour-web-en-light.webp](../GALLERY.md) (`docs/design/mockups/nour-web-en-light.webp`) |
| Web, Arabic, dark | [nour-web-ar-dark-1440x900-2026-12-11.webp](../GALLERY.md) (`docs/design/before/nour/nour-web-ar-dark-1440x900-2026-12-11.webp`) | [nour-web-ar-dark.webp](../GALLERY.md) (`docs/design/mockups/nour-web-ar-dark.webp`) |
| News, English, light | [nour-news-en-light-1440x900-2026-12-11.webp](../GALLERY.md) (`docs/design/before/nour/nour-news-en-light-1440x900-2026-12-11.webp`) | [nour-news-en-light.webp](../GALLERY.md) (`docs/design/mockups/nour-news-en-light.webp`) |
| News, Arabic, dark | [nour-news-ar-dark-1440x900-2026-12-11.webp](../GALLERY.md) (`docs/design/before/nour/nour-news-ar-dark-1440x900-2026-12-11.webp`) | [nour-news-ar-dark.webp](../GALLERY.md) (`docs/design/mockups/nour-news-ar-dark.webp`) |
| Images, Arabic, dark | None: Nour has no images view | [nour-images-ar-dark.webp](../GALLERY.md) (`docs/design/mockups/nour-images-ar-dark.webp`) (planned) |

All four variants of each mockup are in `mockups/` (`nour-<view>-<en|ar>-<light|dark>.webp`).

## What changes, and why

- **No pills.** The search box, the selected tab and the "In Arabic" and "CC BY-SA 4.0" chips are pills today. After:
  an 8 px box, the selected tab marked by a 2 px underline and bold text, and the language and licence said once in
  words where they matter (a muted "In Arabic" before the snippet; the licence under the Wikipedia panel). Status
  chips repeat what the page already says (`docs/DESIGN.md`, "Status-pill clutter").
- **Tabs:** All, News, Wikipedia, Images (Images when Nour has an image index). Filters become two plain menus, "Any
  time" and "Any language", in place of one "Filter" button. DuckDuckGo and Bing News put their filters in the same row
  (`inspiration/search/`).
- **Wikipedia beside the results.** On All, the best Wikipedia match sits in a side column with its lead, both titles
  (Arabic and English) and its licence; related searches below it. Nour today lists Wikipedia pages as results only.
- **Sources** are a letter tile, the site's name and a short path. Without favicons this is the same on every result,
  so the eye goes to the title.
- **Titles** are 17 px (18 px Arabic) regular, in text colour, underlined on hover. Links in the side column are gold
  text (5.35:1 on the page).
- **A result in the other language** is isolated after its label, so its words keep their order (`SYSTEM.md`
  section 7).
- **Images (planned):** a four-column grid of 4:3 crops, each with its title and its author and licence, from
  Wikimedia Commons, which Nour could index with their licences. The photos in the mockup are from Wikimedia Commons;
  their credits are in `mockups/assets/images/CREDITS.md`.

## Motion

Nour's results arrive with no motion today: the page is replaced at once (+438 ms English, +421 ms Arabic) and nothing
moves after (layout shift 0.0001 and 0.0000; `before/nour/nour-results-arriving-*`). That stays. The rules and the
one planned motion (the Ask Wasl panel, 200 ms in, 150 ms out) are in `SYSTEM.md` section 5.6; the recording is
`mockups/motion/nour-en-light.webp`.

Other engines, for comparison (`inspiration/motion/`): Bing News and DuckDuckGo also paint results in one frame with no
fade. DuckDuckGo's home has a promotional ring that spins four times and a drawer that slides with an overshooting
spring; Kagi's public home bounces a chevron forever; Brave's Ask button runs five 2.4 s loops. None of that comes to
Nour.

## Found on the live site

- On the Arabic home the placeholder «ابحث في نور» sits on the left, against the search button: the empty box has
  `dir="auto"`, which makes an empty box left to right. Typed Arabic aligns right. Fix: `dir="rtl"` on the box in the
  Arabic interface, `dir="auto"` only once there is text.
- "Cairo metro line 4" returns only Arabic Wikipedia pages, with Riyadh's metro line 4 first.
- Suggestions wait 120 ms after the last key; the two full test queries returned none, partial ones («مترو», "Cairo")
  did.

## Could not be captured

Google, Bing web and images, Brave Search and Startpage disallow their results pages in robots.txt, so only their home
pages are on the board; Bing News was allowed. Kagi asks for a human check before a search. Details in
`inspiration/README.md`.
