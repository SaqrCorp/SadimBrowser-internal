# Dependencies

Every dependency Sadim adds, with one line on why. Firefox's own dependencies come with its source and are not
listed here.

| Dependency | Version | Used by | Why | Licence |
| --- | --- | --- | --- | --- |
| Firefox ESR source | `upstream.txt` | the build | Sadim is a Firefox fork (`.agents/memory/engine-gecko-fork.md`) | MPL-2.0 |
| resvg-py | 0.5.0 (`scripts/requirements.txt`) | `scripts/make-branding-art.py` | Renders the owner's SVG mark to PNG at every branding size, filters and gradients included, with no system libraries | MIT |
| Pillow | 13.0.0 (`scripts/requirements.txt`) | `scripts/make-branding-art.py` | Composes the rendered mark into ICO, ICNS, BMP and JPEG files | MIT-CMU |

The two Python packages run only when the branding art is regenerated, never in the build or in Sadim.
