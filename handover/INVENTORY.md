# Inventory: every service and account

Every account, service and resource Saqr Tech's projects use, what it is for, which repository uses it, its free
limit and who holds the login. Read on 2026-12-15 from the Cloudflare API (read only, main account), GitHub and the
code. Anything not visible to the audit is marked **[OWNER TO CONFIRM]**. Secrets are listed by name in
[SECRETS.md](SECRETS.md); nothing here is a secret value.

Budget is $0: every line says its free limit. A line marked **COSTS MONEY** is spending today.

Contents: [1. Accounts at a glance](#1-accounts-at-a-glance) ·
[2. GitHub](#2-github) · [3. Cloudflare: main account kimo](#3-cloudflare-main-account-kimo) ·
[4. Cloudflare: SShield account](#4-cloudflare-sshield-account) · [5. Cloudflare: Nour's account](#5-cloudflare-nours-account) ·
[6. Domain and DNS](#6-domain-and-dns) · [7. Email](#7-email) · [8. Google](#8-google) ·
[9. Hugging Face, Kaggle, Colab](#9-hugging-face-kaggle-colab) · [10. Model providers and data APIs](#10-model-providers-and-data-apis) ·
[11. CI: Blacksmith](#11-ci-blacksmith) · [12. Monitoring](#12-monitoring) · [13. Payments](#13-payments) ·
[14. Findings from the live read](#14-findings-from-the-live-read) · [By project](#by-project)

## 1. Accounts at a glance

| Account | What it is for | Login held by today | Plan |
| --- | --- | --- | --- |
| GitHub organisation `SaqrCorp` | All 15 repositories, Actions, Releases (Sadim updates, Playground builds, Nour shards) | Owner `iiGreenFOXYT` (Karim); members `tyousefmedhat1029-cloud`, `yousefkoriem` | GitHub Free |
| Cloudflare account `kimo` (`5c318db506d21e3dbe4d12955cb29930`) | Domain zone `saqrcorp.tech`, Wasl, Saqr ID, the company site, CMS, icons, Sadim's site, the forwarders, email routing, Access | `karemyossry147@gmail.com` (only member, Super Administrator, 2FA on) | Workers Free, zone Free |
| Cloudflare SShield account (`a2c4a575fa37d9dfec7088f319cf622b`, subdomain `sshield`) | SShield's page and waitlist, its crawler, Community's backend and data | `saqrcorp@gmail.com` (only member, Super Administrator, **two-factor off**; account name "Saqrcorp@gmail.com's Account") | Workers Free |
| Cloudflare Nour account (subdomain `nourengine`) | Nour's search, ingest and About Workers, D1, queue, Workers AI | [OWNER TO CONFIRM] which email and account id | Workers Free (a card is on file for R2, nothing uses R2) |
| Cloudflare Community account (subdomain `saqrcommunity`) | Named in older notes | [OWNER TO CONFIRM]: the code puts Community's backend on the SShield account; check whether this account still holds anything, then close it or list it here | Workers Free |
| Google account `saqrcorp@gmail.com` | Inbox for hello@ and security@, Gmail sender for Saqr ID and waitlists, Firebase project, Colab, Search Console | Owner | Free |
| Google account `karemyossry147@gmail.com` | Owner's personal account: Cloudflare kimo login, CMS Access | Owner (personal) | Free |
| Hugging Face organisation `SaqrCorp` | Model repositories (Zaki, TWLM, research checkpoints) | [OWNER TO CONFIRM] members and tokens | Free |
| Kaggle, Colab | Notebooks that trained the stopped alphas (Kaggle) and future training (Colab) | Owner's personal accounts [OWNER TO CONFIRM] | Free |
| Namify | Registrar of `saqrcorp.tech` | Owner [OWNER TO CONFIRM] login email | **COSTS MONEY** at renewal: a `.tech` domain is paid yearly. [OWNER TO CONFIRM] renewal date and auto-renew |
| Blacksmith (`SaqrCorp`) | CI runners for most repositories, and [code]smith | Owner (admin) | **COSTS MONEY**: see section 11 |
| UptimeRobot | Outside uptime check (recommended in Wasl `docs/PIPELINE.md`) | [OWNER TO CONFIRM] whether an account exists | Free: 50 monitors at 5-minute checks |
| Paymob | Payments for Wasl plans | Off (owner decision). [OWNER TO CONFIRM] whether an account exists | No cost while off |

## 2. GitHub

Organisation `SaqrCorp`, plan Free. Read 2026-12-15.

| Setting | State | What to do at handover |
| --- | --- | --- |
| Owners | `iiGreenFOXYT` only | Add a second owner (the lead engineer), then follow [ACCESS.md](ACCESS.md) |
| Members | `tyousefmedhat1029-cloud`, `yousefkoriem` | [OWNER TO CONFIRM] who they are and their role; remove anyone who should not keep access |
| Teams | None | Create `engineering` (write) and `release` (maintain) teams, [ACCESS.md](ACCESS.md) section 1 |
| Require two-factor for members | Not readable with the audit's token [OWNER TO CONFIRM] | Turn on (Settings, Authentication security) |
| Members can create repositories | Yes | Turn off; owners create repositories |
| Branch protection, environment rules | Not available on Free for private repositories (GitHub docs, read 2026-12-15); public repositories (SadimBrowser, SShield-Extended, icons) can use them | Use rulesets on the three public repositories; see [ACCESS.md](ACCESS.md) |
| Actions minutes | GitHub-hosted runners are refused in SaqrCorp while its payments fail (Nour `.agents/memory/web-build-blacksmith.md`); public repositories run free on `ubuntu-24.04` | [OWNER TO CONFIRM] billing state in Settings, Billing |
| Installed apps | Not readable with the audit's token. Expected: Cloudflare Workers Builds (site, icons), Blacksmith, [code]smith, Dependabot | List them in Settings, GitHub Apps; remove the ones not used |

Repositories and visibility:

| Repository | Visibility | Runs or publishes on |
| --- | --- | --- |
| `Wasl` | Private | kimo Workers `wasl`, `id`; D1 `wasl` |
| `NourSearch` | Private | Nour's account; `nour-forwarder` on kimo; GitHub Releases for shards |
| `-Community` | Private | SShield account (backend, D1) and kimo (front Worker) |
| `SShield-Extended` | Public | SShield account (`secure`, crawler); kimo (`sshield` forwarder) |
| `SadimBrowser` | Public | kimo `sadimbrowser` (site, crash intake, D1 `sadim-crashes`); GitHub Releases (`updates` prerelease, drafts) |
| `SadimBrowser-internal` | Private | Nothing; the notes archive and this kit |
| `saqrcorp.github.io` | Private | kimo `saqrtech` and `cms` (Workers Builds for `saqrtech`) |
| `icons.saqrtech.github.io` | Public | kimo `icons` (Workers Builds); npm package (`NPM_TOKEN`) |
| `twlm-playground` | Private | GitHub Releases in the repository named by `RELEASES_REPO` |
| `Zaki-Chat` | Private | Nothing deployed; reads public `SaqrCorp/zaki*` models on Hugging Face |
| `ZakiPipeline`, `twlm-model-dev`, `D-MoE-Research`, `CGS-Research` | Private | Colab and Kaggle notebooks; private Hugging Face repositories |
| `Actopoth` | Private | Nothing (sketches only) |

## 3. Cloudflare: main account kimo

Account `5c318db506d21e3dbe4d12955cb29930`, workers.dev subdomain `sqr`, zone `saqrcorp.tech`
(`d69f4971ee33f20cbe15239c96b0f78f`, Free plan, name servers `dara` and `maciej.ns.cloudflare.com`). One member:
`karemyossry147@gmail.com`, Super Administrator, two-factor on. Read 2026-12-15.

Free limits for the whole account (Workers Free, https://developers.cloudflare.com/workers/platform/limits/): 100,000
Worker requests a day shared by every Worker below, 10 ms CPU a request, 5 Cron Triggers, 100 Workers. Static assets
do not count as requests. D1 Free: 10 databases, 500 MB each, 5 GB in all, 5 million rows read and 100,000 written a
day. Durable Objects (SQLite) Free: 100,000 requests a day, 5 GB. Workers AI: 10,000 neurons a day. Browser
Rendering: 10 browser minutes a day. Access Free: 50 users. Email Routing: free.

### Workers

| Worker | Address | Bindings and triggers (live) | Repository | Deployed by |
| --- | --- | --- | --- | --- |
| `saqrtech` | `saqrcorp.tech` (custom domain), `saqrtech.sqr.workers.dev` | Static assets only | `saqrcorp.github.io` | Workers Builds on push to `main` (token "saqrtech build token") |
| `cms` | `cms.saqrcorp.tech` only (workers.dev off) | Static assets only; behind Access app "Saqr Tech CMS" | `saqrcorp.github.io` `cms/` | By hand (no Workers Builds trigger) [OWNER TO CONFIRM] |
| `wasl` | `wasl.saqrcorp.tech`, `wasl.sqr.workers.dev` | AI, ASSETS, D1 `DB` (`wasl`), Durable Objects `NOTEBOOKS`, `SYNC`, Analytics Engine `TELEMETRY` (dataset `wasl_events`), service `SADIM` to `sadimbrowser`; crons `* * * * *`, `*/5 * * * *`; 17 Worker secrets | `Wasl` | `deploy.yml` (environment `production`) |
| `id` (Saqr ID) | `id.saqrcorp.tech`, `id.sqr.workers.dev` | ASSETS, service `WASL` to `wasl#SaqrId`; one stale secret `NOUR_CONNECT_SECRET` (finding F3) | `Wasl` `id/` | `deploy.yml`, after `wasl` |
| `sadimbrowser` | `sadim.saqrcorp.tech`, `sadimbrowser.sqr.workers.dev` | ASSETS, D1 `CRASHES` (`sadim-crashes`), rate limit `CRASH_LIMIT`, service `WASL`; cron `41 3 * * *`; no secrets (so `CRASH_READ_TOKEN` is unset) | `SadimBrowser` | `deploy-site.yml` once `DEPLOY_ENABLED` |
| `icons` | `icons.saqrcorp.tech`, `icons.sqr.workers.dev` | ASSETS | `icons.saqrtech.github.io` | Workers Builds on push to `main` (token "icons build token") |
| `community` (front) | `community.saqrcorp.tech`, `community.sqr.workers.dev` | Secret `FRONT_SECRET`; forwards to the backend on the SShield account | `-Community` `front/` | `deploy.yml` with `FRONT_CLOUDFLARE_API_TOKEN` |
| `nour-forwarder` | `nour.saqrcorp.tech` only | None; forwards to `search.nourengine.workers.dev` | `NourSearch` `forwarder/` | By hand (Nour `docs/LAUNCH-RUNBOOK.md` section 4) |
| `nour` | `nour.sqr.workers.dev` | None; a 301 to `search.nourengine.workers.dev` (old links from 2026-12-11). Its code is in no repository | none | By hand, once |
| `sshield` | `sshield.saqrcorp.tech` only | Var `TARGET=https://secure.sshield.workers.dev` | `SShield-Extended` `forwarder/` | By hand |
| `sadim-shield` | `sadim-shield.sqr.workers.dev` | Static assets: SShield's signed bundles, the address installed Sadim builds fetch | `SadimBrowser` `shield-publish.yml` (SShield-Extended's publishing fails at signing since 2026-12-12) | Workflow, environment `shield` |
| `sadim-shield-crawler` | `sadim-shield-crawler.sqr.workers.dev` | Browser, D1 `sadim-shield-crawler`, secrets `SHIELD_CRAWLER_TOKEN`, `TURNSTILE_SECRET_KEY`; cron `7 */2 * * *` | `SadimBrowser` `shield-crawler-deploy.yml`; SShield-Extended deploys its own to the SShield account | Workflow (finding F5) |

Cron Triggers in use on kimo: `wasl` 2, `sadimbrowser` 1, `sadim-shield-crawler` 1: 4 of 5.

### Data and other resources

| Resource | Name | Used by | Size or note |
| --- | --- | --- | --- |
| D1 | `wasl` (`4aa6097f-50b5-4f3f-979c-908468e247c2`) | `wasl` | 3.7 MB. Every account, chat and memory. Backups: finding F1 |
| D1 | `sadim-crashes` (`dccb63cf-26e4-424b-944a-5aef16b9b3cd`) | `sadimbrowser` | 98 KB; crash counts and Sadim's paid-features waitlist |
| D1 | `sadim-shield-crawler` (`19745155-b8a8-4f30-936f-178be0a8d993`) | `sadim-shield-crawler` | 180 KB |
| Durable Objects | `wasl_NotebookHubObject`, `wasl_AccountSyncObject` | `wasl` | SQLite-backed, free |
| KV | `database` (`d6c7ca3fa89e403f80c3ffb4c22cebbc`) | No live Worker binds it | [OWNER TO CONFIRM] what it holds; delete if unused (finding F6) |
| Queues | none | | |
| R2 | Not readable with the audit's token (403) | | [OWNER TO CONFIRM]; R2 needs a card on file |
| Analytics Engine | dataset `wasl_events` | `wasl` | Free on Workers Free |
| Access | Organisation `digitalaman.cloudflareaccess.com`; one login method: one-time PIN | | Free up to 50 users |
| Access app | "Saqr Tech CMS", `cms.saqrcorp.tech`, policy "Owner only" (two Gmail addresses), session 24 hours | `cms` | |
| Access app | "Warp Login App" (`digitalaman.cloudflareaccess.com/warp`), one Gmail address allowed | WARP client sign-in | [OWNER TO CONFIRM] whether anyone uses WARP; remove if not |
| Workers Builds tokens | "saqrtech build token", "icons build token", "wasl build token", "zakilink build token", two "digitalaman build token" | Only `saqrtech` and `icons` have a build trigger | Revoke the other four (finding F4) |
| API tokens | Not readable with the audit's token (403) | | List them in My Profile, API Tokens and on the account; see [ACCESS.md](ACCESS.md) section 3 |

## 4. Cloudflare: SShield account

Account `a2c4a575fa37d9dfec7088f319cf622b` ("Saqrcorp@gmail.com's Account"), workers.dev subdomain `sshield`, Workers
Free. Read 2026-12-15 (read only). One member: `saqrcorp@gmail.com`, Super Administrator, two-factor **off**
(finding F15). No KV, queues or custom domains. Three of five Cron Triggers in use. Turnstile widget "SShield report
form" (managed) for `sadim-shield-crawler.sshield.workers.dev`.

| Resource | Name | Repository |
| --- | --- | --- |
| Worker | `secure` (SShield page and waitlist), `secure.sshield.workers.dev`; ASSETS, D1; cron `23 * * * *`; no secrets | `SShield-Extended` `site/` |
| D1 | `sshield-waitlist` (`dca6d31b-a44f-403c-a156-de5e0d6d6946`, 53 KB; holds waitlist emails) | `SShield-Extended` |
| Worker | `sadim-shield-crawler`; Browser, D1, var `TURNSTILE_SITE_KEY`; secrets `SHIELD_CRAWLER_TOKEN`, `TURNSTILE_SECRET_KEY`; cron `7 */2 * * *` | `SShield-Extended` `crawler-worker/` |
| D1 | `sadim-shield-crawler` (`712d9001-cdc8-462a-819d-4a6b07e58426`, 168 KB) | `SShield-Extended` |
| Worker | `community` (Community backend), `community.sshield.workers.dev`; ASSETS, D1, rate limits `POST_RATE` and `SEARCH_RATE`, vars `WASL_ORIGIN`, `STAFF_WASL_IDS` (empty: no moderators yet), `TURNSTILE_SITE_KEY` (empty); secrets `FRONT_SECRET`, `WASL_CONNECT_SECRET` (no `TURNSTILE_SECRET`); cron `41 3 * * *` | `-Community` |
| D1 | `community` (`0a98425e-9a54-4da9-9ae9-765fb89d0a3c`, 147 KB) | `-Community` |

Same free limits per account as kimo.

## 5. Cloudflare: Nour's account

workers.dev subdomain `nourengine`, Workers Free. Not readable by the audit; from NourSearch `docs/DEPLOYMENT.md` and
`docs/LAUNCH-RUNBOOK.md`. [OWNER TO CONFIRM] the account id and login.

| Resource | Name |
| --- | --- |
| Worker | `search` (`search.nourengine.workers.dev`), crons `*/2 0-3 * * *`, `17 4 * * *`, Workers AI, rate limits 2601, 2602 |
| Worker | `nour-ingest` (no address), cron `*/15 * * * *`, queue producer and consumer |
| Worker | `about` (`about.nourengine.workers.dev`) |
| D1 | `nour-news`; optional `nour-web-0` to `nour-web-7` once the web index is turned on |
| Queue | `nour-ingest` (free: 10,000 operations a day) |
| R2 | `nour-wiki`, unused since 2026-12-14, kept until the owner decides; the account has a card on file for R2 |
| Workers AI | Ask Wasl answers, 10,000 neurons a day |

## 6. Domain and DNS

| Item | State |
| --- | --- |
| Registrar | Namify [OWNER TO CONFIRM login, renewal date, auto-renew, registrar lock] |
| Name servers | Cloudflare (`dara`, `maciej`) |
| DNSSEC | Active (the DS record must stay at Namify; a registrar move or a zone move to another account breaks resolution until the DS is updated) |
| Always Use HTTPS | On |
| Records | Proxied `AAAA 100::` for apex, `www`, `wasl`, `id`, `community`, `sadim`, `icons`, `nour`, `sshield`, `cms` (Worker custom domains); MX `route1..3.mx.cloudflare.net`; SPF `include:_spf.mx.cloudflare.net ~all`; DKIM `cf2024-1._domainkey`; DMARC `p=none` |
| `www` | 301 to the apex by a zone Single Redirect rule (`http_request_dynamic_redirect`) |
| WAF | Cloudflare Managed Free Ruleset, DDoS L7 (managed, free) |
| MTA-STS | `SShield-Extended` `mail/mta-sts/` is written but not deployed (no `mta-sts` Worker on kimo) |
| Zone baseline tool | `SShield-Extended` `tools/zone-baseline.mjs` (plan; `--apply` owner only) and `tools/site-audit.mjs` (daily workflow) |

## 7. Email

| Address | What happens |
| --- | --- |
| `hello@saqrcorp.tech` | Email Routing rule forwards to `saqrcorp@gmail.com` |
| `security@saqrcorp.tech` | Email Routing rule forwards to `saqrcorp@gmail.com` |
| Anything else | Catch-all is off (mail to other addresses bounces) |
| Sending | From Gmail `saqrcorp@gmail.com` over SMTP with `GMAIL_APP_PASSWORD` (Wasl: Saqr ID codes and every product's waitlist). Gmail allows about 500 recipients a day; Wasl caps waitlists at 400 (`WAITLIST_DAILY_CAP`) and account email goes first |

Free: Email Routing has no charge. Moving the inbox to a company mailbox is in [ACCESS.md](ACCESS.md) section 5.

## 8. Google

| Service | What for | Repository | Free limit | Login |
| --- | --- | --- | --- | --- |
| Gmail `saqrcorp@gmail.com` | Inbox and sender (above) | `Wasl` | About 500 sent a day | Owner |
| Firebase project `wasl-chat-99381` | Optional sign-in (Email/Password, Google) and verification emails for Wasl and Saqr ID; authorized domains list every Wasl and Saqr ID host | `Wasl` | Spark plan, no card: Auth free for email and social sign-in [check the Firebase pricing page before relying on a number] | Owner [OWNER TO CONFIRM which Google account] |
| Google Cloud OAuth clients | Connected apps (`GOOGLE_CLIENT_*`) | `Wasl` | Free | Not set on the Worker today |
| Google Search Console | Sitemaps for the domain | all sites | Free | [OWNER TO CONFIRM] |
| Colab | Training notebooks | `ZakiPipeline`, `D-MoE-Research`, `CGS-Research` | Free GPU, hours not published; one account only (Colab terms) | Owner |
| TPU Research Cloud | Never granted (applied 2026-05-24) | research repositories | none | none |
| Safe Browsing API key | Sadim's own key (`SADIM_SAFEBROWSING_KEY`), not made yet | `SadimBrowser` | Free with quota [OWNER TO CONFIRM] | none yet |

## 9. Hugging Face, Kaggle, Colab

| Service | What for | Repository | Free limit | Login |
| --- | --- | --- | --- | --- |
| Hugging Face org `SaqrCorp` | Private checkpoints (Zaki, TWLM, CGS, D-MoE), public releases (Zaki once licensed), the stopped alpha `zaki-z1-1b-base` | research and model repositories, `Zaki-Chat` (reads public `SaqrCorp/zaki*`) | Free public repositories; private storage is limited on free accounts (check https://huggingface.co/docs/hub/storage-limits before a large upload) | [OWNER TO CONFIRM] org admins and who owns each token |
| Kaggle | Trained the stopped alphas; terms allow only personal, non-commercial use, so no company training there | `ZakiPipeline`, `twlm-model-dev` | Free | Owner's personal account |

## 10. Model providers and data APIs

All used by Wasl's gateway unless noted. Keys are Worker secrets on `wasl` ([SECRETS.md](SECRETS.md)).

| Provider | Set today | Free limit and terms note |
| --- | --- | --- |
| Groq (`GROQ_API_KEY`) | Yes | Free tier with rate limits, no card |
| Google Gemini API (`GEMINI_API_KEY`) | Yes | Free tier with rate limits; on the free tier Google may use prompts to improve its products (Wasl `md-archive/Wasl/docs/SERVING_TERMS.md`): keep it out of any paid plan |
| OpenRouter (`OPENROUTER_API_KEY`) | Yes | Free models with a small daily request cap; no card needed for `:free` models |
| Cloudflare Workers AI (binding `AI`) | Yes, on kimo and on Nour's account | 10,000 neurons a day per account |
| Saqr Cloud or notebook models (`SAQR_CLOUD_KEY`, `WASL_NOTEBOOK_SECRET`) | Notebook secret set | Kaggle and Colab hosts for beta models; Kaggle is personal use only |
| Brave Search API (`BRAVE_API_KEY`) | No | No free plan (needs a card): leave unset; Wasl falls back to Nour, then Wikipedia |
| Twelve Data, football-data.org, API-Football | No | Not set: licence terms forbid or are unclear for this use |
| EIA (Nour's `EIA_API_KEY`) | [OWNER TO CONFIRM] | Free key |
| Resend (`RESEND_API_KEY`) | No | Not used; Gmail sends |
| MET Norway, World Bank, exchange-api, OpenLigaDB, GDACS, USGS, Photon, Nominatim, Wikimedia | No key | Free with attribution and fair use (each card credits its source) |

## 11. CI: Blacksmith

Organisation `SaqrCorp` on Blacksmith (admin view, read 2026-12-15). **COSTS MONEY.**

| Item | Value |
| --- | --- |
| Spend this billing period (from 2026-12-03, resets 2027-01-01) | **$255.63** against a "Runaway spend" alert of $100 that only notifies (and is still in its learning period, so it sent nothing) |
| Runner spend, last 30 days | $153.99 over 5,773 jobs and 76,996 billed minutes; SadimBrowser $69.44 of it (8-vCPU browser builds) |
| Free allowance | 3,000 runner minutes a month for the organisation (https://www.blacksmith.sh/pricing) |
| Other groups | [code]smith and Proof spend have no limit set |

This is the largest gap against the $0 budget. Decisions for the owner are in [OWNER-STEPS.md](OWNER-STEPS.md)
step 12. SadimBrowser's own AGENTS.md says it runs on GitHub's free `ubuntu-24.04` (public repository), yet its jobs
appear here on `blacksmith-8vcpu-ubuntu-2404`: [OWNER TO CONFIRM] which workflows still use Blacksmith.

## 12. Monitoring

| What | State |
| --- | --- |
| Outside uptime check | None confirmed. Recommended: UptimeRobot free, 50 monitors at 5 minutes, on `https://wasl.saqrcorp.tech/api/health?deep=1` (keyword `"db":"ok"`), `https://id.saqrcorp.tech/api/info`, `https://nour.saqrcorp.tech/api/v1/health`, `https://community.saqrcorp.tech/`, `https://saqrcorp.tech/` |
| Wasl status page and usage watch | Built in: probes every 5 minutes, alerts admins at 70% of a free limit (kimo only) |
| Nour usage | `usage.yml` daily |
| Site | `production.yml` daily; `deploy-failure.yml` opens an issue |
| SShield | `site-audit.yml` daily over every site; `shield-live-check.yml` |

## 13. Payments

Paymob (`PAYMOB_SECRET_KEY`, `PAYMOB_HMAC_SECRET`): payments are off by owner decision and neither secret is on the
Worker. Nothing to hand over beyond the account itself, if one exists [OWNER TO CONFIRM].

## 14. Findings from the live read

| Id | Finding | Fix | Where |
| --- | --- | --- | --- |
| F1 | Wasl's weekly backup has never run: the production `CLOUDFLARE_API_TOKEN` lacks Account, D1, Edit (export error 7403) and `BACKUP_AGE_RECIPIENT` is unset. The only copy of every account is D1 Time Travel (7 days, same account) | [OWNER-STEPS.md](OWNER-STEPS.md) steps 1 and 2 | Wasl |
| F2 | One person holds every login: one Cloudflare member on kimo, one GitHub owner, the Gmail inbox, the registrar | [ACCESS.md](ACCESS.md) | all |
| F3 | Worker `id` still holds a secret `NOUR_CONNECT_SECRET`, read by nothing since 2026-12-15 (Wasl `docs/DEPLOYMENT.md`, "Saqr ID") | Delete it ([OWNER-STEPS.md](OWNER-STEPS.md) step 9) | kimo |
| F4 | Four Workers Builds tokens have no build trigger: "wasl", "zakilink" and two "digitalaman". Each is a live Cloudflare API token | Revoke ([OWNER-STEPS.md](OWNER-STEPS.md) step 9) | kimo |
| F5 | Two SShield crawlers: `sadim-shield-crawler` on kimo (used by installed Sadim builds and SadimBrowser's `shield-publish.yml`) and the one SShield-Extended deploys to the SShield account (named by `server.json`) | [OWNER-STEPS.md](OWNER-STEPS.md) step 7 | kimo, SShield |
| F6 | KV namespace `database` on kimo is bound by no Worker | Check and delete | kimo |
| F7 | Worker `nour` on kimo (the 301 from `nour.sqr.workers.dev`) has no source in any repository | Keep (old links), and record its code in NourSearch `forwarder/` or here | kimo |
| F8 | Blacksmith spend $255.63 this period against a $0 budget; the $100 limit only notifies | [OWNER-STEPS.md](OWNER-STEPS.md) step 12 | Blacksmith |
| F9 | DMARC is `p=none` and MTA-STS is not deployed | Move to `p=quarantine` after two weeks of clean reports; deploy `mail/mta-sts` | zone |
| F10 | On GitHub Free, private repositories cannot limit environments to `main`; anyone with write access can run a workflow that reads a deploy token | Keep every token scoped to one job and one account, with an expiry ([ACCESS.md](ACCESS.md) section 3) | all private repositories |
| F11 | `server/wrangler.toml` in Wasl names the account id literally (its one place; the deploy reads it from there for both Workers); other repositories take it from `CLOUDFLARE_ACCOUNT_ID` | Change it in the same pull request as any account move ([MOVE.md](MOVE.md#wasl-and-saqr-id)) | Wasl |
| F12 | The Playground's `RELEASES_REPO` and `RELEASES_TOKEN` are unset, so its releases stay private and no installed copy can update | [OWNER-STEPS.md](OWNER-STEPS.md#playground) | twlm-playground |
| F13 | `CRASH_READ_TOKEN` is not on the `sadimbrowser` Worker, so Sadim's daily crash record cannot run | Set it on the Worker and in GitHub ([SECRETS.md](SECRETS.md#sadim)) | SadimBrowser |
| F15 | The SShield Cloudflare account's only login (`saqrcorp@gmail.com`) has two-factor sign-in **off**; it holds Community's members and SShield's waitlist emails | Turn it on today ([OWNER-STEPS.md](OWNER-STEPS.md) step 3) | SShield account |
| F14 | CGS-Research's Colab notebook stops at its clone cell (a SyntaxError); D-MoE and CGS notebooks print the GitHub token in a failed clone's error | Fix in each repository; clear the output and rotate the token if it was printed | CGS-Research, D-MoE-Research |

## By project

Where each project's parts are, in one place. Each repository's `docs/HANDOVER.md` has the detail.

## Wasl and Saqr ID

Repository `Wasl` (private). Cloudflare kimo: Workers `wasl` and `id`, D1 `wasl`, Durable Objects, Analytics Engine,
Workers AI, 2 of kimo's 5 Cron Triggers. Outside: Gmail sender, Firebase `wasl-chat-99381`, Groq, Gemini,
OpenRouter, Turnstile. Every product signs in through Saqr ID here. Findings F1, F3, F11.

## Nour

Repository `NourSearch` (private). Nour's own Cloudflare account (`nourengine`): `search`, `nour-ingest`, `about`, D1
`nour-news`, queue, Workers AI, R2 `nour-wiki` (unused). On kimo: `nour-forwarder` (`nour.saqrcorp.tech`) and the
old `nour` 301 Worker (finding F7). Shards are GitHub Releases. The web index build runs on Blacksmith (paid, off
while `WEB_APPLY` is not `true`).

## Community

Repository `-Community` (private). SShield account: backend Worker `community`, D1 `community`. kimo: front Worker
`community` (`community.saqrcorp.tech`). Signs in through Saqr ID.

## SShield

Repository `SShield-Extended` (public). SShield account: `secure` (page, waitlist, D1 `sshield-waitlist`),
`sadim-shield-crawler` (D1, Browser Rendering). kimo: `sshield` forwarder. Bundles are published to kimo's
`sadim-shield` from SadimBrowser today. Findings F5, F9 (MTA-STS lives here).

## Sadim

Repository `SadimBrowser` (public). kimo: `sadimbrowser` (site, crash intake, waitlist, D1 `sadim-crashes`),
`sadim-shield`, `sadim-shield-crawler`. GitHub Releases: the `updates` prerelease every installed build reads, and
draft test builds. Most of the Blacksmith spend (finding F8). Signing keys not made yet. Finding F13.

## Company site and CMS

Repository `saqrcorp.github.io` (private). kimo: `saqrtech` (apex, Workers Builds) and `cms` (`cms.saqrcorp.tech`,
behind Access). No data, no secrets. Each CMS editor signs in to GitHub with their own fine-grained token.

## Icons site

Repository `icons.saqrtech.github.io` (public). kimo: `icons` (Workers Builds); GitHub Pages; npm package
`saqr-icons` (not published yet, so the name is not reserved).

## Playground

Repository `twlm-playground` (private). No Cloudflare. GitHub Releases in the repository named by `RELEASES_REPO`
(unset, finding F12); models from Hugging Face `SaqrCorp`; the Wasl assistant at `wasl.saqrcorp.tech`. Builds are
unsigned.

## Zaki-Chat

Repository `Zaki-Chat` (private). Nothing deployed and nothing released. A Replit workspace holds the API server
and preview [OWNER TO CONFIRM] who owns the Repl and whether it is deployed. Reads public `SaqrCorp/zaki*` models on
Hugging Face. Licence undecided (GPL-3.0 app).

## Model and research repos

Repositories `ZakiPipeline`, `twlm-model-dev`, `D-MoE-Research`, `CGS-Research`, `Actopoth` (all private). Compute:
free Colab (Kaggle only for the stopped alphas). Storage: private Hugging Face repositories under `SaqrCorp`, 100 GB
private storage shared by the organisation on the free plan; no `SaqrCorp` model is public yet except the empty
`twlm-alpha-19m`. `KarimSaqr/Sidra-300m` sits on a personal account [OWNER TO CONFIRM] whether to move it, still
private. Finding F14. Sidra and CGS weights are never released.
