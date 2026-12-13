# AGENTS.md — Saqr Tech Website: Project Map & Maintenance Protocol

**Audience:** any coding agent working in this repo.
**Purpose:** let you understand the project and change it correctly **without** reading the whole source tree or replaying git history.
**Rule:** you MUST update this file in the same commit as any change you make. See [§8 Update Protocol](#8-update-protocol-mandatory).

> This file is a **map + contract**, not a mirror of the code. It records *what each file is for*, *the rules the code must keep obeying*, and *the drift already known*. It deliberately does **not** restate file contents. If you find yourself reading every file to understand a feature, that is a signal this map is missing an entry — add it.

---

## 1. Thirty-second summary

- **What:** the bilingual (EN/AR) marketing + research website for Saqr Tech. GitHub Pages is abandoned; the site publishes through Cloudflare Workers Builds on every push to `main` and is live at `https://saqrtech.sqr.workers.dev` (§7.11).
- **Stack:** Astro 5 static output · TypeScript strict · plain CSS with design tokens · content collections (Zod) · Biome for lint/format · pnpm.
- **CMS:** the repo itself. Authors commit `.md` files into `src/content/`; Astro validates frontmatter at build and generates routes. **No backend, no admin panel, no DB.**
- **i18n:** two parallel route trees, `/en/**` and `/ar/**`, built from mirrored content folders.
- **Deliverable of a task:** `pnpm lint && pnpm check && pnpm build` must all pass.

---

## 2. Fast facts

| Item | Value |
|---|---|
| Package manager | `pnpm` 11.25.0, pinned by `packageManager` in `package.json` (**Node ≥ 22.13** — pnpm 11 uses the `node:sqlite` builtin; Node 20 crashes with `ERR_UNKNOWN_BUILTIN_MODULE`). `pnpm-workspace.yaml` only sets `allowBuilds` for biome/esbuild/sharp. |
| Dev server | `pnpm dev` → `http://localhost:4321` |
| Production build | `pnpm build` → `dist/` |
| Lint / format | `pnpm lint` (Biome check) · `pnpm lint:fix` (Biome write) — clean, 0 errors |
| Type check | `pnpm check` (`astro check`, uses `@astrojs/check`): clean, 0 errors / 0 hints |
| `site` in `astro.config.mjs` | `https://saqrtech.sqr.workers.dev`, the live Workers host. The single source of truth: `src/lib/seo.ts` reads it as `import.meta.env.SITE`; every absolute URL in the build derives from `SITE_URL`. Change it in `astro.config.mjs` only, and keep `public/robots.txt` in step. |
| Deployment | Cloudflare Workers Builds: every push to `main` runs `pnpm build` then `npx wrangler deploy`, serving `dist/` as static assets from the `saqrtech` Worker (Node 22 via `.node-version`). `.github/workflows/ci.yml` is the quality gate and does not deploy (§7.11). Runbook: `docs/DEPLOYMENT.md`. |
| Branch | `main` (production). A long-lived side branch `subagent-Astro-Site-Builder-self-…` may exist; do not assume it is needed. |
| Content types | 3 collections: `research`, `products`, `news`, each with `en/` and `ar/` subfolders |

---

## 3. Repository map

Paths are relative to the repo root. "Key notes" holds the contract you need — read the file only when you must change it.

### 3.1 Root

| Path | Purpose | Key notes |
|---|---|---|
| `AGENTS.md` | This file | Update it with every change (§8). |
| `README.md` | Human-facing onboarding for the public open-source audience: prerequisites (Node ≥ 22.13, pnpm 11.25.0), run/build, content authoring + EN/AR parity, brand assets, deployment, contributing rules | Rewritten 2026-11-28 for open-sourcing (§7.3 resolved); keep the 5-minute promise working. |
| `package.json` | Scripts and dependency manifest (`saqr-tech-web`, `private`, `engines.node >=22.13`) | `dependencies` = runtime; `devDependencies` = tooling. `packageManager` pins pnpm 11.25.0, so CI passes no pnpm `version:`. |
| `astro.config.mjs` | Site URL, static output, sitemap i18n config, `i18n` block (`locales: ['en','ar']`, `prefixDefaultLocale: true`, `redirectToDefaultLocale: false`) | Add a locale here **and** in `src/i18n/`. **Do not remove `redirectToDefaultLocale: false`** (see §7.7). `site:` is `https://saqrtech.sqr.workers.dev`; keep `public/robots.txt` in step (§7.11). `trailingSlash: 'always'` matches every canonical and Cloudflare's behaviour. The sitemap `serialize()` lists alternates only when the counterpart `.md` exists and sets `lastmod` on detail pages. |
| `wrangler.jsonc` | Cloudflare Workers Builds config: worker `saqrtech`, serves `dist/` as static assets, `not_found_handling: "404-page"` answers unmatched paths with `404.html`; an empty `previews` block, which `npx wrangler preview` (the PR preview deploy) refuses to run without | Authoritative for `npx wrangler deploy`. Without it, Wrangler auto-detects Astro and tries to install the Cloudflare adapter, which fails under pnpm's supply-chain policy. A static site does not need the adapter. Do not delete it (§7.11). |
| `biome.json` | Lint + format config | 2-space indent, 100 col, single quotes, semicolons, `noExplicitAny: error`. Ignores `dist/`, `.astro/`, `node_modules/`, `.wrangler/`. Biome 1.9 does not lint `.astro` files. |
| `tsconfig.json` | Extends `astro/tsconfigs/strict`, `strictNullChecks` | No path alias (the unused `@/*` was removed 2026-12-04). `no any`, no `@ts-ignore` (policy in `brand/ENGINEERING.md` §5). |
| `pnpm-lock.yaml` / `pnpm-workspace.yaml` | Lockfile and pnpm build approvals | Don't hand-edit the lockfile. `allowBuilds` permits `@biomejs/biome`, `esbuild`, `sharp`, and `workerd` (the last added so `wrangler`'s dependency installs cleanly in the Cloudflare build environment). |
| `.gitignore` | Ignores `node_modules/`, `dist/`, `.astro/`, `.env*`, `.bolt/`, `.wrangler/` | `.astro/` is generated; do not commit it. |
| `.node-version` | Pins Node 22 for hosts that read it (Cloudflare's build system) | Exists because pnpm 11 needs Node ≥ 22.13 (`node:sqlite`); keep in step with the CI `node-version` and the Cloudflare `NODE_VERSION` env var (§7.11). |
| `.github/workflows/ci.yml` | CI quality gate: `pnpm install` → `lint` → `check` → `build` (no deploy) | Runs on the Blacksmith runner `blacksmith-4vcpu-ubuntu-2604` (moved off `ubuntu-latest` on 2026-12-03, when GitHub-hosted jobs stopped starting because of an account billing block), 10-minute timeout, pnpm 11.25.0 (pinned by `packageManager`), Node read from `.node-version` (**22**): pnpm 11 needs Node ≥ 22.13 because it uses the `node:sqlite` builtin, and Node 20 crashes with `ERR_UNKNOWN_BUILTIN_MODULE`. The obsolete GitHub Pages `upload-pages-artifact` / `deploy` jobs were removed on 2026-11-28 after they hit the Actions artifact storage quota (§7.11). Publishing is handled by Cloudflare Workers Builds (`wrangler deploy` from the Git integration). |
| `scripts/` | Brand-asset tooling (not part of the site build) | `extract-brand-mark.mjs` (mark, PNG app icons, `favicon.svg`, `favicon.ico`), `build-lockup.mjs`, `lib/path-geometry.mjs`: run manually when the brand is re-issued; **not** invoked by `pnpm build` or CI. The old `extract-brand-icons.mjs` was deleted on 2026-12-03; the icon set is synced from upstream (§4.8). |

### 3.2 Documentation (two tiers — read the right one)

| Path | Purpose | Key notes |
|---|---|---|
| `brand/SAQR_TECH.md` | **Source of truth for who Saqr Tech is**: definition, mission, vision, principles, domains, naming glossary, voice rules, proof rule | Wins over any other doc on conflict. Contains `[CONFIRM]` items awaiting founder decisions. |
| `brand/WEBSITE_CONTENT.md` | Page-by-page copy spec (sitemap, homepage sections, inner-page outlines, launch checklist) | Copy is authoritative here; do not invent headlines/CTAs. Has `[CONFIRM]`/`[AR: author natively]` markers. |
| `brand/ENGINEERING.md` | Architecture decision, stack contract, file-tree target, content model, code standards, definition of done | **Several sections are now stale vs. the code** — see §7.1. Its rules (tokens, logical CSS, i18n strings, error loudness) still bind. |
| `brand/WEBSITE_CONTENT.md` §6 | *(contained in the file above)* — states a Next.js/Supabase stack that the project **does not use** | Treat as dead text; Astro is the real stack. |
| `brand/WEBSITE_TONE.md` | How the site's copy and layout read: what openai.com, anthropic.com, deepmind.google, apple.com and microsoft.com/about do (read 2026-12-09), the patterns to cut, layout rules, the length limit on home and company | Internal, not served. `SAQR_TECH.md` wins on conflict. |
| `brand/GROWTH_PLAN.md` | Growth plan (v1.0, adopted 2026-12-09): research on how large multi-domain tech companies, AI labs and MENA startups were founded, funded, organized and marketed, applied to Saqr Tech (staged domain model, one-page brief process, funding path from $0, branding, 12-month zero-budget marketing plan and roadmap, risks) | **Adopted**: the founder decided all 15 choices on 2026-12-09 (recorded in its §13; TinyWorkLM is the 2027 model line, OrinOS and Zaki Alpha are parked, no outside equity in 2027). A change to a decision is a new dated row there. `SAQR_TECH.md` wins on conflict. Every fact cites a URL in its Sources list; `UNVERIFIED` marks facts to re-check. Not served by the site. |
| `brand/SLOTS.md` | The three active slots (Wasl product, TWLM v2 model, CGS narrowed research), what active means, door type and the 14-day cooling rule, written from audit `11-plan-and-status.md` §3.2 and `10-founder-decision-brief.md` decision 1 | **Proposed** until the founder confirms it as a dated row in `GROWTH_PLAN.md` §13. Only active items get new features; Nour, SShield, Saqr Icons and Sadim take fixes, security releases and family links. Change a slot only through a decision-log row that has waited 14 days. Under 60 lines. Not served by the site. |
| `brand/MARKETING_PLAN.md` | Marketing plan (draft v0.2, 2026-12-09): sourced research on how OpenAI, Anthropic, Google, Apple and Microsoft market through film and launches, why the earlier Wasl screen-recording video failed, then the system for Saqr Tech and Wasl (areas of work, one line per product in EN and AR, tone, type, colour, end card, rules for showing Wasl on screen, channels, Wasl Plus launch sequence, film plan, the A$AP Rocky music licensing question, measurement, phone production checklist) | **Draft**: §12 rows 1, 2, 4 and 8 decided 2026-12-09 (Film A first, no people in any ad (graphic and motion graphic only, §4, §8, §11), music made by the founder in Soundtrap, Modern Standard Arabic in every Arabic film and social post); the rest are open until the founder answers. `SAQR_TECH.md` and `GROWTH_PLAN.md` §13 win on conflict. Every UI shot in a film must be a real, dated answer from the live Wasl service (§5.4). Sources list marks each URL opened or snippet; `UNVERIFIED` marks facts to re-check. Not served by the site. |
| `brand/films/MOTION_GRAPHICS.md` | Research and rules for motion-graphic ads (2026-12-09): what Google (ABCD), Meta, TikTok, Snap and LinkedIn publish on structure, length, sound off and captions; aspect ratios and safe zones; Apple and Google Play preview rules; reading time (BBC, Netflix EN and AR); free tools with free-tier limits from each vendor's page (Remotion, Motion Canvas, DaVinci Resolve, Jitter, Rive, Cavalry, Canva, Blender, LottieFiles, Kdenlive, Glaxnimate, Natron, Haiku); opened examples; the plain-language list every line is checked against | Founder rule 2026-12-09: every ad is graphic or motion graphic only, no people, hands, rooms or camera footage. Every source marked opened, opened (reader) or `UNVERIFIED`. Not served by the site. |
| `brand/films/wasl-{b,c,d}-*.md` | Briefs for Wasl films B "Where the answer came from", C "The file stays with you" and D "Every letter in its place" («كل حرف في مكانه»): one line, what is drawn and what is captured, every on-screen line in EN and Modern Standard Arabic, 30 s and 15 s scripts on Film A's 80 BPM grid, 9:16 cutdowns, music brief, budget, done check. D's claim rests on SaqrCorp/Wasl PR #185 and two sourced issue reports, which never appear in the ad | Motion graphics and real UI captures only (`MOTION_GRAPHICS.md`). No other product named or shown. Arabic lines await the founder's native read. Not served by the site. |
| `brand/films/a-ask-it-your-way/` | Film A, the first film (decided 2026-12-09: no people, the real Wasl app and plain type cards). `README.md`: every on-screen line in EN and Modern Standard Arabic (the AR film uses Standard Arabic only, founder 2026-12-09), 30 s and 15 s scripts on an 80 BPM grid, storyboard, motion spec in ms, 16:9 and 9:16 layouts, live capture procedure, free toolchain, Soundtrap terms, music brief and proof of authorship. `DESIGN_LANGUAGE.md`: the Wasl app's tokens, what the app never does, sourced research on product films. `frames/` (32 style frames), `compare/` (16 frame-beside-app pictures), `reference/` (the app captures) | Nothing may be added outside the Wasl app's own tokens: no glows, gradients, 3D, kinetic type or camera moves. The answers in the frames are layout references from a local Wasl build; the film's answer must be the first real answer captured on the live service, dated. Not animated. Not served by the site. |
| `brand/marketing/COMPETITORS.md` | Research (2026-12-13): how competitors of each product (Wasl, Nour, Sadim, SShield, Saqr Icons), MENA-born consumer products and MENA startups grew, where MENA users are (DataReportal ad reach), then the mechanics a $0 company can and cannot use (§10, §11) and corrections and gaps (§12) | Research only, nothing decided. Twelve findings in §0. Every fact labelled verified, reported, UNVERIFIED or analysis with a URL. Audience assumption MENA-wide and international (owner, 2026-12-13). Not served by the site. |
| `brand/marketing/CAMPAIGNS.md` | Research (2026-12-13): big-tech marketing (A1 to A4), how big tech localizes for the Arab world (A5), iconic campaigns (B1, B2), product-built marketing (B3), MENA and Ramadan work (B4), backfires (B5), effectiveness research (B6), then the recurring mechanisms (C1) and what transfers to Saqr (C2) | Research only, nothing decided; C2 tests each mechanism against Saqr's rules and lists open questions. Same labels as COMPETITORS. Not served by the site. |
| `brand/marketing/THEORY.md` | Research (2026-12-13): marketing, psychology and philosophy of persuasion (Sharp, Binet and Field, Keller, Aaker, Ries and Trout, Moore, Rogers, Holt, Cialdini, Kahneman, nudges and the replication crisis, costly signals, Hofstede and Arab audiences, ethics and dark patterns), where theory meets Saqr's principles (§10), and six options with trade-offs (§11) | Research only, nothing decided. §9.6 and §10.3 hold the ethics and evidence tests every line can be run through. Not served by the site. |
| `brand/marketing/PLAN.md` | Synthesis of the three research files for the owner's decision (draft v0.1, 2026-12-13): where they agree (§1, with platform reach), conflicts with the cost of each side (§2), six options with founder hours, platforms, languages, first 90 days, signals and risks (§3), closed questions with a marked recommendation each (§4), a two-week checklist valid under any option (§5) | **Decides nothing.** `SAQR_TECH.md`, `GROWTH_PLAN.md` §13 and `MARKETING_PLAN.md` §12 win on conflict; the owner's answers go into `GROWTH_PLAN.md` §13 as dated rows. Keeps each fact's source label. Not served by the site. |
| `brand/marketing/PROMISES.md` | Draft honest-limit promises (option 5 of `PLAN.md`, audit `11-plan-and-status.md` §3.1 row 3): one checkable promise per live product (Wasl, Nour, SShield, Saqr Icons, Sadim) with its limit beside it, EN and AR, how to check it and the document each fact comes from | **DRAFT, not published.** Never linked from the site until the founder approves each line in `GROWTH_PLAN.md` §13. Re-check every fact on the live product before publishing; once public, check each promise weekly. Not served by the site. |
| `docs/CONTENT_GUIDE.md` | Practical guide for adding news posts and research reports | The "GitHub wiki style" markdown feature list. |
| `docs/PERFORMANCE.md` | Budgets, method and measured numbers: Lighthouse mobile on every page in both languages, page weight by type, the reference company sites measured the same way | Re-measure and add a dated table when a change touches fonts, images, CSS or scripts. Internal: the sites it names never appear in site copy. |
| `docs/DEPENDENCIES.md` | **Authoritative record of every dependency and its one-line reason** | Any new dependency needs a row here, or `brand/ENGINEERING.md` §6 is violated. Currently in sync with `package.json`. |
| `docs/DEPLOYMENT.md` | The hosting runbook: Cloudflare Workers Builds one-time setup, `wrangler.jsonc` explanation, `site:` confirmation, custom domains, PR previews, alternative hosts | Includes the gate-only `ci.yml` in its appendix for reference. |
| `docs/ICON-LICENSES.md` | Licence and provenance record for the interface icon set (2,055 Saqr Icons) | States the upstream licence (CC BY 4.0, per the Saqr Icons `NOTICE`), the attribution line, the retained Lucide ISC / Feather MIT notices, and how to re-sync. The SVG files themselves carry no licence comment. |
| `brand/SAQR/*.svg` | **The brand design source** — 6 files: the mark, the lockup, the icon sheet, the identity standard, and communication examples | **Never served and never imported by site code.** Read-only input to `scripts/extract-brand-*.mjs`. **Git-ignored** — the design deliverable lives outside the repo; the extracted assets in `public/brand/` are what is committed. The scripts fail loudly with instructions if the source is absent. |
| `brand/audit/2026-12/` | The December 2026 institutional audit: `README.md` (labels, scales, index), deliverables `01` to `10` (executive summary to founder decision brief), `11-plan-and-status.md` (product status, the plan, what needs fixing, the Sadim signing application, and the record of every merged change from 12 December), `research/` (seven evidence files), `img/` (eight figures) | Internal, not served. Every claim carries a label (Verified, Reported, Estimate, Opinion) and a source; legal and tax items are marked for a professional. A dated record: a later audit is a new folder |

### 3.3 `src/` — content layer

| Path | Purpose | Key notes |
|---|---|---|
| `src/content.config.ts` | **All three Zod schemas** (research, products, news) | Astro 5 lives here, *not* `src/content/config.ts`. Schemas are deliberately **forgiving**: only `title`/`name` is required per collection; everything else has a default. Read this before adding a frontmatter field. |
| `src/content/research/{en,ar}/*.md` | Technical reports, papers, policy notes | Frontmatter: `title, date, version, type, summary, pdf?, authors[], lang, category?` |
| `src/content/products/{en,ar}/*.md` | Products and research programmes | Frontmatter: `name, domain, updated, summary, repo?, url?, credit?, lang, order?`. `domain: research` makes it a programme under `/research/`. |
| `src/content/announcements.md` | Announcement bar config (not a collection) | Frontmatter only; the comment block at its top documents every key. Parsed by `src/lib/announcements.ts`. |
| `src/content/news/{en,ar}/*.md` | Release notes and announcements | Frontmatter: `title, date, category, summary, lang, authors?` |

Current content: 6 entries in the products collection (Wasl, Nour, Saqr Icons and SShield, the products; CGS and TinyWorkLM, the research programmes, both `domain: research`, so their pages are `/{lang}/research/{cgs,twlm}/` via `projectPath`), 1 research report (`sidra-cgs-report`; its URL and published title keep the old name; version 1.2, first published 2026-05-01 with a dated revision note at the top of the body, since the research schema has no `updated` field), 5 news posts (`wasl-cut-off-answers`, `wasl-searches-with-nour`, `nour-open`, `saqr-icons-for-any-project`, `sshield-live`), each in EN and AR. Wasl, Nour (`search.nourengine.workers.dev/?hl={en,ar}`, its own Cloudflare account), Saqr Icons (`icons.sqr.workers.dev`) and SShield (`secure.sshield.workers.dev`, Arabic at `/ar/`) have a `url`, in the page's language where the product has one; Wasl is the only one with a `credit` ("Built with Llama"). Product `order`: Wasl 1, CGS 2, TinyWorkLM 3, Nour 4, Saqr Icons 5, SShield 6. SShield also has `repo` (SaqrCorp/SShield-Extended, public). The products link each other as one family (`SAQR_AGENT_INSTRUCTIONS.md` §1.4 in SaqrCorp/Wasl): each product's own footer lists the company site and the other live products. Sadim gets a page once its beta is published. A product that is released gets `url` (its own site, the primary button); one whose repository is public gets `repo` too ("Source on GitHub", the secondary button beside it). Today Saqr Icons and SShield are public; Wasl and Nour are private, so they have no `repo`. TWLM Playground, Zaki Alpha and four old Journal posts were removed on 2026-12-09 (company-site rewrite); OrinOS is parked and not shown. Copy follows `brand/WEBSITE_TONE.md`.

**Founder decisions the content must keep (2026-12-09).** CGS is the research programme; Sidra is named once, on the CGS page, as "the model we are designing on CGS". Both are closed research: their weights, and anything derived from them, are never released; the work is published as reports. In Arabic, CGS is written in Latin letters with «النمو المستمر الواعي بالذات». No version label, plan, target date or roadmap appears on the site. Cosmopedia-v2 is the only third-party synthetic dataset in CGS. Wasl is free in open beta: no price or paid plan appears. Wasl's model list (GPT-OSS 120B and 20B from OpenAI, Llama 4 Scout from Meta for images) appears once, on the Wasl product pages; "Built with Llama" is the page's `credit`, set small at its foot. No TinyWorkLM model has been published.

### 3.4 `src/` — code layer

| Path | Purpose | Key notes |
|---|---|---|
| `src/lib/content.ts` | **The only** content-query module | Locale-filtered, pre-sorted fetchers (`getResearchByLocale`, `getProductsByLocale`, `getNewsByLocale`, `getLatestPublications`), plus `getProducts()` (everything outside `domain: research`) and `getProgrammes()` (`domain: research`), and `projectPath(lang, entry)` (`/{lang}/research/{slug}/` for `domain: research`, else `/{lang}/products/{slug}/`; every project link, OG card and the sitemap use it). Keep queries here, never in components (hard rule in `brand/ENGINEERING.md` §5). |
| `src/lib/seo.ts` | JSON-LD node builders, URL helpers and site constants | Exports `SITE_URL` (throws if `site` is unset), `SITE_NAME(_AR)`, `SITE_DESCRIPTION(_AR)`, `CONTACT_EMAIL` (every mailto reads it), `LEGAL_LAST_UPDATED`, `ogImageUrl`, `siteNodes(lang)`, `webPage` (optional `type`, e.g. `ContactPage`, on the same node), `breadcrumb`, `scholarlyArticle`, `blogPosting`, `softwareApplication`, `jsonLdScript`, `absoluteUrl`, `hasTranslation`. Authors that name the company resolve to the Organization node. `inLanguage` is the bare language (`en`, `ar`), the same tag as `<html lang>` and `hreflang`. |
| `src/lib/announcements.ts` | Parses the `src/content/announcements.md` frontmatter (`render`, `slider`, `render-in`, repeated `text`/`link`/`link-ar` blocks; CRLF-safe; links must start with `/` or `https://`) | Read by `AnnouncementBar.astro`. The bar sits in normal flow above the sticky header, so no offset class is needed. |
| `src/lib/og.ts` | Open Graph card renderer | `ogRoute(locale)` returns `{ getStaticPaths, GET }` for the two `og/[...path].png.ts` routes; each path carries its card as a prop. Static-card copy comes from i18n. Titles, descriptions and meta are clamped with satori `lineClamp`; letter spacing is Latin-only (it breaks Arabic joins). Reads Cairo `.woff` files from `node_modules`: satori cannot read `.woff2`. |
| `src/lib/wasl.ts` | `WASL_URL` (the Wasl service and gateway) | Wasl's `/terms` and `/privacy` redirect to its home until its legal texts open, so the site links its own legal pages instead (§7.22). `PUBLIC_WASL_URL` at build time overrides the address (a local gateway, `docs/DEPLOYMENT.md`); never set it in the Cloudflare build. |
| `src/lib/assistant/panel.ts` | The Wasl assistant's behaviour (`mountAssistant`): opens the panel, starts a guest session, streams answers, shows the allowance, Stop, Retry and the spent state | Guest token in `sessionStorage` `wasl.guest` (`{gateway, token, expiresAt}`); on 401 it starts a new session once; `model_busy` with nothing written retries once after 3 s; sends at most 20 turns of history with `temporary: true`, `webSearch: false`. Strings come from the `assistant_*` keys via `data-strings`. The launcher is the header's Ask Wasl link (`[data-wa-launcher]`, looked up in the whole document, not the assistant root); any element marked `data-wa-open` also opens it. Each is an `href` to `WASL_URL`, so it works without JS; a modified click follows the link; closing returns focus to the element that opened the panel. |
| `src/lib/assistant/gateway.ts` | The Wasl gateway calls the assistant uses: `/api/info`, `/api/guest`, `/api/guest/session` (`client: 'desktop'`, bearer token), `/api/chat` (SSE) | Contract in SaqrCorp/Wasl `packages/core/src/{contracts,account}.ts`; a stream that ends without `done` is the error `ended`. |
| `src/lib/assistant/turnstile.ts` | Cloudflare Turnstile for the guest session, loaded on first need | Action `guest`, `interaction-only`, theme from `html.dark`, language left to the browser (as the Wasl app does). |
| `src/lib/assistant/render.ts` | `renderAnswer`: a small Markdown subset to DOM (paragraphs, lists, fenced code, bold, inline code, http(s) links) | Builds nodes from text only, never HTML strings; links open in a new tab with `noopener noreferrer`. |
| `src/lib/rss.ts` | `newsFeed(locale)`: the one RSS builder for both news feeds | Channel link is `/{lang}/news/`; items carry summary and category; adds `<language>` (`en` or `ar`, the same tag as the pages) and the Atom self link. |
| `src/i18n/en.ts` | English UI strings | Exports `en` object + `UIStrings` type (derived from `en`'s keys). |
| `src/i18n/ar.ts` | Arabic UI strings | Typed as `UIStrings`, so **a missing key is a type error** — the compiler enforces EN/AR key parity. |
| `src/i18n/helpers.ts` | `useTranslations`, `getDir`, `formatDate` (UTC, so content dates never shift a day), and `researchTypeLabel` | `getDir` drives `dir="rtl"`/`"ltr"`. The domain and status helpers were removed with the status badges on 2026-12-09. |
| `src/layouts/Base.astro` | The HTML shell for every normal page | Owns `<head>` (title, description, canonical, hreflang, OG, Twitter, JSON-LD, RSS `<link>`), the font imports (Inter, Space Grotesk, Cairo + Cairo 700, §7.13), a `<link rel="preload">` for the four Cairo files on Arabic pages (Arabic and Latin subsets, 400 and 700; without it the late swap shifted Arabic text, CLS 0.24 on `/ar/company/`), theme bootstrap script and global client script. `<main id="main-content" tabindex="-1">` is the skip-link target. Renders `WaslAssistant` after the footer unless `noindex` (so not on the 404). Every page passes `title, description, lang, canonicalUrl, alternateUrl`. |
| `src/layouts/Page.astro` | **The inner page template** used by every page except the homepage, `/` and `404` | Page header on the page surface (breadcrumbs when `crumbs` is given, `eyebrow`, an `<h1 class="display">` through `Words` at `--text-4xl`, or `--text-5xl` when `width="wide"`, a `.lead`, a `facts` `<dl>`, an `actions` slot; each part enters with `data-enter` and its own delay), then an optional full-width `media` slot (Wasl's screenshot), then the body under a hairline that draws in in `.container-prose` (default) or `.container` (`width="wide"`). Pages pass the **bare** title; the layout builds `<title>` as `title | site_name`. It also builds every page's `WebPage` + `BreadcrumbList` nodes from the same props (`pageType` adds e.g. `ContactPage`); pages pass only extra nodes through `jsonLd`. |
| `src/layouts/Article.astro` | Markdown-rendered content pages | Wraps `Page` with a Home / section / title breadcrumb and the `.prose` body (copyable code blocks, scrolling tables, attachment links). Forwards the `actions` and `media` slots. |
| `src/components/Nav.astro` | Site header | One 64px sticky bar on the page container, frosted glass where `backdrop-filter` is supported: lockup (the light file loads at once, the reversed one is `loading="lazy"` so a light page never requests it), four primary links (Research, Products, News, Company; current section marked with `aria-current` and a gold rule; hover grows an ink underline from the reading start), then the Ask Wasl link (`data-wa-launcher`, an `href` to `WASL_URL`; opens the assistant panel with JS), the language link and the theme toggle, all 44px targets. Principles is linked from the company page, the homepage and the footer. Below 960px a Menu button (`aria-controls`/`aria-expanded`, Escape closes) toggles the links as a panel that opens with `@starting-style`; without JS the links wrap onto a second row. Has `view-transition-name: site-header`, so it stays still between pages; its border fades in over the first 6rem of scroll (`header-settle`). |
| `src/components/Footer.astro` | Site footer | Brand block with the email, then Products (from `getProducts`, then Open source linking to `/products/#open-source`), Research (programmes from `getProgrammes`, then Reports), Company (About, Principles, News, Contact) and Legal columns, then the copyright line and a language link. Column links use `.link-line`. Mirrors in Arabic (§7.19). |
| `src/components/AnnouncementBar.astro` | Site-wide announcement bar rendered at build time | Reads `src/lib/announcements.ts`; in normal flow above the header. A labelled `role=region`. Without JS every announcement is listed; with JS the slider cycles (not under `prefers-reduced-motion`), has a pause button, pauses on hover and focus (WCAG 2.2.2), marks off-screen slides `inert`, and moves the right way in RTL. Arabic pages use `link-ar`. Currently off (`render: false`). |
| `src/components/BrandIcon.astro` | **The only** way to put an icon on the page | Reads the matching file from `src/assets/icons/` at build time and inlines it. No icon is ever hand-copied into a page. Throws at build time if the named icon does not exist. |
| `src/assets/icons/*.svg` | The interface icon set: the full **Saqr Icons** outline set, **2,055 files**, synced from `SaqrCorp/icons.saqrtech.github.io` | 24×24, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.75"`, square caps, miter joins. Read only by `BrandIcon` at build time; never served (§7.18). Licence: `docs/ICON-LICENSES.md`. |
| `src/components/EntryRow.astro` | **The one list row** for research reports and news posts: meta column (accent kind, a report's type or a post's category, then date, then byline), title and summary, a decorative arrow | The title link is stretched over the row (one link, one tab stop); the row outlines on `:has(a:focus-visible)`. `.row-sweep` draws a gold hairline on hover; the kind label is muted sentence case. Lists of rows use the global `.entry-list`; empty lists `.empty-state` (`base.css`). |
| `src/components/ProductsIndex.astro` | The whole products index, shared by `/en/products/` and `/ar/products/` | One feature per product (`getProducts`): label, name (`Words`, `--text-6xl`), summary, Try and About buttons, and the product's screenshot (`ProductShot`; the first eager). Then `#open-source`: `products_open_source_title`, its lead and `ProgrammeList kind="open-source"`. No lead under the page title. Programmes are listed under Research. The meta description is built from the products' names and summaries (`products_description` only when there are none; the OG card keeps `products_description`). |
| `src/components/ResearchCard.astro` | Research row: `EntryRow` with type, date and authors | Links to `/{lang}/research/{slug}/`. |
| `src/components/NewsEntry.astro` | News row: `EntryRow` with category and date | Links to `/{lang}/news/{slug}/`. |
| `src/components/ContactDetails.astro` | The contact page body, shared by both locales: email (with a write button) and location as split rows | |
| `src/components/WaslAssistant.astro` | The Ask Wasl chat panel on every indexable page | No launcher of its own: the header's Ask Wasl link opens it. With JS a plain click opens a native `<dialog>`: `show()` at the inline end under the header (`inset-block-start: header height + 1rem`), `showModal()` full-screen at 480px and below. The badge reads `assistant_beta`. Behaviour in `src/lib/assistant/`; needs the site origin in Wasl's `allowedOrigins` (§7.22). Its terms and privacy links open this site's `/legal/terms/` and `/legal/privacy/` in a new tab. |
| `src/components/HomePage.astro` | The whole homepage, shared by `/en/` and `/ar/` | Six sections: the hero (`HeroField` behind an `h1.display` `hero_headline` at `--text-6xl` through `Words mode="enter"`, then the `hero_subline`, no buttons; text at the top on phones, at the bottom from 768px); What we do (four areas: AI, Products, Web security, Design, as large `grid-12` rows, `area_*` strings, hairlines drawing in; an area joins only once something in it ships, owner 2026-12-12); Wasl on `band-muted` (label, name, summary, `home_wasl_body`, Try Wasl and About Wasl, then the full-width `ProductShot slug="wasl"`); Research (`ProgrammeList`, "All research"); News (the latest three publications as date and title rows with `.row-sweep`, "All news"); a closing ink band (`principles_title`, `principles_lead`, Principles and Company buttons, the gold mark revealed by a scroll-driven clip). All copy from i18n or content. Motion per §4.4. |
| `src/components/ProgrammeList.astro` | Projects as editorial rows: label (`projectLabel`), name at `--text-5xl`, summary, an arrow in a ring that fills on hover; each row is one link | `kind="research"` (default, `getProgrammes`) on the homepage and the research index; `kind="open-source"` (`getOpenSource`) on the products index. Replaced `ProgrammeCards.astro` (deleted 2026-12-09). |
| `src/components/Words.astro` | Splits a heading's text into word spans (`.w`) that rise in one after another | Props `text`, `mode` (`enter` on load, `reveal` on scroll). Screen readers get one visually hidden full copy; the split copy is `aria-hidden`. Without JS or with reduced motion the words are simply there. |
| `src/components/HeroField.astro` | The homepage hero's line field: a `<canvas>` (`aria-hidden`) masked to fade away from the text, mirrored in RTL, drifting up and fading on scroll (`scroll(root)`) | The only canvas on the site. Script mounts `mountField` from `src/lib/hero-field.ts` on `[data-field]`. |
| `src/components/ProductShot.astro` | A screenshot of a live product in the page's language (`src/assets/products/<slug>-{en,ar}.webp`, 2560 x 1600: Wasl captured 2026-12-09; Nour, Saqr Icons and SShield 2026-12-12) | `astro:assets` `Image` writes WebP widths 640 to 2560; props `slug`, `lang`, `sizes`, `eager`; a slug not in `SHOTS` renders nothing, so the page's `media` slot stays empty. Alt text is `<slug>_image_alt` in both catalogues. Used on the homepage (Wasl), the products index and each product page. At 640px and below it crops to a square (`object-fit: cover`, anchored at the reading end, mirrored in RTL). Re-capture when a product's home screen changes. |
| `src/components/CompanyPage.astro` | The whole company page, shared by `/en/company/` and `/ar/company/` | Typed `Record<Locale, Row[]>` holds the copy as split rows: What we build, How we work (links Principles), Contact. A text part is a string or a link. About 150 words in English. |
| `src/components/PrinciplesPage.astro` | The whole principles page, shared by both locales | Four principles as split rows (safe by design, private by default, technology that serves, open research), copy in a typed `Record<Locale, Row[]>`. "Built to last" (hardware made to be repaired) stays off the page until a hardware product ships, and Open research says one report is out with results to follow (audit 2026-12, F S3 and S4); `CompanyPage` names the same four. No Fitra row and no promise beyond the terms and privacy policies (owner, 2026-12-12). |
| `src/components/ResearchIndex.astro` | The whole research index, shared by both locales | `ProgrammeList`, then every report (`ResearchCard`) under `#reports`. |
| `src/components/NewsIndex.astro`, `src/components/NewsArticle.astro` | The news index (rows and the RSS link) and one news post (`BlogPosting` JSON-LD), shared by both locales | |
| `src/components/ProjectArticle.astro` | One project page for both routes and locales | Crumb and canonical from `projectPath`; `SoftwareApplication` JSON-LD except for research programmes; Open, Ask Wasl here (Wasl only) and Repository actions. |
| `src/components/ReportArticle.astro` | One research report page for both locales | Facts (published, report version, authors), optional PDF, `ScholarlyArticle` JSON-LD. |
| `src/styles/tokens.css` | **All** colors, spacing, type scale, radii, transitions, layout widths | Dark mode = `html.dark` overrides. No hard-coded values elsewhere. Holds `--font-display` (Space Grotesk) alongside `--font-en` and `--font-ar`, and `--font-system` (the language switch, §4.4); `--btn-bg`/`--btn-bg-hover`/`--btn-text` (ink buttons, white in dark mode); `--text-lead`; `--grid-gap`; `--space-20`/`--space-24`; `--shadow-media` (product screenshots). `--shadow-float` and `--z-float` belong to the one floating surface, the Wasl assistant panel. Display type: `--text-6xl` (48 to 120px), `--weight-display` 500, `--tracking-display`, `--tracking-heading`. Motion: `--ease-out` (0.22, 1, 0.36, 1), `--ease-out-expo`, `--ease-out-quart`, `--ease-standard`, `--dur-fast`/`--dur-base`/`--dur-slow`/`--dur-reveal`, `--stagger`; every `--transition-*` is built from them. Arabic overrides `--text-4xl`/`--text-5xl`/`--text-6xl` under `:lang(ar)`. |
| `src/styles/base.css` | Reset, native smooth scrolling (reduced-motion aware, `scroll-padding` under the sticky header), Arabic typography rules (Arabic `.display` headings stay in Cairo), the layout primitives (§4.4), buttons, focus, headings, entry lists (`.entry-list`, `.empty-state`), skip link | `.container` / `.container-prose`, `.grid-12`, `.split-row` / `.split-row-body`, `.section`, `.band-muted`, `.band-ink`, `.section-head`, `.lead`, `.eyebrow` (sentence case with a short gold rule), `.arrow-link`, `.arrow-out`, `.link-line`, `.row-sweep`, `.breadcrumbs`, `.btn-primary` / `.btn-secondary`. Any element with `class="arrow"` mirrors in RTL. Ends with the motion block (§4.4): `@view-transition`, `[data-reveal]`, `[data-stagger]`, `[data-enter]`, `.words`. Two white sections in a row share one gap (the second drops its top padding). |
| `src/styles/prose.css` | Markdown body typography (headings, lists, tables, code, blockquotes, images) | Imported by `Article.astro`. |

### 3.5 `src/pages/` — routes

Route trees are **structurally mirrored**: `src/pages/en/**` and `src/pages/ar/**` contain the same set of files, differing only in locale, copy, and link prefixes. **Adding a route to one tree requires adding it to the other.**

| Route | File | Purpose |
|---|---|---|
| `/` | `src/pages/index.astro` | Standalone language-detect redirect (`navigator.language`), `<noscript>` fallback links, `noindex`. Does **not** use `Base.astro` — it builds its own `<head>` and JSON-LD from `src/lib/seo.ts`. Only reachable because `redirectToDefaultLocale: false` is set (§7.7). |
| `/{lang}/` | `src/pages/{en,ar}/index.astro` | Homepage. Both files only render `<HomePage lang=… />`; edit `src/components/HomePage.astro`. |
| `/{lang}/research/` | `.../research/index.astro` | Research index: both files only render `<ResearchIndex lang=… />`; programmes, then reports (`#reports`). |
| `/{lang}/research/{slug}/` | `.../research/[slug].astro` | Reports (`ReportArticle`) and research programmes from the products collection, such as `/research/cgs/` (`ProjectArticle`). |
| `/{lang}/products/` | `.../products/index.astro` | Products index: both files only render `<ProductsIndex lang=… />`. |
| `/{lang}/products/{slug}/` | `.../products/[slug].astro` | Project page (`ProjectArticle`) for every product outside `domain: research`. `/products/sidra/` 301s to `/research/cgs/` and `/products/twlm/` to `/research/twlm/` (`public/_redirects`). |
| `/{lang}/news/` | `.../news/index.astro` | News index: renders `<NewsIndex lang=… />`. Every `/journal/` URL 301s here (`public/_redirects`). |
| `/{lang}/news/{slug}/` | `.../news/[slug].astro` | News post page: renders `<NewsArticle />`. |
| `/{lang}/news/rss.xml` | `.../news/rss.xml.ts` | RSS feed via `@astrojs/rss`, built by `newsFeed()` in `src/lib/rss.ts`. |
| `/{lang}/principles/` | `.../principles.astro` | Both files only render `<PrinciplesPage lang=… />`: four principles. |
| `/{lang}/company/` | `.../company.astro` | Both files only render `<CompanyPage lang=… />`. |
| `/{lang}/company/contact/` | `.../company/contact.astro` | Contact page: `ContactDetails` split rows (email with a write button, location). No form. |
| `/{lang}/og/{path}.png` | `.../{en,ar}/og/[...path].png.ts` | Build-time Open Graph cards; each file is one line, `ogRoute(locale)` from `src/lib/og.ts`. **Must live inside the locale tree**: Astro's i18n middleware 404s any path without a locale prefix (§7.9). |
| `/{lang}/legal/privacy/` | `.../legal/privacy.astro` | Privacy policy; date is `LEGAL_LAST_UPDATED` in `src/lib/seo.ts`. |
| `/{lang}/legal/terms/` | `.../legal/terms.astro` | Terms of use; date is `LEGAL_LAST_UPDATED` in `src/lib/seo.ts`. |
| `404` | `src/pages/404.astro` | Renders through `Base.astro` with `noindex` (no canonical, no hreflang, no `og:url`). One English and one Arabic block, each with a home button and four section links. No script. |

### 3.6 `public/` — static assets (copied verbatim to `dist/`)

| Path | Purpose | Key notes |
|---|---|---|
| `public/brand/mark.svg` | The falcon mark, gold `#DAA842` | Used on the gold brand moments (app icon, OG card). |
| `public/brand/lockup.svg` | **The SAQR TECH lockup** — falcon mark + brand wordmark, ink wordmark | **The nav and footer logo.** 846 × 333 viewBox, transparent background. The wordmark is masked with `mask-type="alpha"` — set as **both** an XML attribute and an inline style, because Chrome reads one and resvg reads the other (§4.8). |
| `public/brand/lockup-reversed.svg` | The same lockup with a white wordmark | **Dark-mode nav and footer logo.** |
| `public/brand/icon-192.png`, `icon-512.png`, `icon-32.png`, `apple-touch-icon.png` | Raster app icons (192 / 512 / 32 / 180) | `icon-512.png` is also the JSON-LD `logo` / `image` and the publisher logo. `icon-32.png` is the small raster tab icon. |
| `public/favicon.svg` | Favicon: app icon, gold mark on ink | Served at the site root; the `rel=icon` link in `Base.astro` and `index.astro`. |
| `public/favicon.ico` | `icon-32.png` in an ICO wrapper | For clients that ask for `/favicon.ico` without reading the page. Written by `scripts/extract-brand-mark.mjs` with the PNGs. |
| `public/_redirects` | Cloudflare redirects | `/{en,ar}/products/sidra` (with and without the slash) and its OG card 301 to `/research/cgs/` since CGS replaced the Sidra page on 2026-12-09. |
| `public/_headers` | Cloudflare static-asset headers | `nosniff`, `Referrer-Policy`, `X-Frame-Options: DENY`, `Permissions-Policy` on every path; immutable cache on `/_astro/*`. No CSP (inline scripts). |
| `public/site.webmanifest` | Web app manifest | Carries the 192/512 icons, which are no longer `rel=icon` links (a browser could pick the 512 for the tab). |
| `public/robots.txt` | `Allow: /` + `Sitemap: https://saqrtech.sqr.workers.dev/sitemap-index.xml` | The sitemap host must match `site:` in `astro.config.mjs` — update both together (§7.11). |

**Legacy assets are gone.** `icon.png`, `icon-black.png`, `icon-white.png`, `logo.jpg`, `logo-black.jpg`, `logo-white.jpg` and `Banner.jpg` were deleted on 2026-11-14 and replaced by the files above. There is **no** default OpenGraph image any more — every page gets a generated card (§4.7). `public/brand/*.md` was deleted at the same time: the brand docs are internal and must not be publicly served.

---

## 4. How the system actually works

### 4.1 Build pipeline
`pnpm build` → Astro loads `src/content.config.ts` → `glob` loader walks each collection folder → **Zod validates every file's frontmatter (bad frontmatter fails the build)** → `getStaticPaths()` on each `[slug].astro` enumerates that locale's entries → Markdown bodies render through `Article.astro` + `prose.css` → the OG card route renders one PNG per page → `@astrojs/sitemap` emits `sitemap-index.xml` (with `hreflang` alternates for `en`/`ar`).

Output: **30 HTML files** under `dist/` (14 per locale, plus `index.html` and `404.html`) and **28 PNG preview cards** (`en/og/**`, `ar/og/**`), as of 2026-12-09.

**Root routing:** Astro's i18n middleware owns `/`. With `redirectToDefaultLocale: false`, `/` renders `src/pages/index.astro` (the language-detect page) instead of being redirected to `/en/`. See §7.7.

### 4.2 Content → page flow
1. Author drops `src/content/<collection>/<lang>/<slug>.md`.
2. Schema validates and defaults the frontmatter.
3. The locale index page calls a `src/lib/content.ts` helper, which filters `data.lang === locale` and sorts (research/news by date desc; products by `order` then name).
4. A card component renders the entry; the `[slug]` route renders the body.

**Consequence:** adding a file is enough to publish. Changing a schema field changes every page that consumes it — always check `src/lib/content.ts` and the card components together.

### 4.3 Internationalization
- Locales are hardcoded to `'en' | 'ar'` in `src/i18n/helpers.ts` (`Locale` type) and listed in `astro.config.mjs`.
- `src/i18n/en.ts` defines `UIStrings` from its own keys; `src/i18n/ar.ts` must satisfy that type — **omitting an Arabic string is a compile error, which is the intended safety net.**
- `<html lang={lang} dir={dir}>` comes from `getDir()` in `Base.astro`.
- **Content is bilingual by folder, not by flag.** Each collection folder has `en/` and `ar/`; counterparts share a slug. `src/lib/content.ts` selects entries by folder and fails the build when `lang` disagrees with the folder. (`translationOf` was removed on 2026-12-04: nothing read it.)
- Language switching is a real link: `Nav.astro` and `Footer.astro` render `href` from `alternateUrl`, which the `[slug]` pages omit when no translation exists, so the link falls back to the other locale's home instead of a 404. A `data-lang-switch` click handler in `Base.astro` only records the choice in `localStorage.lang` (read by the root redirect); it never rewrites the URL.
- **Never print a raw enum value.** Research `type` goes through `researchTypeLabel` in `src/i18n/helpers.ts`, on pages and on OG cards; a project's kind is `label_product` or `label_programme`. Client-side strings (the article copy button, attachment marker) are passed in via `data-*` attributes from `t`.
- **Never machine-translate.** Arabic copy is authored natively (`brand/WEBSITE_CONTENT.md` §0.5).

### 4.4 Styling
- Three stylesheets, imported once: `base.css` (global, in `Base.astro`), `prose.css` (in `Article.astro`), `tokens.css` (imported by `base.css`).
- **Every** color/spacing/size/breakpoint comes from a `var(--token)` in `tokens.css`. No inline `style=` attributes, no `!important` in new code (existing `!important` appears in a few RTL font overrides — follow the local pattern rather than adding more).
- **The palette is the brand identity standard** (gold / deep ink / warm white / slate) plus derived tones only — see §4.8. Adding an off-brand hue is a regression, not a choice.
- **Two Latin families, one Arabic.** Inter (`--font-en`) is the text face; Space Grotesk (`--font-display`, `@fontsource-variable/space-grotesk`) is the display face applied to headings in `base.css`. Neither covers Arabic, so Arabic headings stay in Cairo through the RTL typography rules (§7.13).
- **One script's web fonts per page.** The language switch (`[data-lang-switch]` in the header and footer) names the other language in `--font-system`, and the Arabic rule in `base.css` leaves it out, so English pages never download Cairo and Arabic pages never download Inter. Anything else marked `lang` for the other language brings that language's web font back; check the network panel (`docs/PERFORMANCE.md`).
- **Layout uses CSS logical properties** (`margin-inline-start`, `padding-block`, `inset-inline`, `text-align: start`). Never `left`/`right` for layout — this is what makes RTL work without a second stylesheet.
- Dark mode is a class on `<html>` (`html.dark`), persisted to `localStorage.theme`. `Base.astro` has an inline bootstrap script to avoid a flash of the wrong theme.
- Component-scoped `<style>` blocks inside `.astro` files are the norm; global rules belong in `base.css`.
- **Motion system (2026-12-09, after the research labs and Apple).** One set of tokens (`--ease-out` and friends, `--dur-*`, `--stagger` in `tokens.css`) drives everything:
  - **On load:** headings built with `Words mode="enter"` rise in word by word; other parts marked `data-enter` rise after them (delay with `--enter-delay`).
  - **On scroll:** `data-reveal` fades up once (an IntersectionObserver in `Base.astro` adds `.is-revealed`); children of `data-stagger` follow one another by `--stagger`; `Words mode="reveal"` does the same per word. The Wasl screenshot grows into place and the closing mark unclips (`animation-timeline: view()`), the hero field drifts and the header border settles (`scroll(root)`).
  - **Between pages:** cross-document View Transitions (`@view-transition { navigation: auto }`), a short cross-fade with the header held still.
  - **On hover:** underlines grow from the reading start (`.link-line`, nav links), arrows nudge, rows draw a gold hairline (`.row-sweep`), buttons press to 0.98.
  - **The hero field** (`HeroField.astro`, `src/lib/hero-field.ts`) is the one canvas: a fan of lines in ink with every seventh in gold, drawn in once, then bending away from a mouse or pen pointer and settling back. It animates only while it is moving and in view; it never loops.
  - All of it lives under `prefers-reduced-motion: no-preference` (the field is drawn still), and anything that starts hidden is scoped to `.js`. No animation library, no looping motion.
- **Page titles** use `Page | Saqr Tech` (`| صقر تك` in Arabic). Inner pages get this from `Page.astro`; pass the bare title.
- **Layout system (2026-12-03, reworked 2026-12-09).** One container for header, pages and footer: `--max-width` 80rem plus a fluid `--gutter` (16px to 40px), so the logo, page titles and footer share one edge. `.grid-12` is a 12-column grid at 1024px and up (one column below); `.split-row` puts a heading in columns 1 to 4 and its text in 5 to 12 (company, principles, contact). Long text sits in `.container-prose` (`--max-width-prose` 44rem). Vertical rhythm is `--section-space` between `.section`s, with no automatic hairline. Surfaces: the page surface (hero and page headers), `.band-muted` (the homepage Wasl band, cards, footer) and `.band-ink` (the homepage company band), which re-points the text, border, button and gold-text tokens so components inside it need no dark variants. Buttons are 48px; primary is ink (`--btn-bg`), white in dark mode and on ink; gold is an accent only (labels, focus ring, the mark). Radii are .25, .5 and 1rem. Type scale: body 16px/1.6, `--text-lead` 18 to 22 for the line under a heading, `--text-3xl` 28 to 36, `--text-4xl` page titles 36 to 52, `--text-5xl` homepage display 44 to 80 (Arabic sizes are smaller, under `:lang(ar)`).
- **Interaction rules.** Every control is at least 44px tall (buttons, header controls) and inline links at least 24px; focus is a 2px `--gold-text` outline; cards are one link (the title link stretched over the card), never a second "read more"; breadcrumbs show hierarchy only on detail pages and drop the current page on phones; the page never scrolls sideways at 320px.

### 4.5 Client-side JavaScript inventory (keep it this small)
| Where | What |
|---|---|
| `Base.astro` inline script | Theme toggle click handler; records the language choice in `localStorage.lang`; the scroll-reveal observer for `[data-reveal]` (§4.4) |
| `Nav.astro` inline script | Menu button open/close below 960px, Escape closes and returns focus, closes when the viewport widens. The current link is marked at build time. |
| `HeroField.astro` bundled script (`src/lib/hero-field.ts`, inlined, about 2.7 KB minified) | Draws the homepage line field on a canvas and bends it away from a mouse or pen pointer. `requestAnimationFrame` runs only while lines move; a ResizeObserver redraws on resize, an IntersectionObserver pauses it off screen, a MutationObserver on `<html>` picks up the theme. Without JS the hero is text only. |
| `WaslAssistant.astro` bundled script (`src/lib/assistant/`) | The Wasl guest chat panel, opened by the header's Ask Wasl link. Talks to the Wasl gateway only after the visitor opens the panel; loads Turnstile from `challenges.cloudflare.com` only when a guest session is needed. Without JS the Ask Wasl link goes to Wasl. |

**Invariants:** all of it is progressive enhancement — the site must remain fully readable and navigable with JavaScript disabled. No framework runtime is shipped.

**The `.js` marker.** The inline bootstrap script in `Base.astro` adds `class="js"` to `<html>` before the body renders. Every effect that hides or removes content is scoped to `.js` in CSS, so a visitor without JavaScript sees the page intact. Two rules follow:

- **Never hide content by default.** Scope any hidden initial state to `.js` (the mobile drawer does).
- **Never gate a link or a control on script.** The header's link panel is hidden only under `.js`; without script the links wrap onto a second header row.

The root page (`/`) does not use `Base.astro` and carries its own bootstrap script. The theme toggle is hidden without `.js`.

### 4.6 Content collection schemas (authoritative — `src/content.config.ts`)

| Collection | Required | Optional | Defaults applied when omitted |
|---|---|---|---|
| `research` | `title`, `date`, `lang` | `pdf` (`/path` or `https://`), `category` | `version` → `"1.0"` · `type` → `"report"` · `summary` → `""` · `authors` → `["Saqr Tech Research"]` |
| `products` | `name`, `updated`, `lang` | `repo`, `url` (both `https://`), `credit` (a small line at the foot of the page), `order` | `domain` → `"software"` · `summary` → `""` |
| `news` | `title`, `date`, `lang` | `authors` | `category` → `"Release"` · `summary` → `""` |

Enums in force:
- `products.domain` ∈ `research | software | open-source` (`research` is a programme listed under Research; `software` a product featured on Products; `open-source` a published tool listed under Open source on Products, page at `/products/<slug>/`; labels from `projectLabel`). `status` and `active` were removed on 2026-12-09.
- `research.type` and `news.category` are **free text strings** (not enums).

`authors` accepts a string or an array; it is normalized to an array by a Zod transform.

### 4.7 Metadata, structured data and link previews

**JSON-LD.** `Base.astro` emits one `@graph` containing `Organization` and `WebSite`. Pages pass extra nodes through the `jsonLd` prop, built with the helpers in `src/lib/seo.ts`:

| Page | Node |
|---|---|
| Research report | `ScholarlyArticle` (version, authors, date, publisher) |
| News post | `BlogPosting` (category, date) |
| Product | `SoftwareApplication` (`ProductivityApplication`, updated) |
| Index / legal / principles / company / contact | `WebPage` (+ `ContactPage` on contact) |
| Every sub-page | `BreadcrumbList` |

**Every page must emit a `WebPage` node and a `BreadcrumbList`.** `Page.astro` builds both for every inner page, and `HomePage.astro` for the homepages, so a new page cannot forget them. A node's `@id` must be unique inside the `@graph`: the contact page is one node typed `['WebPage','ContactPage']`, not two. `x-default` is emitted only with an alternate and points at the page's own English URL, matching the sitemap.

**JSON-LD is injected with `jsonLdScript()`** from `src/lib/seo.ts`, not `JSON.stringify` directly. It escapes `<` and `>` so a value containing `</script>` cannot terminate the script block.

**The sitemap excludes the root page.** `/` is a `noindex` language-detect stub that canonicalises to `/en/`, so listing it tells crawlers to index a redirect. `astro.config.mjs` uses a `serialize()` function that drops it and derives the `en`/`ar`/`x-default` alternates explicitly — Astro's built-in `i18n` mapping resolves the root path to the default locale and emitted `en=/`, which pointed the "English" alternate at the stub.

**Open Graph.** `Base.astro` derives the card path from the canonical URL — no page declares it:

```
/en/research/sidra-cgs-report/  ->  /en/og/research/sidra-cgs-report.png
```

The derivation and `src/lib/og.ts` **must stay in step**. The derivation is `ogImageUrl()` in `src/lib/seo.ts`. Adding a route means adding a card in `src/lib/og.ts`; forgetting it leaves the page pointing at a PNG that was never generated.

**Translation-aware `hreflang`.** `alternateUrl` is optional on `Base.astro` and `Article.astro`. The `[slug]` pages call `hasTranslation()` and only advertise an alternate when the counterpart file exists. Omit it rather than pointing at a 404.

**`og:type`** is `article` only when the page passes `articleMeta` (published time, authors). `Article.astro` forwards that prop to `Base.astro`.

**The root page carries its own metadata.** `src/pages/index.astro` (`/`) does not use `Base.astro`, so it builds its own `<head>` and JSON-LD from the constants and `siteNodes()` in `src/lib/seo.ts`. Social scrapers do not run the language-detect script, so a shared bare domain needs complete tags. It canonicalises to `/en/` and is left out of the sitemap; it is not `noindex` (noindex plus canonical conflict). The 404 renders through `Base.astro` with `noindex`.

### 4.8 Brand identity & assets

**The identity standard is `brand/SAQR/Institutional identity — working standard 02.svg`.** It is the authority for palette, mark rules and icon construction. `brand/SAQR/` is **never served and never imported** — only the extracted standalone files in `public/brand/` are.

**Palette.** The site uses the standard's four colours and nothing else:

| Token | Value | Standard name |
|---|---|---|
| `--gold` | `#DAA842` | signal gold |
| `--text` / `--bg` (dark) | `#14171D` | deep ink |
| `--bg` (light) / `--text` (dark) | `#FFFFFF` | warm white |
| `--text-muted` (light) | `#535B68` | slate |

Everything else in `tokens.css` is a **derived** tone (`--gold-deep`, `--gold-text`, the `--fill-*` ramp, dark surfaces). Do not introduce a hue that is not in the standard.

**`--gold-text` exists because gold is unreadable as text.** `#DAA842` is ~2.1:1 on white; `--gold-text` (`#8A6420`) is 5.4:1 on white and 8:1 on ink. Gold is for **graphics, rules, borders and button fills** — never for body text on a light surface.

**Contrast contract — every text tier clears WCAG AA (4.5:1).** Measured against the lightest dark surface (`--bg-muted`):

| Token | Light | Dark | Use |
|---|---|---|---|
| `--text` | 17.95:1 | 17.95:1 | body |
| `--text-muted` | 6.28:1 | 8.32:1 | secondary text |
| `--text-faint` | 4.99:1 | 5.56:1 | dates, meta lines, legal links |
| `--gold-text` | 5.07:1 | 8.26:1 | gold used as text, focus ring |
| `--on-gold` | 8.26:1 | — | text on a gold button |

**Never use `--gold-deep` (`#C0902F`, 2.89:1) as a text colour** — it is for gold *surfaces* only, such as the `.btn-primary:hover` fill. Every gold hover state that changes text colour uses `--gold-text`. The focus ring is `--gold-text`, not `--gold`, because a focus indicator needs 3:1 and gold on white is 2.17:1.

**Icon construction rules** (apply to any new icon and to the extracted set): 24×24 artboard, `stroke-width="1.75"`, **square** line caps, miter joins, no fills, `currentColor`. `stroke-linejoin="square"` is **invalid** — "square" is a line-*cap* value; Astro's `SVGAttributes` type rejects it for joins.

**Every icon on the site comes from the brand set.** There is not a single hand-written `<svg>` in `src/` outside `BrandIcon.astro` itself. Icons are rendered with:

```astro
<BrandIcon name="arrow-right" size={16} class="product-arrow" />
```

`BrandIcon.astro` reads `src/assets/icons/<name>.svg` at build time and inlines the body, so the artwork cannot drift from the set and the build fails loudly on a typo'd name. The set uses `stroke="currentColor"`, so icons inherit their context's text colour in both themes — which is why they are inlined rather than loaded through `<img>`. Icons are decorative by default (`aria-hidden`); pass `label` only when the icon is the only content of a control.

The set is the full Saqr Icons outline set (2,055 files, Lucide names, CC BY 4.0), synced on 2026-12-01 from `SaqrCorp/icons.saqrtech.github.io`. It replaced the 72-icon board extraction; `sun` and `moon` are part of the upstream set now. To update it, re-sync from upstream (`docs/ICON-LICENSES.md`).

**Mark rules.** App icon = ink field + gold mark with a 20% inset. The nav and footer use the **lockup** — falcon mark plus the SAQR TECH wordmark — from `brand/SAQR/Frame 9.svg`; the wordmark is the logotype from that file, not a web font. Gold is reserved for brand graphic moments — app icon, favicon, OG card.

**The lockup.** `public/brand/lockup.svg` and `public/brand/lockup-reversed.svg` are generated from the supplied `Frame 9.svg`:

- The **mark** is vector — five gold paths, unchanged from the source.
- The **"SAQR" logotype is a raster** in the source file (a 1028 × 203 PNG embedded in the SVG). It is recoloured through an SVG `<mask>`: the raster supplies the alpha, a `<rect>` supplies the colour. That is how one source file yields an ink wordmark and a white wordmark with no image processing.
- **The committed raster is recompressed** (2026-12-10): only its alpha is read, so it is stored as a 24-entry palette PNG with black entries and the original alpha, run through oxipng (12.9 KB to 5.1 KB; each lockup file 21.2 KB to 10.9 KB). Chromium and resvg render both lockups pixel-identical to the previous files. `scripts/build-lockup.mjs` writes the source raster unchanged, so after regenerating, recompress it again the same way.
- The **"TECH" wordmark is vector** — two black paths, recoloured with the same `fill`.

**`mask-type` must be `alpha`, set in both forms.** The mask element carries `mask-type="alpha"` **and** `style="mask-type: alpha"`. The default is `luminance`, and the logotype raster is near-black — under a luminance mask the wordmark is almost invisible. Chrome reads the inline style; **resvg reads the XML attribute**, and resvg is what rasterises the lockup for the Open Graph cards. Dropping either form breaks one of the two renderers.

**The wordmark is a brand mark, not text.** It does not change with the page language: the same lockup appears on the English and the Arabic pages, and on the OG cards. Never typeset "SAQR TECH" as a substitute for the lockup.

**Sizes.** The lockup's own aspect ratio is 846 × 333, so every box matches the artwork exactly: nav 100 × 39 (84 × 33 under 640px), footer 120 × 47, OG card 210 × 83.

**Regenerating the lockup.** Run `node scripts/build-lockup.mjs <path-to-Frame 9.svg>`. The source path is **required and never defaulted**: `brand/SAQR/` holds the brand team's own exports, which are not always the same revision as the frame the site was built from, and running the script against the wrong revision would silently overwrite the committed lockup with a different arrangement. The script extracts the gold mark paths, the largest raster placement (the "SAQR" logotype) and the remaining vector paths (the "TECH" outlines), drops any smaller raster placement (the "TM" print marker), computes a tight bounding box and writes both colourways. It fails loudly if the mark, the wordmark or the logotype is missing.

**Re-issuing the brand.** Run `node scripts/extract-brand-mark.mjs` from the repo root; it overwrites the mark and app-icon files deterministically. Do **not** run `scripts/extract-brand-icons.mjs`: it belongs to the retired 72-icon board and would overwrite 72 files of the current set with the old artwork (§7.18).

---

## 5. Invariants — do / don't

**Do**
- Add content in **both** `en/` and `ar/` under the same slug; set `lang` to match the folder.
- Use existing i18n keys before adding new ones. New UI strings go in `src/i18n/en.ts` **and** `src/i18n/ar.ts`.
- Put queries in `src/lib/content.ts`, presentation in `src/components/`.
- Use design tokens for every visual value; use logical CSS properties for layout.
- Run `pnpm lint && pnpm check && pnpm build` before reporting done, and state the results.
- Match the voice in `brand/SAQR_TECH.md` §6: plain and declarative, with dates and versions in the metadata of reports and releases (never as a sentence in copy); **never** "first / only / revolutionary / world-class / next-generation / game-changing"; never lead with nationality; never define the company by what it is *not*; no claim without a shipped or published artifact (the "proof rule").
- Write for the visitor. Never state an internal rule as copy: no line about languages or how we treat them (owner, 2026-12-12), not 'dated and versioned', not the proof rule, not 'honest' or 'calm' as claims, not version-label or clearance rules. Show the thing instead.
- Every page needs its own `<title>`, description, canonical, OG tags, and `hreflang` for EN/AR.
- Measure the site against fast international company sites, such as the ones `brand/WEBSITE_TONE.md` reads (openai.com, anthropic.com, deepmind.google, apple.com, microsoft.com/about), with the same tools on the same pages: Lighthouse in every category and page weight without fonts. The budgets are `brand/ENGINEERING.md` §5: Lighthouse 95 or more, under about 150 KB, no layout shift. Record each number with its method and date; no number is recorded yet. A regression past a budget blocks the change. Owner rule, 2026-12-10: `SAQR_AGENT_INSTRUCTIONS.md` §1.6 in SaqrCorp/Wasl. Copy never names those sites.

**Don't**
- Don't add a dependency without a one-line reason in `docs/DEPENDENCIES.md`.
- Don't hard-code user-facing strings in components or pages.
- Don't hand-write an `<svg>` in a page or component — use `BrandIcon` (§4.8).
- Don't add `any`, `@ts-ignore`, inline styles, `!important`, `left`/`right` layout properties, or magic color/spacing values.
- Don't swallow errors (`catch {}`) or fake data to make something render — fail loudly at build time.
- Don't invent content, headlines, stats, testimonials, CTAs, or features. Fill `[CONFIRM]` items only with a founder decision, never a guess.
- Don't commit `.astro/`, `dist/`, or `node_modules/`.
- Don't add folders to the tree without a reason (`brand/ENGINEERING.md` §3).

---

## 6. Quick lookup — "where does X live?"

| I want to… | Go to |
|---|---|
| Add a product / report / post | `src/content/<collection>/<lang>/<slug>.md` (+ schema table in §4.6) |
| Change what frontmatter is allowed | `src/content.config.ts` |
| Change how content is queried/sorted | `src/lib/content.ts` |
| Add or change a UI string | `src/i18n/en.ts` + `src/i18n/ar.ts` |
| Add a page | `src/pages/<en|ar>/...` (**mirror it in both trees**) |
| Change page `<head>` / SEO / JSON-LD | `src/layouts/Base.astro` |
| Style a Markdown article body | `src/styles/prose.css` |
| Change colors / spacing / type scale | `src/styles/tokens.css` |
| Change global layout / buttons / grid / split rows | `src/styles/base.css` |
| Change header behaviour / mobile menu | `src/components/Nav.astro` |
| Change the inner page header (breadcrumbs, H1, lead, facts) | `src/layouts/Page.astro` |
| Change the homepage | `src/components/HomePage.astro` (copy in `src/i18n/{en,ar}.ts`) |
| Change the company or principles copy | `COPY[lang]` in `src/components/CompanyPage.astro` / `src/components/PrinciplesPage.astro` |
| Change research / news rows | `src/components/EntryRow.astro` (the row components only map fields) |
| Change the Wasl assistant | `src/components/WaslAssistant.astro` (markup, styles), `src/lib/assistant/` (behaviour), `assistant_*` strings in `src/i18n/{en,ar}.ts`; the Wasl address in `src/lib/wasl.ts` |
| Add a dependency | `package.json` + a row in `docs/DEPENDENCIES.md` |
| Change the domain | `astro.config.mjs` (`site:`) **and** `public/robots.txt` — then grep the old domain across `src/` and `public/` |
| Change the hosting | `docs/DEPLOYMENT.md` (runbook) + `site:` in `astro.config.mjs` + `public/robots.txt` (§7.11) |
| Change brand claims / voice | `brand/SAQR_TECH.md` (**not** served publicly — do not copy it into `public/`) |
| Change the brand palette / mark / icon set | `brand/SAQR/*.svg` → re-run `scripts/extract-brand-*.mjs` → commit `public/brand/` (§4.8) |
| Rebuild the SAQR TECH lockup | `node scripts/build-lockup.mjs <path-to-Frame 9.svg>` (§4.8) |
| Change an icon's stroke rules | Upstream `SaqrCorp/icons.saqrtech.github.io`, then re-sync `src/assets/icons/` (§4.8) |
| Put an icon on a page | `src/components/BrandIcon.astro` — never a hand-written `<svg>` (§4.8) |
| Add a structured-data node type | `src/lib/seo.ts` (builders) → pass it via the `jsonLd` prop |
| Change the OG card design | `src/lib/og.ts` → rebuild; cards are generated at build time, not hand-drawn |
| Add a route that needs a link preview | the card list in `src/lib/og.ts` |
| Change what a search engine sees | `src/lib/seo.ts` + the `jsonLd` / `articleMeta` props on the page |

---

## 7. Known drift, gotchas & open questions

*Verified against the working tree. Fix when you touch the area; update this section when you fix one.*

### 7.1 Docs describe a system that no longer matches the code
- **Resolved 2026-12-03:** `brand/ENGINEERING.md` (schema path, free-text `type`/`category`, math and Pagefind marked not implemented, `DESIGN.md` references, hosting, file tree) and `brand/WEBSITE_CONTENT.md` §6 (stack) now describe the code. Math (KaTeX), Pagefind and a CI link check remain unimplemented plans.
- `brand/ENGINEERING.md` §2 forbids animation libraries and §5 caps files at ~200 lines → `lenis` was removed on 2026-12-03, but several files (`Nav.astro`, `og.ts`, `404.astro`, the homepages) exceed the cap. These are rule violations, not doc drift.
- `brand/WEBSITE_CONTENT.md` §2 lists `/company/contact` → **now implemented** (`src/pages/{en,ar}/company/contact.astro`).
- `brand/WEBSITE_CONTENT.md` §3.2 defines four domains including **Systems** → the site dropped the four-area structure on 2026-12-09; the schema allows only `research` and `software`. Treat that section as superseded.
- `brand/SAQR_TECH.md` §4 lists Formatix (Live) and OrinOS → **neither has a content file**. The site's project set is only the 3 files listed in §3.3.

### 7.2 `docs/DEPENDENCIES.md` — resolved
It was out of sync with `package.json` (missing `@fontsource/cairo`, stale TypeScript version, `@astrojs/check` unlisted). **It is now accurate**, including the `satori` + `@resvg/resvg-js` entries for the OG pipeline and the `@fontsource-variable/space-grotesk` display face. Keep it accurate: every dependency in `package.json` needs a row, and every row needs a version that matches.

### 7.3 `README.md` — resolved
It was rewritten on 2026-11-28 for the public open-source audience (§3.1) and brought in step with the live host and the 2,055-icon set on 2026-12-03: prerequisites (Node ≥ 22.13, pnpm 11.25.0), file structure, icons, the OG/JSON-LD pipeline, Cloudflare Workers deployment, contributing rules and the licence status. Keep it in step when prerequisites or deployment change.

### 7.4 Dead code — resolved
`src/lib/dates.ts`, `src/components/ThemeToggle.astro`, `src/components/LanguageSwitch.astro` and `src/components/ProductNavInlet.astro` were deleted on 2026-11-28. `src/layouts/SubWebsite.astro` and `src/components/NavControlCapsule.astro` were deleted on 2026-12-03: the sub-site shell was unused and broken (`Base` has no `nav` slot, so it rendered a second header inside `<main>`). Rebuild a sub-site shell on `Page.astro` when one is needed. The rule stands: verify with a grep before deleting anything.

### 7.5 Behavioural gotchas to preserve
- **Footer project links come from the collection** (§7.14): a new product or programme appears in the footer automatically, in `order`.
- **The products index features only `domain: software` entries (Wasl, Nour) and lists `domain: open-source` ones (Saqr Icons, SShield) under Open source; programmes (`domain: research`) appear on the research index and the homepage.** A new product needs no code change, and shows a screenshot once its images and alt text are added to `SHOTS` in `ProductShot.astro`.
- **Alternate URLs are translation-aware.** The `[slug]` pages call `hasTranslation()` and omit `alternateUrl` when the counterpart is missing, so no `hreflang` points at a 404.
- **`Base.astro` honours `prefers-color-scheme`** when no theme is stored, matching `404.astro`. The theme choice (`localStorage.theme`) and the language choice (`localStorage.lang`) are both disclosed in the privacy policy.
- **The skip-link text comes from `t.nav_skip`**, not a hardcoded string.
- **`src/content.config.ts` defaults `lang` to `"en"`.** A content file placed in the wrong folder (or missing `lang`) renders under the wrong locale tree.
- The **site URL** is declared once, in `astro.config.mjs` (`site:`). `src/lib/seo.ts` exposes it as `SITE_URL` (read from `import.meta.env.SITE`); pages import it and build `canonicalUrl` / `alternateUrl` / `og:url` from it. **Do not re-type the domain** — a literal host origin in a page is a bug. Icon `<link>` tags are the exception: they use site-relative paths (`/favicon.svg`) because they are same-origin assets and must resolve on any host, not just production.

### 7.6 Open questions for the founder
`brand/SAQR_TECH.md` §8 and `brand/WEBSITE_CONTENT.md` §7 list unresolved decisions (hero headline, product statuses, governance wording, contact email, 2+ cleared research reports, native Arabic for all `[AR]` slots). Items marked `[CONFIRM]` must not be filled with guesses.

### 7.7 Astro's i18n root redirect silently replaces `/` (fixed 2026-11-14 — preserve the fix)
With `i18n.routing.prefixDefaultLocale: true` and the default `redirectToDefaultLocale: true`, Astro's i18n middleware claims the root path and **overwrites `src/pages/index.astro`**. The built `dist/index.html` became Astro's own stub:

```html
<title>Redirecting to: /en/</title><meta http-equiv="refresh" content="2;url=/en/">
```

Consequences before the fix: the browser-language detection never ran, Arabic-locale visitors were always sent to `/en/`, the `<noscript>` bilingual picker never appeared, and `src/pages/index.astro` was dead code.

**The fix:** `routing.redirectToDefaultLocale: false` in `astro.config.mjs`. This switches Astro's strategy from `pathname-prefix-always` to `pathname-prefix-always-no-redirect` (see `astro/dist/i18n/utils.js` → `toRoutingStrategy`), so `/` renders `src/pages/index.astro` again.

Verified after the fix: `dist/index.html` contains the `navigator.language` detection script and the `<noscript>` picker; `/products/` still correctly 404s; `dist/` still contains only `en/` and `ar/` route trees. **Do not delete `redirectToDefaultLocale: false`** — doing so silently re-breaks the root route.

### 7.8 `pnpm lint` is clean
The 9 pre-existing Biome errors (formatter drift, import order, a `new RegExp` template literal) were cleared on 2026-11-14 with `pnpm lint:fix`. `pnpm lint`, `pnpm check` and `pnpm build` all pass. `.github/workflows/ci.yml` enforces this on every push. Biome does not lint `.astro` files, so their inline scripts are unchecked.

### 7.9 The i18n middleware 404s every non-locale path
Astro's `notFound()` handler (`astro/dist/i18n/index.js`) returns a 404 Response for any pathname that does not begin with a locale prefix. This is why the OG cards live at `/en/og/**` and `/ar/og/**` rather than a shared `/og/**` root: a shared root would never be served.

**Consequence:** any new route must sit under `en/` or `ar/`. There is no `/assets/`-style top-level route tree on this site.

### 7.10 The brand docs are no longer publicly served
Until 2026-11-14, `public/brand/*.md` held byte-identical copies of `brand/SAQR_TECH.md`, `brand/ENGINEERING.md` and `brand/WEBSITE_CONTENT.md`, and `public/robots.txt` allowed everything — so the internal brand and engineering docs were downloadable at `/brand/*.md`. Those copies are **deleted**. `brand/*.md` is now the single source and is not in the served tree. Do not re-add them.

### 7.11 Hosting: GitHub Pages abandoned, Cloudflare Workers Builds is live (decision 2026-11-28)

GitHub Pages never served this site and cannot: the repository is private, and the free plan serves Pages from public repositories only — `https://saqrcorp.github.io/` returned GitHub's *"There isn't a GitHub Pages site here"* placeholder (verified 2026-11-21). On 2026-11-28 the founder decided to cancel GitHub Pages publishing, open-source the repository, and host the site on **Cloudflare** — which `brand/ENGINEERING.md` §2 already named as the hosting choice. The Cloudflare project (`saqrtech`) was created as a **Workers Build**: the Git integration runs `pnpm build` then `npx wrangler deploy`, which uploads `dist/` as static assets served from the Worker.

**Workers Builds, not Pages.** The project was created through the newer unified "Workers & Pages" flow, so the deploy command is `npx wrangler deploy`, not the legacy Pages Git integration. Without a committed `wrangler.jsonc`, Wrangler auto-detects Astro and tries to run `astro add cloudflare` — which installs the `@astrojs/cloudflare` adapter, pulls in `workerd`, and fails under pnpm's supply-chain policy (`ERR_PNPM_IGNORED_BUILDS`). A pure static site does not need the adapter: the build already produces a complete `dist/`. The committed `wrangler.jsonc` tells Wrangler to serve `dist/` as static assets and skips framework auto-detection. **Do not delete `wrangler.jsonc` or add the Cloudflare adapter.**

Done in the repo:
- `site:` in `astro.config.mjs` and `public/robots.txt` point at the live host `https://saqrtech.sqr.workers.dev` (set 2026-12-02). Update both files together if a custom domain is added (§3.6).
- `.node-version` pins Node 22 for hosts that read it (Cloudflare's build system does): pnpm 11 needs Node ≥ 22.13 (`node:sqlite`).
- `wrangler.jsonc` at the repo root configures `npx wrangler deploy` to serve `dist/` as static assets — no Astro adapter, no `main` entry, no server runtime.
- `pnpm-workspace.yaml` `allowBuilds` includes `workerd: true` so `wrangler`'s transitive dependency installs cleanly in the Cloudflare build environment.
- `docs/DEPLOYMENT.md` is the runbook: project settings, build/deploy commands, environment variables, `wrangler.jsonc` explanation, custom domains.
- `README.md` documents the deployment for the public audience; `LICENSE` (MIT) was added so the repository can be open-sourced (§7.17).

Still pending (browser actions, not repo actions):
1. ~~Confirm the Cloudflare build settings~~: **done**, the site serves at `https://saqrtech.sqr.workers.dev`.
2. ~~Copy the real deployment URL into `site:`~~: **done 2026-12-02.**
3. ~~Replace `.github/workflows/ci.yml` with the gate-only workflow~~ — **done 2026-11-28.** The obsolete GitHub Pages `upload-pages-artifact` and `deploy` jobs were removed (they had hit the GitHub Actions artifact storage quota, failing every `main` push with `Failed to CreateArtifact: Artifact storage quota has been hit`). CI is now quality-gate only.
4. Open-source: make the repository public (§7.17).

**Never make same-origin asset references absolute.** Absolute URLs (canonical, hreflang, `og:image`, JSON-LD, sitemap) point at the production host even on a preview or a future domain. The icon `<link>` tags are site-relative for exactly this reason — an absolute favicon URL would point at the production host and break the tab icon on a preview, a staging host, or any future domain.

**If a custom domain is added later:** add it in the Cloudflare dashboard (Workers & Pages → `saqrtech` → Settings → Domains & Routes), then set `site:` in `astro.config.mjs` to the new origin — nothing else needs editing, `SITE_URL` propagates. Do not add a `base` — the site is served from the domain root.

### 7.13 The Cairo package ships weight 400 only by default

`import '@fontsource/cairo'` loads **weight 400** for every subset. `base.css` forces `font-weight: 700` on Arabic headings, so the 700 face has to be imported explicitly or the browser synthesises a faux bold that does not match the Cairo Bold used on the OG cards. `Base.astro` imports both `@fontsource/cairo` and `@fontsource/cairo/700.css`. Import a weight explicitly whenever a new weight is used — this applies to static `@fontsource` packages; the variable packages (Inter, Space Grotesk) ship every weight from one import.

### 7.14 The footer product list is read from the collection

`Footer.astro` queries `getProducts(lang)` and `getProgrammes(lang)` instead of hard-coding a link list. A hard-coded list printed the English product names on the Arabic pages, where the content calls Wasl "وصل". The queries sort by the `order` frontmatter field, so the column order is defined by the content, not by the component.

### 7.15 The legacy raster brand assets are gone from `public/`
`public/brand/{icon,icon-black,icon-white}.png`, `public/brand/logo{,-black,-white}.jpg` and `public/brand/Banner.jpg` were deleted on 2026-11-14 and replaced by the SVG mark set and the generated OG cards (§3.6, §4.8). A grep for those filenames under `public/` will find nothing — that is correct, not a regression. In particular there is **no default OpenGraph image** any more; `Base.astro` derives a per-page card path and `src/lib/og.ts` renders it.

**The originals are still tracked in `brand/`.** `brand/{Banner.jpg,icon.png,icon-black.png,icon-white.png,logo.jpg,logo-black.jpg,logo-white.jpg}` remain in version control as the source of truth for the extracted mark. They are not served, but **they become downloadable as soon as the repository is made public** (§7.11, §7.17) — about 1.2 MB of superseded raster brand files. Untracking them is a one-line `git rm --cached` plus a `.gitignore` entry, but it needs a decision because it changes what the brand deliverable contains.

### 7.16 The brand was renamed to Saqr Tech — two open items

The company was rebranded from "Saqr Corp" to **"Saqr Tech"** on 2026-11-24. The rename covers the English name, the Arabic name, the legal entity name, the JSON-LD `legalName`, the footer copyright, the OG card kicker, the content frontmatter, and the internal docs (`brand/SAQR_CORP.md` was renamed to `brand/SAQR_TECH.md`).

Two things are **not** settled and are assumptions, not facts:

1. **The Arabic name is `صقر تك`** ("Saqr Tech"), chosen because "تك" is the standard transliteration of "Tech". If the founder prefers `صقر تيك`, or prefers the Latin "Saqr Tech" to stand on the Arabic pages, the change is confined to `src/i18n/ar.ts` (`site_name` plus every prose string that names the company) and `src/lib/seo.ts` (`SITE_NAME_AR`).
2. **The legal entity name was renamed too** — "Saqr Tech for Software and Technology Development" in `src/lib/seo.ts` (`legalName`) and in both footers. If the registered entity is still "Saqr Corp …", those two places must be reverted.

Both are one-line-per-site changes, but they are **not** verifiable from the repository. Confirm them with the founder before the site goes live.

### 7.17 Open-sourcing the repository — checklist

The founder decided on 2026-11-28 to open-source the repository. Remaining decisions and steps:

1. **Repository visibility.** *Settings → General → Danger Zone → Change visibility → Public.* Until then `https://github.com/SaqrCorp/saqrcorp.github.io` 404s for unauthenticated visitors.
2. **Licence.** `LICENSE` was added as **MIT** with the holder "Saqr Tech for Software and Technology Development" (the JSON-LD `legalName`, §7.16 item 2). Swap it before going public if a different licence is wanted — changing a licence after publication requires consent from every contributor who has received the code.
3. **The superseded raster brand files** (§7.15) become downloadable the moment the repository is public — about 1.2 MB of `brand/*.jpg`/`*.png` originals. Untracking them is a one-line `git rm --cached` plus a `.gitignore` entry, but it changes what the brand deliverable contains. Founder decision.
4. **`brand/*.md` go public too.** `SAQR_TECH.md`, `WEBSITE_CONTENT.md` and `ENGINEERING.md` are repo documentation, not served by the site (§7.10), but a public repository publishes them. They contain `[CONFIRM]` items and internal positioning — acceptable for open source, but the founder should skim them before flipping visibility.
5. **The institutional audit goes public too.** `brand/audit/2026-12/` names the founder's accounts, unregistered-entity wording, terms conflicts and internal costs. Move it out of the repository, or decide to publish it, before flipping visibility.

### 7.18 The icon set lives in `src/assets/icons/` (resolved 2026-12-03)

The 2,055-file Saqr Icons set used to sit in `public/brand/icons/`, so every file was copied into `dist/` and deployed while the site used about ten. It now lives in `src/assets/icons/`, read only by `BrandIcon` at build time, and nothing under it is served. Do not move it back into `public/`. The old 72-board `scripts/extract-brand-icons.mjs` was deleted at the same time.

### 7.19 Arabic mirrors the layout (changed 2026-12-03)

Two 2026-11-30 changes forced `direction: ltr` on the header pill and the footer grid so Arabic pages kept the English order. That breaks the RTL convention every bilingual site follows (the logo and the reading start sit on the right in Arabic) and was dropped when the header and footer were rebuilt. The whole page now mirrors; only code blocks stay LTR (`prose.css`). Do not reintroduce the lock.

### 7.20 Site copy follows the presence voice (founder, 2026-12-12)

The public copy is written in the presence voice of `brand/SAQR_TECH.md` §6 (founder, 2026-12-12): i18n strings (hero, section leads, area lines, descriptions, 404), `SITE_DESCRIPTION(_AR)`, the product and programme pages and the news post, and the principles and company copy in `PrinciplesPage.astro` and `CompanyPage.astro`. Headlines are two to six words, lines are short and settled, and each language is written from the idea, not from the other. Hero: "See further." / «نرى أبعد.». Each name's meaning is used once: Nour's summary ("Search in a new light." / «ابحث على نور.»), Wasl's summary (the brand table's "Ask anything. Wasl connects the dots." / «اسأل، يَصِلك الجواب.»), Sidra on the CGS page. No first, only or national claim anywhere; the proof rule (§5) still binds every line, so facts, numbers, dates and links are unchanged. It no longer follows the `WEBSITE_CONTENT.md` verbatim rule. Left plain on purpose: the research report (`sidra-cgs-report`, reports stay plain and its body is held by §7.23), the legal pages, the assistant's UI and error strings, and the unrendered announcement. Awaiting the founder: a native read of the new Arabic [CONFIRM].

### 7.21 Audit items left open (2026-12-04)

- The EN/AR page pairs `research/[slug]`, `products/[slug]` and `legal/*` are still copy-paste mirrors. Share them the way the home, company, principles, products, research, news and contact pages share theirs.
- ~~`ProductRow.astro` and `ResearchCard.astro` are ~95% identical~~: resolved 2026-12-06, all three rows render through `EntryRow.astro`.
- `.github/workflows/ci.yml` runs on a private Blacksmith label; once the repo is public, fork PRs will not get a runner. Revisit when §7.17 lands.
- `npx wrangler deploy` runs an unpinned Wrangler. (The `$schema` line that pointed at an uninstalled `node_modules` path was removed 2026-12-09.)
- Fonts ship Cyrillic, Greek and Vietnamese subsets plus Cairo `.woff` fallbacks; `unicode-range` keeps them from downloading. Cairo is preloaded on Arabic pages; Inter and Space Grotesk are not preloaded (English pages measured CLS 0 without it).
- The 9 KB stylesheet is render-blocking (Lighthouse estimates about 0.2 s on mobile). Every page scores 98 or more without inlining it, so it is left external and cacheable (`docs/PERFORMANCE.md`).
- ~~`public/brand/{mark-ink,mark-reversed,icon,icon-dark}.svg` unused; no `favicon.ico`~~: resolved 2026-12-09, the four files and their extractor outputs are gone and `public/favicon.ico` exists.

### 7.22 The Wasl assistant depends on the Wasl gateway (2026-12-06, checked 2026-12-09)

- **CORS prerequisite.** The live gateway at `wasl.sqr.workers.dev` must list `https://saqrtech.sqr.workers.dev` in `allowedOrigins` of its `WASL_CONFIG`, or every request from the panel fails and it shows "Could not reach Wasl" (`docs/DEPLOYMENT.md`, "The Wasl assistant"). Since 2026-12-09 it does, for `GET /api/guest` and the preflights of `/api/guest/session` and `/api/chat`; the Turnstile widget lists the host too. Localhost is not in the live list. A custom domain needs its own entry.
- **Turnstile blocks automation.** In Playwright or the computer tools the panel opens, shows the allowance and renders the check, but the check fails ("The browser check did not pass"). A full answer can only be tested by a person on the live site.
- **Shared allowance.** Guests here and in the Wasl app share Wasl's guest counters per address (3 messages a day on the live service). The panel reads the count from `/api/guest` and shows the spent state from `guest_limit`.
- **Where it opens.** The floating corner launcher was removed on 2026-12-09: it covered page content. The header's Ask Wasl link is the launcher, and the panel opens under the header at the inline end.
- **What the panel may promise.** Guests get no web search, link reading, sandbox, memory or personalization on the gateway, so the assistant does not know this website's content; its intro says so. The panel copy names no model and promises no beta model; the model list is on the Wasl product pages.
- **Strings.** The client reads every `assistant_*` key from `data-strings`; add a key to both catalogues and it reaches the script. Plural keys `assistant_left_{zero,one,two,few,many,other}` follow `Intl.PluralRules`.
- **Legal pages.** `/legal/privacy/` and `/legal/terms/` describe the assistant (what is sent, Turnstile, `sessionStorage`); change them with any change to what the panel sends or stores. Wasl's own terms and privacy policy are in legal review (`ServerInfo.legal` false; `/terms` and `/privacy` redirect to its home), so this site's pages cover the assistant until they open. Link to Wasl's texts again only once those paths serve them.

### 7.23 Growth-plan content awaiting the founder (2026-12-09)

- **No plans on the site (2026-12-09, company-site rewrite).** The company page's dated plan list (founder decision 17) was removed: the site shows only what exists today. The targets stay in `brand/GROWTH_PLAN.md` §11. Republishing them needs a new founder decision.
- **No Plus price yet; waitlist allowed but not built.** Wasl Plus will first include more daily messages and larger files at EGP 199 a month (`brand/GROWTH_PLAN.md` §10.2, decision 16), but no page names a price, its contents or a plan on sale. Add them only when Wasl's payments open (`/api/pricing`). The owner lifted the waitlist ban on 2026-12-13 (`GROWTH_PLAN.md` §13 row 23); no waitlist exists yet, and its purpose, placement and timing are open (`brand/marketing/PLAN.md` §4 Q6).
- **Founder note.** A signed note from the founder on the company page and the name used on signed posts (decision 15) are [CONFIRM]; no copy has been written. News posts carry no `authors` until then.
- **Values document and company registration.** No page publishes or mentions the values document or the One Person Company registration until each is final (founder decision 18, 2026-12-09). The principles page has no Governance section.
- **The report body.** `sidra-cgs-report` keeps its URL, its published title and its body, which still says "the architecture studied in the Sidra project". Its revision note, Evaluation section and PDF line were removed on 2026-12-09. [CONFIRM] a revision that leads with CGS.
- **Native Arabic read.** The 2026-12-09 company-site rewrite (all new i18n strings, `wasl.md`, `cgs.md`, `twlm.md`, the news post, the company and principles copy, `SITE_DESCRIPTION_AR`) needs a native read. [CONFIRM]
- **Model list.** The Wasl pages list GPT-OSS 120B and 20B and Llama 4 Scout for images. The live `/api/models` still lists offline notebook beta models; re-check both together.
- **Screenshots.** `src/assets/products/wasl-{en,ar}.webp` are the live Wasl home screen, signed out, light mode, on 2026-12-09, with the beta note dismissed. `nour-*`, `saqr-icons-*` and `sshield-*` are those sites' home pages on 2026-12-12 (Nour at `?hl=`, SShield at `/ar/`, Saqr Icons with `localStorage.lang`). Re-capture at 1280 x 800, device scale 2, light mode, when a home screen changes; Nour's picture and weather change daily, so its capture shows one day.

---

## 8. Update protocol (mandatory)

**You must update this file in the same commit as your change.** The point of this file is that the next agent does not have to re-read the tree or replay git history. If you change the code and leave `AGENTS.md` stale, you have destroyed that value.

### 8.1 What to update, by change type

| Your change | Required edits to `AGENTS.md` |
|---|---|
| **Added a new file** | Add a row to the matching table in §3 (Root / Documentation / content layer / code layer / routes / public assets). One line: purpose + the contract that matters. |
| **Changed what an existing file does** | Update that file's row in §3 (rewrite the "Key notes" cell). Do not add a second row. |
| **Added or renamed a route** | Update the route table in §3.5 — and remember the EN/AR mirror. |
| **Added a content-collection field or enum** | Update the schema table in §4.6 and the frontmatter list in §3.3. |
| **Added a dependency** | Update `docs/DEPENDENCIES.md` (that file is authoritative for reasons), then reflect the new capability in §3 or §4 if it changed how the site works. |
| **Added or changed a UI string** | Update §4.3 only if the *policy* changed (e.g. a new locale). Listing every key is not required — the code is the source of truth for values. |
| **Changed the build pipeline, i18n model, or styling system** | Update §4 (the corresponding subsection). This is the part agents cannot rediscover cheaply. |
| **Discovered a new gotcha, dead file, or doc drift** | Add a bullet to §7 with the file path and a one-line symptom. |
| **Fixed something listed in §7** | Remove or update that §7 bullet — do not leave stale drift claims behind. |
| **Added a "where does X live?" row** | Only if the task revealed a non-obvious location. |
| **Structural change** (new folder, new collection, new locale) | Update §3 **and** §4, and note it in §8.3. |

### 8.2 Changelog format

Append one row to the table in §8.3. Keep it to a single line — it is an index, not a log.

```
| YYYY-MM-DD | <agent or handle> | <scope: content \| ui \| i18n \| build \| docs \| infra> | <one imperative line: what changed and why> | <paths touched> |
```

Rules:
- One line per logical change. Group related file edits into one row.
- Imperative and specific: "Add `systems` domain section to products index" — not "various updates".
- List the paths you touched so a reader can jump straight there.
- Do not paste code, diffs, or long explanations into the log. If a change needs explanation, it belongs in §3/§4/§7 prose.

### 8.3 Change log

| Date | Agent | Scope | Change | Files |
|---|---|---|---|---|
| 2026-11-14 | mavis | docs | Created `AGENTS.md`: full repo map (§3), runtime architecture (§4), invariants (§5), quick lookup (§6), verified drift list (§7), and this update protocol (§8) | `AGENTS.md` |
| 2026-11-14 | mavis | build | Set `i18n.routing.redirectToDefaultLocale: false` so `/` renders the language-detect page instead of Astro's stub redirect to `/en/` (§7.7) | `astro.config.mjs` |
| 2026-11-14 | mavis | docs | Record the root-redirect bug, its fix, and the 9 pre-existing `pnpm lint` failures in §7.7 / §7.8 | `AGENTS.md` |
| 2026-11-15 | mavis | ui | Replace the whole palette with the identity standard (gold `#DAA842` / ink `#14171D` / white / slate) and tokenise every hard-coded colour | `src/styles/tokens.css`, `src/styles/base.css`, `src/styles/prose.css`, `src/components/*`, `src/pages/{en,ar}/index.astro` |
| 2026-11-15 | mavis | ui | Extract the brand mark and app icons from `brand/SAQR/Frame 7.svg` into standalone SVG/PNG assets and wire them into the nav, footer, favicon and JSON-LD | `public/brand/mark*.svg`, `public/brand/icon*.svg`, `public/brand/icon-{192,512}.png`, `public/brand/apple-touch-icon.png`, `public/favicon.svg`, `src/components/{Nav,Footer,ProductNavInlet}.astro`, `src/layouts/Base.astro`, `src/pages/404.astro`, `src/lib/seo.ts` |
| 2026-11-15 | mavis | ui | Export all 72 interface icons from the brand board as standalone SVGs (1.75 stroke, square caps) and align the site's inline icons to the same construction rules | `public/brand/icons/*.svg`, `src/components/{ProductRow,ThemeToggle,NavControlCapsule}.astro`, `src/pages/404.astro`, `src/pages/{en,ar}/index.astro` |
| 2026-11-15 | mavis | build | Commit the brand extraction scripts so a future brand re-issue can be reproduced deterministically | `scripts/extract-brand-icons.mjs`, `scripts/extract-brand-mark.mjs`, `scripts/lib/path-geometry.mjs` |
| 2026-11-15 | mavis | docs | Record icon provenance and upstream licences (Lucide ISC, Feather MIT) | `docs/ICON-LICENSES.md` |
| 2026-11-15 | mavis | build | Repaint the OG card renderer for the new palette and rasterise the real brand mark into the card | `src/lib/og.ts` |
| 2026-11-15 | mavis | build | Delete the legacy raster brand assets and the publicly served copies of the internal brand docs | `public/brand/icon*.png`, `public/brand/logo*.jpg`, `public/brand/Banner.jpg`, `public/brand/*.md` |
| 2026-11-15 | mavis | build | Git-ignore the brand design source so it stays out of the repository tree, and make the extractors fail loudly when it is missing | `.gitignore`, `scripts/extract-brand-icons.mjs`, `scripts/extract-brand-mark.mjs` |
| 2026-11-15 | mavis | build | Give the `/` and `404` standalone pages full metadata (description, OG, Twitter, icons, JSON-LD) so a shared bare domain renders a real card | `src/pages/index.astro`, `src/pages/404.astro`, `src/lib/seo.ts`, `src/layouts/Base.astro` |
| 2026-11-15 | mavis | build | Move the Organization/WebSite JSON-LD nodes into `siteNodes()` in `src/lib/seo.ts` so every page emits them from one source | `src/lib/seo.ts`, `src/layouts/Base.astro` |
| 2026-11-21 | mavis | build | Make icon `<link>` tags site-relative so the tab icon resolves on any host, and add a 32px raster icon | `src/layouts/Base.astro`, `src/pages/index.astro`, `src/pages/404.astro`, `scripts/extract-brand-mark.mjs`, `public/brand/icon-32.png` |
| 2026-11-21 | mavis | build | Derive the site URL from `astro.config.mjs` via `import.meta.env.SITE` and replace 30 hardcoded domain literals | `src/lib/seo.ts`, `astro.config.mjs`, 29 page/layout/component files |
| 2026-11-21 | mavis | ui | Rebuild the 404 page: drop the `404 // ROUTE_NOT_FOUND` badge for a gold icon tile and `Error 404` label, centre the column | `src/pages/404.astro` |
| 2026-11-21 | mavis | ui | Remove the forced 320px card minimum that left a dead gap above `Read more` | `src/components/ProductRow.astro` |
| 2026-11-21 | mavis | ui | Calm the hero lattice (mask + higher activity threshold), add a gold rule and a brand wash behind the headline | `src/components/InteractiveHeroCanvas.astro`, `src/pages/{en,ar}/index.astro`, `src/styles/tokens.css` |
| 2026-11-21 | mavis | infra | Extend CI into a gate-then-deploy pipeline that publishes `dist/` to GitHub Pages on `main` | `.github/workflows/ci.yml` |
| 2026-11-24 | mavis | a11y | Raise `--text-faint` to an AA-passing value and replace every `--gold-deep` text colour with `--gold-text`; move the focus ring off raw gold | `src/styles/tokens.css`, `src/components/{Footer,JournalEntry,ProductRow,ResearchCard}.astro`, `src/pages/{en,ar}/{company,principles,company/contact}.astro`, `src/pages/404.astro`, `src/styles/base.css` |
| 2026-11-24 | mavis | a11y | Make the site fully usable without JavaScript: scope the scroll-reveal and the mobile drawer to a `.js` marker and add a `<noscript>` navigation row | `src/layouts/Base.astro`, `src/styles/base.css`, `src/components/Nav.astro` |
| 2026-11-24 | mavis | a11y | Give every page a `WebPage` node and a `BreadcrumbList`, and give the contact page's `ContactPage` node its own `@id` | 10 page files, `src/lib/seo.ts` |
| 2026-11-24 | mavis | build | Escape JSON-LD before injection, drop the `noindex` root page from the sitemap, and derive the sitemap alternates explicitly | `src/lib/seo.ts`, `src/layouts/Base.astro`, `src/pages/{index,404}.astro`, `astro.config.mjs` |
| 2026-11-24 | mavis | a11y | Gate the hero entrance, the scroll cue and the hero canvas on `prefers-reduced-motion`, and speed the headline animation so it is not the LCP bottleneck | `src/pages/{en,ar}/index.astro`, `src/components/InteractiveHeroCanvas.astro` |
| 2026-11-24 | mavis | i18n | Localise the accessible names, read the footer product names from the collection, ship the Cairo 700 face, and add the missing `translationOf` links | `src/i18n/{en,ar}.ts`, `src/components/{Nav,NavControlCapsule,Footer}.astro`, `src/layouts/{Base,Article}.astro`, `src/content/journal/ar/*.md` |
| 2026-11-24 | mavis | ui | Fix the heading outline: footer column labels are `h2`, and collection cards take their level from the page they sit on | `src/components/{Footer,ResearchCard,JournalEntry}.astro`, `src/pages/{en,ar}/{research,journal}/index.astro` |
| 2026-11-24 | mavis | ui | Replace the bare mark + typed wordmark with the SAQR TECH lockup from the supplied `Frame 9.svg`, and make the logo larger (nav 92 × 36, footer 108 × 42) | `public/brand/lockup.svg`, `public/brand/lockup-reversed.svg`, `src/components/{Nav,Footer}.astro` |
| 2026-11-24 | mavis | build | Put the lockup on the Open Graph cards instead of the mark plus typed text | `src/lib/og.ts` |
| 2026-11-24 | mavis | brand | Rename the company from "Saqr Corp" to "Saqr Tech" across the English and Arabic copy, the i18n strings, the JSON-LD nodes, the OG card kicker, the content frontmatter and the internal docs; rename `brand/SAQR_CORP.md` to `brand/SAQR_TECH.md` (§7.16) | 52 files across `src/`, `public/`, `docs/`, `brand/`, `README.md`, `AGENTS.md` |
| 2026-11-24 | mavis | ui | Render every icon on the site through a new `BrandIcon` component that reads the Saqr interface set at build time, and add the `sun` / `moon` glyphs the theme toggle needs but the brand board does not contain | `src/components/BrandIcon.astro`, `src/components/{ProductRow,NavControlCapsule,ThemeToggle}.astro`, `src/pages/{404.astro,en/index.astro,ar/index.astro}`, `public/brand/icons/{sun,moon}.svg`, `docs/ICON-LICENSES.md` |
| 2026-11-24 | mavis | build | Commit a lockup generator and fix the mask so the wordmark is solid in both Chrome and resvg — the OG cards were rendering "SAQR" almost white | `scripts/build-lockup.mjs`, `public/brand/lockup.svg`, `public/brand/lockup-reversed.svg`, `src/lib/og.ts` |
| 2026-11-24 | mavis | a11y | Mirror the product arrow in Arabic: the RTL rule was scoped to the component's own elements, so the `<html dir>` ancestor never matched and the arrow never flipped | `src/components/ProductRow.astro` |
| 2026-11-28 | founder | ui | Rework the homepage and header: shorten the hero with a latest-publication proof line, replace frosted glass with solid surfaces, add the Space Grotesk display face, tokenise the nav radii, fix the RTL nav-indicator offset, and move the product link labels into i18n (documented retroactively — the commit shipped without its AGENTS.md row) | `src/pages/{en,ar}/index.astro`, `src/components/{Nav,ResearchCard}.astro`, `src/pages/{en,ar}/products/[slug].astro`, `src/pages/404.astro`, `src/layouts/{Base,Article}.astro`, `src/i18n/{en,ar}.ts`, `src/lib/og.ts`, `src/styles/{tokens,base}.css`, `package.json` |
| 2026-11-28 | zai | build | Remove the dead code recorded in §7.4 — the unused dates helper and the three components superseded by NavControlCapsule and the Nav subBrand prop | `src/lib/dates.ts`, `src/components/{ThemeToggle,LanguageSwitch,ProductNavInlet}.astro` |
| 2026-11-28 | zai | infra | Begin the Cloudflare Pages migration: pin Node 22 for the build host, move `site:`/`robots.txt` to the placeholder pages.dev host, add the MIT licence, and record the missing space-grotesk dependency row | `astro.config.mjs`, `public/robots.txt`, `.node-version`, `LICENSE`, `docs/DEPENDENCIES.md` |
| 2026-11-28 | zai | docs | Rewrite README.md for the public open-source audience and add the deployment runbook with the prepared CI replacement | `README.md`, `docs/DEPLOYMENT.md` |
| 2026-11-28 | zai | docs | Rewrite §7.11 for the Cloudflare Pages decision, add the open-source checklist (§7.17), resolve §7.3/§7.4, fix the Footer drift (§7.14), and document the 2026-11-28 UI commit retroactively | `AGENTS.md` |
| 2026-11-28 | zai | infra | Replace `ci.yml` with the gate-only workflow — remove the obsolete GitHub Pages `upload-pages-artifact` / `deploy` jobs that hit the Actions artifact storage quota (`Failed to CreateArtifact`) | `.github/workflows/ci.yml`, `docs/DEPLOYMENT.md`, `AGENTS.md` |
| 2026-11-28 | zai | infra | Add `wrangler.jsonc` and approve `workerd` builds so the Cloudflare Workers Builds deploy (`npx wrangler deploy`) serves `dist/` as static assets without trying to install the Astro Cloudflare adapter | `wrangler.jsonc`, `pnpm-workspace.yaml`, `docs/DEPLOYMENT.md`, `AGENTS.md` |
| 2026-11-30 | zai | ui | Force `direction: ltr` on `.site-header-pill` in RTL so nav item positions stay identical between EN and AR — only text direction flips, not layout order | `src/components/Nav.astro` |
| 2026-11-30 | zai | ui | Add page-load fade-in animation on `<main>` (gated by `.js` class, respects reduced-motion) | `src/styles/base.css`, `src/pages/404.astro` |
| 2026-11-30 | zai | ui | Add "Beta stream" badge to the header actions area with a pulsing gold dot, bilingual i18n strings | `src/components/Nav.astro`, `src/i18n/{en,ar}.ts` |
| 2026-11-30 | zai | ui | Upgrade OG cards to include page descriptions below the title (like GitHub link previews) — add `description` field to `OgCard`, pull from content frontmatter `summary`, render on the card | `src/lib/og.ts` |
| 2026-11-30 | zai | content | Rewrite AI-sounding copy across homepage section leads, principles summaries, principles page, and company page to be more direct and human | `src/i18n/{en,ar}.ts`, `src/pages/{en,ar}/index.astro`, `src/pages/en/principles.astro`, `src/pages/en/company.astro` |
| 2026-11-30 | zai | ui | Redesign 404 page with large gold "404" mark, bilingual EN/AR content blocks, smart suggestion engine, and directory grid with brand icons | `src/pages/404.astro` |
| 2026-11-30 | zai | ui | Replace the pill-styled beta badge with a plain uppercase text label and flatten the language/theme capsule from nested pills to plain text + icon controls (no 9999px radii, no background fills) | `src/components/Nav.astro`, `src/components/NavControlCapsule.astro` |
| 2026-11-30 | zai | content | Remove all CGS "v5" release framing — rename the research report to `sidra-cgs-report`, rewrite it to present CGS as a research concept with no released version, and drop the internal-iteration-v5 references from the Sidra product pages | `src/content/research/{en,ar}/sidra-cgs-report.md` (deleted `sidra-cgs-v5-report.md`), `src/content/products/{en,ar}/sidra.md` |
| 2026-11-30 | zai | content | Correct TWLM Playground from "browser-based interface" to a standalone desktop application with a local inference engine, in both product pages and both company pages | `src/content/products/{en,ar}/twlm-playground.md`, `src/content/products/{en,ar}/twlm.md`, `src/pages/{en,ar}/company.astro` |
| 2026-11-30 | zai | content | Rewrite remaining AI-sounding product copy (Zaki Alpha "trained from the ground up / state uncertainty clearly", Wasl "designed around / This architecture ensures") to plain direct phrasing | `src/content/products/en/{zaki-alpha,wasl}.md` |
| 2026-11-30 | zai | ui | Add build-time announcement bar system driven by `src/content/announcements.md` (`render`, `slider`, `render-in` filtering, optional slider cycling); `has-announcement` body class offsets the fixed header via nav CSS | `src/components/AnnouncementBar.astro`, `src/lib/announcements.ts`, `src/content/announcements.md`, `src/layouts/Base.astro`, `src/components/Nav.astro` |
| 2026-11-30 | zai | ui | Add `og:image:url` alongside `og:image`/`og:image:secure_url` for scraper compatibility (Discord, WhatsApp, X) | `src/layouts/Base.astro` |
| 2026-11-30 | zai | ui | Force `direction: ltr` on footer grid/bottom rows in RTL so footer columns never flip order with the language; Arabic label typography preserved | `src/components/Footer.astro` |
| 2026-12-01 | zai | ui | Replace the 74-icon curated set with the full Saqr Icons outline set (2055 icons, 24x24, stroke 1.75, square caps) synced from SaqrCorp/icons.saqrtech.github.io; drop 5 names not in the upstream set (none referenced in src) | `public/brand/icons/*` |
| 2026-12-01 | zai | ui | Extract announcement parsing into a shared module so the layout's body class and the bar component read one config source | `src/lib/announcements.ts`, `src/layouts/Base.astro`, `src/components/AnnouncementBar.astro` |
| 2026-12-01 | zai | ui | Article renderer: wrap code blocks in a language-labeled frame with a copy action, tables in a mobile scroll frame, figure captions styled, file links marked as attachments, mobile type/padding tightening | `src/layouts/Article.astro`, `src/styles/prose.css` |
| 2026-12-02 | zai | ui | Replace product/research card grids with flat editorial rows (meta column, copy, hairline rules, gold hover); flatten home grids in both locales | `src/components/ProductRow.astro`, `src/components/ResearchCard.astro`, `src/pages/{en,ar}/index.astro` |
| 2026-12-02 | zai | ui | Serve the designed bilingual 404 for unmatched routes via Workers static-asset fallback | `wrangler.jsonc` |
| 2026-12-02 | zai | ui | Container padding tightens to 1rem below 420px for small screens | `src/styles/base.css` |
| 2026-12-02 | zai | content | Remove every em dash site-wide, replacing with colons; rewrite AI-slop phrasing (principles ledger, domain sentences, products description) in both locales | `src/i18n/{en,ar}.ts`, `src/pages/{en,ar}/index.astro`, `src/lib/og.ts`, `src/lib/seo.ts`, `src/layouts/Base.astro`, `src/styles/*.css`, `src/pages/{index,404}.astro`, `src/pages/en/company.astro` |
| 2026-12-02 | zai | infra | Point `site` at the real deployment host saqrtech.sqr.workers.dev so canonical, hreflang, og:image, sitemap, and JSON-LD URLs resolve (fixes social link-preview cards); keep robots.txt sitemap in step | `astro.config.mjs`, `public/robots.txt` |
| 2026-12-02 | zai | infra | Remove stray npm lockfile (project uses pnpm) and a biome crash-dump file from the work tree | `package-lock.json`, `core` |
| 2026-12-02 | zai | ui | Persist language choice: the switch and the 404 toggle store `lang`, the root redirect honors it before falling back to device language, and the 404 honors it when the URL carries no locale prefix | `src/pages/index.astro`, `src/layouts/Base.astro`, `src/pages/404.astro` |
| 2026-12-02 | zai | ui | Drop dead styles and tokens: unused `.status-badge`, `.status-dot-research`, `--status-research`; fix announcement copy grammar; correct a stale comment example in the OG card renderer | `src/styles/base.css`, `src/styles/tokens.css`, `src/content/announcements.md`, `src/lib/og.ts` |
| 2026-12-03 | codesmith | docs | Bring the docs in step with the code: live Workers host and URL, 2,055-icon Saqr Icons set and its CC BY 4.0 licence, superseded icon extractor, announcement files in the map, stale `ENGINEERING.md`/`WEBSITE_CONTENT.md` stack and schema facts, CGS v5 references; fix colon-for-dash copy in the Wasl and TWLM Playground pages; correct the privacy/terms pages (Cloudflare hosting, live host, the stored language preference, new last-updated date) and the stale `SITE_URL` fallback; delete the stray `package-lock.json` the 2026-12-02 row reported removed | `AGENTS.md`, `src/pages/{en,ar}/legal/{privacy,terms}.astro`, `src/lib/{og,seo}.ts`, `package-lock.json`, `README.md`, `docs/{DEPLOYMENT,ICON-LICENSES,CONTENT_GUIDE}.md`, `brand/{ENGINEERING,WEBSITE_CONTENT,SAQR_TECH}.md`, `src/content/products/{en,ar}/{wasl,twlm-playground}.md`, `.github/workflows/ci.yml` |
| 2026-12-03 | codesmith | infra | Move CI to a Blacksmith runner with a 10-minute timeout (GitHub-hosted jobs were refused for billing); untrack the `.bolt/` AI scratch folder | `.github/workflows/ci.yml`, `.gitignore`, `.bolt/memory.md` |
| 2026-12-03 | codesmith | a11y | Drop Lenis for native reduced-motion-aware smooth scroll and make `<main>` focusable so the skip link works; stop the language switch rewriting URLs; guard every `localStorage` read; give the 404 its own theme toggle handler and Cairo 700; remove the duplicate active-nav matcher | `src/layouts/Base.astro`, `src/styles/base.css`, `src/pages/{index,404}.astro`, `package.json`, `pnpm-lock.yaml`, `docs/DEPENDENCIES.md` |
| 2026-12-03 | codesmith | i18n | Localize product domain/status and research type labels on cards, detail pages, the research filter and OG cards; localize the article copy/attachment strings; keep code blocks LTR in Arabic; format dates in UTC; replace the colon OG meta separator with `·`; remove dead locale helpers | `src/i18n/{helpers,en,ar}.ts`, `src/components/{ProductRow,ResearchCard}.astro`, `src/pages/{en,ar}/{products,research}/*.astro`, `src/layouts/Article.astro`, `src/lib/og.ts`, `src/styles/prose.css` |
| 2026-12-03 | codesmith | build | Move the icon set from `public/brand/icons/` to `src/assets/icons/` so the 2,055 files are no longer deployed; delete the retired `extract-brand-icons.mjs` | `src/assets/icons/*`, `src/components/BrandIcon.astro`, `scripts/extract-brand-icons.mjs`, `README.md`, `docs/ICON-LICENSES.md` |
| 2026-12-03 | codesmith | ui | Rebuild the homepage as one shared `HomePage` component per `WEBSITE_CONTENT.md` §3 (text-only hero with areas-of-work index, products grouped by domain, research, principles, company, journal); delete the hero canvas, scroll-reveal, page-enter fade and beta label; titles use `|`; drop claims of reports and benchmarks that do not exist; remove marketing words from comments | `src/components/HomePage.astro`, `src/components/InteractiveHeroCanvas.astro`, `src/pages/{en,ar}/index.astro`, `src/lib/content.ts`, `src/i18n/{en,ar}.ts`, `src/layouts/Base.astro`, `src/styles/{base,tokens}.css`, `src/components/Nav.astro`, `src/pages/404.astro`, `src/pages/{en,ar}/**` (titles, products index, principles), `src/content/products/{en,ar}/sidra.md` |
| 2026-12-03 | codesmith | ui | Design system pass for an institutional, multi-domain look: one page grid and type scale in the tokens; layout primitives (sections, ink and muted bands, section heads, eyebrows, breadcrumbs, 44px buttons) in `base.css`; a rebuilt sticky 64px header with a Menu disclosure and a no-JS fallback; a four-column fat footer per `WEBSITE_CONTENT.md` §3.7; a shared `Page` layout for every inner page (breadcrumbs, H1, lead, facts, actions), which also fixes product H1s that showed `| Saqr Tech`; a homepage with an ink hero, domain tiles, publication cards and an ink company band; mirrored RTL header and footer; announcement bar in flow with a pausable, reduced-motion-aware slider; delete the broken `SubWebsite` layout and `NavControlCapsule` | `src/styles/{tokens,base}.css`, `src/components/{Nav,Footer,HomePage,AnnouncementBar}.astro`, `src/layouts/{Page,Article,Base}.astro`, `src/lib/content.ts`, `src/i18n/{en,ar}.ts`, `src/pages/{en,ar}/**`, `src/components/NavControlCapsule.astro`, `src/layouts/SubWebsite.astro` |
| 2026-12-04 | codesmith | content | Rewrite the site copy in plain language (i18n strings, all 16 content files, principles, company and contact pages); principles now "align with" the Pro-Human AI Declaration (§7.20) | `src/i18n/{en,ar}.ts`, `src/content/**`, `src/pages/{en,ar}/{principles,company,company/contact}.astro` |
| 2026-12-04 | codesmith | build | Fix audit findings in metadata: `Page` builds WebPage + BreadcrumbList for every inner page, contact is one `['WebPage','ContactPage']` node, page-scoped `x-default`, site-level descriptions in `siteNodes`, valid `SoftwareApplication` category, company authors as the Organization, `CONTACT_EMAIL`/`LEGAL_LAST_UPDATED` constants, root page no longer `noindex`, 404 through `Base` with `noindex` | `src/lib/seo.ts`, `src/layouts/{Base,Page,Article}.astro`, `src/pages/**`, `src/components/{Footer,HomePage}.astro` |
| 2026-12-04 | codesmith | build | Harden content and build: required `date`/`updated`/`lang`, validated links, folder-checked locale, `slugOf`, deterministic sorts, `translationOf` removed; OG cards read i18n, clamp text and skip Arabic letter spacing via `ogRoute()`; shared RSS builder; translation-aware sitemap with `lastmod`; `trailingSlash: 'always'`; `_headers`; package/tsconfig/CI hygiene | `src/content.config.ts`, `src/content/**`, `src/lib/{content,og,rss,announcements}.ts`, `src/pages/{en,ar}/{og,journal}/*`, `astro.config.mjs`, `public/_headers`, `package.json`, `tsconfig.json`, `.github/workflows/ci.yml`, `biome.json`, `.gitignore` |
| 2026-12-04 | codesmith | a11y | Fix audit findings in the UI: RTL card arrows, gold legal links, theme toggle and research filters hidden without JS (`aria-pressed` on the toggle), keyboard-reachable code/table scrollers with a status region for "Copied", accessible announcement slider, monospace code on Arabic pages, shared `.page-text` body styles, dead CSS and tokens removed, `color-scheme`, logical radii, 12px text floor; 404 simplified | `src/components/{Nav,AnnouncementBar,ProductRow,ResearchCard,JournalEntry,HomePage}.astro`, `src/layouts/Article.astro`, `src/styles/{base,tokens,prose}.css`, `src/pages/404.astro`, `src/pages/{en,ar}/**`, `public/site.webmanifest` |
| 2026-12-06 | codesmith | ui | Wasl in beta and a site assistant: `Beta` product status with a gold-ring dot (`statusTone`, `StatusLabel`); Wasl's pages, company and principles lines describe the hosted beta accurately, and the June journal post carries a dated note; homepage Wasl spotlight and "Open Wasl" on the product page; one `EntryRow` for product, research and journal rows; contact page as cards; "Ask Wasl" launcher and guest chat panel on every indexable page (`WaslAssistant`, `src/lib/assistant/`), disclosed in the privacy policy and terms; owner prerequisite in `docs/DEPLOYMENT.md` | `src/components/{EntryRow,StatusLabel,ContactDetails,WaslAssistant,ProductRow,ResearchCard,JournalEntry,HomePage,Footer}.astro`, `src/lib/{wasl.ts,assistant/*}`, `src/layouts/{Base,Page}.astro`, `src/i18n/{en,ar,helpers}.ts`, `src/content.config.ts`, `src/content/{products,journal}/{en,ar}/wasl*.md`, `src/pages/{en,ar}/**`, `src/styles/{tokens,base}.css`, `src/lib/seo.ts`, `docs/DEPLOYMENT.md`, `README.md`, `brand/ENGINEERING.md`, `AGENTS.md` |
| 2026-12-09 | codesmith | docs | Spell the parked browser "Sadim", as the founder decided and SaqrCorp/SadimBrowser uses | `brand/SAQR_TECH.md` |
| 2026-12-09 | codesmith | docs | Add the Saqr Tech growth plan: sourced research on how large multi-domain tech companies and AI labs were founded and run, applied as a staged domain model, product process, funding path, branding rules, zero-budget marketing plan, 12-month roadmap and founder decisions | `brand/GROWTH_PLAN.md`, `AGENTS.md` |
| 2026-12-09 | codesmith | docs | Record the founder's 15 growth-plan decisions (all recommended options) as decided, remove the conditional wording that depended on them, and in `SAQR_TECH.md` §4 park OrinOS and name TinyWorkLM the 2027 model line | `brand/GROWTH_PLAN.md`, `brand/SAQR_TECH.md`, `AGENTS.md` |
| 2026-12-09 | codesmith | content | Bring the site in step with the 2026-12-09 founder decisions and fix live audit findings: Sidra and CGS closed research with weights never released, Cosmopedia-v2 the only third-party synthetic set, report version 1.1 with a dated revision note; Wasl free with no plan on sale, its current models and the "Built with Llama" credit; TWLM Playground and TinyWorkLM pages rewritten from the app's README; principles say the Pro-Human AI Declaration was studied, never crawled or trained on; assistant and legal pages link this site's own terms and privacy while Wasl's are unpublished; add `favicon.ico`, drop four unused brand SVGs and the wrangler `$schema` line; mark the Wasl CORS prerequisite done | `src/content/{products,research,journal}/{en,ar}/*.md`, `src/i18n/{en,ar}.ts`, `src/components/WaslAssistant.astro`, `src/lib/{wasl,seo}.ts`, `src/pages/{en,ar}/{principles,legal/privacy,legal/terms}.astro`, `public/favicon.ico`, `public/brand/{mark-ink,mark-reversed,icon,icon-dark}.svg`, `scripts/extract-brand-mark.mjs`, `wrangler.jsonc`, `docs/DEPLOYMENT.md`, `README.md`, `AGENTS.md` |
| 2026-12-09 | codesmith | content | Mark Zaki Alpha paused (founder decision): a dated note that work resumes after TinyWorkLM, the 2027 model line; status stays `In development`, `updated` 2026-12-09; the company pages no longer read as if Zaki is being trained | `src/content/products/{en,ar}/zaki-alpha.md`, `src/pages/{en,ar}/company.astro`, `AGENTS.md` |
| 2026-12-09 | codesmith | infra | Add an empty `previews` block to `wrangler.jsonc`: every PR preview deploy (`npx wrangler preview`) failed without it, though the site built | `wrangler.jsonc`, `AGENTS.md` |
| 2026-12-09 | codesmith | content | Lead the site with the three active projects, rewrite the Wasl page for its users, add dated plans and decision rules to the company page, add four EN/AR Journal posts, and open the Ask Wasl panel from in-page links (`brand/GROWTH_PLAN.md`) | `src/content.config.ts`, `src/lib/{content.ts,assistant/panel.ts}`, `src/components/{HomePage,ProductsIndex,PlanList,ProductRow,EntryRow}.astro`, `src/pages/{en,ar}/{company,principles,products/index,products/[slug]}.astro`, `src/content/products/{en,ar}/*.md`, `src/content/journal/{en,ar}/*.md`, `src/i18n/{en,ar}.ts`, `AGENTS.md` |
| 2026-12-09 | codesmith | content | Replace Sidra with CGS as the research programme (`/research/cgs/`, a 301 from `/products/sidra/`), present the four areas of work with an empty Systems area, and rewrite home, company, Wasl, principles and the Journal to a shorter, plainer standard (`brand/WEBSITE_TONE.md`); share the company, project and report pages | `src/components/{HomePage,DomainList,CompanyPage,ProjectArticle,ReportArticle,ProductsIndex,ProductRow,PlanList,Footer}.astro`, `src/pages/{en,ar}/{company,principles}.astro`, `src/pages/{en,ar}/{products,research}/*.astro`, `src/content/products/{en,ar}/{cgs,wasl}.md`, `src/content/journal/{en,ar}/*.md`, `src/lib/{content,og}.ts`, `src/i18n/{en,ar}.ts`, `astro.config.mjs`, `public/_redirects`, `brand/{WEBSITE_TONE,SAQR_TECH}.md`, `AGENTS.md` |
| 2026-12-09 | codesmith | docs | Record the owner decisions of 2026-12-09: plan target dates public as Planned, no values document or One Person Company mention on the site until final, Wasl Plus first contents (more daily messages, larger files, EGP 199) in §10.2 and decisions 16 to 18; the site still names no price or waitlist | `brand/GROWTH_PLAN.md`, `brand/SAQR_TECH.md`, `AGENTS.md` |
| 2026-12-09 | codesmith | docs | Add the marketing plan (sourced research on five companies' films and launches, why the earlier Wasl video failed, the marketing system, Wasl Plus launch sequence, music licensing finding, measurement, phone checklist, founder decisions) and one brief per Wasl film concept | `brand/MARKETING_PLAN.md`, `brand/films/*.md`, `AGENTS.md` |
| 2026-12-09 | codesmith | docs | Combine the site rework and the marketing plan into one branch; the marketing plan names the research line CGS and states what Wasl Plus includes | `brand/MARKETING_PLAN.md`, `AGENTS.md` |
| 2026-12-09 | codesmith | docs | Record founder decisions 19 to 21: Hardware and Gaming departments research only, Talon Interactions reserved until its first game ships, training on Colab and saving to private Hugging Face repositories only | `brand/GROWTH_PLAN.md`, `brand/SAQR_TECH.md`, `AGENTS.md` |
| 2026-12-09 | codesmith | docs | Rework Film A as a film with no people, built from the real Wasl app and type cards in the app's design language: brief, design language with research, style frames and app comparisons, Soundtrap music brief; record the founder's decisions in the marketing plan | `brand/films/a-ask-it-your-way/**`, `brand/films/wasl-a-ask-it-your-way.md` (removed), `brand/films/wasl-{b,c}-*.md`, `brand/MARKETING_PLAN.md`, `AGENTS.md` |
| 2026-12-09 | codesmith | content | Stop naming Arabic and English on every line (founder): drop it from the company line, the Wasl summary and body, the assistant intro and the company intro; Film A cards L1 and L4 and the Wasl lines in the plans no longer name a language. Contact, legal and TWLM Playground's feature list keep it | `src/i18n/{en,ar}.ts`, `src/components/CompanyPage.astro`, `src/content/products/{en,ar}/wasl.md`, `brand/{MARKETING_PLAN,GROWTH_PLAN}.md`, `brand/films/a-ask-it-your-way/README.md` |
| 2026-12-09 | codesmith | build | Format the company intro line so `main`'s lint passes again | `src/components/CompanyPage.astro` |
| 2026-12-09 | codesmith | content | Rewrite public copy that recited internal rules (language policy, dated-and-versioned, proof, dialect claims, clearance) and the homepage company lines | `src/i18n/{en,ar}.ts`, `src/content/journal/{en,ar}/{wasl-answer-quality-update,decision-record-2026-12,sidra-cgs-research-notes}.md`, `src/content/research/{en,ar}/sidra-cgs-report.md`, `src/content/products/{en,ar}/{cgs,wasl}.md`, `src/pages/{en,ar}/principles.astro`, `src/components/CompanyPage.astro`, `brand/SAQR_TECH.md`, `AGENTS.md` |
| 2026-12-09 | codesmith | docs | Arabic films and social posts use Modern Standard Arabic only (founder): Film A's Arabic cards, label and typed question in Standard Arabic (no English word), Arabic UI frames re-captured with the new question and comparisons re-rendered; the plan's colloquial line column, §4 and §5.2 rules, §8 lines and §12 decision 4 updated; Films B and C lines moved to Standard | `brand/films/a-ask-it-your-way/**`, `brand/films/wasl-{b,c}-*.md`, `brand/MARKETING_PLAN.md`, `AGENTS.md` |
| 2026-12-09 | codesmith | ui | Rewrite the site as a company site: nav Research, Products, News, Company plus an Ask Wasl header link that opens the assistant (floating launcher removed); new homepage (one-line hero, Wasl with a live-app screenshot, programme cards, latest news, ink company band), split-row company, principles and contact pages, products index as a Wasl feature, research index with programme cards; ink primary buttons, 12-column grid, larger type; Journal renamed News (`/journal/*` 301s), TWLM moved under Research (301), TWLM Playground, Zaki Alpha and four old posts removed; status badges, domains, plans and decision rules removed from the site; copy rewritten plainly | `src/components/**`, `src/layouts/{Base,Page,Article}.astro`, `src/pages/{en,ar}/**`, `src/content/{products,research,news}/{en,ar}/*.md`, `src/content.config.ts`, `src/lib/{content,og,rss,seo}.ts`, `src/lib/assistant/panel.ts`, `src/i18n/*.ts`, `src/styles/{tokens,base}.css`, `src/assets/wasl/*`, `public/_redirects`, `astro.config.mjs`, `README.md`, `docs/{CONTENT_GUIDE,DEPENDENCIES}.md`, `brand/{WEBSITE_TONE,ENGINEERING}.md`, `AGENTS.md` |
| 2026-12-09 | codesmith | build | Add `sharp` so `astro:assets` can optimise the Wasl screenshots; the Cloudflare build failed with `MissingSharp` | `package.json`, `pnpm-lock.yaml`, `docs/DEPENDENCIES.md` |
| 2026-12-09 | codesmith | content, ui | Company copy matches the founder's vision: an independent technology company and research institution working in AI, software, hardware and games; mission, independence and the four areas on the company page and a What we do band on the homepage; no location or language claims in copy (legal pages keep the jurisdiction). Apple-style motion: hero entrance, scroll reveal, screenshot growing on scroll, frosted header, card lift, gradient hero line, all reduced-motion aware | `src/components/{HomePage,CompanyPage,ContactDetails,Nav,ProgrammeCards,WaslShot}.astro`, `src/layouts/Base.astro`, `src/styles/base.css`, `src/i18n/{en,ar}.ts`, `src/lib/{seo,og}.ts`, `brand/{SAQR_TECH,WEBSITE_TONE}.md` |
| 2026-12-09 | codesmith | ui | Redesign after the research labs: display type at weight 500 with tight tracking and a `--text-6xl` hero, one motion system (tokens, word-by-word heading entrance, staggered reveals, View Transitions between pages, growing underlines, row sweeps), a pointer-reactive line field in the hero, What we do as large rows, programme cards replaced by editorial rows, a closing ink band with the mark; drop the gradient hero line, uppercase eyebrows, double section gaps and the products lead; crop the Wasl screenshot on phones; remove `foundingLocation` from the JSON-LD | `src/components/{HomePage,HeroField,Words,ProgrammeList,ResearchIndex,NewsIndex,ProductsIndex,PrinciplesPage,ContactDetails,EntryRow,WaslShot,Footer,Nav}.astro`, `src/components/ProgrammeCards.astro` (removed), `src/layouts/Page.astro`, `src/lib/{hero-field,seo}.ts`, `src/styles/{tokens,base}.css`, `brand/WEBSITE_TONE.md`, `AGENTS.md` |
| 2026-12-09 | codesmith | docs | Every ad is graphic or motion graphic only (founder): add sourced motion-graphic ad research and the plain-language list, rewrite Films B and C without people (B retitled "Where the answer came from"), add Film D "Every letter in its place", update Film A's rules, budget and checks, and the marketing plan's tone, identity, film plan, checklist and decision 8; move four change-log rows that sat below the footer into this table | `brand/films/MOTION_GRAPHICS.md`, `brand/films/a-ask-it-your-way/README.md`, `brand/films/wasl-{b,c,d}-*.md`, `brand/MARKETING_PLAN.md`, `AGENTS.md` |
| 2026-12-10 | codesmith | docs | Replace Film B's margin note and the Wasl line with wording far from «من أين لك هذا» (founder): «يحتاج إلى مصدر.» and «كل إجابة ومصادرها.» | `brand/films/wasl-b-where-is-that-from.md`, `brand/GROWTH_PLAN.md`, `brand/MARKETING_PLAN.md` |
| 2026-12-10 | codesmith | perf | Arabic pages no longer shift as Cairo loads (preload; CLS 0.24 to 0 on `/ar/company/`), English pages no longer fetch Cairo and Arabic pages no longer fetch Inter (the language switch uses the system face), a light page fetches one lockup, the lockup raster is recompressed losslessly, the products index loads its screenshot at once; budgets and measurements in a new `docs/PERFORMANCE.md` | `src/layouts/Base.astro`, `src/components/{Nav,Footer,ProductsIndex}.astro`, `src/styles/{tokens,base}.css`, `public/brand/lockup{,-reversed}.svg`, `docs/PERFORMANCE.md`, `AGENTS.md` |
| 2026-12-10 | codesmith | build | Tag JSON-LD `inLanguage` and RSS `<language>` with `en`/`ar`, matching `<html lang>` and `hreflang` (they said `en-US`/`ar-EG`), and describe the products index by its products instead of a 24-character line | `src/lib/{seo,rss}.ts`, `src/components/ProductsIndex.astro`, `AGENTS.md` |
| 2026-12-10 | codesmith | docs | Name what the site is measured against (fast international company sites: Lighthouse and page weight within the `brand/ENGINEERING.md` §5 budgets), following the owner rule in Wasl `SAQR_AGENT_INSTRUCTIONS.md` §1.6 | `AGENTS.md` |
| 2026-12-12 | codesmith | content | Add Nour and Saqr Icons as products (EN and AR), both live and usable today; list them in the tone rule | `src/content/products/{en,ar}/{nour,saqr-icons}.md`, `brand/WEBSITE_TONE.md`, `AGENTS.md` |
| 2026-12-12 | codesmith | content | Give Saqr Icons its public repository button and call the button "Source on GitHub"; record the url/repo rule | `src/content/products/{en,ar}/saqr-icons.md`, `src/i18n/{en,ar}.ts`, `AGENTS.md` |
| 2026-12-12 | codesmith | content | Rewrite the site copy with presence (founder, 2026-12-12): short settled lines, each language written from the idea, each name's meaning once (Nour: "Search in a new light." / «ابحث على نور.»), no first or national claims, facts unchanged; rewrite §7.20 | `src/i18n/{en,ar}.ts`, `src/lib/seo.ts`, `src/components/{PrinciplesPage,CompanyPage}.astro`, `src/content/products/{en,ar}/{nour,wasl,saqr-icons,cgs,twlm}.md`, `src/content/news/{en,ar}/wasl-cut-off-answers.md`, `src/content/announcements.md` (comment), `AGENTS.md` |
| 2026-12-12 | codesmith | content | Write the English Nour page for international readers, without leaning on Arabic | `src/content/products/en/nour.md`, `AGENTS.md` |
| 2026-12-12 | codesmith | content | Add the SShield product page in English and Arabic, linking its public repository; it says the signed lists are not published yet | `src/content/products/{en,ar}/sshield.md`, `AGENTS.md` |
| 2026-12-12 | codesmith | content | Say SShield's signed lists are published every six hours (they are live) | `src/content/products/{en,ar}/sshield.md` |
| 2026-12-12 | codesmith | content | Give SShield its live site as `url` ("Try SShield") and send Arabic readers to Nour's and SShield's Arabic pages | `src/content/products/{en,ar}/{sshield,nour}.md`, `AGENTS.md` |
| 2026-12-12 | codesmith | content | Post the week's news in EN and AR (SShield live, Nour open, Wasl searches with Nour, Saqr Icons for any project), tighten the Wasl cut-off answers post, and say on the Wasl page that it searches with Nour | `src/content/news/{en,ar}/*.md`, `src/content/products/{en,ar}/wasl.md`, `AGENTS.md` |
| 2026-12-12 | codesmith | content | Replace the principles with six (add Arabic and English equal, Built to last; safety continues after release; no Fitra row; nothing beyond the terms and policies) and update the counts on the company page and in the brand file | `src/components/{PrinciplesPage,CompanyPage}.astro`, `src/i18n/{en,ar}.ts`, `brand/SAQR_TECH.md`, `AGENTS.md` |
| 2026-12-12 | codesmith | ui | Show a screenshot of every live product (Nour, Saqr Icons, SShield beside Wasl) on the products index and the product pages: `WaslShot` becomes `ProductShot` keyed by slug, images move to `src/assets/products/` | `src/components/{ProductShot,ProductsIndex,ProjectArticle,HomePage}.astro`, `src/assets/products/`, `src/i18n/{en,ar}.ts`, `AGENTS.md` |
| 2026-12-12 | codesmith | build | Apply Biome import order and line wrapping to the screenshot change so `pnpm lint` passes again | `src/components/{ProductShot,HomePage}.astro`, `src/i18n/{en,ar}.ts`, `AGENTS.md` |
| 2026-12-12 | codesmith | content, ui | Present the company as a large lab does (owner): products page features Wasl and Nour, Saqr Icons and SShield move to an Open source section (`domain: open-source`, `getOpenSource`, `projectLabel`); hardware and games leave the homepage; flat one-line definition and product summaries in both languages, no taglines, "free" or "independent" lead | `src/content.config.ts`, `src/lib/{content,og,seo}.ts`, `src/i18n/{en,ar,helpers}.ts`, `src/components/{HomePage,ProductsIndex,ProgrammeList,ProjectArticle,Footer,CompanyPage}.astro`, `src/content/products/**`, `brand/SAQR_TECH.md`, `README.md`, `AGENTS.md` |
| 2026-12-12 | codesmith | content | Stop naming languages in public copy (owner): company line, hero, area and product lines, SEO description, Nour summary and body, company page; drop the Arabic and English principle (five principles) | `src/i18n/{en,ar}.ts`, `src/lib/seo.ts`, `src/components/{CompanyPage,PrinciplesPage}.astro`, `src/content/products/{en,ar}/nour.md`, `brand/SAQR_TECH.md`, `README.md`, `AGENTS.md` |
| 2026-12-12 | codesmith | content | Describe Saqr Tech as multi-domain, not AI only (owner): new company line and hero subline (AI, software, web security, design), homepage areas add Web security (SShield) and Design (Saqr Icons) | `src/i18n/{en,ar}.ts`, `src/lib/seo.ts`, `src/components/HomePage.astro`, `brand/SAQR_TECH.md`, `README.md`, `AGENTS.md` |
| 2026-12-13 | codesmith | docs | Add `brand/marketing/PLAN.md`, a synthesis of the three marketing research files that decides nothing (agreements, conflicts, six options, closed questions with recommendations, two-week checklist); record the owner's MENA-wide scope and lifted waitlist ban as `GROWTH_PLAN.md` §13 rows 22 and 23; map `brand/marketing/` in §3.2 | `brand/marketing/PLAN.md`, `brand/GROWTH_PLAN.md`, `AGENTS.md` |
| 2026-12-13 | codesmith | docs | Record the owner's acceptance of the marketing plan's recommendations (`GROWTH_PLAN.md` §13 row 24); list Nour as live and Sadim in public beta in `SAQR_TECH.md` §4 | `brand/GROWTH_PLAN.md`, `brand/marketing/PLAN.md`, `brand/SAQR_TECH.md`, `AGENTS.md` |
| 2026-12-13 | codesmith | docs | Add the December 2026 institutional audit (10 deliverables, 7 research files, 8 figures) | `brand/audit/2026-12/`, `AGENTS.md` |
| 2026-12-13 | codesmith | docs | Add the plan, status and change record with the Sadim code signing preparation | `brand/audit/2026-12/11-plan-and-status.md`, `brand/audit/2026-12/README.md`, `AGENTS.md` |
| 2026-12-13 | codesmith | content | Correct the public claims in audit `02-product-audit.md` §2.11: CGS page and report make "says when it is unsure" an evaluation goal and drop calibration from the design; CGS parts and Fitra in the planned tense with none passed and no model trained; TinyWorkLM writes one call and the application (Wasl's router) chains calls, no model trained yet; report version 1.2 with a revised-date note; principles drop "Built to last" until hardware ships and reword Open research (four principles); same in `SAQR_TECH.md` §3 | `src/content/products/{en,ar}/{cgs,twlm}.md`, `src/content/research/{en,ar}/sidra-cgs-report.md`, `src/components/{PrinciplesPage,CompanyPage}.astro`, `brand/SAQR_TECH.md`, `AGENTS.md` |
| 2026-12-13 | codesmith | docs | Add `brand/SLOTS.md` (the three proposed active slots, the cooling rule and door type, awaiting the founder) and the draft `brand/marketing/PROMISES.md` (one honest-limit promise per live product in EN and AR, not published) | `brand/SLOTS.md`, `brand/marketing/PROMISES.md`, `AGENTS.md` |
| 2026-12-13 | codesmith | docs | Update the December plan with the evening's status: each fix item marked done or waiting on the founder, the new pull requests across the repositories, and a list of what only the founder can do | `brand/audit/2026-12/11-plan-and-status.md`, `AGENTS.md` |

### 8.4 Before you finish
1. `pnpm lint` — clean.
2. `pnpm check` — clean (this also proves EN/AR i18n key parity).
3. `pnpm build` — succeeds (this also proves every content file's frontmatter is valid).
4. `AGENTS.md` updated: new rows in §3 for new files, §4 updated for behaviour changes, §7 updated for new gotchas, §8.3 row appended.
5. If you added a product or post: **also create the Arabic counterpart** and set `translationOf`.
6. State what you ran and what the result was. Never report "done" on a failing check.

### 8.5 Token discipline for the next agent
- To understand a feature, read **this map**, then open only the files it names.
- Do **not** read `git log`/`git show` to learn the current shape of the code — §3 and §7 record it, including the history's conclusions (e.g. Formatix was removed on purpose).
- Do **not** read all of `src/styles/base.css` or `src/components/Nav.astro` to style something small — grep the class name you need.
- Do **not** re-read `brand/*.md` for voice rules — §5 summarizes the binding constraints.
- If something here is wrong or missing, **fix this file** in the same commit. That is the highest-value edit you can make.

---

*Maintained by the agent team. Last verified against the working tree on 2026-12-09.*
