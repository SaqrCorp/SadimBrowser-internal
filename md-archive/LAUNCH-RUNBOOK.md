# Saqr Tech launch runbook (org-wide)

Written 13 December 2026. The company is not registered and owns no domain. Every product runs as a base build on
free hosts (`*.sqr.workers.dev`, `*.nourengine.workers.dev`, `*.sshield.workers.dev`, GitHub), with
`saqrcorp@gmail.com` as the contact. This file is the order of work for the day the owner registers the company and
buys a domain. Each repository has its own `docs/LAUNCH-RUNBOOK.md` with the exact files and commands; this file ties
them together and says what to do first.

`DOMAIN` below is the future domain (placeholder; no domain is chosen). Use first level subdomains only: Universal
SSL on the Free plan covers the apex and one level (`wasl.DOMAIN`, never `a.b.DOMAIN`).

## 1. Where things run today

| Product | Repository | Host today | Cloudflare account | After the switch |
| --- | --- | --- | --- | --- |
| Company website | saqrcorp.github.io | saqrtech.sqr.workers.dev (Worker `saqrtech`, Workers Builds) | kimo | `DOMAIN`, `www.DOMAIN` redirects to the apex |
| Wasl (app and gateway, D1 `wasl`) | Wasl | wasl.sqr.workers.dev (Worker `wasl`) | kimo | `wasl.DOMAIN` |
| Nour search and API | NourSearch | search.nourengine.workers.dev | Nour's own account | stays; `nour.DOMAIN` redirects to it (section 3) |
| About Nour | NourSearch | about.nourengine.workers.dev | Nour's own account | stays; `about-nour.DOMAIN` redirects to it |
| Old Nour address | none (Worker `nour` on kimo, code in no repository) | nour.sqr.workers.dev, 301 to search.nourengine | kimo | keep as is |
| Sadim website and crash intake (D1 `sadim-crashes`) | SadimBrowser | sadimbrowser.sqr.workers.dev (Worker `sadimbrowser`, not deployed yet) | kimo | `sadim.DOMAIN` |
| Sadim updates | SadimBrowser | github.com/SaqrCorp/SadimBrowser releases | none | unchanged (GitHub) |
| SShield lists | SShield-Extended, SadimBrowser | sadim-shield.sqr.workers.dev (Worker `sadim-shield`) | kimo | stays (builds call it; no custom domain) |
| SShield report form and crawler | SShield-Extended | sadim-shield-crawler.sqr.workers.dev and sadim-shield-crawler.sshield.workers.dev | kimo and SShield | stays (no custom domain) |
| SShield page and waitlist (D1 `sshield-waitlist`) | SShield-Extended | secure.sshield.workers.dev (Worker `secure`) | SShield | stays; `sshield.DOMAIN` redirects to it |
| Saqr Icons | icons.saqrtech.github.io | icons.sqr.workers.dev (Worker `icons`); GitHub Pages saqrcorp.github.io/icons.saqrtech.github.io/ | kimo | `icons.DOMAIN` |
| TWLM Playground (desktop) | twlm-playground | calls Wasl; updates from GitHub releases | none | Wasl default URL changes |
| Zaki Chat, TWLM, Zaki, CGS, D-MoE, Actopoth | their repositories | nothing hosted; Hugging Face org `SaqrCorp` | none | contact and website lines only |

Accounts: kimo is `5c318db506d21e3dbe4d12955cb29930` (workers.dev subdomain `sqr`); the SShield account is
`a2c4a575fa37d9dfec7088f319cf622b` (subdomain `sshield`); Nour has its own account (subdomain `nourengine`). None
holds a zone today. kimo has no R2.

Turnstile widgets today: "Wasl web" on kimo (localhost, saqrtech.sqr.workers.dev, wasl.sqr.workers.dev); "SShield
report form" on kimo (sadim-shield-crawler.sqr.workers.dev) and on the SShield account
(sadim-shield-crawler.sshield.workers.dev).

## 2. The one place per repository

Nothing changes until these values change. Defaults are today's workers.dev hosts, `saqrcorp@gmail.com` and the
operator "Saqr Tech" / «صقر تك».

| Repository | One place | Redirect switch (empty means no redirect) | PR |
| --- | --- | --- | --- |
| Wasl | `packages/core/src/saqr.ts` (`SAQR`: trade name, operator EN and AR, emails, origins of every product) | `CANONICAL_ORIGIN` in `server/wrangler.toml` `[vars]` | SaqrCorp/Wasl#222 |
| NourSearch | `worker/src/identity.ts` (`SEARCH_ORIGIN`, `ABOUT_ORIGIN`, `CONTACT_EMAIL`, `OPERATOR`, `FAMILY`, `AGENT`) | `CANONICAL_ORIGIN` in `worker/wrangler.toml` and `landing/wrangler.toml` | SaqrCorp/NourSearch#78 |
| SadimBrowser | `launch/hosts.json`; `scripts/launch-hosts.py check` (in `security.yml`) and `rewrite --to NEW.json` for the literals baked into prefs, mozconfigs, search config and site | none yet (needs `run_worker_first` in `worker/wrangler.toml`) | SaqrCorp/SadimBrowser#64 |
| SShield-Extended | `server.json` (deploy targets, `canonical.*`, contact, operator) read by `lib/hosts.mjs` | `canonical.*` in `server.json`, empty for good under decision 2 (section 3) | SaqrCorp/SShield-Extended#16 |
| saqrcorp.github.io | `astro.config.mjs` `site:` plus `src/lib/site.ts` (operator, contact, X handle, product origins) | `CANONICAL_ORIGIN` on the `saqrtech` Worker (later, runbook step 8) | SaqrCorp/saqrcorp.github.io#48 |
| icons.saqrtech.github.io | `site.config.json` (origins, contact, operator, `redirectHosts`) | `redirectHosts` | SaqrCorp/icons.saqrtech.github.io#8 |
| twlm-playground | `SAQR` in `src/config/links.ts` (Rust default kept equal by a test) | none (desktop) | SaqrCorp/twlm-playground#38 |
| twlm-model-dev | `twlm/release/publisher.py` (model card operator, website, contact) | none | SaqrCorp/twlm-model-dev#18 |
| Zaki-Chat | `ALLOWED_ORIGINS` env on the API server; the app calls only Hugging Face | none | SaqrCorp/Zaki-Chat#3 |
| Actopoth, CGS-Research, D-MoE-Research, ZakiPipeline | no host in code; `docs/LAUNCH-RUNBOOK.md` lists the two email lines in `.github/` | none | Actopoth#9, CGS-Research#20, D-MoE-Research#16, ZakiPipeline#8 |

## 3. Decisions

Decided by the owner on 2026-12-13:

1. **Getting the domain: the GitHub Student Developer Pack path first.** The owner has the Pack; Name.com gives one
   free domain for one year from 25 or more extensions, .dev and .app among them (education.github.com/pack;
   name.com/support/articles/360036364834). .dev and .app are on the HSTS preload list (HTTPS only), which
   Cloudflare's Universal SSL covers. The zone still goes on kimo's Free plan, with the Workers that run most
   products. Steps are in section 4, step 1. Alternative: buy on Cloudflare Registrar in kimo, at cost (about $11.17
   a year for a .com, pricing.registrar.cloudflare.com).
2. **Nour and SShield stay on their own Cloudflare accounts, behind free redirects.** A Workers custom domain or
   route needs the zone in the same account as the Worker, and a CNAME to another account's workers.dev host is
   refused (error 1014). So on kimo's zone, Single Redirect rules (free, 10 per zone on the Free plan,
   developers.cloudflare.com/rules/url-forwarding/) send `nour.DOMAIN`, `about-nour.DOMAIN` and `sshield.DOMAIN` to
   today's workers.dev hosts. No Worker runs and no Workers limit is spent. SShield's lists and report form get no
   custom domain and no redirect for clients: Sadim builds and tools keep calling `sadim-shield.sqr.workers.dev` and
   the `sadim-shield-crawler` hosts directly, and the Turnstile widgets keep their workers.dev hostnames.
   Consequences: Nour and SShield keep workers.dev as their canonical host (`CANONICAL_ORIGIN` in NourSearch and
   `canonical.*` in SShield-Extended stay empty); Nour gets no Cache API gain; Search Console verifies those
   workers.dev hosts as URL-prefix properties; other repositories keep the workers.dev hosts for Nour and SShield
   (Wasl `SAQR.origins.nour` and `.sshield`, the website's product origins, Sadim `hosts.nour`, `hosts.shield`,
   `hosts.shieldReport`). The friendly names may appear only where a redirect is fine (marketing links), never in an
   API, search engine, list or waitlist URL. Considered, not now: moving to kimo (kimo uses 4 of its 5 Cron Triggers
   and Nour needs 3; the 100,000 requests a day would be shared), a proxy Worker (hides the reader's address from
   rate limits and weather, fails SShield's Origin and Turnstile checks), a second domain per account (a second
   registration). A later custom domain needs one of the first or the last.
3. **App identifiers are undecided until each app is published.** `tech.saqr.wasl` (Wasl desktop),
   `com.saqrtech.twlmplayground` (TWLM Playground), Zaki Chat's upstream `com.prady.pocketllm` and any future id
   (Actopoth) stay unchanged in code. Which id, and whether it carries "Saqr Tech" or "Saqr Corp", is the owner's
   decision at each app's first store upload. Facts to weigh then: a Google Play id never changes after the first
   upload; changing a desktop id makes a new app that does not upgrade the old one and moves its data folder.

Still open:

4. **When old pages redirect.** Every Worker keeps `workers_dev = true` for good: it costs nothing and installed
   builds call those hosts. Pages may 301 to the new host once each repository's redirect switch is set; on the
   website and Sadim sites that means `run_worker_first`, so every page view then counts against the 100,000
   requests a day. APIs never redirect (section 6).
5. **Who publishes in stores.** Organization accounts on Google Play and Apple need a D-U-N-S number, which needs a
   registered company (re-check on each store's page). An individual account shows the owner's personal name.

## 4. Domain day, in order

Each step names the repository runbook that holds the detail.

1. **Get `DOMAIN` and put its zone on kimo.**
   - Student Pack path (likely):
     1. Claim the free domain at Name.com through the Student Pack's link.
     2. Turn off auto-renew at Name.com, so no card is charged at Name.com's renewal price after year one.
     3. In Cloudflare kimo: Add a site, `DOMAIN`, Free plan. Cloudflare shows two nameservers.
     4. At Name.com: turn off DNSSEC if it is on, then replace Name.com's nameservers with Cloudflare's two. Wait for
        the zone to show Active, then turn on DNSSEC in Cloudflare and add its DS record at Name.com.
     5. Optional, after 60 days (ICANN forbids a transfer within 60 days of registration,
        developers.cloudflare.com/registrar/faq/): unlock the domain, take the auth code at Name.com and transfer to
        Cloudflare Registrar, so renewals are at cost. The transfer adds one paid year (about $12.20 for .dev and
        $14.20 for .app on a third-party list read 2026-12-13; check pricing.registrar.cloudflare.com).
     6. Before the free year ends, transfer or renew: with auto-renew off the domain lapses. Set a reminder 60 days
        before expiry.
     The registrant is the owner as a person. Changing it to the company later is a Change of Registrant, which
     starts a new 60-day transfer lock: transfer first, or accept the lock.
   - Alternative: buy `DOMAIN` on Cloudflare Registrar in kimo (about $11.17 a year for .com). The zone is created on
     the Free plan; turn on DNSSEC.
2. **Email in.** Email Routing (free): `hello@`, `privacy@`, `security@`, `legal@DOMAIN`, each forwarding to
   `saqrcorp@gmail.com` (verify it as the destination). Send a test to each. Keep the Gmail inbox as the destination
   for good, so every old copy of the address still reaches the owner.
3. **Email out.** Resend Free (3,000 a month, 100 a day, 3 domains; resend.com/pricing) on `mail.DOMAIN`: add the
   DKIM and SPF records Resend shows, plus `_dmarc.DOMAIN` with `v=DMARC1; p=none; rua=mailto:...` (DMARC Management
   on the zone, free). Move to `p=quarantine` after two clean weeks of reports. Cloudflare Email Sending to any
   recipient needs Workers Paid ($5 a month); not used. Wasl: `RESEND_API_KEY` and `accounts.email.from` in
   `WASL_CONFIG` (Wasl runbook). The Wasl waitlist still sends from the Gmail account until its sender changes in code.
4. **Workers custom domains** (Workers, the Worker, Settings, Domains and Routes, or `routes` with
   `custom_domain = true` in `wrangler.toml`), keeping workers.dev on:
   `saqrtech` to `DOMAIN` plus a proxied `www` with a Single Redirect to the apex; `wasl` to `wasl.DOMAIN`;
   `sadimbrowser` to `sadim.DOMAIN`; `icons` to `icons.DOMAIN`. Check each new host answers before any config change.
   Redirects for Nour and SShield (decision 2): a proxied placeholder record each (`AAAA 100::`) and a Single
   Redirect keeping path and query: `nour.DOMAIN` to `https://search.nourengine.workers.dev`, `about-nour.DOMAIN` to
   `https://about.nourengine.workers.dev`, `sshield.DOMAIN` to `https://secure.sshield.workers.dev` (302 while
   testing, then 301). That is 3 of the 10 rules, with `www` a fourth.
5. **Turnstile** (free, 20 widgets, 10 hostnames each): "Wasl web" gains `DOMAIN`, `www.DOMAIN`, `wasl.DOMAIN` (keep
   localhost and the workers.dev hosts: the desktop app needs localhost). The "SShield report form" widgets do not
   change (decision 2). Site keys and secrets do not change.
6. **Wasl CORS.** `allowedOrigins` in `WASL_CONFIG` gains `https://DOMAIN` and `https://www.DOMAIN` (the website's
   Ask Wasl panel), keeping the workers.dev origins.
7. **Firebase** (project `wasl-chat-99381`): add `wasl.DOMAIN` to Authentication, Authorized domains. The authDomain
   stays `wasl-chat-99381.firebaseapp.com` (sign-in uses the pop-up). An own authDomain needs a `/__/auth/*` proxy
   that is not built (firebase.google.com/docs/auth/web/redirect-best-practices). If Connected apps are on, add the
   new `https://wasl.DOMAIN/api/connections/<app>/callback` URIs at each OAuth provider.
8. **Config pull requests**, in this order (each is one PR in its repository, following its runbook):
   1. SShield-Extended (only `contact` and the company, Wasl and icons links; its own hosts stay), then sync into
      SadimBrowser.
   2. Wasl (`SAQR` origins for Wasl and the website, the three emails, `security.txt`).
   3. saqrcorp.github.io (`site:`, `robots.txt`, `CONTACT_EMAIL`, `security.txt`, product origins that already
      answer).
   4. icons.saqrtech.github.io (`site.config.json` and the literals its test lists).
   5. NourSearch (`CONTACT_EMAIL`, so the crawler User-Agent follows, and `FAMILY` links to kimo's products;
      `SEARCH_ORIGIN` and `ABOUT_ORIGIN` stay workers.dev).
   6. SadimBrowser (`launch/hosts.json`, `scripts/launch-hosts.py rewrite --dry-run`, then `rewrite`, then
      `check`; hand edits it lists), then ship dev, beta and release builds.
   7. twlm-playground (`SAQR` and the Rust default), then a release.
   8. twlm-model-dev `publisher.py`, Zaki-Chat `ALLOWED_ORIGINS` if its API is ever public, the two `.github`
      email lines in Actopoth, CGS-Research, D-MoE-Research and ZakiPipeline.
   A product's origin changes in other repositories (Wasl's `SAQR.origins`, the website, Sadim) only on the day that
   product answers on its new host: Wasl's waitlist hub drops jobs whose links are not on the app's origin.
9. **Redirect switches**, later and one at a time: Wasl `CANONICAL_ORIGIN`, icons `redirectHosts`, website
   `CANONICAL_ORIGIN`. Nour's `CANONICAL_ORIGIN` and SShield's `canonical.*` stay empty (decision 2). Then Search
   Console, Change of Address for the website.
10. **Search engines.** Google Search Console Domain property (DNS TXT record) and Bing Webmaster Tools (import from
    Search Console) for `DOMAIN`, covering every subdomain; submit the sitemaps of the website, Wasl, Sadim and
    icons. Nour's and SShield's workers.dev hosts are URL-prefix properties with their own sitemaps. Free.
11. **security.txt.** Wasl serves `/.well-known/security.txt` and the website adds one in #48, both with
    `saqrcorp@gmail.com`; change Contact to `security@DOMAIN`, add `Canonical`, renew `Expires` every year (RFC 9116).
12. **Zone security** (free): the rate limiting rule on `/api/auth/*` for Wasl; Bot Fight Mode only after a Wasl
    desktop build signs in and chats through it (it can challenge non browser clients).
13. **Profiles.** X @SaqrCorp website link, GitHub org profile URL and email, Hugging Face org website, npm org
    (when one exists).
14. **Paymob** (off today): when payments turn on, the callback URLs are `https://wasl.DOMAIN/api/billing/paymob`;
    add the `integration_id` check first (Wasl audit L11).

## 5. After registration

- Set the operator to the registered name, English and Arabic, in each one place: Wasl `SAQR.operator`, NourSearch
  `OPERATOR`, saqrcorp.github.io `OPERATOR_NAME` and `OPERATOR_NAME_AR`, icons `site.config.json` `operator`,
  SShield `server.json` `operator`, SadimBrowser `launch/hosts.json` `operator`, twlm-playground `SAQR.operator`,
  twlm-model-dev `OPERATOR` and `OPERATOR_AR`; the `.github/GOVERNANCE.md` line in the research repositories. The
  website's JSON-LD then emits `legalName`; Wasl's terms read `NAME ("Saqr Tech", "we")`.
- Bump the legal pages' "Last updated" dates (Wasl, website) and review the Cairo and Egyptian law lines with the
  registration's seat.
- Decide whether `LICENSE`, `NOTICE` and copyright lines move from the trade name to the registered name (icons,
  twlm-playground, SShield, Sadim's Wasl add-on).
- Apply for store and signing accounts that need a company (section 7).

## 6. Hosts that must keep answering

| Old host | Who calls it | Rule |
| --- | --- | --- |
| wasl.sqr.workers.dev `/api/*`, sockets, app | twlm-playground desktop (compiled in, follows no redirects), Wasl desktop, Sadim's Wasl add-on, the notebook relay, users who saved the address | Never redirect APIs; keep at least 12 months after the last release that uses it and 30 days with no `/api/*` traffic, or for good |
| search.nourengine.workers.dev `/search`, suggestions, `/api/v1/*`, `/img/*` | Sadim builds (search engine, suggestions, new tab weather and news) | Never redirect; keep at least 12 months after Sadim ships the new URLs, or for good |
| sadimbrowser.sqr.workers.dev `/crash/submit` | every installed Sadim build (`mozconfigs/common`) | Never redirect; keep for good. Updates are unaffected: the updater reads github.com |
| sadim-shield.sqr.workers.dev | SShield lists in installed Sadim builds | Never redirect; the signing key does not change, only the URL |
| sadim-shield-crawler hosts | Sadim's report link | Keep; they stay the report form's only hosts |
| icons.sqr.workers.dev `/generated/*`, GitHub Pages and raw GitHub | other repositories' icon sync, attribution links | Never redirect assets; never rename the icons repository |
| secure.sshield.workers.dev | SShield's page, waitlist and links in waitlist emails | Stays the canonical host; `sshield.DOMAIN` redirects to it |
| saqrcorp@gmail.com | every old page, card and package | Email Routing destination for good |

Cookies are per host: people moved to a new host sign in again (Wasl) and reset settings once (Nour).

## 7. New official accounts

| Account | Cost | When |
| --- | --- | --- |
| `DOMAIN`: Name.com through the Student Pack, zone on kimo (alternative: Cloudflare Registrar) | $0 the first year; then the renewal, at cost after a transfer to Cloudflare (about $12.20 .dev, $14.20 .app, $11.17 .com) | Domain day |
| Email Routing addresses hello@, privacy@, security@, legal@ | free | Domain day |
| Resend | free: 3,000 emails a month, 100 a day | Domain day |
| Google Search Console, Bing Webmaster Tools | free | Domain day |
| npm org `saqr-tech` (Saqr Icons packages; name availability unchecked) | free for public packages (docs.npmjs.com/organizations/) | Before the first publish |
| SignPath Foundation (Sadim Windows signing, open source only; Windows shows "SignPath Foundation" as publisher) | free for OSS | First Sadim release |
| Microsoft Partner Center (Store listings for Sadim, TWLM Playground, Wasl desktop) | free for individuals; Microsoft's page says company accounts have no fee either since 2026 (re-check) | Optional |
| Chrome Web Store, Edge Add-ons, Firefox AMO | $5 one time, free, free | Only if SShield or Wasl ships as an extension |
| Google Play, Apple Developer | $25 one time, $99 a year | Owner's later choice; organization accounts need a D-U-N-S number |

## 8. Secrets and variables that change (names only)

| Repository | Changes |
| --- | --- |
| Wasl | `WASL_CONFIG` (`allowedOrigins`, `accounts.email`), `RESEND_API_KEY` (new), `CANONICAL_ORIGIN`, `VITE_WASL_SERVER_URL` (desktop builds), `CLOUDFLARE_API_TOKEN` (Workers Routes Edit on the zone if routes go in `wrangler.toml`); optional `VAPID_SUBJECT`, `NOUR_URL`, `CONNECTIONS_ORIGIN` |
| NourSearch | none (no custom domain; `CANONICAL_ORIGIN` stays empty) |
| SShield-Extended | none (no account move, no custom domain) |
| saqrcorp.github.io | `CANONICAL_ORIGIN` on `saqrtech` (later); `PUBLIC_WASL_URL` stays unset |
| SadimBrowser | `CLOUDFLARE_API_TOKEN` zone access only if custom domains go into `wrangler.toml` |
| Others | none |

## 9. Free-tier limits that matter after the switch

- Workers Free: 100,000 requests a day per account, 10 ms CPU per invocation, 5 Cron Triggers per account
  (developers.cloudflare.com/workers/platform/limits/). kimo carries the website, Wasl, Sadim, SShield lists and
  icons together; page redirects with `run_worker_first` add every page view to that count.
- The Cache API stores nothing on workers.dev; on a custom domain it starts working (Nour's R2 reads, weather and
  picture proxy get cheaper).
- Turnstile Free: 20 widgets, 10 hostnames per widget. Single Redirects on the Free plan: 10 rules.
- Resend Free: 3,000 a month, 100 a day. Email Routing: free, verified destinations only.
- GitHub Actions, Releases and Pages: unchanged by the domain.

## 10. Verify and roll back

- After each step: `curl -sI https://<new host>/` answers 200 (or the expected 301), and the old host still answers
  its APIs (`/api/health` on Wasl, a `/search?q=` on Nour, `/crash/submit` refuses a test build on Sadim).
- After the config PRs: every repository's own check passes (Sadim `scripts/launch-hosts.py check`, the icons
  `site-config` test, twlm-playground `links` test, Wasl and Nour identity tests).
- Roll back by reverting the config PR: the workers.dev hosts never stopped answering, so clients fall back at once.
  Remove a custom domain only after its config PR is reverted.
