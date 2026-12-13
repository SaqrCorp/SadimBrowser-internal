# icons.saqrtech.github.io: handover audit (13 December 2026)

## Summary for an engineer

Saqr Icons is 2,055 SVG files in `icons/outline/` with their metadata in `metadata/`. Everything else is generated
from those two folders: the packages in `packages/` (core, React, Svelte and `saqr-icons`), the icon font
(`scripts/font-building/`), the ZIP archives (`scripts/release/`) and the Vite catalogue in `website/`, served by an
assets-only Cloudflare Worker. `README.md` covers setup, build, test and deploy; `docs/RELEASES.md` covers publishing.

The code is small and readable, generated files are not committed, and `scripts/validation/validate-icons.mjs` guards
the sources well. The weak spots are the workflows (CI not pinned by commit, publishing on a paid runner) and the
React and Svelte packages, which the site advertises but nobody can install yet.

Audited: `scripts/`, `packages/`, `website/src`, `website/scripts`, `tests/`, workflows. `scripts/extraction/` (the
one-time Figma sheet import) was read only at its entry. `AGENTS.md` is gitignored and was left alone.

Pull requests: Markdown move #6 (https://github.com/SaqrCorp/icons.saqrtech.github.io/pull/6), cleanup #7
(https://github.com/SaqrCorp/icons.saqrtech.github.io/pull/7).

## Findings

### Medium

1. **Core lookups returned Object.prototype members.** FIXED (#7). `getIcon` and `renderIconSvg` read the registry
   with a plain index, so `getIcon("toString")` returned a function and `renderIconSvg("constructor")` drew an SVG
   with `viewBox="undefined"` instead of throwing. Now own keys only (`packages/core/src/index.ts:23`); test in
   `tests/icons.test.mjs`.
2. **The site offers install snippets for packages that are not on npm.** OPEN. `website/src/icon-dialog.ts:53` and
   `:54` show `@saqr-tech/icons-react` and `@saqr-tech/icons-svelte` imports; the README says they are unpublished
   and there is no publish workflow for them. Suggested: hide those two tabs until they are published, or publish
   them (needs the `@saqr-tech` npm organization).
3. **CI actions are not pinned and the job has no timeout.** OPEN. `.github/workflows/ci.yml:17`, `:21`, `:24` use
   tags (`@v7`, `@v6`); `publish-npm.yml` pins by commit. Suggested: pin `actions/checkout`, `pnpm/action-setup` and
   `actions/setup-node` to commit SHAs with a version comment and add `timeout-minutes`.
4. **The npm publish job runs on a Blacksmith runner.** OPEN. `.github/workflows/publish-npm.yml:22` uses
   `blacksmith-4vcpu-ubuntu-2604` while CI uses GitHub's free runner. The org's Blacksmith spend was over its limit on
   12 December, so a tag push may never start a job. Suggested: `ubuntu-24.04`, as the public SShield repository does.

### Low

5. **Svelte icons labelled with aria-labelledby were hidden from screen readers.** FIXED (#7).
   `packages/svelte/scripts/generate.mjs:52` now treats `aria-labelledby` as a label, as the React component does.
6. **optimize-svgs entry check.** FIXED (#7). `scripts/optimization/optimize-svgs.mjs:32` threw when imported with no
   `argv[1]` and ran for any file of that name; now compares with `fileURLToPath`.
7. **Copy button could keep saying "Copied".** FIXED (#7). A second click within 1.5 s saved "Copied" as the label to
   restore (`website/src/icon-dialog.ts:23`).
8. **Category ZIPs are built and never served.** OPEN. `scripts/release/build-archives.mjs:8` writes one ZIP per
   category; `website/scripts/prepare-assets.mjs` copies only the full archive. Suggested: publish and link them, or
   stop building them.
9. **Duplicated generator helpers.** OPEN. `toPascalCase` and `extractInnerSvg` are copied in the React, Svelte and core
   generators, `website/scripts/prepare-assets.mjs` and `website/src/icon-dialog.ts:8`; a change to component naming
   must be made in three places or the site's snippets name a component that does not exist. Suggested: one shared
   `scripts/lib/names.mjs` for the Node scripts, and a test that the site's names match the React package's.
10. **The modal close waits for animationend.** OPEN. `website/src/icon-dialog.ts:337`: if the animation does not run
    (for example a stylesheet change removes it), the dialog never closes. Suggested: a timeout fallback.
11. **The website build skips missing fonts and archives silently.** OPEN. `website/scripts/prepare-assets.mjs` copies
    them only if present, so `pnpm --filter saqr-icons-website build` alone ships a site whose stylesheet and ZIP
    links 404. `pnpm build` runs the steps in order, and the tests check the outputs, so CI is safe. Suggested: fail
    when they are missing.

## For the owner

- Decide whether to publish `@saqr-tech/icons`, `-react` and `-svelte` (finding 2); until then the site's React and
  Svelte tabs point at packages that do not exist.
- Add `NPM_TOKEN` and push `icons-v<version>` to publish `saqr-icons` (`docs/RELEASES.md`), after moving the job off
  Blacksmith (finding 4).

## Domain and launch

Added 2026-12-13 with SaqrCorp/icons.saqrtech.github.io#8. Served at icons.sqr.workers.dev (Worker `icons`, kimo) and
at the GitHub Pages address saqrcorp.github.io/icons.saqrtech.github.io/.

- One place: `site.config.json` (`iconsOrigin`, `companyOrigin`, `repository`, `contactEmail`, `operator` EN and
  AR, `redirectHosts`), read by `website/src/constants.ts`, `worker/index.js` and the package generator.
  `tests/site-config.test.mjs` keeps every literal (HTML, sitemap, robots, READMEs, package `homepage`) in step and
  fails on registered-company wording.
- Legal: the footer copyright no longer names "Saqr Tech for Software and Technology Development"
  («صقر تك لتطوير البرمجيات والتقنية»); it reads `© {year} {operator}`. Licences already named the trade name.
- Domain day: custom domain `icons.DOMAIN`, keep workers.dev on; one PR for `site.config.json` (with
  `redirectHosts: ["icons.sqr.workers.dev"]`) and the literals; repository Website field; Search Console and Bing.
  Never add a `CNAME` file or rename the repository.
- New Worker script: `worker/index.js` runs only for `/`, `/ar`, `/ar/`; `/generated/*` and other files are never
  redirected. Page views of those paths now count on kimo's 100,000 a day.
- OPEN. The npm org `saqr-tech` must exist before any `@saqr-tech/*` publish; its availability was not checked.
- OPEN. The redirect is untested until its first production deploy.
- OPEN. Whether the `LICENSE-MIT`, `NOTICE` and CC BY holder moves to the registered name after registration.

Org-wide order of work: `md-archive/LAUNCH-RUNBOOK.md`. This repository's steps: its `docs/LAUNCH-RUNBOOK.md`.
