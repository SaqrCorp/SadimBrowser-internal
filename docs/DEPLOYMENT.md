# Deployment

How Sadim's update server and website reach `https://sadimbrowser.sqr.workers.dev`. Status, 2026-12-11: written and
tested, not deployed. Why it is built this way and what it costs: `docs/RELEASE_ENGINEERING.md` section 3.

## What is deployed

One Cloudflare Worker, `sadimbrowser` (`updates/worker/wrangler.toml`), on the account `kimo`, whose workers.dev
subdomain is `sqr` (owner's decision, 2026-12-11). The account also runs `wasl`, `saqrtech` and `icons`, and soon
`nour` and `nour-ingest`; all of them share Workers Free's 100,000 Worker requests a day.

| Path | Answered by | Counts toward the daily limit |
| --- | --- | --- |
| Every page and file of the website, including `/` and `/update-log/` | Static assets from `site/dist/` | No |
| `/update/6/...` (Sadim's update checks) | `updates/worker/src/update.js`, from `updates/channels.json` | Yes |
| Anything else | `updates/worker/src/site.js`: the 404 page | Yes |

Static assets are served before the Worker runs; there is no `run_worker_first`. The `_headers` file in `site/dist/`
sets the content security policy and cache lifetimes on static responses only, so the Worker sets the same headers on
the 404 page itself.

## Deploy from CI (the normal way)

`.github/workflows/deploy-site.yml` runs on every push to `main` that changes `site/`, `updates/worker/`,
`updates/channels.json`, the Sadim mark or the bundled faces, and by hand from the Actions tab. It builds the site,
runs the site's and the Worker's tests, then runs `npx wrangler@4.173.1 deploy`. It does nothing until the owner does
these steps, once:

1. Cloudflare dashboard, account `kimo`: My Profile, API Tokens, Create Token, template "Edit Cloudflare Workers".
   Limit it to the account `kimo` (Account Resources) and no zones (Zone Resources: none needed for workers.dev).
2. GitHub, repository Settings, Environments, New environment `production`. Deployment branches and tags: Selected,
   add `main`. Add the environment secret `CLOUDFLARE_API_TOKEN` (the token) and the environment variable
   `CLOUDFLARE_ACCOUNT_ID` (the `kimo` account's ID, shown on the account's Workers overview page).
3. Repository Settings, Secrets and variables, Actions, Variables: add `DEPLOY_ENABLED` with the value `true`.
4. Actions, Deploy site, Run workflow, on `main`. The site is then at `https://sadimbrowser.sqr.workers.dev/`.

To pause deploys, set `DEPLOY_ENABLED` to anything but `true`; the deployed version keeps serving.

## Deploy by hand

From a checkout of `main`, with Node 24:

```sh
node site/build.mjs
node --test site/tests/*.test.mjs
cd updates/worker
node --test
npx wrangler@4.173.1 login        # once, as the kimo account
npx wrangler@4.173.1 deploy
```

`npx wrangler@4.173.1 dev` in `updates/worker/` serves the same Worker and site at `http://127.0.0.1:8787` without
deploying anything; it is how the site's screenshots were taken.

## Stop updates at once

Cloudflare dashboard, account `kimo`, Workers and Pages, `sadimbrowser`, Settings, Variables and Secrets, Add:
`SADIM_HALT`, type Text, value `release` (or a comma list such as `beta,release`, or `all`), Deploy. Every update check
on those channels gets an empty answer. `keep_vars = true` in `wrangler.toml` keeps the variable through later
deploys; delete it to resume. `docs/RELEASE_ENGINEERING.md` section 4 has the reviewed path.

## Roll back the Worker

Workers keep the last 100 versions. Dashboard, `sadimbrowser`, Deployments, pick the previous version, Rollback; or
`npx wrangler@4.173.1 rollback` in `updates/worker/`. Then revert the change on `main`, or the next deploy brings it
back.

## Watch the free limit

The account's Worker requests per day: dashboard, account `kimo`, Workers and Pages, Overview; or Cloudflare's
GraphQL analytics, `workersInvocationsAdaptive` grouped by `date` and `scriptName`. Static asset requests are not in
these numbers and are not limited. The budget and what to do when it runs short: `docs/RELEASE_ENGINEERING.md`
section 3.

## A custom domain later

A domain needs a new `patches/0030` with the new host and a release that ships it while the workers.dev host still
answers; installs that never update past that release keep asking the old host. Keep `sadimbrowser.sqr.workers.dev`
deployed for as long as any such install may exist.
