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
| Pillow | 13.0.0 (`scripts/requirements.txt`) | `scripts/make-branding-art.py` | Composes the rendered mark into ICO, ICNS, BMP and JPEG files | MIT-CMU |
| tor expert bundle | Tor Browser 16.0.4 (`components/tor/tor-bundle.txt`, sha256 per platform, Tor Browser Developers signature) | the Private window with Tor, packaged in `browser/tor/` by `scripts/fetch-tor.sh` | The Tor Project's own build of tor and its transports for Linux x64 and Windows x64; Sadim compiles none of it (`docs/research/tor-window.md` section 5) | see the four rows below |
| tor | 0.4.9.18, in the expert bundle | the Tor window's connection | Connects to the Tor network, resolves names, builds a circuit per site | 3-clause BSD source; this build prints "covered by the GNU General Public License" (built with `--enable-gpl`), so GPL-3.0 with a source offer `[CONFIRM]` |
| lyrebird | 0.10.0, in the expert bundle | bridges | Runs obfs4, meek, webtunnel and Snowflake bridges for networks that block Tor | BSD-2-Clause (lyrebird), BSD-3-Clause (Snowflake code inside it) |
| OpenSSL | 3.5.10, in the expert bundle | tor | tor's TLS | Apache-2.0 |
| libevent | 2.1.13, in the expert bundle | tor | tor's event loop | BSD-3-Clause |

The two Python packages run only when the branding art is regenerated, never in the build or in Sadim.
`scripts/sync-icons.mjs` needs only Node 24's built-in `fetch`.
