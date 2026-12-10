# Dependencies

Every dependency Sadim adds, with one line on why. Firefox's own dependencies come with its source and are not
listed here.

| Dependency | Version | Used by | Why | Licence |
| --- | --- | --- | --- | --- |
| Firefox ESR source | `upstream.txt` | the build | Sadim is a Firefox fork (`.agents/memory/engine-gecko-fork.md`) | MPL-2.0 |
| resvg-py | 0.5.0 (`scripts/requirements.txt`) | `scripts/make-branding-art.py` | Renders the owner's SVG mark to PNG at every branding size, filters and gradients included, with no system libraries | MIT |
| Saqr Icons | commit `c51c2452f5b4608e3c944fbc9781f37bc9731cf0` (`scripts/sync-icons.mjs`) | `theme/`, copied over Firefox's toolbar icons by `scripts/apply.sh` | Saqr Tech's icon set, required for every interface icon; the same commit Wasl pins. Notices in `docs/ICON-LICENSES.md` | CC BY 4.0, with Lucide's ISC and Feather's MIT |
| firefox-l10n `ar` | the commit in the pinned release's `browser/locales/l10n-changesets.json` (`scripts/fetch-l10n.sh`) | the build | Mozilla's Arabic translation, so Arabic is built in | MPL-2.0 |
| selenium | 4.54.0 (`tests/bench/requirements.txt`) | `tests/bench/bench.py`, `tests/performance/test_performance.py` | Drives Sadim and stock Firefox for the benchmark; test-only | Apache-2.0 |
| geckodriver | 0.37.1 (downloaded beside `tests/bench/bench.py`) | `tests/bench/bench.py`, `tests/performance/test_performance.py` | Mozilla's WebDriver bridge for selenium; test-only | MPL-2.0 |
| chromedriver | the Chromium version of the browser compared (159.0.8154.59 for Brave 1.101.63), downloaded, given with `--chromedriver` | `tests/bench/bench.py` | Google's WebDriver bridge, to benchmark a Chromium browser such as Brave beside Sadim; test-only, never committed | BSD-3-Clause |
| IBM Plex Sans Arabic | Regular and Bold, from SaqrCorp/Wasl `apps/web/public/fonts` | `theme/toolkit/themes/shared/sadim/fonts/`, packaged with the theme | Saqr Tech's Arabic typeface (Wasl's `docs/UI_PRINCIPLES.md`); Linux has no Arabic interface font of this quality by default | OFL-1.1, © 2017 IBM, licence beside the files |
| Pillow | 13.0.0 (`scripts/requirements.txt`) | `scripts/make-branding-art.py` | Composes the rendered mark into ICO, ICNS, BMP and JPEG files | MIT-CMU |

The two Python packages run only when the branding art is regenerated, never in the build or in Sadim.
`scripts/sync-icons.mjs` needs only Node 24's built-in `fetch`.
