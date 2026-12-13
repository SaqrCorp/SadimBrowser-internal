# Deployment

The site publishes through **Cloudflare Workers Builds** (the unified "Workers & Pages" flow). The repository is connected once in the Cloudflare dashboard; after that, every push to `main` runs `pnpm build` then `npx wrangler deploy`, which uploads `dist/` as static assets served from the `saqrtech` Worker. Nothing else is required to ship a change: a commit is the deploy.

Production URL: **<https://saqrtech.sqr.workers.dev/>**.

GitHub Pages was abandoned on 2026-11-28: the repository was private, and the free plan cannot serve Pages from a private repository. See `AGENTS.md` §7.11 for the decision record.

## `wrangler.jsonc`

```jsonc
{
  "name": "saqrtech",
  "compatibility_date": "2026-11-27",
  "assets": {
    "directory": "dist",
    "not_found_handling": "404-page"
  }
}
```

- `assets.directory` serves the static `dist/` output. There is no Worker script and no server runtime.
- `not_found_handling: "404-page"` answers every unmatched path with `dist/404.html`, the designed bilingual 404, with a 404 status.

Without this file, Wrangler auto-detects the Astro framework and tries to run `astro add cloudflare`, which installs the Cloudflare adapter, adds `workerd` as a dependency, and fails under pnpm's supply-chain policy (`ERR_PNPM_IGNORED_BUILDS`). A pure static site does not need the adapter. Do not delete the file, and do not add the `@astrojs/cloudflare` adapter.

## Cloudflare project settings

The `saqrtech` project is already connected. If it ever has to be recreated:

1. **Workers & Pages → Create → Import a repository** and select `SaqrCorp/saqrcorp.github.io`.
2. Project name: `saqrtech` (must match `name` in `wrangler.jsonc`).
3. Build command: `pnpm build`. Deploy command: `npx wrangler deploy`. No framework preset; `wrangler.jsonc` is authoritative.
4. Environment variable `NODE_VERSION=22`. pnpm 11 uses the `node:sqlite` builtin and needs Node ≥ 22.13; Node 20 dies with `ERR_UNKNOWN_BUILTIN_MODULE`. The repo's `.node-version` pins the same value.

## The site URL

Every absolute URL in the build (canonical, hreflang, `og:url`, `og:image`, JSON-LD and the sitemap) derives from `site:` in `astro.config.mjs`, currently `https://saqrtech.sqr.workers.dev`. `public/robots.txt` carries the sitemap URL and must match. Change both together.

## CI

`.github/workflows/ci.yml` is the quality gate: `pnpm install --frozen-lockfile`, `pnpm lint`, `pnpm check`, `pnpm build` on every push to `main` and every pull request, on Node 22. It does not deploy, and Cloudflare builds independently, so a red CI run does not block a deploy.

## The Wasl assistant

Every indexable page carries the "Ask Wasl" assistant (`src/components/WaslAssistant.astro`), which talks to the Wasl gateway from the visitor's browser as a guest. The gateway address is `WASL_URL` in `src/lib/wasl.ts`: `https://wasl.sqr.workers.dev` unless `PUBLIC_WASL_URL` is set at build time.

**Prerequisite on the Wasl side (in place since 2026-12-09).** The gateway answers cross-origin requests only from origins in `allowedOrigins` in its `WASL_CONFIG` (a secret on the `wasl` Worker), and `POST /api/guest/session` refuses an origin it does not know. The site's origin is listed:

```json
"allowedOrigins": ["https://saqrtech.sqr.workers.dev"]
```

Without it the assistant opens, but every request fails and the panel shows "Could not reach Wasl". The gateway accepts Turnstile tokens from hosts in `allowedOrigins`, so the same entry covers its side of the bot check. The Turnstile widget itself only renders on hostnames listed for it in the Cloudflare dashboard (Turnstile, the "Wasl web" widget, Hostname management); `saqrtech.sqr.workers.dev` is listed there. A custom domain for this site needs its own entry in both places.

Checked on 2026-12-09: the gateway sends `access-control-allow-origin: https://saqrtech.sqr.workers.dev` on `GET /api/guest` and on the preflights for `/api/guest/session` and `/api/chat`, and the panel opens with the guest allowance and the Turnstile check. Turnstile fails its check in an automated browser, so an answer from start to finish can only be tested by a person on the live site.

The site's guests share Wasl's guest allowance per address (`accounts.guest.messages`): a visitor who used their free messages in the Wasl app has none left here, and the other way round.

**Local development.** Run a Wasl gateway (see Wasl's `docs/DEPLOYMENT.md`) with `http://localhost:4321` and `http://127.0.0.1:4321` in its `allowedOrigins`, then build this site against it:

```sh
PUBLIC_WASL_URL=http://127.0.0.1:8787 pnpm build && pnpm preview --host 127.0.0.1 --port 4321
```

Do not set `PUBLIC_WASL_URL` in the Cloudflare build: production uses the hosted service.

## Custom domain

Add it in the Cloudflare dashboard (Workers & Pages → `saqrtech` → Settings → Domains & Routes), then set `site:` in `astro.config.mjs` to the new origin and update `public/robots.txt`. `SITE_URL` propagates everywhere else. Do not add a `base`: the site is served from the domain root.

## Alternatives

Any static host with a Git integration works with this repository; the build is `pnpm build` producing a plain `dist/` directory:

- **Netlify**: new site from Git, build command `pnpm build`, publish directory `dist`, `NODE_VERSION=22`. Netlify reads the `packageManager` field and installs with pnpm.
- **Vercel** (Hobby plan): zero-config for Astro, but the Hobby terms are for personal, non-commercial projects, so not suitable for a company site.
- **GitHub Actions + Wrangler**: build in CI and run `wrangler deploy` from a workflow step with a `CLOUDFLARE_API_TOKEN` secret. The Git integration above is simpler.
