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
| Ayaspell Arabic dictionary | 3.7, from firefox-l10n `ar/extensions/spellcheck/hunspell/` at the pinned release's commit | `scripts/apply.sh`, packaged by `patches/0135-sadim-arabic-dictionary.patch` | Arabic spell check in every build, whatever the interface language; Mozilla already ships it with its Arabic translation (`docs/research/international.md` section 5) | GPL-2.0, LGPL-2.1 or MPL-1.1, at the user's choice |
| IBM Plex Sans Arabic (web pages) | the same files as the theme's copy | `browser/fonts/sadim/`, packaged to `<app>/fonts` by `patches/0136-sadim-arabic-font.patch` | Arabic web text in Saqr Tech's typeface; Linux's default monospace leaves Arabic unjoined | OFL-1.1, licence in the theme folder |
| Pillow | 13.0.0 (`scripts/requirements.txt`) | `scripts/make-branding-art.py` | Composes the rendered mark into ICO, ICNS, BMP and JPEG files | MIT-CMU |

The two Python packages run only when the branding art is regenerated, never in the build or in Sadim.
`scripts/sync-icons.mjs` needs only Node 24's built-in `fetch`.
