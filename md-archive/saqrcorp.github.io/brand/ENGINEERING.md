# ENGINEERING.md — Saqr Tech Website: Architecture and Code Standards

Read with `SAQR_TECH.md` and `WEBSITE_CONTENT.md`. Visual rules (palette, type, icons) live in `src/styles/tokens.css` and `AGENTS.md` §4.4 and §4.8. This file governs **how the code is built**. Violating it is a failed task even if the site "works".

---

## 1. Architecture decision

**Static site, content in Markdown, Git as the CMS. No backend, no database, no admin panel at launch.**

Flow: edit or add a `.md` file in GitHub → push → CI builds → deployed. Rendering, layout, and styling come from the file's location and frontmatter.

Add a backend only when a concrete need appears (accounts, forms, comments, dynamic data). It then lives in a **separate service**, never inside this repo's build.

Out of scope here: Formatix and Wasl apps (own repos). Each product keeps its own README/docs in its own repo; the website links to it. Standalone paper sites, if wanted, are separate static repos on subdomains.

Supersedes the earlier Supabase / Directus / Meilisearch plan for the marketing site.

---

## 2. Stack (fixed; do not substitute without written justification)

| Concern | Choice | Why |
|---|---|---|
| Framework | **Astro** (static output) | Content-first, ships near-zero JS, native Markdown/MDX, typed content collections |
| Language | **TypeScript, `strict: true`** | No `any`, no `@ts-ignore` |
| Content | Astro **content collections** + **Zod schemas** | Frontmatter validated at build; bad content fails the build |
| Styling | **Plain CSS** with custom-property design tokens and **CSS logical properties** | Small, readable, RTL/LTR correct by construction. No utility-class soup |
| Fonts | Self-hosted via **Fontsource**, subset, `font-display: swap` | No third-party requests |
| Math (papers) | Not implemented. Planned: `remark-math` + `rehype-katex`, loaded only on pages that use it | Pay only where needed |
| Search | Not implemented. Planned: **Pagefind** (static, client-side) | No server |
| Lint + format | **Biome** (single tool) + `astro check` | One config, fast, consistent |
| Package manager | **pnpm** | Locked, fast |
| Hosting | **Cloudflare Workers Builds**, static assets only (`wrangler.jsonc`) | Builds and deploys on every push to `main` |
| CI | GitHub Actions: install → lint → typecheck → build (no link check yet) | Gate; Cloudflare deploys independently |

**Dependency budget:** at most ~8 production dependencies. Every addition needs a one-line reason in `docs/DEPENDENCIES.md`. Prefer platform features (CSS, HTML, `Intl`) to libraries. No UI component libraries. No animation libraries; CSS transitions only.

---

## 3. File tree (target; do not add folders beyond this without reason)

```
saqrcorp.github.io/
├─ brand/                   SAQR_TECH.md, WEBSITE_CONTENT.md, ENGINEERING.md
├─ docs/                    CONTENT_GUIDE.md, DEPENDENCIES.md, DEPLOYMENT.md, ICON-LICENSES.md
├─ public/                  static assets: brand marks, icons, favicon, robots.txt (OG cards are generated at build)
├─ src/
│  ├─ content.config.ts     all collection schemas (Zod)
│  ├─ content/
│  │  ├─ research/{en,ar}/  one .md per report
│  │  ├─ products/{en,ar}/  one .md per product
│  │  └─ news/{en,ar}/      one .md per post
│  ├─ components/           small, single-purpose .astro components
│  ├─ layouts/              Base.astro, Article.astro, SubWebsite.astro
│  ├─ pages/{en,ar}/        mirrored route trees, plus index.astro and 404.astro
│  ├─ i18n/                 ui strings (en.ts, ar.ts), helpers
│  ├─ styles/               tokens.css, base.css, prose.css
│  └─ lib/                  content queries, SEO/JSON-LD, OG cards, announcements
├─ astro.config.mjs
├─ biome.json
├─ tsconfig.json
└─ README.md
```

---

## 4. Content model (enforces the proof rule in code)

Schemas in `src/content.config.ts`:

- **research:** `title`, `date`, `version`, `type` (free text; in use: report | paper | policy), `summary`, `pdf?`, `authors[]`, `lang`, `category?`
- **products:** `name`, `domain` (enum: research | software), `updated` (date), `summary`, `repo?`, `url?`, `credit?`, `lang`, `order?`
- **news:** `title`, `date`, `category` (free text; in use: Release), `summary`, `lang`, `authors?`

Only `title` (or `name` for products) is required; every other field has a default (see `AGENTS.md` §4.6). A missing title or a `domain` outside its enum **fails the build.**

Rendering: Markdown body renders through the `Article` layout with prose styles. Language switch resolves by matching slug in the other locale folder; if no translation exists, link to the language index. Never auto-translate.

---

## 5. Code standards

**Structure**
- One responsibility per file. Components under ~120 lines; any file over ~200 lines must be split.
- No "god" files: no file that fetches, transforms, and renders. Queries in `lib/`, presentation in `components/`.
- Flat, predictable naming: components `PascalCase.astro`, modules `camelCase.ts`, content `kebab-case.md`.
- Co-locate nothing exotic; no barrel-file chains; no deep nesting beyond three levels.

**Quality**
- No `any`. No `@ts-ignore`. No lint suppressions without a comment explaining why.
- No dead code, no commented-out code, no unused exports or dependencies.
- No magic values: colors, spacing, sizes, and breakpoints come from tokens in `tokens.css`.
- No inline styles. No `!important`. No per-component duplicated CSS.
- No hard-coded user-facing strings in components. Use `i18n/` strings or content.
- Never swallow errors (`catch {}`) or fake results to make something render. Fail loudly at build time.
- Comments explain **why**, not what. Public helpers get a one-line doc comment.
- Use logical CSS (`margin-inline-start`, `padding-block`, `text-align: start`). No `left`/`right` for layout.

**Accessibility and performance (hard requirements)**
- Semantic HTML, one `<h1>` per page, visible focus states, WCAG AA contrast, `lang` and `dir` set per page.
- Works with JavaScript disabled for all content.
- Targets: Lighthouse ≥ 95 in all categories; page weight under ~150 KB excluding fonts; no layout shift.

**SEO**
- Per-page `<title>`, description, canonical, OpenGraph, `hreflang` for EN/AR, sitemap, robots.txt, RSS for News.

---

## 6. Working rules for the agent

1. **Plan before coding.** Output the file tree and the list of files you will touch. Wait for approval on structural changes.
2. **One task at a time.** Small, reviewable commits (`feat:`, `fix:`, `docs:`, `chore:`). No giant diffs.
3. **Do not invent content or features.** Follow `WEBSITE_CONTENT.md` verbatim.
4. **Verify before reporting done:** `pnpm lint`, `pnpm check`, `pnpm build` must all pass. State what you ran and the result.
5. **No new dependency** without adding its reason to `docs/DEPENDENCIES.md`.
6. **If blocked or unsure, ask.** Do not bypass a failing check, loosen a schema, or hard-code a workaround.
7. **README** must let a new developer run, build, and add a content file in under five minutes.

---

## 7. Definition of done

- Build, lint, and typecheck pass in CI.
- EN and AR routes render correctly in RTL and LTR.
- Adding a valid `.md` file under `src/content/` publishes a correctly rendered page with no code change.
- An invalid file fails the build with a clear message.
- No file exceeds limits in §5; no unused code or dependencies.
