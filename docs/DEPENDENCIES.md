# Dependencies

Every dependency Sadim adds, with one line on why. Firefox's own dependencies come with its source and are not
listed here.

| Dependency | Version | Used by | Why | Licence |
| --- | --- | --- | --- | --- |
| Firefox ESR source | `upstream.txt` | the build | Sadim is a Firefox fork (`.agents/memory/engine-gecko-fork.md`) | MPL-2.0 |
| resvg-py | 0.5.0 (`scripts/requirements.txt`) | `scripts/make-branding-art.py` | Renders the owner's SVG mark to PNG at every branding size, filters and gradients included, with no system libraries | MIT |
| Saqr Icons | commit `c51c2452f5b4608e3c944fbc9781f37bc9731cf0` (`scripts/sync-icons.mjs`) | `theme/`, copied over Firefox's toolbar icons by `scripts/apply.sh` | Saqr Tech's icon set, required for every interface icon; the same commit Wasl pins. Notices in `docs/ICON-LICENSES.md` | CC BY 4.0, with Lucide's ISC and Feather's MIT |
| firefox-l10n `ar` | the commit in the pinned release's `browser/locales/l10n-changesets.json` (`scripts/fetch-l10n.sh`) | the build | Mozilla's Arabic translation, so Arabic is built in | MPL-2.0 |
| selenium | 4.54.0 (`tests/bench/requirements.txt`) | `tests/bench/bench.py` | Drives Sadim and stock Firefox for the benchmark; test-only | Apache-2.0 |
| geckodriver | 0.37.1 (downloaded beside `tests/bench/bench.py`) | `tests/bench/bench.py` | Mozilla's WebDriver bridge for selenium; test-only | MPL-2.0 |
| IBM Plex Sans Arabic | Regular and Bold, from SaqrCorp/Wasl `apps/web/public/fonts` | `theme/toolkit/themes/shared/sadim/fonts/`, packaged with the theme | Saqr Tech's Arabic typeface (Wasl's `docs/UI_PRINCIPLES.md`); Linux has no Arabic interface font of this quality by default | OFL-1.1, © 2017 IBM, licence beside the files |
| TWLM Playground's Wasl client and panel | SaqrCorp/twlm-playground at `main`, 2026-12-10 | `extensions/wasl/` (ported to JavaScript) | The Wasl client Sadim's architecture names for reuse (`docs/ARCHITECTURE.md` section 4); its `NOTICE` and the Apache licence ship inside the add-on | Apache-2.0 |
| actions/setup-node | v7.2.0, pinned by commit (`.github/workflows/addon-tests.yml`) | the add-on tests | Node 24 for `node --test`; CI only | MIT |
| Pillow | 13.0.0 (`scripts/requirements.txt`) | `scripts/make-branding-art.py` | Composes the rendered mark into ICO, ICNS, BMP and JPEG files | MIT-CMU |
| Site icons | Taken 2026-12-10; Wasl's checked against SaqrCorp/Wasl `apps/web/public/icon-192.png` on 2026-12-11 (`docs/ICON-LICENSES.md`, Site icons) | `newtab/tippytop/`, `search/nour.svg`, added to Firefox's bundled site icons and search icons by `scripts/apply.sh` | Every default new tab shortcut and Nour show the site's own icon, with no network request | Each site's own mark |
| adhan | 4.4.6 (`homepage/lib/adhan.mjs`, the npm package's `lib/bundles/adhan.esm.js`, unchanged) | the new tab's prayer times and qibla | Computes prayer times on the device for the city the user picks, with the official methods (Umm al-Qura, Egyptian, Dubai and others); checked within 2 minutes of the published timetables of Cairo, Riyadh and Dubai (`docs/research/home-page.md`) | MIT, licence in `homepage/lib/adhan-LICENSE.txt` |
| GeoNames cities | `cities15000` and `alternateNamesV2`, downloaded 2026-12-11 (`scripts/make-cities.py` writes `homepage/lib/cities.json`) | the new tab's city picker | 6,368 capitals and places of 100,000 people or more, with English and Arabic names, coordinates and time zone, so picking a city sends nothing | CC BY 4.0, GeoNames, credited in the panel and `docs/research/home-page.md` |

The two Python packages run only when the branding art is regenerated, never in the build or in Sadim.
`scripts/sync-icons.mjs` needs only Node 24's built-in `fetch`, and the add-on tests only Node 24's built-in test
runner. The Wasl add-on has no npm dependencies and no build step. It carries its own copy of IBM Plex Sans Arabic
(copied in by `scripts/apply.sh`), because an add-on page cannot load the theme's `chrome://` files.
