# The website's screenshots

Real screenshots of a built Sadim, used by `site/lib/pages.mjs` (`SHOTS`). Each page shows the one in its own
language. Nothing in them is mocked up or retouched; they are cropped and saved as WebP only.

Source: the Linux x64 test build of `iiGreenFOXYT/sadim-combined` with build ID 20261211130633, run on 2026-12-11 at
1440 x 900 with a new profile, light mode, in English and in Arabic. The pages in them are Wikipedia's article on
nebulae (CC BY-SA 4.0) in each language.

| File | What it shows | Crop of the 1440 x 900 capture |
| --- | --- | --- |
| `page-en-1440.webp`, `page-en-720.webp` | A Wikipedia article in Sadim, English | Whole window; the 720 px copy for phones |
| `page-ar-1440.webp`, `page-ar-720.webp` | The same in Arabic | Whole window; the 720 px copy for phones |
| `wasl-en.webp` | The Wasl panel in the sidebar, signed out | x 0 to 840, y 0 to 600 |
| `wasl-ar.webp` | The same in Arabic | x 600 to 1440, y 0 to 600 |
| `sitepanel-en.webp` | The site panel's "This site" section | x 230 to 1070, y 290 to 700 |
| `sitepanel-ar.webp` | The same in Arabic | x 370 to 1210, y 290 to 700 |

Not used, because the build shows a defect there that has to be fixed first (docs/DESIGN.md, Website, Pictures):
the new tab (a dark blur behind the wordmark; the mark mirrored in Arabic), Settings in Arabic (the mark mirrored),
the private window (Firefox's purple background and mask), the Arabic site panel's first section (a missing space in
«إذا كان») and the vertical tabs (the address field cut short). Dark captures wait on a new tab without the blur.

Replace a file with a new capture from a newer build, with the same size and crop, and update this table.
