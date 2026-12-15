# Move: taking a project to another Cloudflare account or owner

How to move each project to an account the new owner controls, without breaking installed apps or signed-in
people. Nour is written out in full as the worked example; the others list only what differs. Each repository's
`docs/HANDOVER.md` has its own short version and links here.

Two rules hold for every move:

1. **Old addresses keep answering.** Installed Sadim builds, Playground builds, Wasl and other products call
   `*.workers.dev` and `*.saqrcorp.tech` addresses written into them. Add the new place beside the old one; never
   remove an old host until every caller has moved (each repository's AGENTS.md says the same).
2. **Data before traffic.** Copy the data, check it, then point traffic at the new place. Keep the old account
   untouched (read only) for 30 days as the rollback.

Free limits are per account (Workers Free: 100,000 requests a day, 5 Cron Triggers; D1 Free: 10 databases, 5 million
rows read and 100,000 written a day). Moving a project to its own account gives it its own limits; merging projects
into one account adds their use together. Check [INVENTORY.md](INVENTORY.md) before merging.

Contents: [Moving a GitHub repository](#moving-a-github-repository) · [Domain](#domain) · [Nour](#nour) ·
[Wasl and Saqr ID](#wasl-and-saqr-id) · [Community](#community) · [SShield](#sshield) · [Sadim](#sadim) ·
[Company site and CMS](#company-site-and-cms) · [Icons site](#icons-site) · [Playground](#playground) ·
[Zaki-Chat](#zaki-chat) · [Model and research repos](#model-and-research-repos)

## Moving a GitHub repository

Transferring a repository to another organisation (Settings, General, Transfer) keeps issues, pull requests,
releases and stars, and GitHub redirects the old address. It does **not** keep repository secrets, variables or
environments: re-enter them from [SECRETS.md](SECRETS.md) before the first workflow runs. Two repositories must
**not** be renamed or transferred while installed apps exist: `SaqrCorp/SadimBrowser` (Sadim's updater reads
`https://github.com/SaqrCorp/SadimBrowser/releases/download/updates/...`) and the Playground's releases repository
(`RELEASES_REPO`). Whether GitHub's redirect covers release downloads after a move was not verified
[OWNER TO CONFIRM], so treat both names as fixed. Workers Builds triggers (site, icons)
must be reconnected in Cloudflare after a transfer.

## Domain

`saqrcorp.tech` is registered at Namify, served by Cloudflare on kimo, with DNSSEC on.

To move the zone to another Cloudflare account: (1) at Namify, remove the DS record and wait 48 hours (DNSSEC off
safely); (2) add the zone on the new account (Free plan), copy every record ([INVENTORY.md](INVENTORY.md) section 6),
Email Routing rules and the `www` redirect rule; (3) change the name servers at Namify to the new pair; (4) when the
new account shows the zone active, turn DNSSEC on there and add its new DS at Namify; (5) move each Worker's custom
domain (they cannot point across accounts, so the Workers on kimo move first or forwarders are redeployed on the new
account). Skipping step 1 takes every product offline.

To move the registration to another registrar: unlock at Namify, get the transfer code, start the transfer at the
new registrar. Name servers and DNSSEC can stay as they are. A transfer adds a year and is paid.

## Nour

Nour runs on its own account (workers.dev subdomain `nourengine`): Workers `search`, `nour-ingest`, `about`; D1
`nour-news` (and `nour-web-0` to `nour-web-7` once the web index is on); queue `nour-ingest`; Workers AI. Readers
reach it at `nour.saqrcorp.tech` through `nour-forwarder` on kimo. Shards (Wikipedia, Wiktionary, links, Quran, web)
are GitHub Releases in NourSearch, rebuilt by workflows; only D1 holds data that cannot be rebuilt (accounts,
settings, the waitlist and the rolling 45 days of news). Sources: NourSearch `docs/DEPLOYMENT.md`,
`docs/LAUNCH-RUNBOOK.md`, `worker/src/identity.ts`.

**Callers that must keep working**: installed Sadim builds and Wasl call `https://search.nourengine.workers.dev`
(`/search`, `/api/v1/*`) and will for good. A workers.dev subdomain belongs to one account and cannot be moved. So
either keep the old account with a small Worker named `search` that forwards every request to the new account
(the same as `forwarder/`, pointed at the new address), or keep the old account as it is. Do not delete it.

### Steps

1. **New account.** Sign up at Cloudflare with the company address, two-factor on. Workers and Pages, pick a
   workers.dev subdomain (the new `<sub>`). Note the account id.
2. **Token.** Manage account, Account API tokens, Create: template "Edit Cloudflare Workers", add D1 Edit, Queues
   Edit, Workers AI Edit, Account Analytics Read; this account only; an end date a year out.
3. **GitHub.** NourSearch, Settings, Secrets and variables, Actions: replace `CLOUDFLARE_API_TOKEN` (secret) and
   `CLOUDFLARE_ACCOUNT_ID` (variable). Leave `DEPLOY_ENABLED` off for now. Clear `D1_DATABASE_ID` (the deploy finds or
   creates `nour-news` by name).
4. **Code.** One pull request: `NOUR_SUBDOMAIN` in `worker/src/identity.ts` to `<sub>` (the deploy checks the
   account's subdomain against it), the search and About origins there and in `landing/wrangler.toml`, the
   forwarder's `SEARCH_WORKER_ORIGIN` and `ABOUT_ORIGIN` in `forwarder/wrangler.toml`, and every literal
   `worker/test/identity.test.ts` lists. Keep `search.nourengine.workers.dev` in the lists of accepted old hosts.
5. **Shards.** Actions, run "Wiki build" (and "Links build", "Web build" if used) once, or keep the newest releases:
   the deploy reads releases from the repository, not the account.
6. **First deploy.** Set `DEPLOY_ENABLED` to `true`, run Deploy by hand. It creates `nour-news` and the queue
   `nour-ingest`, applies the migrations, deploys `about`, `search` and `nour-ingest`, checks the live Workers and
   prints a D1 bookmark.
7. **Secrets.** `npx wrangler secret put` on the new account, from [SECRETS.md](SECRETS.md#nour): on `search`:
   `NOUR_CONNECT_SECRET` (the same value as Wasl's, or a new one set on both at once), `DATA_API_KEYS`,
   `QUERY_COUNT_KEY`; on `nour-ingest`: `EIA_API_KEY`.
8. **Data.** On the old account: `npx wrangler d1 export nour-news --remote --table=<table> --output=<table>.sql`
   for each of `nour_accounts`, `nour_sessions`, the waitlist tables and the news tables. A whole-database export is
   refused because of the FTS5 table `docs_fts`: export tables one by one, load them with
   `npx wrangler d1 execute nour-news --remote --file=<table>.sql` on the new account, then rebuild the search table
   (`INSERT INTO docs_fts(docs_fts) VALUES('rebuild')`). News can also be left to refill: the ingest Worker writes new
   stories every 15 minutes and 45 days is the whole window.
9. **Saqr ID.** In Wasl, the client `nour` returns to `SEARCH_ORIGIN`'s `/auth/callback`: add the new search origin
   beside the old one in Wasl's Connect client list (`packages/core/src/connect.ts`), deploy Wasl, then deploy Nour.
10. **Forwarder.** On kimo, `cd forwarder && npx wrangler deploy` with the new origins (by hand, kimo's account id).
    `nour.saqrcorp.tech` now serves the new account.
11. **Old account.** Replace the old `search` Worker with a forwarder to the new address (keeps installed Sadim and
    Wasl working), and stop the old `nour-ingest` cron (delete its trigger) so two copies do not crawl the same feeds.
12. **Verify.**
    `curl -sI https://nour.saqrcorp.tech/` (200), `curl -s "https://nour.saqrcorp.tech/search?q=test&format=json"`,
    `curl -s https://search.nourengine.workers.dev/api/v1/health` (answers through the old account),
    `curl -s https://<new search address>/api/v1/health`, a sign-in with Saqr ID, and a Wasl question that cites Nour.
13. **Rollback.** Redeploy the forwarder on kimo with the old origins (`git checkout` the previous
    `forwarder/wrangler.toml`), restore the old `search` Worker on the old account with
    `npx wrangler rollback` to its last `main@<commit>` version. The old D1 was never changed.

## Wasl and Saqr ID

Workers `wasl` and `id` on kimo, D1 `wasl` (every account, chat and memory), Durable Objects `NOTEBOOKS` and `SYNC`,
Analytics Engine `wasl_events`, service bindings `id` to `wasl#SaqrId` and `wasl` to `sadimbrowser`. Every product
signs in here, so it moves last and with the most care.

- Service bindings only work inside one account: `wasl`, `id` and `sadimbrowser` move together, or the bindings are
  replaced by HTTPS calls (a code change).
- Durable Objects cannot be exported. Notebook hubs and sync state are rebuilt by clients; check
  `server/src/notebook/` and `server/src/sync/` before relying on that.
- D1: take a backup first ([OWNER-STEPS.md](OWNER-STEPS.md) steps 1 and 2), then load it into the new `wasl`
  database (Wasl `docs/PIPELINE.md`, "Restore drill", steps 2 to 4, with the real name).
- Secrets: every Worker secret in [SECRETS.md](SECRETS.md#wasl-and-saqr-id). `PASSWORD_PEPPER` must be the same
  value or every password stops working. `WASL_CONFIG` carries the model keys.
- `server/wrangler.toml` names kimo's account id literally (finding F11): change it in the same pull request.
- Custom domains `wasl.saqrcorp.tech`, `id.saqrcorp.tech` follow the zone ([Domain](#domain)). `wasl.sqr.workers.dev`
  and `id.sqr.workers.dev` stay on kimo: keep forwarders there, because the Playground's older builds and Community
  call them.
- Firebase (`wasl-chat-99381`): add the new hosts to Authorized domains before switching.
- Verify: `https://wasl.saqrcorp.tech/api/health?deep=1` shows `"db":"ok"`; sign in on Wasl, Saqr ID, Community and
  Nour.

## Community

Backend Worker `community` and D1 `community` on the SShield account; the front Worker `community` on kimo serves
`community.saqrcorp.tech`. Community `docs/DEPLOYMENT.md` and `docs/LAUNCH-RUNBOOK.md`.

- Backend to a new account: new token, `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in GitHub, export D1
  `community` (table by table if FTS5 refuses a whole export, as Nour), deploy, load, re-set `WASL_CONNECT_SECRET`,
  `TURNSTILE_SECRET`, `FRONT_SECRET`. Change the backend's address in `src/identity.ts` and the front's target.
- `FRONT_SECRET` must be equal on both Workers.
- `community.sshield.workers.dev` cannot move; the front is the only public way in, so only the front's target
  changes.

## SShield

Workers `secure` (page and waitlist, D1 `sshield-waitlist`) and `sadim-shield-crawler` (D1, Browser Rendering) on the
SShield account; `sshield` forwarder on kimo; `sadim-shield` (signed bundles) on kimo.

- Installed Sadim builds fetch bundles from the address in `server.json` `server`. Keep the old address answering.
- The signing key (`SADIM_SHIELD_SIGNING_KEY`) does not change with a move; the public key is pinned in Sadim.
- Decide the live crawler first ([OWNER-STEPS.md](OWNER-STEPS.md) step 7).
- Hosts change in `server.json` only (`tools/set-host.mjs`).

## Sadim

Worker `sadimbrowser` (site, crash intake, D1 `sadim-crashes`) on kimo, bound to `wasl` both ways; updates are GitHub
Releases. Moves with Wasl (service binding). `launch/hosts.json` is the one place for hosts. `sadimbrowser.sqr.workers.dev`
is written into installed builds as the crash address: keep it answering. The update address is GitHub's, so a
Cloudflare move does not touch updates.

## Company site and CMS

Workers `saqrtech` (Workers Builds) and `cms` (by hand) on kimo. Nothing stored. To move: connect the repository in
the new account's Workers Builds, add the custom domain, recreate the Access app "Saqr Tech CMS" and its policy, and
deploy `cms` with `npx wrangler deploy` in `cms/`. `site:` in `astro.config.mjs` and `src/lib/site.ts` are the one
place for hosts.

## Icons site

Worker `icons` (Workers Builds) on kimo; the npm package with `NPM_TOKEN`. Reconnect Workers Builds, add the custom
domain. Sadim and the products fetch icons at a pinned commit from GitHub, not from this site, so a move does not
break builds.

## Playground

No Cloudflare. Releases go to the repository named by `RELEASES_REPO` with `RELEASES_TOKEN`; installed apps check
that repository's releases for updates, signed with `TAURI_SIGNING_PRIVATE_KEY`. Moving the releases repository
breaks updates for installed copies unless GitHub's redirect covers it; keep the key the same.

## Zaki-Chat

Nothing deployed. The app reads public `SaqrCorp/zaki*` repositories on Hugging Face; moving the Hugging Face
organisation needs a new app build with the new name.

## Model and research repos

`ZakiPipeline`, `twlm-model-dev`, `D-MoE-Research`, `CGS-Research`, `Actopoth`: code on GitHub, checkpoints in
private Hugging Face repositories under `SaqrCorp`. To move: transfer the Hugging Face repositories (Settings, Rename
or transfer) and update the repository ids in each repository's configs and notebooks. Sidra and CGS checkpoints
stay private on any account.
