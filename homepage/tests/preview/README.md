# New tab preview

Runs the shipped `homepage/lib/` (`SadimHome.mjs`, `home.css`, the icons) and Sadim's theme files in Chromium, on a
stand-in of Firefox's new tab, to look at the page and measure its contrast without building the browser.

```sh
mkdir -p /tmp/pw && cd /tmp/pw && npm install playwright@1.61.1
node <repo>/homepage/tests/preview/render.mjs /tmp/home en-light,ar-dark,en-dark,ar-light default,sample,full
```

It writes `<state>-<lang>-<theme>.png` at 1366 by 768, prints each page's lowest contrast (read from the pixels under
every text run with the glyphs hidden, by `docs/design/mockups/tools/check-contrast.mjs`) and the cards' sizes, and
exits 1 when a run is below AA. The clock is fixed at 2026-12-16 09:41 in Cairo.

- `default`: what a fresh profile shows: Today and the Headlines offer. SShield has blocked nothing yet and
  Where you left off has nothing to list, so neither card shows: the SShield card never says zero.
- `sample`: SShield's weekly count (1,240 ads and trackers, 2 dangerous pages) and Where you left off (one Read
  later page, two closed tabs) with sample data, beside Today and the Headlines offer.
- `total`: `sample` with the SShield card counting all time (18,472 ads and trackers, 9 dangerous pages), as
  when the customise panel's Count is All time.
- `full`: `sample` with Headlines on, showing two stories.

The regional lines (Hijri date, prayer, Ramadan) stay off in every state.

What the stand-in leaves out, so a build still has the last word:

- Firefox's own new tab: `index.html` copies only the parts `SadimHome.mjs` and `home.css` touch (the root, the
  content column, the mark, the search box's custom element drawn as a plain box). Shortcuts are not drawn.
- The feed: `preview.mjs` answers `SADIM_HOME` with a fixed state instead of `SadimHomeFeed.sys.mjs`, so the feed's
  reads (SShield's weekly count, the Read later folder, SessionStore's closed tabs) and a click on a listed page are
  not exercised here.
- Gecko: Chromium draws the page, so `backdrop-filter`, fonts and `light-dark()` may differ slightly.
- The picture: a saved picture of the day from the mockups (`docs/design/mockups/assets/images/`).
