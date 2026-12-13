---
name: No Saqr Tech colours in a product
description: Nour uses only its own logo's black and white; Saqr gold, ink and slate stay out. Wasl is the exception.
---

**Rule:** never use Saqr Tech's colours in a product. Each product follows its own logo's colours. For Nour that is
the black and white mark in `brand/nour/`: no gold `#DAA842` or the golds made from it (`#C0902F`, `#8A6420`), no
Saqr ink `#14171D`, no slate `#535B68`. Every accent, the focus ring, the current tab's rule, the home's brand
background and the preview pictures are black, white or a neutral grey (equal channels). The focus ring is the
theme's ink (`#111111` light, `#EDEDED` dark, white on the home's picture) and clears 3:1 on every surface.

**Why:** the owner said so on 2026-12-11 for PR #49. Wasl is the exception and keeps its palette; the Saqr Tech
website keeps the Saqr palette.

**How to apply:** take a new colour from the black and white scale and add its contrast row to
`docs/design/SYSTEM.md`. `worker/test/home.test.ts` ("Nour's colours") fails on any Saqr hex in Nour's styles,
pages, manifests or `scripts/og-images.mjs`, and on a focus ring that is not neutral or under 3:1. The gold price
answer (`goldAnswer`, `goldBox`) is content, not colour, and stays.
