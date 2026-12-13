# Saqr Tech Website

The public website for **Saqr Tech**, a technology company working in artificial intelligence, software, web security and design. A fully static site built with Astro 5, TypeScript, and plain CSS. No backend, no database: the repository is the CMS, and every `.md` file in `src/content/` becomes a page.

- **English** at `/en/` (LTR) and **Arabic** at `/ar/` (RTL); `/` detects the browser language
- Arabic is authored natively, never machine-translated; every English file has an Arabic counterpart
- Every page ships its own Open Graph card (rendered at build time), JSON-LD structured data, canonical URL and `hreflang` alternates
- Live at <https://saqrtech.sqr.workers.dev/>; deploys automatically through Cloudflare Workers Builds on every push to `main`. See [Deployment](#deployment)

## Prerequisites

- **Node.js ≥ 22.13** — pnpm 11 uses the `node:sqlite` builtin; Node 20 is EOL and crashes with `ERR_UNKNOWN_BUILTIN_MODULE`. CI and the build host both pin Node 22 (`.node-version`).
- **pnpm 11.25.0** — the version pinned in `package.json`. Install it with `corepack enable && corepack prepare pnpm@11.25.0 --activate`, or `npm install -g pnpm@11.25.0`.

## Quick start

```bash
pnpm install          # install dependencies
pnpm dev              # dev server at http://localhost:4321
pnpm build            # production build into dist/
pnpm preview          # serve the production build locally
```

## Code quality

```bash
pnpm lint             # Biome lint + format check
pnpm lint:fix         # Biome with auto-fix
pnpm check            # astro check — TypeScript strict (also proves EN/AR key parity)
```

All three must pass before a change is done. CI (`.github/workflows/ci.yml`) enforces lint → typecheck → build on every push and pull request; publishing is handled by Cloudflare Workers Builds (see [Deployment](#deployment)).

## Adding content

All content lives in `src/content/`, in three collections: `research/`, `products/` and `news/`, each with mirrored `en/` and `ar/` folders. Frontmatter is validated by the Zod schemas in `src/content.config.ts` — invalid frontmatter fails the build with a clear error.

**Content parity rule:** every English file must have an Arabic counterpart under the same slug with `lang: ar`. Arabic copy is **authored natively** — semantically parallel, not a word-for-word rendering. Never machine-translate.

### Research report — `src/content/research/en/<slug>.md`

```md
---
title: "Report Title"
date: 2026-06-01
version: "1.0"
type: report
summary: "One sentence summary."
authors: ["Saqr Tech Research"]
lang: en
---

Body content.
```

### News post: `src/content/news/en/<slug>.md`

```md
---
title: "Post Title"
date: 2026-06-01
category: Release
summary: "One sentence summary."
lang: en
---

Post body.
```

### Product — `src/content/products/en/<slug>.md`

```md
---
name: "Product Name"
domain: software
updated: 2026-06-01
summary: "One sentence summary."
lang: en
order: 10
---

Product body.
```

`domain` is `research` (a research programme, listed under Research) or `software` (a product). Optional fields: `url`, `repo` and `credit` (a small line at the foot of the page).

The full authoring workflow (filters, RSS, Arabic slots) is in [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md).

## Project structure

```
src/
├─ content/           Markdown content: research/, products/, news/, each with en/ and ar/
├─ content.config.ts  Zod schemas for the three collections
├─ components/        Reusable .astro components (Nav, Footer, cards, BrandIcon)
├─ layouts/           Base.astro (head/SEO/JSON-LD), Page.astro, Article.astro
├─ pages/             The /en/** and /ar/** route trees, plus the / language-detect page
├─ i18n/              UI strings (en.ts, ar.ts) and helpers — Arabic is type-checked against English
├─ styles/            tokens.css (every design token), base.css, prose.css
├─ assets/icons/      The Saqr Icons set, inlined at build time by BrandIcon (never served as files)
└─ lib/               content.ts (queries), seo.ts (JSON-LD), og.ts (link previews)
public/
├─ brand/             The falcon mark, app icons, the SAQR TECH lockup
└─ favicon.svg, favicon.ico, robots.txt
scripts/              Brand-asset extraction tooling (not part of the site build)
brand/                Internal identity and engineering standards
docs/                 Content guide, deployment runbook, dependency record, icon licences
```

## Brand assets

The design source is `brand/SAQR/*.svg` (the mark, the lockup, the icon board and the identity standard). It is **never served and never imported** by the site. The files the site uses are extracted into `public/brand/`:

- `mark.svg`: the falcon mark in gold
- `lockup.svg` / `lockup-reversed.svg`: the SAQR TECH lockup used by the nav and footer
- `icon-32.png` / `icon-192.png` / `icon-512.png` / `apple-touch-icon.png`: raster app icons; `public/favicon.svg` and `public/favicon.ico` are the tab icons

To re-extract the mark and lockup after a brand re-issue:

```bash
node scripts/extract-brand-mark.mjs    # mark, app icons, favicons
node scripts/build-lockup.mjs <path-to-Frame 9.svg>   # the nav/footer lockup
```

The interface icons live in `src/assets/icons/`: the full [Saqr Icons](https://github.com/SaqrCorp/icons.saqrtech.github.io) outline set, 2,055 files (24×24, 1.75 stroke, square caps, `currentColor`), synced from upstream rather than extracted. `BrandIcon` inlines only the icons a page names, so the set is not deployed as files. The licence is recorded in [docs/ICON-LICENSES.md](docs/ICON-LICENSES.md).

## Link previews and structured data

Every page gets its own Open Graph card, generated at build time from the page's own content — no static banner. `src/lib/og.ts` holds the card list and the renderer; `Base.astro` derives the card path from the canonical URL, so **adding a route means adding a card to `getOgCards()`**.

`Base.astro` also emits a JSON-LD `@graph` (`Organization` + `WebSite` plus a node type per page: `ScholarlyArticle`, `BlogPosting`, `SoftwareApplication`, `WebPage`, `BreadcrumbList`). Builders live in `src/lib/seo.ts`.

## Deployment

The site publishes through **Cloudflare Workers Builds** via its GitHub integration: every push to `main` runs `pnpm build` then `npx wrangler deploy`, which uploads `dist/` as static assets served from the `saqrtech` Worker at <https://saqrtech.sqr.workers.dev/>. Unmatched paths are answered with the bilingual `404.html` (`not_found_handling` in `wrangler.jsonc`). `.github/workflows/ci.yml` is the quality gate; it does not deploy.

`site:` in `astro.config.mjs` is the **single source of truth** for the production origin: canonical URLs, `hreflang`, Open Graph, JSON-LD and the sitemap all derive from it. Keep `public/robots.txt` in step when it changes.

The full runbook (Cloudflare settings, custom domain, alternative hosts) is in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## i18n

- `/en/` — English (LTR)
- `/ar/` — Arabic (RTL)
- `/` — detects the browser language and links to `/en/` or `/ar/`; `<noscript>` provides direct links

UI strings live in `src/i18n/en.ts` and `src/i18n/ar.ts`. The Arabic file is typed against the English one, so a missing key is a compile error. Never hard-code user-facing strings in components or pages.

## Design tokens

All colors, spacing, and type scales are in `src/styles/tokens.css`. No inline styles; no `!important` in new code.

The palette comes from the institutional identity standard — signal gold `#DAA842`, deep ink `#14171D`, warm white `#FFFFFF` and slate `#535B68` — plus derived tones only. Gold is for graphics, rules and button fills, never body text on a light surface (`--gold-text` is the text-safe gold). Layout uses CSS logical properties, so RTL and LTR come from one stylesheet. Headings are set in Space Grotesk (`--font-display`); Arabic keeps Cairo throughout, because neither Latin face covers Arabic script.

## Contributing

- Small, reviewable commits with conventional prefixes (`feat:`, `fix:`, `docs:`, `chore:`, `build:`).
- Run `pnpm lint && pnpm check && pnpm build` and confirm all three pass before opening a change.
- Content changes go in **both** `en/` and `ar/` with `translationOf` set.
- Coding agents: `AGENTS.md` is the project map and maintenance contract — update it in the same commit as any change it documents.

## Documentation

| Document | Purpose |
|---|---|
| [AGENTS.md](AGENTS.md) | Repo map, runtime architecture, invariants, drift list, update protocol |
| [brand/SAQR_TECH.md](brand/SAQR_TECH.md) | Who Saqr Tech is — voice, principles, proof rule |
| [brand/WEBSITE_CONTENT.md](brand/WEBSITE_CONTENT.md) | Page-by-page copy specification |
| [brand/ENGINEERING.md](brand/ENGINEERING.md) | Architecture and code standards |
| [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md) | Authoring guide for content files |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | Hosting runbook (Cloudflare Workers Builds) |
| [docs/DEPENDENCIES.md](docs/DEPENDENCIES.md) | Every dependency and the reason it exists |
| [docs/ICON-LICENSES.md](docs/ICON-LICENSES.md) | Icon provenance and upstream licences |

## Licence

[MIT](LICENSE) — chosen as the open-source default on 2026-11-28; swap it before the repository goes public if another licence is wanted. The interface icons come from [Saqr Icons](https://github.com/SaqrCorp/icons.saqrtech.github.io) (CC BY 4.0); the typefaces are self-hosted via Fontsource under the SIL OFL. See [docs/ICON-LICENSES.md](docs/ICON-LICENSES.md).
