# Secrets: where each one lives and how to rotate it

Every secret and setting Saqr Tech's projects use, **by name only**. No value is written here or anywhere in a
repository. For each: where it is stored, what reads it, what breaks if it is wrong, and how to change it.

Where things are stored:

- **GitHub secret / variable**: the repository, Settings, Secrets and variables, Actions. A variable is not secret.
- **Worker secret**: set with `npx wrangler secret put <NAME>` in the Worker's folder (or the dashboard, Workers and
  Pages, the Worker, Settings, Variables and Secrets). Only the Worker reads it; no workflow sees it.
- **Worker var**: written in the repository's `wrangler.toml`; public.

## Rotate at handover

The owner and AI agents handled these while building. Rotate each once, in this order, after the new team can
deploy ([OWNER-STEPS.md](OWNER-STEPS.md) step 8):

1. Cloudflare API tokens in GitHub (one new scoped token per job, [ACCESS.md](ACCESS.md) section 3), then delete the
   old ones and the stale build tokens.
2. Model provider keys (`GROQ_API_KEY`, `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, and the copies inside `WASL_CONFIG`).
3. `GMAIL_APP_PASSWORD`.
4. Shared secrets between two Workers, each on both sides in one sitting (below): `COMMUNITY_CONNECT_SECRET` /
   `WASL_CONNECT_SECRET`, `NOUR_CONNECT_SECRET`, `FRONT_SECRET`, `NOUR_DATA_KEY` / `DATA_API_KEYS`, `HUB_KEYS`.
5. `TURNSTILE_SECRET_KEY` / `TURNSTILE_SECRET` (Cloudflare dashboard, Turnstile, the widget, Rotate secret key).
6. `ANALYTICS_API_TOKEN`, `WASL_NOTEBOOK_SECRET`, `SHIELD_CRAWLER_TOKEN`, `CRASH_READ_TOKEN`, `NPM_TOKEN`,
   `RELEASES_TOKEN`, `HF_TOKEN`.

**Do not rotate** (rotating breaks things for good):

| Name | Why |
| --- | --- |
| `PASSWORD_PEPPER` | Every stored password hash depends on it. A new value locks every member out. Move it unchanged |
| `VAPID_PRIVATE_KEY`, `VAPID_PUBLIC_KEY` | A new pair cancels every Web Push subscription; members must turn notifications on again. Rotate only if it leaked |
| `WAITLIST_SIGNING_KEY` | Its public half is pinned in other products (below). Rotate only together with them |
| `SADIM_MAR_KEY_PRIMARY`, `SADIM_SHIELD_SIGNING_KEY`, `TAURI_SIGNING_PRIVATE_KEY` | Installed apps trust only the public half. A new key needs a release signed with the old key that adds the new one first |

## Shared secrets: change both sides together

| Pair | Side A | Side B | Order |
| --- | --- | --- | --- |
| Community sign-in | Wasl Worker `wasl`: `COMMUNITY_CONNECT_SECRET` | Community backend: `WASL_CONNECT_SECRET` | Set B, then A, within a minute; sign-ins in that minute fail and can be retried |
| Nour sign-in | Wasl `wasl`: `NOUR_CONNECT_SECRET` | Nour `search`: `NOUR_CONNECT_SECRET` | Same as above. The copy on Worker `id` is stale: delete it |
| Community front | Community front (kimo): `FRONT_SECRET` | Community backend: `FRONT_SECRET` | The backend accepts one value only: set both within a minute; the site refuses requests in between |
| Nour data hub | Wasl `wasl`: `NOUR_DATA_KEY` | Nour `search`: `DATA_API_KEYS` (a list) | Add the new key to `DATA_API_KEYS` beside the old, deploy, set `NOUR_DATA_KEY`, then remove the old from the list. No downtime |
| Wasl hub | Wasl `wasl`: `HUB_KEYS` (a list) | Each caller's own key | Add beside the old, move callers, remove the old |
| Waitlist signatures | Wasl `wasl`: `WAITLIST_SIGNING_KEY` | SadimBrowser `worker/wrangler.toml` var `WASL_WAITLIST_KEY` (public half); SShield and Nour fetch it from Wasl's `/.well-known/` | Do not rotate without a plan in all three |

## Wasl and Saqr ID

GitHub (Wasl repository):

| Name | Kind | Read by | If wrong |
| --- | --- | --- | --- |
| `CLOUDFLARE_API_TOKEN` | secret | `deploy.yml`, `backup.yml` | No deploy; backup fails (today: 7403, missing D1 Edit) |
| `D1_DATABASE_ID` | variable | `deploy.yml` | Deploy refuses |
| `DEPLOY_ENABLED` | variable | `deploy.yml` | Deploy skipped |
| `SAQR_ID_ORIGIN` | variable | `deploy.yml` | Saqr ID links point at the wrong host |
| `BACKUP_AGE_RECIPIENT` | variable (public key) | `backup.yml` | Backup stops at its first step (today: unset) |

Worker `wasl` secrets (live on kimo, 17):

| Name | What it is | Rotate how |
| --- | --- | --- |
| `WASL_CONFIG` | JSON: model registry and provider keys | Edit the JSON, `wrangler secret put WASL_CONFIG`; keep a copy offline |
| `GROQ_API_KEY`, `GEMINI_API_KEY`, `OPENROUTER_API_KEY` | Model provider keys | New key at the provider, put, revoke old |
| `PASSWORD_PEPPER` | Password hashing pepper | **Never** |
| `GMAIL_APP_PASSWORD` | Gmail SMTP for `saqrcorp@gmail.com` | Google account, Security, App passwords |
| `TURNSTILE_SECRET_KEY` | Turnstile (guest chat, sign-up, waitlists) | Turnstile dashboard, Rotate |
| `COMMUNITY_CONNECT_SECRET`, `NOUR_CONNECT_SECRET` | Connect code trade with Community and Nour | Shared, above |
| `NOUR_DATA_KEY` | Key for Nour's data hub | Shared, above |
| `WAITLIST_SIGNING_KEY` | Signs waitlist links | Shared, above |
| `VAPID_PRIVATE_KEY`, `VAPID_PUBLIC_KEY`, `VAPID_SUBJECT` | Web Push | Only if leaked |
| `WASL_NOTEBOOK_SECRET` | Beta notebook hosts sign in with it | New value here and in the notebooks' secrets |
| `ANALYTICS_ACCOUNT_ID`, `ANALYTICS_API_TOKEN` | Reads Analytics Engine and usage for the limit watch | New token: Account Analytics Read, kimo only |

Names the code reads but not set today (payments off, providers not used): `BRAVE_API_KEY`, `RESEND_API_KEY`,
`TWELVE_DATA_API_KEY`, `FOOTBALL_DATA_TOKEN`, `API_FOOTBALL_KEY`, `SAQR_CLOUD_KEY`, `HUB_KEYS`, `CONNECTIONS_KEY`,
`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `NOTION_CLIENT_ID`, `NOTION_CLIENT_SECRET`, `PAYMOB_SECRET_KEY`,
`PAYMOB_HMAC_SECRET`. Full list: Wasl `server/.env.example`.

Worker `id`: no secrets should exist. Live, it still holds `NOUR_CONNECT_SECRET` (stale): delete it.

## Community

| Name | Kind | Where | Notes |
| --- | --- | --- | --- |
| `CLOUDFLARE_API_TOKEN` | GitHub secret | -Community | Backend deploy, SShield account |
| `FRONT_CLOUDFLARE_API_TOKEN` | GitHub secret | -Community | Front deploy, kimo |
| `CLOUDFLARE_ACCOUNT_ID`, `FRONT_CLOUDFLARE_ACCOUNT_ID` | GitHub variables | -Community | The two accounts |
| `DEPLOY_ENABLED`, `STAFF_WASL_IDS`, `TURNSTILE_SITE_KEY` | GitHub variables | -Community | `STAFF_WASL_IDS` names moderators by Saqr ID account id |
| `WASL_CONNECT_SECRET` | Worker secret | backend | Equals Wasl's `COMMUNITY_CONNECT_SECRET` |
| `TURNSTILE_SECRET` | Worker secret | backend | Turnstile, Rotate |
| `FRONT_SECRET` | Worker secret | backend and front | Equal on both |

## Nour

| Name | Kind | Where | Notes |
| --- | --- | --- | --- |
| `CLOUDFLARE_API_TOKEN` | GitHub secret | NourSearch | Nour's account |
| `CLOUDFLARE_ACCOUNT_ID`, `D1_DATABASE_ID`, `DEPLOY_ENABLED`, `WEB_APPLY`, `WEB_ENABLED`, `WIKI_EN_ENABLED` | GitHub variables | NourSearch | Switches for the deploy and the web index |
| `NOUR_CONNECT_SECRET` | Worker secret | `search` | Shared with Wasl |
| `DATA_API_KEYS` | Worker secret | `search` | List; shared with Wasl's `NOUR_DATA_KEY` |
| `QUERY_COUNT_KEY` | Worker secret | `search` | Key for the query counter |
| `EIA_API_KEY` | Worker secret | `nour-ingest` | Free EIA key, [OWNER TO CONFIRM] whether set |
| `SEARCH_API_KEYS` | Worker secret | `search` | Only once NourSearch #151 merges |

## SShield

| Name | Kind | Where | Notes |
| --- | --- | --- | --- |
| `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` | GitHub secrets (account id also a variable) | SShield-Extended | SShield account |
| `SADIM_SHIELD_SIGNING_KEY` | GitHub secret, environment `shield` | SShield-Extended, SadimBrowser | Signs bundles; public half pinned in Sadim. Never rotate casually |
| `SHIELD_CRAWLER_TOKEN` | GitHub secret and Worker secret | crawler | Equal in both places |
| `TURNSTILE_SECRET_KEY` | GitHub secret and Worker secret | crawler, `secure` | Turnstile, Rotate |
| `SHIELD_CRAWLER_ENABLED`, `SHIELD_PUBLISH_ENABLED`, `SHIELD_TURNSTILE_SITE_KEY` | GitHub variables | | Switches |

## Sadim

| Name | Kind | Notes |
| --- | --- | --- |
| `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` | Environment secret and variable, in both `production` (site) and `shield` (bundles, crawler) | Deploys on kimo. [OWNER TO CONFIRM] whether the two environments hold one token or two; two, each with only its permissions, is safer |
| `CRASH_READ_TOKEN` | Repository secret and Worker secret on `sadimbrowser` (same value) | Reads crash counts. Not on the Worker today, so the daily crash record cannot run |
| `SADIM_MAR_KEY_PRIMARY` | GitHub secret, environment `release` | Update signing key; public certificate in `updates/certs/`. Not made yet (placeholders) |
| `SADIM_SAFEBROWSING_KEY` | GitHub secret | Sadim's own Google key, not made yet |
| `SADIM_SHIELD_SIGNING_KEY`, `SHIELD_CRAWLER_TOKEN`, `TURNSTILE_SECRET_KEY` | GitHub secrets | Older copies of SShield's; remove once SShield-Extended publishes alone |
| `DEPLOY_ENABLED`, `CRASH_SUMMARY_ENABLED`, `SADIM_RELEASE_ENV_PROTECTED`, `SADIM_RUNNER`, `SHIELD_*` | GitHub variables | Switches |
| `WASL_WAITLIST_KEY` | Worker var (public key) | Wasl's waitlist public key, not secret |

## Company site and CMS

No secrets. Workers Builds holds its own Cloudflare token ("saqrtech build token"). The CMS signs in to GitHub
through the editor's own GitHub login (SaqrCorp/saqrcorp.github.io `docs/CMS.md`).

## Icons site

| Name | Kind | Notes |
| --- | --- | --- |
| `NPM_TOKEN` | GitHub secret | Publishes the icons package; npm automation token |

## Playground

| Name | Kind | Notes |
| --- | --- | --- |
| `TAURI_SIGNING_PRIVATE_KEY`, `TAURI_SIGNING_PRIVATE_KEY_PASSWORD` | GitHub secrets | Update signing; public half in `tauri.conf.json`. Never rotate casually |
| `RELEASES_TOKEN` | GitHub secret | Writes releases to `RELEASES_REPO` |
| `APPLE_CERTIFICATE`, `APPLE_CERTIFICATE_PASSWORD`, `APPLE_ID`, `APPLE_PASSWORD`, `APPLE_SIGNING_IDENTITY`, `APPLE_TEAM_ID` | GitHub secrets | macOS signing and notarization; unset (release run of 2026-12-15), so builds are ad hoc signed. Needs the paid Apple Developer Program |
| `WINDOWS_CERTIFICATE_BASE64`, `WINDOWS_CERTIFICATE_PASSWORD` | GitHub secrets | Windows signing; not in use yet |
| `MACOS_X64_RUNNER`, `RELEASES_REPO` | GitHub variables | Both unset today: no macOS Intel build, and releases stay private so no installed copy can update ([OWNER-STEPS.md](OWNER-STEPS.md#playground)). `RELEASES_REPO` is compiled into the app: once set and shipped, never change it casually |

## Zaki-Chat

No workflow secrets and no provider keys: the app no longer takes Groq or OpenRouter keys and deletes old saved ones at start. The Replit workspace reads `ALLOWED_ORIGINS` (CORS of the API server) and, if set, `DATABASE_URL`. The Android upload key (`android/key.properties`, gitignored) is not made yet; Zaki-Chat `docs/HANDOVER.md` has the commands.

## Model and research repos

| Name | Where | Notes |
| --- | --- | --- |
| `HF_TOKEN` | Colab and Kaggle secrets; D-MoE-Research GitHub secret | Write to private Hugging Face repositories. One per person, fine-grained |
| `GH_TOKEN` / `GITHUB_TOKEN` | Colab secrets, D-MoE-Research | Clone private repositories from a notebook. Fine-grained, read only |
