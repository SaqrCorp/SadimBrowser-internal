# Sadim mark

Source: the owner's concept drawing `docs/design/home-en.svg` (a Figma export), where the mark is an embedded PNG
(`image15_104_2`, 601 x 780) drawn in white in the toolbar. Extracted 2026-12-10 with the owner's permission to use
the logos and marks in that drawing. The mark is the Arabic letter seen (س), the first letter of سديم. That it is
Sadim's mark, and not another product's, is read from the drawing `[CONFIRM]`.

| File | What it is |
| --- | --- |
| `sadim-mark-concept.png` | The PNG exactly as embedded in the drawing, with its soft glow |
| `sadim-mark.png` | The same, glow removed (alpha below 64 cleared), cropped to the glyph, white |
| `sadim-mark-white.svg`, `sadim-mark-ink.svg` | The mark traced to vector with potrace 1.16 at 4x, for dark and light backgrounds |
| `sadim-icon.svg` | The application icon: the white mark on an ink (`#14171D`) rounded square |

`scripts/make-branding-art.py` draws every image in `branding/sadim/` from `sadim-mark.png` and `sadim-icon.svg`.
The concept has no Sadim wordmark, so the About dialog sets "Sadim" in the system font.

Not taken from the drawing: its text, the photo, the Saqr Tech wings (Saqr Tech's mark), the Nour logo (Nour is a
separate project, `SaqrCorp/NourSearch`), the gradient loop mark the drawing uses for quick answers, the profile
picture and the interface icons.
