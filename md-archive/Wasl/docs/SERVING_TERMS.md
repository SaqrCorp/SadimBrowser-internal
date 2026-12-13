# Serving terms: every external service Wasl calls, checked for Wasl Plus

Dated 2026-12-09; updated 2026-12-11 (search engines, Gemini, OpenRouter and Qwen3.8 changed: marked "Resolved"
below, with the dated change). This answers the growth plan item for December 2026: "confirm whether current model serving is
allowed by each provider's terms". Payments stay off until the blockers in section 7 are closed. This is not legal
advice: give it to the lawyer with `docs/LAUNCH_PAYMENTS.md` (section 8) and `docs/legal/RISK_REGISTER.md`.

How it was checked. The services come from the code and the registry: `server/wasl.config.example.json`,
`server/wasl.config.extra.json` (bundled as `WASL_CONFIG_EXTRA`, its `override` makes Groq first and turns the
notebooks off), `packages/core/src/tools/`, `packages/core/src/live/`, `server/src/`. Every URL listed under
"Fetched" was read on 2026-12-09 by this check. Where a page needed JavaScript or refused scripted reads, the
text came from a search engine's excerpt of that same page, and the row says so. Nothing is filled in from memory.

Flags:

| Flag | Meaning |
| --- | --- |
| OK FOR PLUS | The fetched terms allow a paid product to rely on it; duties listed are already met or small |
| NEEDS ACTION | Allowed, but only after a named change, acceptance or written confirmation |
| BLOCKS PLUS | The fetched terms forbid how Wasl uses it today; payments must not go on while it is in the hosted path |
| UNVERIFIED | The deciding text could not be fetched; treat as not cleared |

## 1. Models

**Groq: `openai/gpt-oss-120b` (Auto, `routing.default`), `openai/gpt-oss-20b` (`routing.small`).** OK FOR PLUS.
- Use: the chat models people get by default (`override.routing` in `server/wasl.config.extra.json`); called
  through `packages/core/src/providers/openai.ts` and the harness (`providers/http.ts`).
- Fetched: https://console.groq.com/docs/legal/services-agreement (last modified June 22, 2026),
  https://console.groq.com/docs/models, https://console.groq.com/docs/rate-limits,
  https://huggingface.co/openai/gpt-oss-120b/blob/main/LICENSE (Apache 2.0),
  https://github.com/openai/gpt-oss/blob/main/USAGE_POLICY.
- Paid use: Groq grants the right "to make the Cloud Services and AI Model Services available to End Users through
  your Customer Applications" (3.1). Limits: no reselling "access to its Account" (3.2); no "sell, resell,
  sublicense ... any of the Cloud Services except as expressly approved by Groq" (6.3(c)); no use "to develop or
  improve products ... that are similar or compete with the Cloud Services" (6.3(e)). The gpt-oss usage policy
  only asks to "comply with all applicable law". Apache 2.0 needs no notice for serving.
- Other duties: we answer for end users' compliance with Groq's AUP and for an app "likely to be accessed by
  individuals under the age of majority" (6.3), which covers kids accounts. Liability for free services is capped
  at $5,000 (14.2).
- Free plan limits (per model, per organisation): 30 requests and 8K tokens a minute, 1K requests and 200K tokens a
  day. The Developer plan lists 250K tokens and 1K requests a minute. A paid plan's promise needs the Developer plan.
- Open point (already in `LAUNCH_PAYMENTS.md`): `/api/v1` must not list a Groq model by name without Groq's
  written approval (6.3(c), 6.3(e)).

**Groq: `qwen/qwen3.8-27b` (backup, second image reader).** NEEDS ACTION. Resolved 2026-12-11: removed from the hosted
config by the deploy itself.
- Update 2026-12-11: `server/wasl.config.extra.json` no longer lists it in `backupOrder` or in `override.routing.imageReader`
  (Llama 4 Scout is the only image reader), and its `override.remove` names `backup-qwen3.8-27b`, so `withExtra` takes
  the model out of whatever the `WASL_CONFIG` secret defines (`withoutModel` in `server/src/env.ts`), with every routing
  key naming it. No edit of the secret is needed.
- Use (before 2026-12-11): second in `backupOrder`, second in `override.routing.imageReader`; never in a primary role
  (`commercialBlockers`, `packages/core/src/commercialUse.ts`).
- Fetched: Groq models page and services agreement (above),
  https://huggingface.co/Qwen/Qwen3.8-27B/blob/main/LICENSE (Apache 2.0, "Copyright 2026 Alibaba Cloud").
- Deciding text: the models page lists it under Preview: "Preview models are intended for evaluation purposes only
  and should not be used in production environments as they may be discontinued at short notice". The agreement
  makes any "preview" offering a Beta Service that is "not Cloud Services", and "Groq's DPA and BAA do not apply to
  Beta Services" (3.6). So chats and images sent to it have no data processing terms.
- Limits: same free plan limits as gpt-oss.

**Groq: `whisper-large-v3` (dictation).** OK FOR PLUS.
- Use: `POST /api/voice/transcribe`, `server/src/voice/providers.ts` (`GROQ_WHISPER`).
- Fetched: Groq models page (listed under Production), rate limits page; licence from
  https://huggingface.co/api/models/openai/whisper-large-v3 (`apache-2.0`).
- Limits: free plan 20 requests a minute, 2K a day, 7.2K audio seconds an hour, 28.8K a day.

**Groq: `canopylabs/orpheus-arabic-saudi`, `canopylabs/orpheus-v1-english` (read aloud).** UNVERIFIED.
- Use: `POST /api/voice/speak`, the first speaker in `voice.speak`; the only Wasl voice for Arabic unless Gemini is
  on (Aura-2 is English only, `packages/core/src/voice.ts`).
- Fetched: https://console.groq.com/docs/text-to-speech/orpheus, Groq models page (listed under Preview, so the
  same "evaluation purposes only" line and the 3.6 Beta Services rule apply).
- Not fetched: Canopy Labs' own model terms, which an org admin accepts in the Groq console
  (`model_terms_required`); the Hugging Face model pages refused an anonymous read. Their content is unknown.
- Limits: free plan 10 requests a minute, 100 a day, 1.2K tokens a minute, 3.6K a day; 200 characters a request.

**Cloudflare Workers AI: `@cf/openai/gpt-oss-20b` (backup), `@cf/meta/llama-4-scout-17b-16e-instruct` (first image
reader, link reader, backup), `@cf/meta/llama-guard-3-8b` (safety check).** OK FOR PLUS.
- Use: the `AI` binding (`[ai]` in `server/wrangler.toml`); `routing.imageReader`, `routing.linkReader`,
  `moderation.model`; `router/imageReader.ts`, `router/linkReader.ts`.
- Fetched: https://developers.cloudflare.com/workers-ai/platform/data-usage/, the three model pages under
  https://developers.cloudflare.com/workers-ai/models/, https://www.cloudflare.com/service-specific-terms-developer-platform/
  (last updated September 28, 2026), https://developers.cloudflare.com/workers-ai/platform/pricing/,
  https://github.com/meta-llama/llama-models/blob/main/models/llama4/LICENSE, https://www.llama.com/llama4/use-policy/,
  https://raw.githubusercontent.com/meta-llama/llama-models/main/models/llama3_1/LICENSE, and
  https://huggingface.co/api/models/meta-llama/Llama-Guard-3-8B (`license: llama3.1`).
- Paid use: Cloudflare treats the models as Third-Party Products; "you agree to comply with all restrictions,
  including any acceptable use policies, in the standard terms of the model". Data: "Cloudflare does not use
  Customer Content processed by Workers AI to train AI models"; each of the three pages says zero data retention.
  Llama 4 and Llama 3.1 allow commercial use unless the licensee had over 700 million monthly active users (2).
- Attribution: both Llama licences: "prominently display 'Built with Llama' on a related website, user interface,
  blogpost, about page, or product documentation" (1.b.i). Already met: `modelCredits` in
  `packages/core/src/config.ts` puts it in `/api/models` and Settings, About. It counts only chat models, so if
  Llama 4 Scout is ever removed while Llama Guard stays, the credit would disappear although Llama 3.1 still asks for it.
- EU: Llama 4's multimodal restriction binds EU-based licensees and "does not apply to end users"; Saqr Tech is in Cairo.
- Limits: 10,000 free neurons a day, then Workers Paid at $0.011 per 1,000 neurons.

**Cloudflare Workers AI: `@cf/deepgram/aura-2-en` (English read aloud), `@cf/openai/whisper-large-v3-turbo`
(dictation backup).** OK FOR PLUS.
- Use: `server/src/voice/providers.ts`, after Groq in `voice.speak` and `voice.transcribe`.
- Fetched: the two model pages (Aura-2 links https://deepgram.com/terms), https://deepgram.com/terms (last updated
  August 6, 2026), https://huggingface.co/api/models/openai/whisper-large-v3-turbo (`mit`).
- Deciding text (Deepgram): no "make available any portion of our Services on a stand-alone basis", but "you may
  integrate our Services into your own platform ... provided that your Application contributes material independent
  functionality beyond our Services". Wasl's chat is that. Deepgram also holds us responsible for end users (2.6).
- Limits: shared 10,000 neurons a day (`voice.neuronsPerDay`).

**Google Gemini API: `gemini-3.5-flash-lite` (backup and third image reader), `gemini-3.8-flash-lite-tts` (voice,
in the extra's `voice.speak`).** BLOCKS PLUS. Resolved 2026-12-11: removed from the hosted config.
- Update 2026-12-11: the `gemini` endpoint, the `gemini-flash-lite` model (also named in `override.remove`, so a secret that
  still defines it loses it), its place in `backupOrder` and in both
  `imageReader` lists, and `"gemini"` in `voice.speak` are gone from `server/wasl.config.extra.json`. Voice is Groq, then
  Workers AI. The Gemini TTS code (`GEMINI_INTERACTIONS` in `server/src/voice/providers.ts`) stays, off unless a config
  adds `"gemini"` to `speak` again.
- Use (before 2026-12-11): endpoint `gemini` in `server/wasl.config.extra.json`; `GEMINI_INTERACTIONS` in
  `server/src/voice/providers.ts`. Skipped while `GEMINI_API_KEY` is unset.
- Fetched: https://ai.google.dev/gemini-api/terms, https://ai.google.dev/gemini-api/docs/available-regions (Egypt
  listed), https://ai.google.dev/gemini-api/docs/rate-limits.
- Deciding text: "You also will not use the Services as part of a website, application, or other service ... that is
  directed towards or is likely to be accessed by individuals under the age of 18." Wasl has kids accounts
  (`KID_BANDS` in `packages/core/src/family.ts`), so this holds on any tier, paid or not. Also: "You may use only
  Paid Services when making API Clients available to users in the European Economic Area, Switzerland, or the United
  Kingdom." On the unpaid quota "Google uses the content you submit ... to provide, improve, and develop Google
  products" and "human reviewers may read, annotate, and process your API input and output".
- Limits: free tier quotas were not found on the fetched rate-limits page (UNVERIFIED).

**OpenRouter: `google/gemma-4-31b-it:free` (backup).** NEEDS ACTION. Resolved 2026-12-11: removed from the hosted config.
- Update 2026-12-11: the `openrouter` endpoint, the `openrouter-gemma-4-31b` model and its place in `backupOrder` are
  gone from `server/wasl.config.extra.json`, and `override.remove` takes the model (and the endpoint, once no model
  uses it) out of the secret's config if the secret still defines them.
- Use (before 2026-12-11): endpoint `openrouter` in `server/wasl.config.extra.json`, fifth in `backupOrder`.
- Fetched: https://openrouter.ai/terms (last updated August 31, 2026), https://openrouter.ai/docs/api/reference/limits,
  https://huggingface.co/api/models/google/gemma-4-31B-it (`apache-2.0`), https://ai.google.dev/gemma/docs/gemma_4_license.
- Paid use: the terms expect "your customers (to the extent you incorporate the Service into your own products and
  services)" and bind them to each model's Model Terms (5.1); they forbid access "for purposes of reselling API access
  to Models or otherwise developing a competing service". Gemma 4 is Apache 2.0.
- Data: OpenRouter may "license or sell your User Content in anonymized form" (6.2), and `:free` models need the
  account to allow endpoints that may train on inputs (`docs/DEPLOYMENT.md`). The free providers' own terms were not fetched.
- Limits: `:free` models 20 requests a minute and 50 a day under $10 of purchased credits, 1,000 a day above.

**Kaggle and Colab notebooks (beta models: Qwen2.5 7B and 14B, Qwen3 30B-A3B).** BLOCKS PLUS.
- Use: `endpoints[].notebook` in `server/wasl.config.example.json`; `server/src/notebook/`. The committed extra sets
  `override.notebooks: "off"` (`withoutNotebooks` in `server/src/env.ts`), so a deploy with it serves none.
- Fetched: https://research.google.com/colaboratory/faq.html. Kaggle (https://www.kaggle.com/terms,
  https://www.kaggle.com/aup) needs JavaScript; the text is from search excerpts of those pages.
- Deciding text: Colab disallows "file hosting, media serving, or other web service offerings not related to
  interactive compute with Colab". Kaggle: "You will only use the Services for your own internal, personal,
  non-commercial use, and not on behalf of or for the benefit of any third party"; its AUP lists "server farming".

## 2. Web search

The search tool (`web_search`) and Check this answer use `packages/core/src/tools/webSearch.ts`: Brave when
`BRAVE_API_KEY` is set, else `freeSearch.ts`. Until 2026-12-11 that was DuckDuckGo lite, then Bing, then Wikipedia, with
Bing News RSS first for news and "now" questions, so production search was the scraped HTML pages. Since 2026-12-11 it
is Nour, then Wikipedia (Nour's news first, then all of Nour, for news and "now" questions; never Wikipedia for those).

**Nour (`search.nourengine.workers.dev`, `GET /api/v1/search`, Saqr Tech's own search engine, `NOUR_URL`).** OK FOR PLUS.
- Added 2026-12-11. Our own service, so no third-party terms for the search itself: the contract is `docs/ARCHITECTURE.md`
  (section "/api/v1") and `worker/src/api.ts` in `SaqrCorp/NourSearch`. Its index is Arabic Wikipedia and about 37 news
  feeds; English coverage is thin. Each Wikipedia result carries its CC BY-SA 4.0 attribution.
- Limit: 60 searches a minute per address per isolate; a 429 counts as a failed engine in Wasl (`freeSearch.ts`).
- Not covered here: the terms of the sites behind Nour's news feeds. They are tracked in the NourSearch repository, and
  Wasl keeps a search's sources in stored chats, exports and share links, so check them there before Plus.

**DuckDuckGo lite results page (`lite.duckduckgo.com/lite/`).** BLOCKS PLUS. Resolved 2026-12-11: no longer called.
- Fetched: https://duckduckgo.com/terms (last updated January 7, 2025), https://duckduckgo.com/acceptable-use,
  https://lite.duckduckgo.com/robots.txt (allows all paths).
- Deciding text (AUP): users agree not to "Frame, inline link, or similarly display any portion of the services
  within another service" nor "Sell or resell any portion of the services". Wasl parsed the page and showed its
  results inside its own answers. There is no official web results API; no licence is offered.

**Bing results page (`www.bing.com/search`) and Bing News RSS (`www.bing.com/news/search?format=rss`).** BLOCKS PLUS.
Resolved 2026-12-11: no longer called.
- Fetched: https://www.microsoft.com/en-us/servicesagreement (effective September 30, 2026; Bing.com is a covered
  service), https://www.bing.com/robots.txt.
- Deciding text: "The articles, text, photos ... available on Bing and MSN ... are for your noncommercial, personal use
  only. Other uses, including ... using these materials or products to build your own products, are permitted only to
  the extent specifically authorized by Microsoft" (14.f.i). The Code of Conduct forbids "impermissible scraping"
  (3.a.vi). robots.txt has `Disallow: /search` for every agent (the news path is not listed). The feed's own
  `<copyright>` allowed it only for personal, non-commercial use.

**Wikipedia search API (`<lang>.wikipedia.org/w/api.php`, `list=search`).** OK FOR PLUS (action done 2026-12-11).
- Fetched: https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use (last edited 25 October 2026),
  https://foundation.wikimedia.org/wiki/Policy:Wikimedia_Foundation_User-Agent_Policy.
- Paid use: text is CC BY-SA 4.0 and GFDL; "these licenses do allow commercial uses". Each result links its article.
- Action (done 2026-12-11): the User-Agent policy says "Scripts should use an informative User-Agent string with
  contact information, or they may be blocked without notice". `freeSearch.ts` now sends `Wasl/1.0
  (+https://wasl.sqr.workers.dev; saqrcorp@gmail.com)` to every search engine; it had no email before.

**Brave Search API.** NEEDS ACTION (off in production).
- Fetched: https://api-dashboard.search.brave.com/terms-of-service (last updated 1 Sep, 2026), https://brave.com/search/api/.
- Paid use: licensed to "use the Search Results with the Customer Applications". Attribution is optional.
- Deciding text: no "store, cache, or create a database of Search Results, in whole or in part, other than transient
  storage". Wasl keeps results as a message's sources in stored chats, exports and share links (`usable` in
  `webSearch.ts`, `buildSnapshot` in `packages/core/src/share.ts`). Brave's page: "Can I store results or use them to
  train models? Yes, with a custom plan."
- Pricing: the page now says "Up to $20 in free calls every month · Prepaid credits"; `docs/DEPLOYMENT.md` still says
  a $5 monthly credit.

## 3. Live data (`packages/core/src/live/`, `server/src/live/cache.ts`)

Shared: the gateway calls each source with `LIVE_USER_AGENT` and caches answers; never for guests; `LIVE_DATA=off`
turns all of them off. Each card names its source at its foot.

**MET Norway Locationforecast (`live/weather.ts`).** NEEDS ACTION.
- Fetched: https://api.met.no/doc/TermsOfService (revised 2026-11-05), https://api.met.no/doc/License.
- Paid use: data under NLOD 2.0 and CC BY 4.0; credit "MET Norway"; no "Yr" name or logo. Identifying User-Agent with
  contact (met), coordinates to 4 decimals (met), under 20 requests a second in total, never before `Expires`.
- Action: "The Terms of Service constitute a legally binding agreement which must be read, understood and accepted by
  a human in authority before using our service." A named person must accept them.

**Photon by komoot (`live/geocode.ts`, first).** OK FOR PLUS.
- Fetched: https://photon.komoot.io/. "You can use the API for your project, but please be fair - extensive usage will
  be throttled. We do not guarantee for the availability". Data is OpenStreetMap (ODbL): credit "OpenStreetMap contributors".

**OSM Nominatim (`live/geocode.ts`, second).** NEEDS ACTION.
- Fetched: https://operations.osmfoundation.org/policies/nominatim/.
- Deciding text: "an absolute maximum of 1 request per second", and "the usage limits above apply per
  website/application: the sum of traffic by all your users should not exceed the limits". "Commercial applications
  should keep that in mind when relying on this API for serving paying customers." ODbL attribution required.
- Action: Wasl spaces calls per Worker isolate only (`docs/DEPLOYMENT.md`), which does not hold the sum to 1 a second.

**GDACS `EVENTS4APP` (`live/alerts.ts`).** UNVERIFIED.
- Fetched: https://www.gdacs.org/About/termofuse.aspx. It holds disclaimers only ("should not be used for decision
  making without prior confirmation") and states no licence. The CC BY 4.0 that `docs/DEPLOYMENT.md` names appears only
  on third-party pages in search results (Home Assistant). Not cleared until GDACS states it.

**USGS earthquake feed (`live/alerts.ts`).** OK FOR PLUS.
- Fetched: https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits: "USGS-authored or produced
  data and information are considered to be in the U.S. Public Domain"; credit asked ("U.S. Geological Survey").

**fawazahmed0 exchange-api on jsDelivr, `currency-api.pages.dev` fallback (`live/currency.ts`).** OK FOR PLUS.
- Fetched: https://raw.githubusercontent.com/fawazahmed0/exchange-api/main/LICENSE (CC0 1.0), its README ("No Rate
  limits"), https://raw.githubusercontent.com/jsdelivr/jsdelivr/master/Terms%20of%20Use.md ("free for both personal and
  commercial use").

**Twelve Data (`live/stocks.ts`, only with `TWELVE_DATA_API_KEY`).** NEEDS ACTION.
- Fetched: https://twelvedata.com/terms (last updated November 28, 2026),
  https://support.twelvedata.com/en/articles/5332349-commercial-and-personal-usage.
- Deciding text: "Basic (free): not licensed for commercial use." "Individual plans (Grow, Pro, Ultra) ... are
  intended strictly for personal or internal use." Business plans allow commercial display, but "AI products, where the
  AI output reaches the customer's end users or the public ... are separate licence classes"; terms 2.2(e) allow
  external display only with "a Redistribution Rights Add-On or separate written agreement". This contradicts
  `docs/DEPLOYMENT.md` ("Pro covers XCAI and XSAU").

**API-Football (`live/football/apiFootball.ts`, only with `API_FOOTBALL_KEY`; none in production).** UNVERIFIED.
- Tried: https://www.api-football.com/terms (HTTP 403 to scripts), https://api-sports.io/terms (no text). Search
  excerpts of both pages read: "We do not provide a 'license' for the use and publication of the data provided by our
  services on applications, websites or any other products made by the user." That contradicts "Commercial use
  allowed" in `docs/DEPLOYMENT.md`. Free plan: 100 requests a day, older seasons only.

**football-data.org (`live/football/footballData.ts`, only with `FOOTBALL_DATA_TOKEN`; none in production).** NEEDS ACTION.
- Fetched: https://www.football-data.org/client/register (General Terms, last updated June 1, 2018). Silent on
  commercial use; one key per application (2.3); fair use (3). Attribution required (7.1): "Football data provided by
  the Football-Data.org API".

**OpenLigaDB (`live/football/openLigaDb.ts`).** OK FOR PLUS.
- Fetched: https://openligadb.de/lizenz and https://openligadb.de/nutzungsbedingungen (both "Stand: 07.11.2026").
  "Darf ich die Daten kommerziell nutzen? Ja. Die ODbL 1.0 erlaubt die kommerzielle Nutzung, auch in kostenpflichtigen
  Produkten." Credit such as "Daten: OpenLigaDB (ODbL)" with a link. Team icons are not covered (Wasl shows initials).

**Wikipedia and Wikimedia Commons pictures (`live/topicImage.ts`, `GET /api/live/topic-image`, upload.wikimedia.org).**
OK FOR PLUS.
- Fetched: the Wikimedia Terms of Use and User-Agent policy (above). Calls use `LIVE_USER_AGENT` with an email. Each
  picture keeps its own file licence; `findTopicImage` carries the credit, and the gallery shows it.

## 4. Platform, sign-in, email and payments

**Cloudflare Workers, Workers Assets, D1, Durable Objects (`SYNC`, notebook hub), Cache API, Analytics Engine, GraphQL
and Analytics Engine SQL APIs (`server/src/ops/cloudflareUsage.ts`, `server/src/insights/analytics.ts`).** OK FOR PLUS.
- Fetched: https://www.cloudflare.com/terms/ (Self-Serve Subscription Agreement, last updated September 12, 2025),
  the developer platform service terms (above), https://developers.cloudflare.com/workers/platform/limits/.
- Deciding text: no right to "rent, lease, loan, export, or sell access to the Services to any third party" (2.2.1(a)).
  Wasl sells its own service, not access to Cloudflare. Free plan limits: 100,000 requests a day, 10 ms CPU a request.

**Cloudflare Turnstile (`server/src/auth/turnstile.ts`, Siteverify).** OK FOR PLUS.
- Fetched: https://developers.cloudflare.com/turnstile/plans/: Free plan "best for ... Most production applications",
  "Unlimited challenges", up to 20 widgets, 10 hostnames a widget, Cloudflare branding kept. No separate Turnstile
  terms were found (https://www.cloudflare.com/turnstile-terms/ answered 404); the Self-Serve Agreement governs.

**Email: Resend (`RESEND_URL`) or Cloudflare Email Service (`send_email` binding), `server/src/email/sender.ts`.**
OK FOR PLUS.
- Fetched: https://resend.com/legal/terms-of-service (last update August 27th, 2026), https://resend.com/pricing (free:
  3,000 emails a month, 100 a day). Cloudflare Email Service: "Transactional Emails" only, with SPF and DKIM verified.
  Wasl sends sign-in codes and notices, which are transactional.

**Paymob (`server/src/payments/paymob.ts`, `accept.paymob.com`).** OK FOR PLUS on terms.
- Fetched: https://www.paymob.com/support/Terms (merchant terms; "governed by ... the laws of the Arab Republic of
  Egypt"). A payment processor for this use by design. The account, KYC and the [CONFIRM] test items are in
  `docs/LAUNCH_PAYMENTS.md` sections 2 to 5.

**Firebase Authentication and Google's token keys (`server/src/auth/firebaseToken.ts`, `FIREBASE_JWKS_URL`).** OK FOR PLUS.
- Fetched: https://firebase.google.com/terms (last modified December 4, 2026), https://firebase.google.com/pricing
  ("No-cost up to 50K MAUs"; SAML and OIDC 50).

**Google Calendar (OAuth, `calendarmcp.googleapis.com`, `server/src/connections/google.ts`).** NEEDS ACTION.
- Fetched: https://developers.google.com/terms/api-services-user-data-policy (last updated February 15, 2024).
  Limited Use: "Limit your use of data to providing or improving user-facing features that are prominent in the
  requesting application's user interface"; transfers only for those features "with the user's consent". Calendar
  data that reaches a model on Gemini's unpaid tier would be used by Google to improve its products, which this does
  not allow. `docs/DEPLOYMENT.md` notes Google's verification of the calendar scopes before launch.
- Not fetched: terms specific to Google's Calendar MCP server.

**Notion API (`server/src/connections/notion.ts`).** UNVERIFIED.
- Tried: https://www.notion.com/notion/Developer-Terms-ba4131408d0844e08330da2cbb225c20 (not found) and
  https://notion.notion.site/Developer-Terms-ba4131408d0844e08330da2cbb225c20 (needs JavaScript). A search excerpt
  shows only that data may be used "to make the functionality of the Integration available to third parties".

**Web Push services (`server/src/push/webPush.ts`) and PyPI (`files.pythonhosted.org`, Pyodide wheels the browser
loads; `server/src/status/probe.ts` checks the host).** UNVERIFIED: not fetched; low risk. jsDelivr, which serves
the rest of the browser's packages, is free for commercial use (fetched above). Not providers: pages a user asks
Wasl to read (`fetch_url`) and MCP servers or calendar feeds a user adds; those carry the user's own terms.

## 5. Summary

| Service | What Wasl uses it for | Flag |
| --- | --- | --- |
| Groq gpt-oss-120b, gpt-oss-20b | Auto and the small model | OK FOR PLUS |
| Groq qwen3.8-27b (preview) | Backup and reader (removed 2026-12-11 by `override.remove`) | Resolved |
| Groq whisper-large-v3 | Dictation | OK FOR PLUS |
| Groq Orpheus (preview) | Read aloud, Arabic and English | UNVERIFIED |
| Workers AI gpt-oss-20b, Llama 4 Scout, Llama Guard 3 | Backup, image and link reader, safety check | OK FOR PLUS |
| Workers AI Aura-2, Whisper turbo | Voice backups | OK FOR PLUS |
| Gemini API (Flash-Lite, TTS) | Backup, image reader, voice (removed 2026-12-11) | Resolved |
| OpenRouter Gemma 4 31B `:free` | Backup (removed 2026-12-11) | Resolved |
| Kaggle and Colab notebooks | Beta models (off in the committed extra) | BLOCKS PLUS |
| Nour (Saqr Tech's own) | Web search, news (since 2026-12-11) | OK FOR PLUS |
| DuckDuckGo lite page | Web search (removed 2026-12-11) | Resolved |
| Bing results page and News RSS | Web search, news (removed 2026-12-11) | Resolved |
| Wikipedia search API | Web search, second engine | OK FOR PLUS |
| Brave Search API | Web search with a key (off) | NEEDS ACTION |
| MET Norway | Weather | NEEDS ACTION |
| Photon | Place names | OK FOR PLUS |
| Nominatim | Place names, second | NEEDS ACTION |
| GDACS | Disaster alerts | UNVERIFIED |
| USGS | Earthquakes | OK FOR PLUS |
| exchange-api (jsDelivr) | Exchange rates | OK FOR PLUS |
| Twelve Data | Stocks with a key | NEEDS ACTION |
| API-Football | Football with a key (off) | UNVERIFIED |
| football-data.org | Football with a key (off) | NEEDS ACTION |
| OpenLigaDB | German football | OK FOR PLUS |
| Wikimedia pictures | Topic images | OK FOR PLUS |
| Cloudflare platform | Hosting, database, sync, analytics | OK FOR PLUS |
| Turnstile | Bot check | OK FOR PLUS |
| Resend or Cloudflare Email | Sign-in codes | OK FOR PLUS |
| Paymob | Payments | OK FOR PLUS |
| Firebase Authentication | Sign-in | OK FOR PLUS |
| Google Calendar | Connected app | NEEDS ACTION |
| Notion | Connected app | UNVERIFIED |
| Web Push services | Notifications | UNVERIFIED |
| PyPI (browser) | Python packages | UNVERIFIED |

## 6. Where this differs from existing notes

- `docs/LAUNCH_PAYMENTS.md` section 8 does not cover Gemini, OpenRouter, Groq gpt-oss-20b, Llama Guard 3 or the voice
  and search providers; it rates Groq preview models only by role. Groq's agreement (3.6) also removes the DPA from them.
- `docs/DEPLOYMENT.md`: Twelve Data "Pro covers XCAI and XSAU" and API-Football "Commercial use allowed" are not what
  the fetched pages say (section 3); GDACS's CC BY 4.0 is not stated by GDACS; Brave's monthly credit has changed.

## 7. Blockers to clear before payments go live

Each is a closed question or action for the owner. Answer each in `docs/LAUNCH_PAYMENTS.md` section 1 as a dated row.

1. RESOLVED 2026-12-11. Web search. DuckDuckGo and Bing forbid how Wasl reads them. The owner chose neither Brave nor
   Wikipedia alone: Nour, Saqr Tech's own search engine, replaces both (`freeSearch.ts`), with Wikipedia's search API
   second and Brave unchanged (off without a key). Left open: the terms of Nour's news feeds (section 2).
2. RESOLVED 2026-12-11. The `gemini` endpoint (Flash-Lite and TTS) is out of the hosted config while kids accounts
   exist. Its terms forbid any app "likely to be accessed by individuals under the age of 18", paid tier or not.
3. RESOLVED 2026-12-11. `backup-qwen3.8-27b` is out of the extra's `backupOrder` and `imageReader`, and the extra's
   `override.remove` takes it out of the secret's config at load. Groq says preview models "should not be used in
   production environments", and its DPA does not cover them.
4. Arabic voice runs on Orpheus, a Groq preview model whose Canopy Labs terms were not read. Will Plus advertise
   voice? Yes or no. If yes: open the terms in the Groq console, save a copy here, and accept the preview risk in writing.
5. RESOLVED 2026-12-11. `openrouter-gemma-4-31b` and the `openrouter` endpoint are out of the hosted backups, since
   `:free` endpoints may train on paid users' chats.
6. Confirm on the live `/admin`, Payments, that `commercialModels` lists no notebook endpoint after the extra's
   `override.notebooks: "off"` deployed. Done or not done?
7. MET Norway: a named person reads and accepts its Terms of Service. Name and date?
8. Nominatim: hold all calls to 1 a second across isolates (for example one Durable Object), or drop Nominatim and
   keep Photon alone? Which?
9. GDACS: get GDACS's written licence statement, or turn disaster alerts off on the hosted service? Which?
10. Twelve Data: confirm `TWELVE_DATA_API_KEY` is not set in production. Any stock card for users needs a Business
    plan with external display or redistribution rights in writing. Confirmed?
11. Football keys stay unset until API-Football and football-data.org each confirm in writing that a paid app may show
    their data; with football-data.org, add "Football data provided by the Football-Data.org API". Agreed?
12. Google Calendar and Notion: complete Google's verification of the calendar scopes and read Notion's developer
    terms in a browser before Connected apps appear for paying accounts. Done or not done?
13. Groq `/api/v1`: ask Groq in writing before a Groq model is reachable by name there (Enterprise API keys). Sent or not?
14. RESOLVED 2026-12-11. The search User-Agent in `packages/core/src/tools/freeSearch.ts` carries a contact email
    (`Wasl/1.0 (+https://wasl.sqr.workers.dev; saqrcorp@gmail.com)`; Wikimedia policy).
