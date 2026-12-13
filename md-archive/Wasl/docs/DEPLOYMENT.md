# Deploying Wasl

Wasl runs as one Cloudflare Worker: the web app is served as static assets, `/api/*` runs the gateway, accounts
and chats live in D1, and a Durable Object holds the WebSockets of the notebooks that serve the beta models.
Everything fits in Cloudflare's Free plan. A Node host works too (see "Any Node host" in
`docs/ARCHITECTURE.md`, "Deploying").

## Why D1 and not Firebase

The earlier plan (`docs/archive/FIREBASE_SETUP.md`) put accounts and chats in Firebase. D1 replaced it:

- **One provider, one network.** The Worker that answers the app also reads and writes the data, in the same
  Cloudflare account, with no second set of credentials, SDK or billing account.
- **Only the gateway can reach the data.** D1 has no public endpoint and no client SDK: the browser never holds
  database rules or keys, and every query in `server/src/store/` filters by the signed-in user's id. With
  Firestore, the security rules would be a second place to get access control right.
- **One SQL for both hosts.** Accounts, sessions, rate limits, quotas, sharing and deletion run on the same SQL
  on D1 and `node:sqlite` (`server/src/db/`); `server/test/d1.test.ts` runs the store through the D1 adapter
  against a D1-shaped fake, and the other tests in `server/test/` run it on `node:sqlite`.
- **No cost at this size.** D1's Free plan (5 GB in total, 500 MB per database) covers the beta; each account
  is capped at 200 MB of chats.

Firebase Authentication can still sign people in (see "Firebase sign-in" below): it proves who someone is and
sends the account emails, while accounts and chats stay in D1.

## One-time setup

You need a Cloudflare account (no domain needed: the Worker gets a `*.workers.dev` address) and Node 24.

1. **Database.** `cd server && npx wrangler login && npx wrangler d1 create wasl`. Keep the printed
   `database_id`. For a deploy from your computer, put it in `database_id` in `server/wrangler.toml`; for the
   GitHub workflow, store it as a repository variable instead (step 4), so the committed file stays generic.
2. **Configuration.** Write `WASL_CONFIG` as one line of JSON (start from `server/wasl.config.example.json`):
   keep `"accounts": { "mode": "required", "signup": true }` and `"channel": "beta"`, list your endpoints and
   models, and remove the ones you do not serve.
3. **Secrets.** From `server/`:

   ```sh
   npx wrangler secret put WASL_CONFIG
   openssl rand -hex 32 | npx wrangler secret put WASL_NOTEBOOK_SECRET   # keep a copy for the notebooks
   npx wrangler secret put BRAVE_API_KEY                                  # optional: Brave before Nour and Wikipedia
   npx wrangler secret put API_FOOTBALL_KEY                               # optional: see "Live data sources"
   ```

   Add one secret per `apiKeyEnv` and per notebook `secretEnv` that `WASL_CONFIG` names. The Worker refuses to
   start if one is missing (except the key of an endpoint that serves only backup models, such as `GROQ_API_KEY`:
   it warns and skips those backups), and a notebook secret must be at least 32 characters (one notebook secret may hold
   several, separated by commas or line breaks; see "Rotating notebook secrets"). Account security features
   bring their own (`TURNSTILE_SECRET_KEY`, `RESEND_API_KEY`, the optional `PASSWORD_PEPPER`); see "Account
   security" below.
4. **Automatic deploys (optional).** `.github/workflows/deploy.yml` deploys `main` after CI passes on it, and can
   be started by hand from the Actions tab (from `main` only; the job skips any other branch). In the repository
   settings:
   - under Environments, `production`: set "Deployment branches and tags" to "Selected branches" with `main`
     only, and add the secret `CLOUDFLARE_API_TOKEN` there (a token from the "Edit Cloudflare Workers" template,
     plus D1 edit), not as a repository secret: a repository secret can be read by a workflow pushed on any
     branch. The account is `account_id` in `server/wrangler.toml`; change it there to deploy to another account;
   - variables `D1_DATABASE_ID` (from step 1) and `DEPLOY_ENABLED` = `true`.

   You can also require an approval on `production`. Secrets set with `wrangler secret put` stay on the Worker;
   the workflow never sees them. The Worker binds an Analytics Engine dataset (`TELEMETRY`), so enable Analytics
   Engine once in the Cloudflare dashboard (Workers, Analytics Engine) before the first deploy, or wrangler
   refuses the upload with code 10089.
5. **First deploy by hand** (or run the workflow): `npm ci && npm run build && npm run deploy -w @wasl/server`.
   The gateway creates its tables on the first request.
6. **Live sync.** `server/wrangler.toml` binds the `SYNC` Durable Object (`AccountSyncObject`, one per account)
   and adds migration `v2` (`new_sqlite_classes`), so the first deploy after it creates the class; nothing to set
   in the dashboard. It runs whenever accounts are required; `LIVE_SYNC=off` (a `[vars]` entry or a secret) turns
   it off with the binding in place, and the app falls back to reading everything on focus. Its requests count
   against the Durable Objects allowance the notebooks use (100,000 a day on the Free plan; docs/ARCHITECTURE.md,
   "Live sync", has the estimate) and `/admin` Health does not show them yet. On Node, sync runs in the gateway's
   process (one process only) and needs nothing.
7. **Push notifications (optional).** Scheduled tasks run from the cron trigger in `wrangler.toml` (every minute,
   free plan included). For notifications while Wasl is closed, create a VAPID key pair
   (`npx web-push generate-vapid-keys`, or any P-256 pair as base64url: the 65-byte public point and the 32-byte
   private scalar) and `npx wrangler secret put VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, and optionally
   `VAPID_SUBJECT` (`mailto:` an address push services can reach). Without them the bell and in-app browser
   notifications still work; only push is off. Never change the keys once users subscribed, or their pushes stop
   until they turn notifications off and on.
8. **Backup models and safety check (optional, free).** See "Backup models (Groq, then Workers AI) and the safety
   check" below. `wrangler.toml` already binds Workers AI as `AI`; the Groq backups need the `GROQ_API_KEY` secret.

## Backup models (Groq, then Workers AI) and the safety check

The beta models live on free notebooks that are often offline or slow. Two optional guards keep Wasl answering and
safe, configured in `WASL_CONFIG`: a chain of backup models, and a safety check on messages. The safety check and
the last backup run on Workers AI (Cloudflare's own GPUs, 10,000 free neurons a day on the Free plan) through the
`[ai] binding = "AI"` block of `server/wrangler.toml`; the first backups run on Groq's free tier. Without the binding
(a Node host, or the block removed) the Workers AI backup is skipped and messages go unchecked; without
`GROQ_API_KEY` the Groq backups are skipped; nothing else changes. Both guards need the database (always there with
accounts on), where the Workers AI neurons are counted.

**Backup models.** Every chat model with `"role": "fallback"` is a backup; they are tried in the order the registry
lists them. The example config has the production chain:

1. Groq `openai/gpt-oss-120b`,
2. Groq `qwen/qwen3.8-27b`,
3. Workers AI `@cf/openai/gpt-oss-20b`.

Groq's free tier allows each model 30 requests and 8,000 tokens a minute (1,000 requests and 200,000 tokens a
day). Give each Groq backup those numbers as `rateLimits` (below; raise them on a paid tier): the gateway then caps
a call's input at the minute less `maxOutputTokens`, keeps a token bucket per model, holds back a call the minute
cannot take and hands it to the next backup unsent, rests a busy backup as long as Groq's headers say, stops a
backup at 97% of its day, and keeps one account to `accounts.limits.backupShare` (a quarter) of it. A message with a
web search makes two calls of about 4,800 tokens each, so the second can still be refused; the gateway then hands
the search results to the next backup instead of showing "busy". See `docs/HARNESS.md`.

The endpoints:

```json
{ "id": "groq", "baseUrl": "https://api.groq.com/openai/v1", "apiKeyEnv": "GROQ_API_KEY" },
{ "id": "cf-ai", "provider": "workers-ai" }
```

A Groq backup (the second is the same with `qwen/qwen3.8-27b` and `"madeBy": "Alibaba Cloud's Qwen team"`):

```json
{
  "id": "backup-gpt-oss-120b", "name": "GPT-OSS 120B (backup)", "family": "other", "kind": "chat",
  "endpoint": "groq", "remoteModel": "openai/gpt-oss-120b", "madeBy": "OpenAI",
  "role": "fallback", "contextWindow": 32768, "maxOutputTokens": 2048, "nativeTools": "auto",
  "rateLimits": { "tokensPerMinute": 8000, "requestsPerMinute": 30, "tokensPerDay": 200000, "requestsPerDay": 1000 },
  "description": { "en": "Backup: answers on Groq when no beta model is online.", "ar": "..." }
}
```

`"nativeTools": "auto"` lets the Groq backups call Wasl's tools (web search, calculator, time, code, page reads)
like any model; both answer tool calls on Groq. Keep the Workers AI backup at `"no"`: its binding takes no tools.

Leave `thinking` off the Groq backups: with it on, every call carries `chat_template_kwargs`, which Groq turns down
with a 400, so the chain would skip both Groq models and always land on Workers AI.

The Workers AI backup, last:

```json
{
  "id": "backup-gpt-oss-20b", "name": "GPT-OSS 20B (backup)", "family": "other", "kind": "chat",
  "endpoint": "cf-ai", "remoteModel": "@cf/openai/gpt-oss-20b", "madeBy": "OpenAI",
  "role": "fallback", "contextWindow": 32768, "maxOutputTokens": 2048, "nativeTools": "no", "thinking": true,
  "neurons": { "input": 18182, "output": 27273 },
  "description": { "en": "Backup: answers on Cloudflare when the beta models are offline and the Groq backups cannot.", "ar": "..." }
}
```

Groq setup:

1. Create a free API key at [console.groq.com/keys](https://console.groq.com/keys).
2. In Groq's console, Data Controls, turn on Zero Data Retention, so Groq keeps no prompts or answers.
3. From `server/`, store it as a Worker secret: `npx wrangler secret put GROQ_API_KEY` (on Node, set it in
   `server/.env`).

- Groq's free tier allows each model 30 requests a minute, 1,000 a day, 8,000 tokens a minute and 200,000 tokens a
  day. Past any of them Groq answers 429, which Wasl reads as busy: that backup is skipped for the message and the
  next one tries, so the user never sees it, and it is skipped for a minute after that. Wasl does not count Groq's
  use itself. An answer with a web search makes two calls, so it uses about twice the tokens.
- Without `GROQ_API_KEY` the gateway still starts (it warns) and goes straight to the Workers AI backup.
- For the Workers AI backup, `remoteModel` is any Workers AI text-generation model id from the Cloudflare docs
  (Models catalogue), for example `@cf/openai/gpt-oss-20b` (cheap per token, good Arabic, streams its reasoning
  apart from the answer), `@cf/mistralai/mistral-small-3.1-24b-instruct` (no reasoning step, so its first word
  comes sooner, about twice the neurons) or `@cf/meta/llama-3.3-70b-instruct-fp8-fast` (stronger, several times
  the neurons). Nothing in the code names a model.
- Providers retire models. On Workers AI a retired id answers HTTP 410 (code 5028, "Model has been deprecated"):
  `@cf/qwen/qwen3-30b-a3b-fp8` was retired on 2026-11-20. A retired backup now only hands over to the next one,
  but the chain is shorter for it, and `/api/health` cannot see it (it only knows the binding or the key is
  there). When backups seem to stop answering, look for `backup model <id> failed` lines in `npx wrangler tail`,
  then try the id in the Workers AI playground or Groq's playground and pick a current one.
- `neurons` is a Workers AI model's price in neurons per million input and output tokens: the Workers AI pricing
  page lists them (or divide the dollar price per million tokens by $0.011 per 1,000 neurons). Check them when
  you change the model; the gateway refuses a Workers AI model without them.
- `"fallback": { "neuronsPerDay": 6000, "guests": false }` caps the Workers AI backups' daily use (past the cap
  they are skipped until the next UTC midnight) and keeps every backup from guests unless `guests` is true.
- `"thinking": true` on a backup only makes the gateway show a leading `<think>` block as reasoning instead of
  answer text, should the model write one; backups never get the Think switch.

The backups answer only while no notebook is connected (every other chat model offline) and the model the user
chose (or Auto's) fails before writing anything. While a notebook is in, its own errors (busy, unreachable) stand.
The answer then says "Using the backup model…" while it starts and carries the name of the backup that wrote it.
Backups never appear in the picker.

**Safety check.** Add:

```json
"moderation": { "model": "@cf/meta/llama-guard-3-8b", "answers": false, "timeoutMs": 1500, "neuronsPerDay": 3000 }
```

- Each message is read by Llama Guard while the model starts. The default `actions` refuse S1 (violent crimes),
  S3 (sex-related crimes), S4 (child sexual exploitation) and S9 (weapons of mass destruction), and answer S11
  (suicide and self-harm) with a caring reply that points to local emergency services and findahelpline.com. Set
  `"actions": { "S10": "refuse", ... }` to change them (S1 to S14; `refuse`, `care` or `allow`); categories not
  listed are allowed.
- `answers: true` also checks each finished answer (about twice the neurons per message) and removes a flagged one.
- It fails open: past `timeoutMs`, on any error, or once `neuronsPerDay` is spent, messages go through unchecked.
  A short check costs roughly 10 to 30 neurons, so 3,000 covers a few hundred messages a day; raise the cap (with
  the backup's, under 10,000 together) as traffic grows, or turn `answers` off first.
- Hits are logged as `moderation_flagged` (role, category, action; never the text). `npx wrangler tail` shows them.

Keep `fallback.neuronsPerDay` plus `moderation.neuronsPerDay` under 10,000 (the gateway warns at startup when
they add up to more): past Cloudflare's free allowance, Workers AI calls fail on the Free plan, or are billed on a
paid one. The Cloudflare dashboard (AI, Workers AI) shows the account's real daily neurons, the figure to trust.

**Prompt size by input room.** A model whose calls carry under 12,000 tokens of input (`inputCap`: its
`inputTokens`, or its `rateLimits.tokensPerMinute` less its answer) gets the compact hidden prompt, about 1,700 tokens
shorter with the same safety and confidentiality text (`compactPrompt` in `router/modelLines.ts`). On Groq's free
minute (8,000 tokens, 5,952 of input) the full prompt and schemas took 6,000 to 6,900 tokens and left no room for
the chat. To force a size on a model the secret defines, set `tuning` in the extra's `override.models`, e.g.
`"backup-gpt-oss-120b": { "tuning": { "prompt": "full" } }`.

**Tool calling in production.** Production has no `routing.toolCaller` (checked 2026-12-09: no TWLM model in the
registry, no TWLM call in `provider_usage`), so the chat models call tools themselves and each answer's route says
`tool_model_unavailable`. Turn TWLM on only when a server endpoint serves it with an uptime like Groq's: a notebook is
offline between Kaggle runs, and a missing tool caller would stop every tool. Add the model and
`"toolCaller": "twlm-50m"` as in `server/wasl.config.example.json`.

**Image reader.** The beta models and the gpt-oss backups cannot see images. Name a chat model that can in
`routing.imageReader` and mark it `"vision": true`, and every model takes images: the reader describes and
transcribes each new image, and a model without vision answers from that text (`docs/ARCHITECTURE.md`, "Image
reader"). On Groq, `qwen/qwen3.8-27b` reads images and the gpt-oss models do not, so the production change is two
lines on the second backup:

```json
{ "id": "backup-qwen3.8-27b", "...": "...", "vision": true },
"routing": { "default": "zaki", "toolCaller": "twlm-50m", "imageReader": "backup-qwen3.8-27b" }
```

- The gateway refuses to start when `imageReader` names an unknown model, a model that is not `chat`, or one without
  `vision: true`. Set `vision` only on a model that really takes `image_url` parts: a model that refuses them turns
  every read into "could not read the image".
- A backup may be the reader. Reads go through the same allowance as the backups (its endpoint's key, a minute's rest
  after a 429) and count as its use. Each image is one call of about 3,000 tokens, at most three images a message
  (`IMAGE_READER_LIMITS`), so on Groq's 8,000 tokens a minute a message with three images can leave that backup busy
  for the rest of the minute; the other backups still answer.
- Guests get the reader even with `fallback.guests` off: without it a guest's images could not reach a model at all.
- Without `imageReader`, a model without vision refuses images as before (`vision_unsupported`) and the picker
  marks only vision models as reading images.

**A Workers AI reader for images and links.** `routing.imageReader` may be a list of up to three vision models, tried
in turn, and `routing.linkReader` names a model that condenses a long page for the chat model (`docs/ARCHITECTURE.md`,
"Link reader"). Llama 4 Scout on Workers AI reads images and holds 131k tokens, so it backs up the Groq reader and
reads pages, on the `AI` binding the safety check already uses. It ships in `server/wasl.config.extra.json`,
bundled into the Worker as `WASL_CONFIG_EXTRA` (Cloudflare caps a text var at 5 KB, which the extra passed), added to the `WASL_CONFIG` secret at startup (`withExtra` in `server/src/env.ts`), so nobody has
to rewrite the secret, which cannot be read back. Ids the secret already has win, the extra's image readers go after the
secret's own (three at most), its other routing keys fill only what the secret leaves unset, and an extra that does not
validate is logged (`WASL_CONFIG_EXTRA is ignored: ...`) and dropped, so it can never stop the gateway. To move the
reader into the secret instead, add the model and `"imageReader"` and `"linkReader"` lines from
`server/wasl.config.example.json` and empty the file to `{}`.

**Groq first, the notebooks as backups.** The extra's `override` (`withOverride`) changes what the secret set: it
makes `backup-gpt-oss-120b` a model people pick and Auto (`routing.default`), named GPT-OSS 120B with Think (`reasoning_effort`
`high`, else `medium` with its reasoning not sent), turns the three notebook models into backups, sets `routing.small`
to GPT-OSS 20B on Groq (a backup may be the small model: light turns such as "thanks" or "shorter" go to it first,
within its allowance, and fall to the 120B when it cannot answer), lets guests reach the backups, and orders them:
GPT-OSS 20B on Groq (added by the extra), then Workers AI, then the notebook models. Since 2026-12-11 the extra has no
Gemini or OpenRouter model, and Qwen3.8 27B is in neither `backupOrder` nor the readers, because their terms do not fit
a paid product that kids may use (`docs/SERVING_TERMS.md`). `backupOrder` only moves the models it names to the front,
so the override's `remove` list does the taking out: `"remove": ["backup-qwen3.8-27b", "gemini-flash-lite",
"openrouter-gemma-4-31b"]` drops each of those models from the merged config before any other piece applies (the model,
every routing key and reader list naming it, and its endpoint once no other model or the voice uses it). An id the
config lacks is skipped; one whose removal would leave the config invalid (it is `routing.default` with no replacement
in the override) is logged and skipped (`ignored in part: remove.<id>`). The secret never needs editing for this.
Groq lists Qwen3.8 27B as a preview model, not for production, so it is never in a primary role (Auto,
`routing.small`, the picker). `routing.small` is the
fastest model that is not a preview, measured on 2026-12-09: Groq's GPT-OSS 20B started answering in 0.18 to 0.33 s
(median 0.26 s, four short English and Arabic prompts, `reasoning_effort: low`) and streams about 460 tokens a second
in production, where GPT-OSS 20B on Workers AI took 5 to 11 s to its first token and wrote weaker Arabic. Image
reading uses Llama 4 Scout on Workers AI alone (a model without vision still gets its images read through it). With a Llama model in the registry,
`/api/models` carries `credits: ["Built with Llama"]` and Settings, About shows it: the Llama 4 Community License
(1.b.i) asks a product that makes Llama available to "prominently display 'Built with Llama'" on an about page. Notebook backups go last whatever `backupOrder` says (`fallbackModels`): a beta GPU
answered as a backup in 20 to 50 s on 2026-12-08 and is offline between Kaggle runs. Each Groq model has its own free-tier day (200,000 tokens, cached prompt tokens
not counted), so a spent 120B hands over to the 20B, then to Workers AI. A backup's `rateLimits.requestsPerDay` is held too
(`modelUsageToday`), so a backup with a request limit stops near its free day. A chat
too long for one model (Groq's 8,000-token minute answers 413, `too_long`) hands over like a busy one. A piece of
the override that does not validate (a model's patch with an unknown field, a routing key naming a model the secret
lacks, a backup named as Auto) is dropped alone and logged (`WASL_CONFIG_EXTRA's override is ignored in part: ...`);
the rest of the override still applies, `"notebooks": "off"` above all. A reader the secret's copy of a model cannot
see with (no `"vision": true`, which an override cannot set) is left out of `routing.imageReader` and logged. Only
when no such cut validates is the whole override dropped (`WASL_CONFIG_EXTRA's override is ignored: ...`). Until
2026-12-10 one bad key dropped it whole: production's secret has no `vision` on `backup-qwen3.8-27b`, so the reader
list took the notebooks switch, Auto and the small model down with it, and `/api/models` listed only the offline
notebook models. Search the Worker's logs for "override is ignored" after a deploy that changes the extra.

The committed extra carries no Gemini or OpenRouter model (removed 2026-12-11, `docs/SERVING_TERMS.md`, items 2 and 5):
Google's terms forbid an app that individuals under 18 may use, and `:free` OpenRouter models may train on what they
receive. One account per provider, since Groq's and others' terms forbid extra accounts to get past their limits.

- A page read costs about 6,000 input and 1,800 output tokens, roughly 290 neurons; an image about 1,500 and 400.
  They count against `fallback.neuronsPerDay` like any Workers AI backup, so keep the sum with the safety check
  under 10,000 a day.
- Without `linkReader`, a page longer than the tool-result room is cut as before. Topic pictures (```` ```images ````)
  need no setting: they follow `LIVE_DATA` and page fetching.

## Connected apps

Google Calendar and Notion (docs/CONNECTIONS.md) are off until `CONNECTIONS_KEY` and at least one app's client are
set. An app shows in Settings, Apps only when its client is. From `server/`:

```sh
openssl rand -hex 32 | npx wrangler secret put CONNECTIONS_KEY    # seals the tokens; keep a copy
npx wrangler secret put GOOGLE_CLIENT_ID && npx wrangler secret put GOOGLE_CLIENT_SECRET
npx wrangler secret put NOTION_CLIENT_ID && npx wrangler secret put NOTION_CLIENT_SECRET
npx wrangler secret put CONNECTIONS_ORIGIN                       # optional, e.g. https://wasl.example
```

- **`CONNECTIONS_KEY`** is one or more secrets of 32 characters or more, separated by commas. The first seals and
  every one opens, so rotate by putting a new key first, then drop the old one once every connection has been used
  (a token opened by an older key is sealed again under the first). Losing every key leaves the stored tokens unreadable, and
  people connect again. A key that is too short stops the gateway at startup.
- **`CONNECTIONS_ORIGIN`** is the public origin the providers send people back to. Workers can leave it unset (the
  request's own origin is right); a Node gateway behind a proxy that ends TLS must set it.
- **Google.** In Google Cloud, under Google Auth Platform: create a Web application client, tick "Use this client
  for an AI-powered agent", and add the redirect URI `<origin>/api/connections/google_calendar/callback`. Enable the
  Calendar MCP server for the project as https://developers.google.com/workspace/guides/configure-mcp-servers
  describes. Add the scopes `openid`, `email`, `.../auth/calendar.events.readonly` and `.../auth/calendar.events`
  to the data access page. While the app is in Testing, only listed test users can connect and their tokens end
  after seven days; an unverified app stops at 100 users, and the calendar scopes need Google's verification
  before launch. Google allows 100 refresh tokens per account per client: connecting again replaces the old one.
- **Notion.** Create a public connection in Notion's developer settings with the capabilities "Read content",
  "Insert content" and "Update content" (Undo moves a page Wasl made to the trash), and the redirect URI
  `<origin>/api/connections/notion/callback`. People pick the pages Wasl may see on Notion's own consent screen.
- **Spotify** is not supported (its Developer Policy forbids AI assistants); `SPOTIFY_*` variables are ignored.
- On Node, put the same names in `server/.env`. Nothing else needs a binding: the rows live in D1 (migration 33).
- **MCP servers and calendar feeds** (docs/CONNECTIONS.md, "Connections without a client id") need only
  `CONNECTIONS_KEY` and the host's page fetch (Workers and Node both have it): no client to register. Their rows live
  in D1 (migration 34). A server's sign-in uses a Client ID Metadata Document at
  `<origin>/api/connections/mcp/client.json` when the origin is https, else Dynamic Client Registration. On the
  Workers Free plan a request has 10 ms of CPU: Wasl parses a feed with its own small reader and keeps the parsed
  events per isolate for 15 minutes, but a very large feed (several MB, thousands of repeating events) read for the
  first time can still exceed it and fail that request; the Paid plan's 30 s removes the risk.

## Live data sources

The live tools (`weather`, `disaster_alerts`, `exchange_rate`, `sports`, and `stock_quote` with a key) are on by
default, for signed-in accounts and for gateways without accounts, never for guests. `LIVE_DATA=off` turns them
all off (the routes then answer 404 `live_off`). The gateway calls every source itself, with
`User-Agent: Wasl/1.0 (+https://github.com/SaqrCorp/Wasl; saqrcorp@gmail.com)`, and caches each answer (the
Cache API per data centre on Workers, a Map on Node) so one upstream call serves every viewer; the browser never
contacts a source. Each card names its source and licence at its foot.

| Data | Source | Key | Terms and what we must do |
| --- | --- | --- | --- |
| Weather | MET Norway Locationforecast 2.0 (`complete`) | none | NLOD 2.0 / CC BY 4.0, commercial use allowed. Identifying User-Agent; coordinates to 4 decimals; cached 3 hours per place (never before `Expires`, and identical requests outside the Nordics at most every 3 hours). Credit "MET Norway"; no Yr name or logo. A person at Saqr Tech must accept MET's terms of service before launch. |
| Place names | Photon (komoot), then OSM Nominatim | none | OSM data, ODbL: credit "OpenStreetMap contributors". Nominatim allows 1 request a second per application; Wasl spaces them per isolate only and caches places 30 days. GeoNames is not used. Open-Meteo is excluded (non-commercial). |
| Disaster alerts | GDACS `EVENTS4APP` | none | CC BY 4.0: credit GDACS. No population figures (those are in GDACS's RSS, not read). ReliefWeb is not used. |
| Earthquakes | USGS `4.5_week` feed | none | Public domain; credit USGS. |
| Exchange rates | fawazahmed0 exchange-api (jsDelivr, `currency-api.pages.dev` as fallback) | none | CC0. Daily reference rates, about a day behind; never a bank price (the card says so). |
| Stocks | Twelve Data `/quote` and `/time_series` | `TWELVE_DATA_API_KEY` | Off without the key. No free source allows commercial display: set the key only on a plan whose licence covers showing prices to users (Pro covers XCAI and XSAU). `/quote` gives no market cap. The 2026-12-09 terms check found Pro and the individual plans not licensed for commercial display (`docs/SERVING_TERMS.md`). |
| Football | OpenLigaDB | none | ODbL 1.0. Bundesliga 1 to 3, DFB-Pokal and Champions League only; goals but no live minute, cards or substitutions. Fair use is about one call a minute per league (cached 60 s). |
| Football | football-data.org v4 | `FOOTBALL_DATA_TOKEN` (`X-Auth-Token`) | Free tier: 12 competitions (top European leagues, Champions League, World Cup, Euros), 10 requests a minute, delayed scores, no scorers, cards or substitutions (paid tiers). Its terms do not address commercial use: [CONFIRM] with them before launch. No Egypt, Saudi, CAF or AFC. |
| Football | API-Football (api-sports.io) | `API_FOOTBALL_KEY` (`x-apisports-key`) | Commercial use allowed per the provider's plans page; its terms page could not be read on 2026-12-09 and a search excerpt grants no licence to publish its data (`docs/SERVING_TERMS.md`). Every competition, Egypt, Saudi, CAF and AFC included, with events. The free plan is 100 requests a day and cannot read the current season (only seasons four to two years back); Pro, $19 a month for 7,500 requests a day, is the cheapest that can. See "API-Football" below. |

With several football keys, API-Football is used first, then football-data.org, then OpenLigaDB. No source's terms
let us show club crests, so cards show the team's initials. Set the keys as secrets
(`npx wrangler secret put API_FOOTBALL_KEY`) or in `server/.env` on Node.

Without `API_FOOTBALL_KEY` (production on 2026-12-08 has none of the three football keys), the `sports` tool is
offered only for football its source has (`sportsCovers`, `live/football/coverage.ts`): what the question names
(Bayern or the Champions League from Cairo is still OpenLigaDB's), else the football where the user is, so Egyptian,
Saudi, Gulf, North African and other African or Asian football, named or not ("ماتش النهارده الساعة كام" from
Cairo), is answered from web search, which has no key either unless `BRAVE_API_KEY` is set. Brave's Search API has
had no free plan since February 2026: $5 per 1,000 requests against a $5 monthly credit, with a card on file, so
set a monthly cap in its dashboard before `npx wrangler secret put BRAVE_API_KEY`.

### Web search engines

Changed on 2026-12-11. Without `BRAVE_API_KEY`, `web_search` asks Nour, Saqr Tech's own search engine, then Wikipedia's
search API (`tools/freeSearch.ts`). For news and anything about now it asks Nour's news first (`type=news`, the
subject only, `newsQuery`), then all of Nour, and never Wikipedia. `recent` (day, week, month) goes to Nour as its
`recent`. DuckDuckGo's lite page, Bing's results page and Bing News RSS are gone: their terms forbid how Wasl read them
(`docs/SERVING_TERMS.md`, section 2).

| Engine | What it does for the gateway | Terms |
| --- | --- | --- |
| Nour (`GET {NOUR_URL}/api/v1/search?q=`) | JSON `{ query, lang, results: [{ title, url, snippet, date, ... }], index }`; `lang` is left to Nour (auto). Its index is Arabic Wikipedia and about 37 news feeds. **English coverage is thin**: an English question about English news often finds little, and the answer then says so or falls to Wikipedia. 60 searches a minute per address per isolate: a 429 counts as a failed engine, never as "no results". `GET /api/v1/health` is Nour's own check; the status probe runs a real search instead. | Ours. The contract is `docs/ARCHITECTURE.md` ("/api/v1") and `worker/src/api.ts` in `SaqrCorp/NourSearch`. |
| Wikipedia search API | Second engine for questions that are not about now; each result links its article. | CC BY-SA 4.0; the User-Agent carries a contact (below). |
| Brave Search API | Not on in production (no key). | "Search" plan: $5 per 1,000 requests, $5 of free credits every month (about 1,000 requests), prepaid, a credit card required, 50 requests a second ([pricing](https://api-dashboard.search.brave.com/documentation/pricing), [brave.com/search/api](https://brave.com/search/api/)). Storing results needs a custom plan ("Can I store results or use them to train models? Yes, with a custom plan"); Wasl keeps sources with a chat, so [CONFIRM] with Brave before relying on it ([terms](https://api-dashboard.search.brave.com/terms-of-service)). |
| Google News RSS (`news.google.com/rss/search`) | Not used. | The feed's `<copyright>`: "made available solely for the purpose of rendering Google News results within a personal feed reader for personal, non-commercial use. Any other use of the feed is expressly prohibited." Google News Terms of Use, section 2 ([terms_google_news.html](https://www.google.com/intl/en_us/terms_google_news.html)). |

`NOUR_URL` sets Nour's address (an http or https address; default `https://search.nourengine.workers.dev`), a `[vars]`
entry or a secret. Every search request sends `User-Agent: Wasl/1.0 (+https://wasl.sqr.workers.dev; saqrcorp@gmail.com)`
(`docs/SERVING_TERMS.md`, item 14).

When no engine sends back a single result, the search fails (`SearchUnavailable`) and the answer says once that web
search is not available right now (`SEARCH_DOWN`); results that are all off topic are `NO_RESULTS`. Neither asks
the user to rephrase. The status page's web search part runs one real search each probe on Nour and Wikipedia only
(`searchHealth`, never Brave): results are working, nothing found is slower, every engine failing is down.

Refreshes are `POST /api/live` (60 per account, 120 per address, per 10 minutes, on top of the chat counter for a
```` ```card ```` refresh, which runs a web search and a small model call). The app refreshes a card only while it is
on screen and the tab is visible: every 45 s for a match in play, 5 minutes for one not started, never for a finished
one, 60 s for a list with a live match (else 10 minutes), 2 minutes for a stock (30 when the market is closed),
5 minutes for alerts, 15 for weather, 30 for rates and tables.

### API-Football

Checked on 2026-12-09. api-football.com sits behind a Cloudflare challenge that refuses scripted reads, so these
facts come from its own pages as a search engine quotes them; re-check them in a browser before paying.

- Free plan: 100 requests a day, every endpoint and competition, no card
  (https://www.api-football.com/pricing, https://www.api-football.com/). The day resets at 00:00 UTC
  (https://www.api-football.com/news/post/how-to-get-started-with-api-nfl-the-complete-beginners-guide, same
  account and dashboard).
- "Free plans are limited in terms of available seasons" (https://www.api-football.com/pricing): "Free access
  covers seasons from Year-4 through Year-2, which currently means 2022, 2023 and 2024"
  (https://www.api-football.com/news/post/how-to-get-all-data-from-a-league-with-api-football). The API answers a
  newer season with the error "Free plans do not have access to this season". So the free plan **cannot read the
  current season**.
- Paid plans read every season: Pro $19 a month (7,500 requests a day), Ultra $29 (75,000), Mega $39 (150,000)
  (https://www.api-football.com/news/post/how-to-get-started-with-api-football-the-complete-beginners-guide).

What that means for Wasl: with any `API_FOOTBALL_KEY` set, `sportsProvider` (`live/football/index.ts`) uses
API-Football first, for every question, German football included. A day's matches and every table ask for the
season marked `current` (`apiFootballLeague`), so on the free plan they fail with "API-Football: Free plans do not
have access to this season" and the model falls back to web search (`SEARCH_INSTEAD`); a team's last and next match
name no season, and whether the free plan answers them is not confirmed ([CONFIRM] with a free key before relying
on it). Bundesliga tables and match days that OpenLigaDB answers today would lose their card too. **Do not set a
free key in production.** The cheapest plan that reads the current season is Pro ($19 a month); 7,500 requests a
day is plenty, since every answer is cached (fixtures 2 minutes, a live match 30 seconds, tables an hour, team ids
30 days) and shared by every user. A free key is fine for a local trial against past seasons only.

Steps, once the plan is decided:

1. Sign up at https://dashboard.api-football.com/register (name, email and password, or Sign Up with Google), and
   accept the terms.
2. Open the confirmation email and click its link; the dashboard opens with the free plan active.
3. In the dashboard's left sidebar open **Account → My Access**: the key is the string shown at the top right of
   that page. One key serves every API-Sports API on the account.
4. For production, subscribe to Pro (or higher) for API-Football from the dashboard's subscription page (Stripe or
   PayPal). Check the plan in a terminal; `/status` does not count against the day's requests:
   `curl -s -H "x-apisports-key: $KEY" https://v3.football.api-sports.io/status` (it names the plan and the
   requests used today).
5. Install it on the Worker, then redeploy (from the repository root) so every isolate reads it:
   ```sh
   cd server && npx wrangler secret put API_FOOTBALL_KEY && cd ..   # paste the key when asked
   npm run build && npm run deploy -w @wasl/server                   # or run the Deploy workflow by hand on main
   ```
   On Node, put `API_FOOTBALL_KEY=...` in `server/.env` and restart. The key never reaches the browser: the gateway
   sends it as `x-apisports-key` (`server/src/live/cache.ts` reads it into `LiveAccess.keys.apiFootball`).
6. Check that it works. `/api/info` does not name the football source. Signed in, ask «الأهلي عمل ايه امبارح؟» or
   "Saudi Pro League table": the `sports` step runs (no "Searched the web"), and the card's foot says
   "API-Football". If the step fails instead, developer mode shows its Details: "API-Football: Free plans do not
   have access to this season" means the plan is still Free; "API-Football is not set up on this server" means the
   secret did not reach the Worker (check `npx wrangler secret list`, then redeploy).

## Voice

Wasl's voices (read aloud and dictation, docs/ARCHITECTURE.md, "Voice") are on when `WASL_CONFIG` has a `voice`
block and accounts are required:

```json
"voice": { "speak": ["groq", "workers-ai"], "transcribe": ["groq", "workers-ai"], "groqEndpoint": "groq", "neuronsPerDay": 1000 }
```

- **Groq** uses the key of the endpoint named by `groqEndpoint` (its `apiKeyEnv`). An endpoint with no models that
  only voice uses is fine: the gateway warns instead of failing. Orpheus is a preview model: an org admin must accept
  its terms once in the Groq console (Playground, pick `canopylabs/orpheus-arabic-saudi`, then
  `canopylabs/orpheus-v1-english`), or every call answers 400 `model_terms_required` and the next provider speaks.
- **Workers AI** uses the `AI` binding. Keep `fallback.neuronsPerDay`, `moderation.neuronsPerDay` and
  `voice.neuronsPerDay` under the free 10,000 together (for example 6,000 + 3,000 + 1,000); the gateway warns past it.
- **Gemini** is not in the committed extra's `speak` (removed 2026-12-11: Google's terms forbid an app individuals under
  18 may use, `docs/SERVING_TERMS.md`). The code stays: it is off until `"gemini"` is added to `speak` and the
  `GEMINI_API_KEY` secret is set. Google's free tier may use what it receives to improve its products; the Speech tab
  and the Privacy Policy say so.

Free limits the defaults stay under (checked 2026-12-07):

| Model | Free tier | Wasl's daily cap | Source |
| --- | --- | --- | --- |
| Groq `canopylabs/orpheus-arabic-saudi`, `canopylabs/orpheus-v1-english` | 10 requests a minute, 100 a day, 3,600 tokens a day, each; 200 characters a request | `groqCharsPerDay` 3,400 each | console.groq.com/docs/text-to-speech/orpheus, /docs/rate-limits |
| Groq `whisper-large-v3` | 20 requests a minute, 2,000 a day, 7,200 audio seconds an hour, 28,800 a day, 25 MB a file, 10 s minimum billed | per account only | console.groq.com/docs/speech-to-text, /docs/rate-limits |
| Workers AI `@cf/deepgram/aura-2-en` | 2,727.27 neurons per 1,000 characters, out of 10,000 free a day | `neuronsPerDay` | developers.cloudflare.com/workers-ai/models/aura-2-en/, /platform/pricing/ |
| Workers AI `@cf/openai/whisper-large-v3-turbo` | 46.63 neurons a minute | `neuronsPerDay` | developers.cloudflare.com/workers-ai/platform/pricing/ |
| Gemini `gemini-3.8-flash-lite-tts` | free tier, quotas not published | `geminiCharsPerDay` 20,000 | ai.google.dev/gemini-api/docs/speech-generation |

Each account gets `charsPerDay` (6,000) characters read and `secondsPerDay` (900) seconds dictated a day. When every
provider is spent or failing, the app reads and dictates with the browser.

## Feedback and usage insights

Ratings, reasons, comments and shared conversations live in D1 and need no setup. Usage charts and the owner's
page need three things:

1. **Analytics Engine.** `server/wrangler.toml` binds `TELEMETRY` to the dataset `wasl_events`; Cloudflare creates
   it on the first write (Workers Analytics Engine is on every plan, and keeps rows 90 days). Without the binding,
   as on Node, nothing is recorded and the page shows ratings and shared conversations only.
2. **Reading it back.** Create an API token with **Account, Account Analytics, Read** only, then from `server/`:

   ```sh
   npx wrangler secret put ANALYTICS_ACCOUNT_ID   # the account id in wrangler.toml
   npx wrangler secret put ANALYTICS_API_TOKEN
   ```

   Both or neither: one without the other stops the gateway. `ANALYTICS_DATASET` overrides the dataset name.
3. **Admins.** Add `"admins": ["you@example.com"]` to `accounts` in `WASL_CONFIG` (up to 20 emails). The account
   must have a verified email: sign in with Firebase, or turn on `emailVerification` and enter the code. Then
   Settings, About shows "Open insights", or go to `/admin`. Every other account gets 404 there. Admins also get
   2,000 messages a day, 300 chat requests per 10 minutes and the full storage allowance, and a "Developer mode"
   switch in Settings, About that shows the system prompt, tools, tokens and timings under each answer.

## Account security

Each feature is off until `WASL_CONFIG.accounts` turns it on; the gateway refuses to start when a feature is
on and its secret or binding is missing. `/api/info` tells the apps which ones are on.

| Feature | `WASL_CONFIG.accounts` | Worker secret or binding |
| --- | --- | --- |
| Bot check on sign-up, sign-in and reset requests | `"turnstile": { "siteKey": "<site key>" }` | secret `TURNSTILE_SECRET_KEY` |
| Email verification (a 6-digit code before the first chat) | `"emailVerification": "required"` and `"email"` | the email provider's (below) |
| Password reset by emailed code | `"passwordReset": true` and `"email"` | the email provider's (below) |
| Two-step verification (authenticator app, recovery codes) | `"twoFactor": true` | none |
| Password pepper (a database copy alone cannot be attacked) | none | secret `PASSWORD_PEPPER`, 32+ characters |
| Email through Resend | `"email": { "provider": "resend", "from": { "email": "no-reply@<your domain>", "name": "Wasl" } }` | secret `RESEND_API_KEY` |
| Sign-in through Firebase (its own verification and reset emails, "Continue with Google") | `"firebase": { "projectId", "apiKey", "authDomain", "appId" }` | none (see "Firebase sign-in") |
| Email through Cloudflare Email Service | `"email": { "provider": "cloudflare", "from": { ... } }` | `[[send_email]] name = "EMAIL"` in `wrangler.toml` |

- **Turnstile.** In the Cloudflare dashboard, Turnstile, add a widget (mode Managed) with the Worker's hostname
  (`wasl.<account>.workers.dev` or your domain). For the desktop app add `localhost` too: its pages are
  `tauri://localhost` (macOS, Linux) and `http://tauri.localhost` (Windows), and a hostname covers its
  subdomains. Cloudflare advises against local hostnames on production widgets; they matter here only because
  the desktop is a real client. Put the site key in `accounts.turnstile.siteKey` and
  `npx wrangler secret put TURNSTILE_SECRET_KEY`. Both CSPs already allow `https://challenges.cloudflare.com`
  in `script-src` and `frame-src`. Cloudflare's test pair always passes: site key `1x00000000000000000000AA`,
  secret `1x0000000000000000000000000000000AA`. The gateway redeems each token once at Siteverify with the
  client's address and an idempotency key, checks the widget's action (`signup`, `login`, `reset`), and refuses
  the request (503 `turnstile_unavailable`) when Siteverify cannot answer, rather than skip the check.
- **Email with Resend.** Verify your sending domain in Resend, create an API key with sending access, and
  `npx wrangler secret put RESEND_API_KEY`. Works on Workers and Node and needs no paid Cloudflare plan.
- **Email with Cloudflare Email Service.** Onboard the sender domain in the dashboard (Email, Email Service;
  a `workers.dev` address cannot be a sender) and uncomment the `[[send_email]]` block in `wrangler.toml`.
  Reaching any recipient needs the Workers Paid plan (3,000 emails a month included, then $0.35 per 1,000); on
  the Free plan only verified destination addresses receive mail, so codes to everyone else fail
  (`E_RECIPIENT_PLAN_RESTRICTED` in the log, `email_unavailable` for the user).
- **Email with Gmail.** `"email": { "provider": "gmail", "from": { "email": "saqrcorp@gmail.com", "name": "Wasl" } }`
  sends the codes over Gmail's SMTP with the same `GMAIL_APP_PASSWORD` the waitlists use (see "Waitlists" below).
  Free and needs no domain, but the codes share Gmail's 500 emails a day with the waitlists, so keep
  `WAITLIST_DAILY_CAP` low enough to leave room for them. The `from` address must be the Google account's own.
- **Development.** `"email": { "provider": "console", "from": { "email": "dev@localhost" } }` prints each code to
  the Node gateway's terminal. It is refused on Workers and when `NODE_ENV` is `production`.
- **Existing accounts.** Turning on `emailVerification` asks every account that has not confirmed its email,
  including ones made before, for a code at its next sign-in; one is sent then. A password reset also confirms
  the email.
- **Password pepper.** `openssl rand -base64 32 | npx wrangler secret put PASSWORD_PEPPER` (on Node, set it in
  the environment). New passwords are run through HMAC-SHA256 under it before PBKDF2, and existing hashes are
  upgraded at each user's next sign-in. Keep a copy somewhere safe and never change or remove it: peppered hashes
  stop verifying without the same secret, and every such user would have to reset their password. A value under
  32 characters stops the gateway at startup.
- **Allowances (`accounts.limits`).** On for every deployment with accounts, with these defaults; set any of
  them to change it:

  ```json
  "limits": {
    "messagesPerDay": 150,
    "newAccountMessagesPerDay": 40,
    "newAccountStorageBytes": 10485760,
    "signupsPerHour": 200,
    "signupsPerDay": 2000,
    "unverifiedAccountDays": 7
  }
  ```

  The message budgets reset at midnight UTC; the new-account budget applies for 24 hours and the storage
  allowance for 7 days (or until the email is confirmed, with verification required). Past the sign-up caps
  everyone gets 429 `signup_busy`, so raise them before a launch. `unverifiedAccountDays` only matters with
  `emailVerification` "required": such accounts without any data are deleted after that many days.
- **Guest chat (`accounts.guest`).** Off by default. With accounts required, people can try Wasl before
  signing up:

  ```json
  "guest": { "messages": 3, "perDay": 10000 }
  ```

  `messages` (1 to 50) is each guest's allowance per UTC day, also charged per address (8 times that per IPv6
  /48), so a household or office behind one IPv4 address shares one allowance. `perDay` caps guest messages
  across the service. Guests get no web search, personalization or memory. With Turnstile on, starting a guest
  session needs a token with the action `guest`, so add nothing to the widget: the app sends it. Migration 8
  (`guest_sessions`) runs on the first request like the others.

## Waitlists

Wasl sends the waitlist emails of every Saqr Tech app (SShield, Sadim, Nour) and of Wasl Plus from
`saqrcorp@gmail.com` over Gmail's SMTP (smtp.gmail.com, port 465), at no cost and with no domain. Every five minutes,
after the status probe, the Worker asks each app what to send (a call signed with Wasl's key), sends it, confirm
emails first, and tells the app what went; /admin, Waitlists shows every list, and every Monday from 06:00 UTC a
summary reaches the same inbox. The contract the apps serve is the header of `packages/core/src/waitlists.ts`.

Three values, all set by the owner. `.github/workflows/deploy.yml` neither writes nor needs them, so a deploy never
overwrites or removes them:

- **`GMAIL_APP_PASSWORD`**, the app password of saqrcorp@gmail.com. Google gives app passwords only to accounts with
  2-Step Verification: turn it on in the Google account's Security page, then open
  https://myaccount.google.com/apppasswords, create one named "Wasl", and copy the 16 letters (the spaces Google shows
  are dropped). Changing the Google password revokes every app password, so make a new one then. Without this
  secret nothing is sent and the jobs wait at each app; /admin says so.
- **`WAITLIST_SIGNING_KEY`**, an Ed25519 private key that signs every call to an app, so an app hands its list only
  to Wasl. Make one and store it in one step:

  ```sh
  openssl genpkey -algorithm ed25519 -outform DER | base64 | tr -d '\n' | npx wrangler secret put WAITLIST_SIGNING_KEY
  ```

  Wasl serves the public half at `/.well-known/saqr-waitlist-key` (32 bytes as base64url), which each app reads to
  check the `x-saqr-waitlist` header. Replacing the key is safe: the apps read the new public key on their next check.
  Without it no app is read, and only Wasl Plus's list works.
- **`WAITLIST_DAILY_CAP`** (optional, a variable or a secret), emails a UTC day across every list, 1 to 500; default
  400. Gmail lets a personal account send about 500 emails a day and refuses more for up to a day after; the default
  leaves room for the weekly summary and any account email sent through Gmail. What does not fit waits for the next
  day, counted in D1 (`daily_counts`, `waitlist:sent:*`).

With wrangler: `npx wrangler secret put GMAIL_APP_PASSWORD` (paste it when asked). With the Cloudflare API, the same
secret is `PUT /accounts/<account id>/workers/scripts/wasl/secrets` with
`{"name":"GMAIL_APP_PASSWORD","text":"<password>","type":"secret_text"}`, under a token with Workers Scripts Edit.

**Wasl Plus.** When Plus opens, set `"waitlists": { "plusOpen": true }` in `WASL_CONFIG`. Joining closes, and each
account on the list gets one bell notice and, if its email is verified, one email from saqrcorp@gmail.com, at most 25 a
run and inside the day's cap. Its link to leave opens `/plus/leave`, whose button (or a mail client's one-click
Unsubscribe) removes the account from the list. A row goes a year after its email.

**Budget.** A run makes one call per app to read and at most one to report, one SMTP connection for up to 25 emails,
and up to five bell notices with their pushes, beside the probe's ten or so: under the Free plan's 50 subrequests an
invocation. An app that fails is skipped, retried on the next run and listed in /admin, Health; no log line holds an
address.

## Plans and payments (Paymob), API keys and the cost report

The plans (Free, Plus, Enterprise) and their allowances are `billing` in `WASL_CONFIG`; every field has a default,
so a config without the block offers Plus at EGP 199 and Enterprise at EGP 5,000 for 30 days. A
`billing.plus.priceCents` in the secret wins over the default (the default was 14900, EGP 149, before the owner's
decision of 2026-12-09): if the secret sets it, change it to 19900 or delete the key, then
`npx wrangler secret put WASL_CONFIG`. `GET /api/pricing` shows the price in force.

Before Plus is sold, check `docs/SERVING_TERMS.md`: the terms of every service a paid plan would run on, with what
blocks it. Until then signed-in Free accounts can join the Plus waitlist (`/api/plus/waitlist`, no setup needed);
the owner reads it in `/admin`, Waitlist.

Payments are **off** until the owner switches them on in `/admin`, Payments. While off, nobody sees Settings, Plan or
API keys (the owner's accounts still do), `POST /api/billing/checkout` answers 503 `payments_off`, `/api/info`
answers `payments: false`, and the legal pages hide their payment terms (`::: payments` blocks, see
`docs/legal/README.md`). The section walks through the setup and marks each step done:

1. Create a Paymob account (Egypt), finish its verification, link the bank account that receives payouts, and ask
   Paymob to turn on cards and mobile wallets. Wasl launches with those two (owner, 2026-12-09); Fawry kiosks stay
   off until their later, pending payment has been tested end to end. All of this happens in Paymob's dashboard;
   Wasl never sees bank details. Saqr Tech is not registered for VAT, so leave any tax or VAT number in Paymob's
   merchant settings empty and check that the test payment's receipt email shows no VAT line.
2. In `/admin`, Payments, paste the public key and the integration id of cards and of mobile wallets (test ones
   first), leave Fawry and kiosks empty, and Save. They are stored in the database (`app_settings`, key `payments`). `"billing": { "paymob": { "publicKey",
   "integrationIds" } }` in `WASL_CONFIG` still works, as defaults used until the admin page sets its own.
3. `npx wrangler secret put PAYMOB_SECRET_KEY` and `npx wrangler secret put PAYMOB_HMAC_SECRET` (on Node, set them in
   the environment), then redeploy. They are never typed into the admin page. One without the other counts as
   neither; the gateway starts either way.
4. Nothing to set for the callback: each checkout names `https://<host>/api/billing/paymob` as its notification URL
   and `/?billing=done` as where the buyer returns. The admin page shows both, to paste into Paymob's dashboard too.
5. Publish the terms and policies in `/admin`, Legal pages, after their review: a buyer accepts the Terms and their
   refund rules, so payments count the legal pages as missing until they are published, and stop selling if they are
   taken down again.
6. Take the notebook and preview models off the hosted config, as "Before payments: no notebook or preview models"
   below says. Payments count `commercialModels` as missing until the running config has no notebook endpoint and no
   preview or non-commercial model in a primary role, and stop selling if a later deploy brings one back.
7. Switch "Accept payments" on. It is refused (409 `payments_not_ready`, with what is missing) until steps 2, 3, 5 and
   6 are done. Pay once with a test card and check that Settings, Plan shows Plus, then swap in the live keys.

Switching off again stops new checkouts at once (within 30 seconds on other Worker instances); passes already paid
for keep running, and a payment made just before the switch still lands, because the callback checks only the
secrets.

### Before payments: no notebook or preview models

Owner decision (2026-12-09): the beta notebook models come off the hosted Wasl before payments go on, because the
notebook hosts do not allow serving them as a commercial service. Colab's FAQ
(<https://research.google.com/colaboratory/faq.html>, "Which activities are restricted in Colab?") disallows on all
managed runtimes "file hosting, media serving, or other web service offerings not related to interactive compute with
Colab". Kaggle's Terms of Use (<https://www.kaggle.com/terms>) limit its services to your own internal, personal,
non-commercial use, not on behalf of or for the benefit of a third party. A provider's preview model is in the same
place: Groq lists `qwen/qwen3.8-27b` as a preview model, not for production use.

So `/admin`, Payments counts `commercialModels` as missing (`commercialBlockers`, `packages/core/src/commercialUse.ts`),
and payments already on stop selling, while the running `WASL_CONFIG` (with `WASL_CONFIG_EXTRA` merged) has:

- any notebook endpoint (`"notebook": { "secretEnv": ... }`), whether a model still uses it or not;
- a model with `"use": "preview"` or `"use": "noncommercial"` in a primary role: `routing.default`, `routing.small`,
  `routing.toolCaller`, `routing.reviewer`, or a model people can pick (kind `chat` without `"role": "fallback"`).
  As a backup, or only as `routing.imageReader` or `routing.linkReader`, it may stay. `backup-qwen3.8-27b` is marked
  `"use": "preview"` in `server/wasl.config.example.json`; since 2026-12-11 the extra's `override.remove` takes it
  out of production's config at load (it is no longer a backup or an image reader; Llama 4 Scout reads images), so
  the secret needs no edit for it.

The change is in the deploy: `server/wasl.config.extra.json`'s override has `"notebooks": "off"` (`withoutNotebooks` in
`server/src/env.ts`), which takes every notebook endpoint out of the running config whatever its id, with every model
served from one and every routing key naming such a model (a reader list keeps its other readers). The override's own
`routing` then sets Auto (`backup-gpt-oss-120b`) and the small model (`groq-gpt-oss-20b`). The `beta-*` patches and
their `backupOrder` ids are gone from the extra. Once a deploy carries it:

1. Tidy the secret (it is not read back, so this is for whoever reads it next): in the `WASL_CONFIG` JSON, delete the
   endpoint with a `"notebook"` key (`beta`), the models `beta-qwen2.5-14b`, `beta-qwen3-30b-a3b` and
   `beta-qwen2.5-7b`, and any routing key naming one (`routing.default`, `routing.small`). The secret must still
   validate on its own (Auto cannot be a backup or a missing model), so also drop `"role": "fallback"` from
   `backup-gpt-oss-120b` and set `routing.default` to it. `"channel": "beta"` only shows the Beta badge; set
   `"stable"` once the beta models are gone, or keep it.
2. `npx wrangler secret put WASL_CONFIG` with the new JSON. The notebooks on Kaggle and Colab can stop: with no
   notebook endpoint the gateway refuses their connection (404 `unknown_endpoint`), and
   `npx wrangler secret delete WASL_NOTEBOOK_SECRET` removes the secret they used.
3. Leave `"notebooks": "off"` in the extra: a secret edited later with a notebook in it still runs without one.
4. Open `/admin`, Payments: "No notebook or preview models in use" shows done once the deploy is live. Otherwise it
   names, by id, each notebook endpoint and each model that blocks it.

A model added later that its provider calls preview, or whose licence or host forbids commercial use, gets the same
`use` mark in the config before it takes a primary role.

API keys come with Enterprise (any plan whose `apiRequestsPerDay` is above 0) and with the owner's accounts. Callers
use `https://<host>/api/v1` as an OpenAI base URL; see "Plans, payments and business API keys" in
`docs/ARCHITECTURE.md`.

The cost report on `/admin` prices each account's model calls with each model's `price` (US dollars per million
tokens, from Groq's price list; the example config has them). Notebook (Kaggle, Colab) and own-server models have no
price and count tokens only. Update a model's `price` when the provider changes it; calls already made keep the
price they had.

## Firebase sign-in

Firebase Authentication (free Spark plan) can sign people in instead of the gateway's own email codes. Firebase
sends the verification and password-reset emails itself, from its own address, so it works on `workers.dev`
with no domain and no email provider, and it adds "Continue with Google". It is an identity provider only:
accounts, chats and sessions stay in D1, and the app signs out of Firebase as soon as the gateway has given it
a Wasl session.

How it fits together:

- The web app loads `@firebase/app` and `@firebase/auth` (their own chunk) only when `/api/info` has
  `firebase`. Sign-up, sign-in, "Forgot password?" and "Continue with Google" (a pop-up) go to Firebase; the
  ID token then goes to `POST /api/auth/firebase`, which answers like a password sign-in (cookie on the web,
  bearer token on the desktop, or the two-step challenge). Firebase's emails follow the app's language.
- The gateway checks each ID token itself (RS256 against Google's published keys, issuer, audience, expiry;
  WebCrypto, no Admin SDK, no secret) and refuses an unconfirmed email with `firebase_unverified`; the app
  then shows "Check your email" with a resend button and "I have confirmed my email".
- An account is found by its Firebase user, else by the same email when Firebase says it is verified. Existing
  accounts keep their Wasl password and sign in from the same form; to move to Firebase, their owner creates an
  account with the same email (or uses Google with it), confirms it, and lands in the old account.
- New accounts made through Firebase have no Wasl password: Settings hides the password change and two-step
  set-up for them, and deleting the account asks them to sign in to Firebase again (password or Google), after
  which the app deletes the Firebase user too.
- The desktop app offers email and password only (its webview cannot open the Google pop-up).

Turnstile, two-step verification and the rate limits apply to the Firebase route as to the password one. With
Firebase on, leave `emailVerification` `"off"` and `passwordReset` `false`: Firebase does both.

### Console steps

1. Go to [console.firebase.google.com](https://console.firebase.google.com), **Create a project** (for example
   `wasl`). Google Analytics is not needed: turn it off. The project starts on the free Spark plan; do not add
   billing and do not upgrade Authentication to Identity Platform.
2. On the project's overview page, **Add app**, choose **Web** (`</>`), nickname `Wasl web`, leave Firebase
   Hosting unticked, **Register app**. The page shows a `firebaseConfig` object: keep `apiKey`, `authDomain`,
   `projectId` and `appId` (the other fields are not used).
3. **Build, Authentication, Get started.** On **Sign-in method**:
   - enable **Email/Password** (leave "Email link (passwordless sign-in)" off), **Save**;
   - enable **Google**, set the public-facing name to `Wasl` and pick the support email, **Save**.
4. **Authentication, Settings, Authorized domains, Add domain**: `wasl.sqr.workers.dev` (or the Worker's
   address). Keep `localhost` (development) and `<projectId>.firebaseapp.com`, which are there already.
5. **Authentication, Settings**: keep **User account linking** at "Link accounts that use the same email" and
   **Email enumeration protection** on (both are the defaults).
6. **Authentication, Templates**: for **Email address verification** and **Password reset**, open the pencil,
   set **Sender name** to `Wasl` (and a reply-to address if you have one), **Save**. Set **Template language**
   to English; the app asks for Arabic or English per email from its own language setting. The sender address
   is `noreply@<projectId>.firebaseapp.com`; Firebase does not let the message body be rewritten (anti-spam).
7. In the Google Cloud console for the same project (**APIs & Services, Credentials**), the "Browser key (auto
   created by Firebase)" must keep **Application restrictions: None**: the app sends no `Referer`
   (`Referrer-Policy: no-referrer`), so a website restriction would refuse every sign-in. Its API restrictions
   (Identity Toolkit, Token Service) can stay. The key is public by design; it grants nothing on its own.
8. Optional: **Google Auth Platform, Branding** sets the app name the Google account chooser shows (`Wasl`).
9. Add the values to `WASL_CONFIG.accounts` and deploy; no secret is needed:

   ```json
   "firebase": {
     "projectId": "<projectId>",
     "apiKey": "<apiKey>",
     "authDomain": "<projectId>.firebaseapp.com",
     "appId": "<appId>"
   }
   ```

The CSPs (`server/src/app.ts` `WEB_CSP`, `apps/web/public/_headers`, `apps/desktop/src-tauri/tauri.conf.json`)
already allow `https://identitytoolkit.googleapis.com` and `https://securetoken.googleapis.com`
(`connect-src`); the two web copies also allow `https://apis.google.com` (`script-src`, the pop-up's helper)
and `https://wasl-chat-99381.firebaseapp.com` (`frame-src`, the helper iframe on the hosted project's authDomain).
With your own Firebase project, replace it with `https://<projectId>.firebaseapp.com` in both. The web
app's `Cross-Origin-Opener-Policy` is `same-origin-allow-popups` so the Google pop-up can report back.

The Google sign-in uses a pop-up only. A redirect fallback would need `/__/auth/*` proxied to
`<projectId>.firebaseapp.com` through the Worker (browsers now partition the storage the redirect flow relies
on when the authDomain is another site); a blocked pop-up instead shows "Allow pop-ups for this site". Firebase
limits sign-ups and emails per day on the Spark plan (Firebase's "Authentication limits" page has the figures).

## The beta stream: models on Kaggle and Colab

Not with payments: Kaggle's and Colab's terms do not allow serving these notebooks as a commercial service, so any
notebook endpoint keeps payments off ("Before payments: no notebook or preview models").

Saqr Tech has no GPU servers yet, so the beta models run on free notebook GPUs. A notebook endpoint in
`WASL_CONFIG` has no address:

```json
{ "id": "beta", "notebook": { "secretEnv": "WASL_NOTEBOOK_SECRET" } }
```

Instead, `notebooks/wasl_beta_host.ipynb` loads the models on the notebook's GPU (vLLM where the GPU supports
it, else transformers) and opens a WebSocket **out** to `/api/notebook/connect`, authenticated with the
endpoint's secret. The gateway sends model calls down that socket and streams the answers back. Nothing on
Kaggle or Colab listens on a public address, so there is no tunnel to keep alive and no URL that can be called
without the gateway. (Cloudflare's quick tunnels were tried first: they buffer streamed responses, so answers
arrived all at once at the end.)

To serve:

1. Open the notebook on Kaggle (*File, Import notebook*) or Colab (*File, Upload notebook*).
2. Add the secret as `WASL_NOTEBOOK_SECRET` in the notebook's secrets (*Add-ons, Secrets*, ticked for this
   notebook), and `HF_TOKEN` for a gated or private model.
3. In the settings cell, set `WASL_URL` to the Worker's address, `ENDPOINT` to the endpoint id, and `PRESET`
   to one of the presets below. `WASL_CONFIG` needs a model on that endpoint whose `remoteModel` is the
   preset's served name.
4. Kaggle: *Accelerator, GPU T4 x2* and *Internet on*, then *Save Version, Save & Run All (Commit)*; it serves
   without a browser and stops itself cleanly 11.75 hours after the session started (installing and loading the
   model count), before Kaggle's 12 hour limit. Colab: T4 GPU, *Run all*, and keep the tab open.

The presets are 4-bit builds sized for Kaggle's two 15 GB T4s. Dense models stop at 14B; anything bigger is a
mixture of experts, which keeps many experts in memory but runs only a few per token, so it stays fast while
serving many people:

| Preset | Served name (`remoteModel`) | Layout | Context | Answers at once |
| --- | --- | --- | --- | --- |
| `qwen2.5-14b` (default) | `qwen2.5-14b-instruct` | one copy across both GPUs | 16384 | 32 |
| `qwen3-30b-a3b` (mixture of experts) | `qwen3-30b-a3b` | one copy across both GPUs | 16384 | 16 |
| `qwen2.5-7b` | `qwen2.5-7b-instruct` | one copy per GPU | 16384 | 2 x 32 |

vLLM runs with Hermes tool-call parsing, so these models can use `"nativeTools": "auto"`. Qwen3 thinks aloud by
default; the preset turns that off (`chat_template_kwargs`) unless the gateway asks. Give its `WASL_CONFIG` entry
`"thinking": true` to offer Think: the gateway then sends `enable_thinking` on every call (true only when the user
pressed Think) and shows the reasoning apart from the answer. Reasoning counts against `maxOutputTokens`, so raise it
with thinking on (the example uses 4096 of the 16384 context). If a preset does not
start, the notebook retries with half the context and CUDA graphs off, then a quarter, then tries `FALLBACKS`;
the log says why each try failed. If vLLM is missing or no preset starts, the last resort is Qwen2.5 7B in half
precision with transformers (one answer at a time), only on a machine with 18 GB of GPU memory or more (T4 x2
yes, one T4 no: the model alone is about 16 GB); otherwise the notebook stops with an error. A reduced context
is printed with the `contextWindow` to set in `WASL_CONFIG`. While serving, the relay checks each vLLM server's
`/health` every 15 seconds, restarts one that crashes or misses 4 checks in a row (at most 5 times an hour),
and disconnects once every server is down for good, so its models show as offline. It prints a status line
every 5 minutes; answers with an error status count as failed.

Start-up is kept short: the first preset's weights download in the background (with `hf_xet` and
`hf_transfer` when they install, 16 parallel files) while vLLM installs; uv's cache sits on the same disk as
vLLM's environment so it hard-links instead of copying; running the cells again in the same session reuses an
installed vLLM of the right version. vLLM starts offline from the downloaded files, the readiness check polls
every 2 seconds, and each server answers two warm-up calls (a short one and a 2,000-token one) before the relay
connects, so the first person does not wait for kernels to compile. The notebook reads which flags the
installed vLLM accepts and adds prefix caching, `--stream-interval 2` and quiet logs only where they exist, so a
newer or pinned `VLLM_VERSION` cannot fail on an unknown flag. The notebook installs exact versions of vLLM
(`VLLM_VERSION`) and of its own helpers (`websockets`, `httpx`, `uv`, `hf_xet`, `hf_transfer`), listed in
`docs/DEPENDENCIES.md`; raise them together in `notebooks/build_notebook.py` after a run on a real T4.

The notebook's cells are generated: edit `notebooks/wasl_relay.py` (the relay) or `notebooks/build_notebook.py`
(the other cells), then run `python3 notebooks/build_notebook.py` to rewrite `notebooks/wasl_beta_host.ipynb`.

Several notebooks can serve one endpoint at the same time (up to 8): each call goes to the notebook with the
model, a free slot and the smallest share of its slots in use. When every slot is taken, the call waits its turn (first come, first served)
for up to 45 seconds, then answers "busy". When none is connected, the model shows as *Offline* in the model
picker, *Auto* picks a model that is online, and choosing it anyway answers "This model is offline right now". A
notebook that loses its connection retries with backoff (also after close code 1012, which the gateway sends
when it restarted and lost track of the socket); a wrong secret or endpoint stops it with a message, since
retrying cannot fix those. At its time limit a notebook sends a `drain` frame: the gateway stops sending it
calls and shows its models as offline unless another notebook serves them, a call already on its way is
refused and sent to another notebook, and answers in progress finish (up to 3 minutes) before it disconnects.

Every notebook holding the secret is trusted with the endpoint's calls, so the gateway limits what one can make
it hold: a call's answer may be at most 64 KB plus 512 bytes per `max_tokens` (8 MB at most), past which the
call fails and is cancelled on the notebook, and a notebook whose answers pile up unread past 32 MB is
disconnected. The gateway logs every connection attempt with the endpoint, the address (`cf-connecting-ip` on
Workers, the socket on Node) and, when it gets in, which secret was used: its place in the list and the first
8 hex digits of its SHA-256, never the secret. A notebook's own error messages are logged only as their
exception name and length, since they can quote a prompt.

**Rotating notebook secrets.** Give each person or machine running a notebook its own secret, so one can be
withdrawn without stopping the others. The endpoint's secret holds them all, separated by commas or line breaks;
each must be at least 32 characters:

```sh
printf '%s,%s\n' "$(openssl rand -hex 32)" "$(openssl rand -hex 32)" | npx wrangler secret put WASL_NOTEBOOK_SECRET
```

To rotate one: put the list back with a new secret added (the old ones keep working), give the new secret to the
notebook, and once its log line shows the new secret's number, put the list back without the old secret.
Changing a Worker secret restarts the Worker, which drops the connected notebooks; they reconnect on their own,
and one whose secret was removed stops with "unauthorized". On Node, set the same list in the environment
variable and restart the gateway.

With `"channel": "beta"` the app shows a Beta badge next to the logo, and models on notebook endpoints carry a
Beta tag. Chats with these models are processed on Kaggle or Colab machines (Google), which the badge and the
model descriptions should say plainly.

**Moving to Saqr Tech servers.** Replace the endpoint with a server endpoint, keeping its id and the models'
`remoteModel` names:

```json
{ "id": "beta", "baseUrl": "https://models.saqr.example/v1", "apiKeyEnv": "SAQR_MODELS_KEY" }
```

and set `"channel": "stable"` when the service leaves beta. The apps need no change.

## Checking a deploy

- `https://<worker>.workers.dev/api/info` answers with the channel and whether accounts are on.
- `https://<worker>.workers.dev/api/health?deep=1` answers `{"ok":true,"db":"ok"}` once D1 answers a query;
  503 `db_unavailable` means the binding or the database is wrong. Use this form for uptime checks.
- `https://<worker>.workers.dev/api/health` lists each chat model's id, name and online state (and the backup,
  online once the AI binding is there); `https://<worker>.workers.dev/status` shows the same to people.
- `npx wrangler tail` in `server/` shows the gateway's logs: one JSON line per request with its route, status,
  time and `x-request-id` (never message content). A user's error report with that id finds its line.
- In the app, the model picker shows each beta model as online once a notebook has connected.

## Uptime monitor

A free external monitor tells you when the Worker or D1 stops answering, from outside Cloudflare.

- **UptimeRobot** (free: 50 monitors, every 5 minutes): Add New Monitor, type HTTP(s) or Keyword, URL
  `https://<your-domain>/api/health?deep=1`, interval 5 minutes. With Keyword, look for `"db":"ok"` and alert when
  it is missing, which also catches a 200 page from somewhere else. Add your email (and the mobile app) as alert
  contacts.
- **Better Stack Uptime** (free: 10 monitors, every 3 minutes): Create monitor, "Alert us when the URL becomes
  unavailable" or "doesn't contain a keyword" with `"db":"ok"`, the same URL, and your email or Slack.

Point the monitor at the deep form: it fails (503) when D1 fails, while the plain `/api/health` only proves the
isolate answers. Do not alert on model states: beta notebooks are often offline by design. To be told when no
model can answer at all, add a second keyword monitor on `https://<your-domain>/api/health` for `"online":true`
(any model, the backup included). `/api/health` is cached for 30 seconds and costs one status check per isolate in
that time, so polling it every minute is harmless.

The public `/status` page is Wasl's own status page: each part's state, 90 days of history and the incidents. The
Worker probes every part every five minutes (the `*/5 * * * *` Cron Trigger in `wrangler.toml`; on Node, a timer
while `WASL_DB_PATH` is set) and keeps the days in D1; three failing probes open an incident by themselves. Post
your own from `/admin`, Status page, and link to `/status` from support replies. Users can follow
`https://<your-domain>/status/feed.xml` (or `?lang=ar`) in a feed reader. An external monitor is still worth having:
the page cannot report the Worker itself being down.

## Usage alerts

The cron checks the account's Cloudflare use once an hour and emails `accounts.admins` when Worker requests or D1
rows pass 70% of the Free plan's day (`docs/RELIABILITY.md`). It needs the `ANALYTICS_ACCOUNT_ID` and
`ANALYTICS_API_TOKEN` secrets the insights page uses (Account Analytics: Read) and `accounts.email`. `/admin`,
Health shows the same numbers. Without the secrets the check only prunes.

## Backups, releases and rollback

**Database backups.** D1 keeps its own point-in-time history (Time Travel): any minute of the last 7 days on the
Workers Free plan, 30 days on Workers Paid, at no extra cost
([docs](https://developers.cloudflare.com/d1/reference/time-travel/)). Nothing needs scheduling.

- `npx wrangler d1 time-travel info wasl` (in `server/`) prints the current bookmark. Write it down before a risky
  change, such as a new migration on a large database.
- `npx wrangler d1 time-travel restore wasl --timestamp=<ISO time>` (or `--bookmark=<bookmark>`) rewinds the whole
  database in place. Every write after that point is lost, sign-ups and payments included, so do it only to undo
  damage, and say so on the status page.
- Time Travel lives on the same Cloudflare account and keeps a week. The weekly backup below is the copy kept
  elsewhere.

**Weekly backup off Cloudflare.** `.github/workflows/backup.yml` runs every Monday at 01:40 UTC and by hand (Actions,
Backup, Run workflow), on `main` only, once `DEPLOY_ENABLED` is `true`, in the `production` environment with the
deploy's `CLOUDFLARE_API_TOKEN` (it needs D1 edit, which the deploy token has). It:

1. stops at once, exporting and uploading nothing, if the repository variable `BACKUP_AGE_RECIPIENT` is not set to an
   age public key;
2. exports the database with `npx wrangler@4.172.1 d1 export wasl --remote --output ... --table=...`. D1 refuses to
   export a database that holds a virtual table, and chat search is one (`message_search`, FTS5), so
   `scripts/d1-backup.mjs plan` reads the live schema, names every plain table with `--table`, and puts the views,
   the search index, its triggers and the indexes after the data, with a rebuild of the search index;
3. tests the restore: loads the dump into a fresh SQLite (`node:sqlite`), fails unless `users`, `chats`, `messages`
   and `schema_version` are there and SQLite's and the search index's integrity checks pass, and writes the row count
   of each table to the run's summary (counts only, never a row);
4. compresses and encrypts the dump with age 1.4.0 (a release binary checked against its SHA-256) to
   `BACKUP_AGE_RECIPIENT`, deletes the plain dump and uploads only `wasl-d1-<date>-<run>.sql.gz.age` as an artifact,
   kept 35 days (five weekly copies).

The export reads every row once (against D1's 5 million free reads a day) and blocks the database's other queries
while it runs, a few seconds at today's size. Artifacts count against the GitHub account's storage quota; the
encrypted file is the only one kept. If `production` requires an approval, every weekly run waits for one.

*Making the key, once, offline.* On your own computer, not in a cloud shell or a chat: install age
(<https://github.com/FiloSottile/age>, `apt install age`, `brew install age` or the release binary) and run
`age-keygen -o wasl-backup.key`. It prints `Public key: age1...`. Keep `wasl-backup.key` off GitHub and off
Cloudflare, in two places you control (a password manager and an offline drive). Without it no backup can be read;
anyone with it can read every backup.

*Setting the variable.* Repository settings, Secrets and variables, Actions, Variables, New repository variable:
`BACKUP_AGE_RECIPIENT` = the `age1...` line (or `gh variable set BACKUP_AGE_RECIPIENT -R SaqrCorp/Wasl --body age1...`).
It is a public key, so a variable, not a secret. Then run the workflow once by hand and read its summary.

*Restoring.* Download the artifact (the run's page, Artifacts, or `gh run download <run-id> -R SaqrCorp/Wasl`), then:

```sh
age -d -i wasl-backup.key wasl-d1-<date>-<run>.sql.gz.age | gunzip > restore.sql
cd server
npx wrangler d1 create wasl-restore              # a new, empty database; never import over the live one
npx wrangler d1 execute wasl-restore --remote --file ../restore.sql
npx wrangler d1 execute wasl-restore --remote --command "SELECT COUNT(*) FROM users"
```

The restored database has every table and its `schema_version`, so the gateway runs no migration on it, and the dump
already rebuilt the search index. To serve from it, set the repository variable `D1_DATABASE_ID` to its id and
deploy; to look only, `sqlite3 local.db < restore.sql` works too. Delete `restore.sql` when done: it is every
account's data in plain text.

**Releases.** The deploy workflow passes `WASL_COMMIT` (the deployed commit), which `/admin` shows and `/api/info`
reports as `build`, and builds the app with `VITE_WASL_BUILD` set to the same commit, so an open tab notices a newer
deploy and offers Reload. A local build sets neither and never offers it. Set
`WASL_VERSION` as a variable when you cut a named release. After a deploy, check `/api/health?deep=1` and send one
message (see "Checking a deploy").

**Rollback.** `npx wrangler rollback` (in `server/`) puts the previous Worker version back at once;
`npx wrangler versions list` shows the ids for `wrangler rollback <version-id>`
([docs](https://developers.cloudflare.com/workers/configuration/versions-and-deployments/rollbacks/)). Rolling back
code does not roll back the database: migrations only add tables and columns, so an older Worker keeps working on a
newer schema, and a migration is never undone by hand. The static app is served by the same Worker, so it rolls
back with it.
