# Owner steps: what only the owner can do

Each step is a setting, an account or a key. None of them can be done from a pull request, and an agent cannot do
them: they need the owner's logins. Do them in this order; the first two protect every Wasl and Saqr ID account.
Tick each box and write the date.

Words used below: **Cloudflare dashboard** is https://dash.cloudflare.com, signed in as the account's member.
**kimo** is the main Cloudflare account (the one holding `saqrcorp.tech`). A **repository's settings** are
`https://github.com/SaqrCorp/<repository>/settings`.

## 1. Fix Wasl's Cloudflare token so backups can run

Today Wasl's backup fails with Cloudflare error 7403: the token in GitHub may deploy Workers but may not export the
D1 database. Make one new token that can do both, on kimo only.

- [ ] Cloudflare dashboard, kimo, Manage account, Account API tokens (or My Profile, API Tokens), **Create Token**.
- [ ] Choose the template **Edit Cloudflare Workers**.
- [ ] Under Permissions, **Add more**: `Account`, `D1`, `Edit`.
- [ ] Account Resources: Include, the kimo account only. Zone Resources: Include, Specific zone, `saqrcorp.tech`.
- [ ] TTL: an end date one year out. Put that date in your calendar.
- [ ] Continue, Create Token, copy the token once (Cloudflare does not show it again).
- [ ] GitHub, Wasl, Settings, Secrets and variables, Actions, repository secret `CLOUDFLARE_API_TOKEN`, **Update**,
      paste, save.
- [ ] Wasl, Actions, **Deploy**, Run workflow (it must end green; it checks the live site).
- [ ] Back in Cloudflare, delete the old Wasl deploy token (the one created before today).

## 2. Turn on Wasl's backups

- [ ] On your own computer install age (https://age-encryption.org) and run `age-keygen -o wasl-backup.key`.
- [ ] Keep `wasl-backup.key` in two places you control (a password manager and an encrypted USB drive). Without it
      no backup can be opened. It never goes to GitHub or Cloudflare.
- [ ] Copy the line that starts with `age1` (the public half). GitHub, Wasl, Settings, Secrets and variables,
      Actions, **Variables**, New repository variable, name `BACKUP_AGE_RECIPIENT`, value the `age1...` line.
- [ ] Wasl, Actions, **Backup**, Run workflow. It must end green and show row counts.
- [ ] Do the restore drill once (Wasl `docs/PIPELINE.md`, "Restore drill") and write the row there.

From then on it runs every Monday and keeps five weekly copies.

## 3. A second person on every login

One person holds every login today (finding F2 in [INVENTORY.md](INVENTORY.md)). Follow [ACCESS.md](ACCESS.md):

- [ ] GitHub `SaqrCorp`: add the lead engineer as a second **Owner**; Settings, Authentication security, **Require
      two-factor authentication**; turn off "Members can create repositories".
- [ ] Cloudflare kimo, SShield account and Nour's account: Manage account, Members, **Invite**, role Administrator
      (Super Administrator only for the person who will own billing). Ask them to turn on two-factor.
- [ ] Gmail `saqrcorp@gmail.com`: a recovery phone and recovery email you control, two-step verification on.

## 4. Write down what the audit could not read

Mark each answer in [INVENTORY.md](INVENTORY.md) in place of **[OWNER TO CONFIRM]**.

- [ ] The login email and account id of the SShield Cloudflare account and of Nour's (`nourengine`) account.
- [ ] Whether the old Community account (`saqrcommunity`) still holds anything.
- [ ] Namify: login email, renewal date of `saqrcorp.tech`, auto-renew on, registrar lock on.
- [ ] Hugging Face `SaqrCorp`: who is an admin, which tokens exist.
- [ ] Who `tyousefmedhat1029-cloud` and `yousefkoriem` are on GitHub, and whether they keep access.

## 5. Protect the domain

The domain is the one thing that cannot be rebuilt from the repositories.

- [ ] At Namify: auto-renew on, a card that will not expire before the renewal, registrar lock on, two-factor on.
- [ ] Do not change name servers or move the zone without reading [MOVE.md](MOVE.md), "Domain": DNSSEC is on, and the
      DS record at Namify must change first or the whole domain stops resolving.

## 6. An outside uptime monitor

Nothing tells anyone if a Worker or the whole account goes down.

- [ ] A free UptimeRobot account (50 monitors, 5-minute checks), signed up with `hello@saqrcorp.tech`.
- [ ] Monitors (HTTP keyword): `https://wasl.saqrcorp.tech/api/health?deep=1` keyword `"db":"ok"`;
      `https://id.saqrcorp.tech/api/info`; `https://nour.saqrcorp.tech/api/v1/health`;
      `https://community.saqrcorp.tech/`; `https://saqrcorp.tech/`.

## 7. Decide which SShield crawler is live

Two copies exist (finding F5). The SShield page and SShield-Extended's `server.json` use the one on the SShield
account; SadimBrowser's `launch/hosts.json` still names the one on kimo.

- [ ] Pick one (recommended: the SShield account's, where SShield-Extended deploys).
- [ ] Merge the SadimBrowser handover pull request's note, then delete the other Worker and its D1 database in the
      Cloudflare dashboard (Workers and Pages; Storage and databases, D1).

## 8. Rotate the secrets the owner and the agents have seen

Every secret was handled by the owner and by AI agents during building. Rotate them at handover, in the order and
the way [SECRETS.md](SECRETS.md) gives (shared secrets change on both sides at once; `PASSWORD_PEPPER` never changes).

- [ ] Model keys (Groq, Gemini, OpenRouter): new key at the provider, `wrangler secret put`, revoke the old one.
- [ ] Connect secrets (Community, Nour) and data keys, in the order SECRETS.md gives.
- [ ] `GMAIL_APP_PASSWORD`: Google account, App passwords, make a new one, set it, delete the old one.
- [ ] Every Cloudflare API token in GitHub: a new scoped one per job (ACCESS.md section 3), then delete the old.

## 9. Clean up stale items on kimo

Each is a live credential or a leftover. Removing them changes nothing that runs.

- [ ] Workers and Pages, `id`, Settings, Variables and Secrets: delete `NOUR_CONNECT_SECRET` (read by nothing since
      2026-12-15).
- [ ] Manage account, Account API tokens: delete "wasl build token", "zakilink build token" and both "digitalaman
      build token" (no build uses them). Keep "saqrtech build token" and "icons build token".
- [ ] Storage and databases, KV: open `database`. If it is empty or unknown, delete it.
- [ ] Zero Trust, Access, Applications: delete "Warp Login App" if nobody uses WARP.

## 10. Make company accounts

- [ ] A company mailbox on `saqrcorp.tech` for logins (the free path keeps Email Routing to Gmail; a paid mailbox is
      a new cost, so decide first). Until then, keep `saqrcorp@gmail.com` as the company login and never a personal
      address.
- [ ] Move the Cloudflare kimo login from `karemyossry147@gmail.com` (personal) to the company address: invite the
      company address as Super Administrator, sign in with it, then remove the personal member.
- [ ] Update the CMS Access policy "Owner only" to the company address and the lead engineer.

## 11. Two decisions on GitHub's plan

- [ ] Stay on GitHub Free (no branch protection or environment rules on private repositories; the tokens are the
      control), or move to GitHub Team (about $4 per user a month; a new cost). Write the decision in
      `.agents/memory/` of SadimBrowser-internal.
- [ ] Check Settings, Billing: GitHub-hosted runners were refused because a payment failed. Decide whether to fix it.

## 12. Blacksmith spend

Blacksmith has charged **$255.63** since 2026-12-03, against a $0 budget (finding F8). The $100 limit only sends an
alert.

- [ ] Decide: keep paying, or move every job to free runners (GitHub's runners are free on public repositories;
      private ones need GitHub minutes).
- [ ] Blacksmith dashboard, Settings, Spend limits: set a hard limit (stop, not notify) at the amount you accept,
      and a limit for [code]smith and Proof.
- [ ] If moving off: change `runs-on:` in the private repositories' workflows (one pull request per repository).

## 13. Last: remove the builders' access

Do this only after steps 1 to 12, when the new team can deploy on its own.

- [ ] GitHub `SaqrCorp`, Settings, GitHub Apps: uninstall the apps no one uses (keep Cloudflare Workers Builds while
      the site and icons deploy through it).
- [ ] Cloudflare (each account), My Profile, API Tokens: delete every token made for an AI tool or MCP connection.
- [ ] Hugging Face, Google, Blacksmith: revoke tokens and sessions made for agents.
- [ ] GitHub personal access tokens of the old owner: Settings, Developer settings, revoke.
