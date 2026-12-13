# Handover audit: SaqrCorp/saqrcorp.github.io

Audited on 13 December 2026 at `main` `6420250`. Line numbers refer to that commit.

## Summary for the next engineer

The repository is the Saqr Tech company website: a static Astro 5 site in English and Arabic, published by Cloudflare
Workers Builds on every push to `main`. It has no backend. The code is in good shape. It uses strict TypeScript, keeps
every design value in tokens, uses logical CSS for right-to-left layout, and fails loudly at build time on bad content.
Each language tree has thin route files that render shared components. The only parts that depend on runtime
behaviour are the Ask Wasl chat panel (`src/lib/assistant/`), which talks to the Wasl gateway, and the canvas on the
home page.

Start with `README.md` and `AGENTS.md` in the repository. The checks are `pnpm lint`, `pnpm check` and `pnpm build`;
there are no tests. The most important rules are the ones listed under Invariants in `AGENTS.md`: English and Arabic
parity, `redirectToDefaultLocale: false`, keeping `wrangler.jsonc`, and one site URL.

Pull requests from this handover:

- PR #46, "Move internal notes to the archive": https://github.com/SaqrCorp/saqrcorp.github.io/pull/46
- PR #47, "Handover cleanup": https://github.com/SaqrCorp/saqrcorp.github.io/pull/47

The audit found no high-severity bugs.

## Markdown triage

Kept in the repository: `README.md` (rewritten), `AGENTS.md` (cut from about 142,000 characters to a 105-line map),
`LICENSE`, `docs/CONTENT_GUIDE.md` (now holds the frontmatter reference), `docs/DEPLOYMENT.md` (trimmed),
`docs/DEPENDENCIES.md`, `docs/ICON-LICENSES.md`, and every file in `src/content/`, which are shipped pages.

Moved here: 104 files. These are 38 Markdown files and 66 images that belong to them. They cover `brand/audit/2026-12/`
(including `img/`), `brand/marketing/`, `brand/films/` (including the frames and captures), `brand/SAQR_TECH.md`,
`brand/GROWTH_PLAN.md`, `brand/SLOTS.md`, `brand/MARKETING_PLAN.md`, `brand/WEBSITE_CONTENT.md`,
`brand/WEBSITE_TONE.md`, `brand/ENGINEERING.md` and `docs/PERFORMANCE.md`. The full originals of `AGENTS.md` (with
the change log in its section 8.3), `README.md`, `docs/DEPLOYMENT.md` and `docs/CONTENT_GUIDE.md` are also kept here.

No code, test or CI file reads a moved file. The `brand/*.jpg` and `brand/*.png` originals are tracked in the
repository and were left there. The untracked `brand/SAQR/` design source is still read by the scripts.

## Findings

### Medium

1. FIXED (#47). `src/lib/assistant/render.ts:59`. Every numbered list in an assistant answer started at 1. When a
   model wrote "1. ...", then a paragraph, then "2. ...", each item showed as "1.". The renderer now sets `start` from
   the first number of the list.
2. FIXED (#47). `src/lib/assistant/turnstile.ts:39`. If the Turnstile script loaded but `window.turnstile` was
   missing, the rejected promise stayed cached. Every later message on the page then failed with `check_load` and
   never retried. The failure path now clears the cache, as the error path already did.
3. FIXED (#47). `src/components/ReportArticle.astro:49` and `src/components/ProjectArticle.astro:52`. `summary`
   defaults to `''`, so a report or project without one would ship an empty meta description and an empty JSON-LD
   description. Both pages now fall back to the title, as `NewsArticle.astro` already did.
4. OPEN. `src/lib/seo.ts:175` (`softwareApplication`). Every product page, including Nour (search), SShield
   (security) and Saqr Icons (design), declares `applicationCategory: ProductivityApplication`. This is wrong
   structured data for three of the four products. Suggested fix: add an optional `category` field to the products
   schema, using Google's list (for example `SecurityApplication`, `DesignApplication`, `UtilitiesApplication`), and
   default it to the current value. This was left open because it changes the content schema and needs the owner to
   choose the categories.
5. OPEN, owner. `src/lib/seo.ts:217`. The Organization `legalName` is "Saqr Tech for Software and Technology
   Development". The December audit says the entity is not registered under that name. Suggested fix: confirm the
   registered name, or remove `legalName` until there is one. It is also used in the footer copyright string.
6. OPEN, owner. `src/layouts/Base.astro:125`. `twitter:site` and `twitter:creator` name `@SaqrCorp`. Nothing in the
   repository shows that this account exists or belongs to the company. Suggested fix: confirm the account or remove
   both tags.
7. OPEN. There are no tests. The gates are lint, type check and build. The modules most likely to break without
   anyone noticing are pure and easy to test: the SSE parser in `gateway.ts`, `render.ts`, `announcements.ts`, the
   sitemap `serialize()` in `astro.config.mjs`, and `ogImageUrl`. Suggested fix: add `node --test` files for these.
   This needs a test runner script, which was not added because it changes the toolchain.

### Low

8. FIXED (#47). `src/styles/tokens.css:37`, `src/styles/base.css:15`. The legacy aliases `--color-text`,
   `--color-surface`, `--color-text-muted` and `--nav-height` duplicated `--text`, `--bg`, `--text-muted` and
   `--header-height`. `.band-ink` had to override both names. Usages now point at the real tokens, and the aliases
   and the unused `--ease-out-quart` are removed.
9. FIXED (#47). `src/lib/hero-field.ts:118`. The `goal` array on each line was written every frame and never read.
10. FIXED (#47). Stale or misleading comments: `src/lib/og.ts:11` (the OG path derivation is in `seo.ts`, not
    `Base.astro`), `src/lib/seo.ts:175` ("Wasl, the one product"), `src/components/ProjectArticle.astro:6` (all four
    products have screenshots), `src/layouts/Base.astro:146` (there are no filters), `src/layouts/Article.astro:55`
    (the labels are on `.prose`, not the body), and `src/i18n/helpers.ts:2` (the file comment sat between two
    imports).
11. FIXED (#47). Comments about past changes or competitors: `src/styles/tokens.css:134` (names other companies'
    sites) and `scripts/extract-brand-mark.mjs:17` (a removal note).
12. FIXED (#47). Exports used only in their own module: `toIsoDate` and `absoluteUrl` (`src/lib/seo.ts:45,51`) and
    `OgCard` (`src/lib/og.ts:58`).
13. FIXED (#46). Comments in `HomePage.astro`, `Nav.astro`, `base.css`, `.gitignore` and `ci.yml` pointed at
    sections of the old `AGENTS.md` that no longer exist.
14. OPEN. `src/components/ProductsIndex.astro:56`. The second button reads "About Wasl" for Wasl but shows only the
    bare name ("Nour", "SShield") for every other product. Suggested fix: add a `products_about: 'About {name}'`
    string in both languages and use it for every product. This was left open because it adds copy, and the Arabic
    needs the owner's native read.
15. OPEN. Copy-pasted English and Arabic route files: `src/pages/{en,ar}/research/[slug].astro`, `products/[slug]`,
    `news/[slug]`, `company/contact.astro` and `og/[...path].png.ts` differ only in the locale string. Astro's i18n
    routing needs a file in each tree, so the duplication is a few lines each. Suggested fix: move each
    `getStaticPaths` into `src/lib/content.ts` (for example `researchPaths(locale)`) and make the contact page a
    shared component like the others. The legal pages hold separate copy per language and should stay separate. This
    was left open because the saving is small and route changes need a build to verify.
16. OPEN. `src/lib/assistant/gateway.ts:138`. SSE frames are split on `\n\n` only. A gateway or proxy that sends
    `\r\n\r\n` would end every answer with `ended`. Wasl sends `\n` today. Suggested fix: normalise line endings in
    the buffer, taking care with a `\r` at the end of a chunk.
17. OPEN. `src/lib/assistant/panel.ts:300`. If the stream fails partway (for example `ended`), the part of the answer
    already written is removed along with the question, and Retry asks again. That is a deliberate choice; keeping
    the partial text with a note would match Wasl's own app better.
18. OPEN, owner. `src/pages/en/legal/privacy.astro:29` says the site "does not set cookies". The site itself sets
    none, but the assistant loads Cloudflare Turnstile from `challenges.cloudflare.com` when a guest session starts.
    Suggested fix: have someone check the privacy text against Turnstile's own data use.
19. OPEN. Biome 1.9 does not lint `.astro` files, so the inline scripts in `Base.astro`, `Nav.astro` and
    `index.astro`, and the frontmatter of every component, are not linted. Suggested fix: upgrade to Biome 2, which
    has partial `.astro` support. This was left open because it is a dependency change.
20. OPEN. `npx wrangler deploy` runs whatever Wrangler version is current. Suggested fix: pin `wrangler` as a dev
    dependency (with a row in `docs/DEPENDENCIES.md`). This was left open because it is a dependency change.
21. OPEN, owner. `.github/workflows/ci.yml:28` runs on a Blacksmith runner label. If the repository becomes public,
    pull requests from forks will get no runner. Suggested fix: decide on the runner when the visibility changes.
22. OPEN, owner. The `brand/*.jpg` and `brand/*.png` originals (about 1.1 MB, not served) are tracked. If the
    repository becomes public they become downloadable. Suggested fix: decide whether to keep them, then
    `git rm --cached` and ignore them if not.
23. OPEN. `Nav.astro` (448 lines), `HomePage.astro` (455), `WaslAssistant.astro` (539) and `og.ts` (540) are long,
    mostly because of scoped styles and the satori tree. They are readable in their current form. Splitting them
    would cause churn without changing behaviour.
24. OPEN. Small inconsistencies, left to avoid churn: `src/pages/404.astro:18` repeats `getDir`, and
    `src/components/AnnouncementBar.astro:11` types `lang` as `'en' | 'ar'` rather than `Locale`.

## Things the owner should know

- Other repositories' `AGENTS.md` files describe `brand/SAQR_TECH.md` as "copied from SaqrCorp/saqrcorp.github.io".
  The original now lives here at `md-archive/saqrcorp.github.io/brand/SAQR_TECH.md`.
- The `[CONFIRM]` items recorded in the old `AGENTS.md` still need the owner. They are the Arabic company name
  «صقر تك», the legal entity name, a native Arabic read of the 2026-12-09 and 2026-12-12 copy, and whether
  the CGS report body should lead with CGS. Its section 7 has the details.
- The Ask Wasl panel works only while the Wasl gateway lists this site's origin in `allowedOrigins` and the Turnstile
  widget lists the hostname. Both are set outside this repository (`docs/DEPLOYMENT.md`).

## Domain and launch

Added 2026-12-13 with SaqrCorp/saqrcorp.github.io#48. The site runs at saqrtech.sqr.workers.dev (Worker `saqrtech`,
Workers Builds, kimo).

- One place: `astro.config.mjs` `site:` (the site's own address) and `src/lib/site.ts` (`OPERATOR_NAME` and
  `OPERATOR_NAME_AR`, `CONTACT_EMAIL`, `X_HANDLE`, `GITHUB_URL`, `PRODUCT_ORIGINS` for Wasl, Nour, Sadim, SShield and
  icons, `WASL_URL`, `productHref`). `public/robots.txt` and the new `public/.well-known/security.txt` stay static and
  are in the runbook's edit table.
- Legal: JSON-LD no longer has a fixed `legalName`; it is emitted only when the operator differs from "Saqr Tech".
  The privacy page no longer says "Saqr Tech for Software and Technology Development is based in Cairo, Egypt"; it
  says "{OPERATOR_NAME} runs this website" (EN and AR). Footer and `LICENSE` read "© Saqr Tech". `AGENTS.md` no
  longer names the archive repository.
- Domain day: custom domain `DOMAIN` on `saqrtech`, proxied `www` with a Single Redirect to the apex; Turnstile "Wasl
  web" and Wasl `allowedOrigins` gain the new origins; one PR for `site:`, `robots.txt`, `CONTACT_EMAIL`,
  `security.txt`, product origins that already answer; Search Console and Bing; X and GitHub profile links.
- Secrets and variables: none in this repository; `PUBLIC_WASL_URL` stays unset; `CANONICAL_ORIGIN` on `saqrtech`
  only with the later redirect step.
- OPEN. The workers.dev redirect needs a Worker script on `saqrtech` (every page view then counts on kimo's
  100,000 a day) and breaks AGENTS.md's no-script rule. Decide before adopting it.
- OPEN. "based in Cairo" was removed; the terms' Cairo courts and Egyptian law lines stay. Confirm them with the
  registration.
- OPEN. `SITE_DESCRIPTION` and the company page still say "a technology company" («شركة تقنية»); not a registration
  claim, but reword if wanted.
- OPEN. Workers Builds failed on #48's preview while CI's lint, check and build passed; check the build log before
  domain day.
- OPEN. `security.txt` `Expires` (2027-12-01) needs renewing every year.

Org-wide order of work: `md-archive/LAUNCH-RUNBOOK.md`. This repository's steps: its `docs/LAUNCH-RUNBOOK.md`.
