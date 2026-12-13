# Performance

The budgets, how the site is measured, and what was measured. Re-measure and add a dated section when a change touches fonts, images, CSS or scripts.

This file is internal. The reference sites in it are named here for measurement only and never appear in site copy.

## Budgets

From `brand/ENGINEERING.md` §5:

- Lighthouse 95 or more in every category, on every page, in both languages, on the mobile profile.
- Page weight under about 150 KB excluding fonts.
- No layout shift (CLS 0.000).

## Method

- Lighthouse 12.8.2, mobile defaults (simulated slow 4G, 4x CPU slowdown, 412 px wide), headless Chromium, one run per page.
- Every indexable page in both languages, plus `/`.
- Weight is the transfer size Lighthouse records (`resource-summary`), so it is compressed bytes.
- A Workers Builds preview sends `x-robots-tag: noindex`, so SEO reads 69 there (`is-crawlable`). That is the preview, not the page; measure SEO on the live host.
- One run varies by a point or two and by a few hundred milliseconds of LCP. Treat a single score below 95 as a reason to re-run, and a repeated one as a regression.

## 2026-12-10: fonts, lockup, layout shift

Before: live `main` at `7288337`. After: the Workers preview of `iiGreenFOXYT/page-weight-cls`. Accessibility and Best Practices were 100 on every page in both runs. SEO was 100 on every live page.

What changed:

- Arabic pages preload the four Cairo files they use. Without it, Cairo 700 arrived after first paint and the swap reflowed Arabic paragraphs (CLS 0.239 on `/ar/company/`, 0.104 on `/ar/legal/privacy/`).
- The language switch names the other language in the system face. Before, it alone pulled Cairo (about 44 KB) into every English page and Inter (49 KB) into every Arabic page.
- A light page loads one lockup. The reversed lockup is lazy, so it loads only when it is shown.
- The lockup's embedded raster is recompressed losslessly: 21.2 KB to 10.9 KB per file, rendering pixel-identical in Chromium and resvg.
- The products index loads its screenshot at once; it is the largest element on the page, and a lazy LCP image waits for layout ([web.dev](https://web.dev/articles/browser-level-image-lazy-loading)).

| Page | Perf | CLS | LCP (s) | Total KB | Font KB | Other KB |
|---|---|---|---|---|---|---|
| `/ar/` | 98 → 100 | 0.000 | 2.3 → 1.7 | 170 → 99 | 106 → 59 | 64 → 40 |
| `/ar/company/` | 87 → 99 | 0.239 → 0.000 | 2.1 → 1.8 | 166 → 94 | 106 → 59 | 60 → 35 |
| `/ar/company/contact/` | 98 → 100 | 0.000 | 2.3 → 1.7 | 165 → 94 | 106 → 59 | 59 → 35 |
| `/ar/legal/privacy/` | 97 → 100 | 0.104 → 0.000 | 1.3 → 1.8 | 166 → 95 | 106 → 59 | 60 → 36 |
| `/ar/legal/terms/` | 99 → 100 | 0.010 → 0.000 | 1.8 | 165 → 94 | 106 → 59 | 59 → 35 |
| `/ar/news/` | 98 → 100 | 0.000 | 2.3 → 1.7 | 166 → 94 | 106 → 59 | 60 → 35 |
| `/ar/news/wasl-cut-off-answers/` | 97 → 100 | 0.017 → 0.000 | 2.2 → 1.7 | 168 → 97 | 106 → 59 | 62 → 38 |
| `/ar/principles/` | 99 | 0.004 → 0.000 | 2.0 → 1.8 | 164 → 94 | 106 → 59 | 58 → 35 |
| `/ar/products/` | 98 → 99 | 0.000 | 2.3 → 1.9 | 177 → 106 | 106 → 59 | 71 → 47 |
| `/ar/products/wasl/` | 98 → 100 | 0.000 | 2.4 → 1.7 | 181 → 109 | 106 → 59 | 75 → 50 |
| `/ar/research/` | 98 → 100 | 0.021 → 0.000 | 2.3 → 1.8 | 167 → 95 | 106 → 59 | 61 → 36 |
| `/ar/research/cgs/` | 99 → 100 | 0.018 → 0.000 | 1.9 → 1.8 | 168 → 97 | 106 → 59 | 62 → 38 |
| `/ar/research/sidra-cgs-report/` | 99 → 100 | 0.006 → 0.000 | 1.9 → 1.7 | 168 → 97 | 106 → 59 | 62 → 38 |
| `/ar/research/twlm/` | 100 | 0.004 → 0.000 | 1.5 → 1.7 | 169 → 97 | 106 → 59 | 63 → 38 |
| `/en/` | 98 → 99 | 0.000 | 2.3 → 2.1 | 177 → 109 | 113 → 70 | 64 → 39 |
| `/en/company/` | 98 → 99 | 0.000 | 2.3 → 2.1 | 171 → 105 | 113 → 70 | 58 → 35 |
| `/en/company/contact/` | 99 | 0.000 | 2.2 → 1.9 | 172 → 104 | 113 → 70 | 59 → 34 |
| `/en/legal/privacy/` | 99 → 100 | 0.000 | 1.9 → 1.2 | 172 → 105 | 113 → 70 | 59 → 35 |
| `/en/legal/terms/` | 100 | 0.000 | 1.2 → 1.3 | 171 → 105 | 113 → 70 | 58 → 35 |
| `/en/news/` | 98 | 0.000 | 2.2 → 2.3 | 172 → 105 | 113 → 70 | 59 → 35 |
| `/en/news/wasl-cut-off-answers/` | 100 | 0.000 | 1.5 | 174 → 107 | 113 → 70 | 61 → 37 |
| `/en/principles/` | 98 → 99 | 0.000 | 2.4 → 2.0 | 172 → 104 | 113 → 70 | 59 → 34 |
| `/en/products/` | 98 → 100 | 0.000 | 2.4 → 1.5 | 186 → 120 | 113 → 70 | 73 → 50 |
| `/en/products/wasl/` | 97 → 98 | 0.000 | 2.6 → 2.2 | 190 → 123 | 113 → 70 | 77 → 53 |
| `/en/research/` | 98 → 100 | 0.000 | 2.3 → 1.7 | 172 → 106 | 113 → 70 | 59 → 36 |
| `/en/research/cgs/` | 99 → 100 | 0.000 | 2.1 → 1.5 | 174 → 108 | 113 → 70 | 61 → 38 |
| `/en/research/sidra-cgs-report/` | 99 → 100 | 0.000 | 1.8 → 1.5 | 175 → 108 | 113 → 70 | 62 → 38 |
| `/en/research/twlm/` | 97 → 99 | 0.000 | 2.4 → 2.1 | 175 → 107 | 113 → 70 | 62 → 37 |
| `/` | 97 → 98 | 0.000 | 2.5 → 2.4 | 181 → 113 | 113 → 70 | 68 → 43 |

Summary: Performance 87 to 100 before, 98 to 100 after. Total weight 164 to 190 KB before, 94 to 123 KB after. Fonts 106 to 113 KB before, 59 to 70 KB after. Weight excluding fonts 58 to 77 KB before, 34 to 53 KB after, inside the 150 KB budget on every page.

Left as is:

- The stylesheet (about 9 KB) blocks rendering; Lighthouse estimates about 0.2 s on mobile. Inlining it would remove a request but stop it being cached across pages. Every page already scores 98 or more.
- A dark-mode visitor fetches both header lockups: the light one is eager so it can be the LCP element on a light page.

### Reference sites, same method, home page only

Measured 2026-12-10 with the same Lighthouse version and profile, one run each.

| Site | Perf | A11y | BP | SEO | LCP (s) | CLS | Total KB |
|---|---|---|---|---|---|---|---|
| anthropic.com | 65 | 100 | 75 | 92 | 13.0 | 0.003 | 2550 |
| openai.com | 43 | 96 | 79 | 100 | 21.5 | 0.000 | 6153 |
| deepmind.google | 72 | 94 | 93 | 92 | 4.7 | 0.001 | 8007 |
| apple.com | 68 | 92 | 100 | 92 | 9.0 | 0.005 | 3554 |
| stripe.com | 56 | 97 | 79 | 92 | 7.3 | 0.000 | 2714 |
| linear.app | 56 | 93 | 96 | 92 | 26.3 | 0.000 | 2901 |
| vercel.com | 71 | 91 | 96 | 100 | 7.0 | 0.000 | 2638 |
| mistral.ai | 70 | 100 | 100 | 100 | 14.4 | 0.018 | 1929 |
| cohere.com | 66 | 94 | 57 | 92 | 4.8 | 0.014 | 3872 |
| saqrtech, `/en/` after | 99 | 100 | 100 | 69 (preview, noindex) | 2.1 | 0.000 | 109 |

These sites carry video, animation and analytics this site does not, so the gap in weight is expected. The useful reading is that a fast first paint and zero layout shift are not the norm among them, and this site should keep both.
