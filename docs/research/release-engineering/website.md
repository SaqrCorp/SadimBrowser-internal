# The website: what six browser sites do, and what Sadim's does

Research behind `docs/DESIGN.md`, Website. Research may name other products; Sadim's website never does
(`site/tests/build.test.mjs` checks it).

## 1. Method

Six sites captured on 2026-12-11 from a US IP with headless Chromium (Playwright 1.61.1): a Windows Chrome 143
user agent at 1440 x 900 and an Android Chrome 143 user agent at 390 x 844, light and dark. For each: the home page,
the download page and the newest release notes, plus the Arabic home and download pages where they exist. On the
home page at 1440, light: computed styles of the first h1, h2, h3 and long paragraph; a font-size histogram weighted
by characters; the widest text containers; the common left edge; the padding and margin of top-level blocks; grid
tracks; the hero's filled button. Section spacing is the CSS value, not a visual measurement. No cookie banner
appeared from this IP; a European IP may see them (UNVERIFIED). Every page answered 200.

Pages opened: firefox.com (`/en-US/`, `/en-US/download/`, `/en-US/firefox/notes/` to `/firefox/162.0/releasenotes/`,
`/ar/`, `/ar/download/`); brave.com (`/`, `/download/`, `/latest/`, `/ar/`, `/ar/download/`); vivaldi.com (`/`,
`/download/`, `/blog/vivaldi-on-desktop-8-3/`); arc.net (`/`, `/download`, `/release-notes`); opera.com (`/`,
`/download`, `blogs.opera.com/desktop/2026/11/opera-141-stable/`); proton.me (`/`, `/mail/download`, `/ar`,
`/ar/mail/download`, `protonvpn.com/support/release-notes`; Proton has no browser, so its Mail download stands in).

## 2. Measurements (home, 1440, light)

| Site | Content width and margin | h1 / h2 / h3 (px) | Lead / body / small | Section spacing | Hero button | Hero picture |
| --- | --- | --- | --- | --- | --- | --- |
| Firefox | 1392 band, 24 margin; text 725 to 848 | 80 / 56, 32 / 32 | 16 / 16 / 14, 12 | 64 top and bottom | 60, pill, yellow gradient | Mascot over a real browser window |
| Brave | 1280 at 80 | 80 serif / 70, 30 / 30 | 24 / 20 / 15, 14, 12 | 80 | 60, pill, orange gradient | Three cards; real screenshots further down |
| Vivaldi | 1280 at 80; text 960, prose 768 | 64 / 44 / 26 | 22 / 18 / 16, 14 | 96; banded sections 128 inside | 60, 16 radius, red | Real screenshot, desktop and phone |
| Arc | 1069, two columns | 76 serif / 64 / 48 | 20 to 22 / 17 / 13, 11 | 116 to 150 | 50, pill | None (the site is a farewell page: Arc shuts down on 2026-12-22) |
| Opera | Full width, 98 padding | 59 / 59, 51 / 34 (scales with the window) | 25, 21 / 19 / 13 | about 101 | 61, 17 radius, purple | Real screenshot, desktop and phone |
| Proton | 1280 at 80; 12 columns, 24 gap | 60 serif / 36, 48 / 30, 16 | 18 / 16 / 14, 12 | 48 to 64; 96 to 176 before a statement | 50, pill, plus an outlined second button | Grid of app icons; screenshots further down |

Dark mode: only Vivaldi follows the system on the whole page. Firefox's download page swaps its screenshot to the
dark interface but keeps its purple page. The other four are the same in light and dark.

## 3. Patterns worth keeping

- One content width near 1280 px with a margin of 64 to 80 px at desktop; long text in a narrower column of 720 to
  960 px.
- Few type sizes with clear jumps (Firefox: 80, 56, 32, then 16). Body 16 to 20 px.
- 64 to 128 px between sections, more before a closing statement.
- One filled button per screen; the second action is a link.
- The hero: a short plain headline, one line under it, one action, then the product itself in a real screenshot.
- Download page: the reader's system detected and named, a visible way to switch, the minimum system on the page,
  other channels and builds one step away, a link to the release notes.
- Release notes: one page per version, the version large with its date and channel, changes grouped under New,
  Changed and Fixed, the engine version named.
- Arabic as a full template, mirrored, with an Arabic face and no Latin letter-spacing on Arabic (Proton).

## 4. Patterns Sadim avoids

- Ignoring dark mode (five of six).
- Superlatives and exclamation marks in a headline.
- Arabic as an afterthought: an older template in Arabic than in English, Latin-only faces, no Arabic at all.
- Decoration over the product: a giant faint wordmark, stock photos of people with laptops, mascots.
- A download page that is a catalogue of every product and archive.
- Cross-promotion above the download button.
- No checksums anywhere: none of the six shows a SHA-256 on its download page.

## 5. What Sadim's site does with this

`docs/DESIGN.md`, Website, is the specification. In short: a 1280 px content width with 80, 40 and 20 px margins and
a 12-column grid; one type scale (display 64, h1 44, h2 28, h3 20, lead 20, body 17, small 14, label 12; smaller on
phones); 96 px between sections (64 on a phone); Sora and IBM Plex Sans Arabic; Sadim's own colours, light and dark from the system;
8 px corners, no pills, gradients or shadows. The hero is a real screenshot of a built Sadim in the page's language.
Each feature links the code or document that proves it. The download page detects Windows or Linux and shows that system's section, says plainly
on a phone that Sadim is for computers, lists release, beta and dev for each, shows the size and SHA-256 of every file and how to check it. The update log has one page per
version with up to three steps and the changes grouped as New, Changed and Fixed, and the security advisory of the
Firefox ESR it is built on.

Measured on the redo, served locally on 2026-12-11: Lighthouse 12 mobile scores 99 or 100 in performance,
accessibility, best practices and SEO on eight pages in both languages; no page scrolls sideways at 320, 390 or
1440 px in either language or scheme.

## 6. Not verified

- Cookie banners and behaviour for European visitors on the six sites.
- Whether Brave or Opera offer a theme switch.
- Checksums or signatures the six may publish elsewhere.
- Gradient buttons are read from the captures, not computed.
- Firefox's ESR download links named ESR 115 on 2026-12-11; whether that is intended is not known.
