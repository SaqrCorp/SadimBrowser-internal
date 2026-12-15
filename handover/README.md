# Handover kit

Start here. This folder is what a new owner or engineering team needs to take over every Saqr Tech project: what
runs where, which accounts and secrets exist, who should hold each login, how to move a project to another account,
and what only the owner can do. Written on 2026-12-15 from a read-only audit of GitHub, the main Cloudflare account
and the code. Nothing here holds a secret value.

| File | Read it when |
| --- | --- |
| [OWNER-STEPS.md](OWNER-STEPS.md) | You are the owner: the numbered list of what only you can do, in order |
| [INVENTORY.md](INVENTORY.md) | You need to know what exists: every account, Worker, database, domain record and outside service, with its free limit, and the findings of the live read |
| [SECRETS.md](SECRETS.md) | You need to know where a secret lives, what breaks without it, and how to rotate it |
| [ACCESS.md](ACCESS.md) | You add or remove a person, or make a token |
| [RUN-WITHOUT-AGENTS.md](RUN-WITHOUT-AGENTS.md) | You run the products with no agent: what runs by itself, what needs a person, CI minutes and GitHub billing, the monthly checklist (English and Arabic) |
| [MOVE.md](MOVE.md) | You move a project to another Cloudflare account, GitHub organisation or registrar |

Each product repository also has `docs/HANDOVER.md`: that project's parts, how to run and deploy it, its secrets
and its risks, pointing back here. The earlier per-repository handover audits are in `md-archive/<repository>/HANDOVER-AUDIT.md`.

## Order of work

1. The owner does [OWNER-STEPS.md](OWNER-STEPS.md) steps 1 and 2 first: Wasl's backups have never run, so every
   Saqr ID account exists in one place only.
2. A second person on every login (step 3), then the unknowns written down (step 4) and the domain protected
   (step 5).
3. The new team reads each repository's `README.md`, `AGENTS.md` and `docs/HANDOVER.md`, then deploys one small
   change to each product to prove they can.
4. Secrets rotated ([SECRETS.md](SECRETS.md), "Rotate at handover"), stale items cleaned up (step 9).
5. Last, the builders' access removed (step 13).

## Who owns what

| Area | Repositories | Runs on |
| --- | --- | --- |
| Wasl (assistant) and Saqr ID (accounts) | `Wasl` | Cloudflare kimo |
| Nour (search) | `NourSearch` | Nour's Cloudflare account; forwarder on kimo |
| Community (forum and help) | `-Community` | SShield Cloudflare account; front on kimo |
| SShield (blocker, dangerous-site list) | `SShield-Extended` | SShield Cloudflare account; forwarder and bundles on kimo |
| Sadim (browser) | `SadimBrowser` | GitHub Releases and Actions; site and crash intake on kimo |
| Company site, CMS | `saqrcorp.github.io` | kimo |
| Saqr Icons | `icons.saqrtech.github.io` | kimo; npm |
| TWLM Playground (desktop app) | `twlm-playground` | GitHub Releases |
| Zaki (on-device chat app) | `Zaki-Chat` | Not deployed |
| Models and research | `ZakiPipeline`, `twlm-model-dev`, `D-MoE-Research`, `CGS-Research`, `Actopoth` | Colab, Hugging Face |
| Notes archive and this kit | `SadimBrowser-internal` | Nothing |

## What the audit found

The full list with ids is [INVENTORY.md](INVENTORY.md) section 14. The ones that matter most:

1. **No backups of Wasl's database.** Every account, chat and memory sits in one D1 database with 7 days of Time
   Travel on the same account. The backup job exists and fails (missing token permission and key).
2. **One person holds every login**, and one of them has no second factor. One Cloudflare member per account, one
   GitHub owner, one Gmail inbox, one registrar login; the SShield Cloudflare account's login has two-factor off.
3. **Money against a $0 budget.** Blacksmith CI has charged $255.63 this billing period; its $100 limit only
   notifies. The `.tech` domain renews for a fee each year.
4. **Stale credentials.** Four Cloudflare build tokens with no build, a stale secret on the Saqr ID Worker, and
   secrets seen by the builders that have not been rotated.
5. **Two SShield crawlers** on two accounts; the repositories disagree on which is live.
6. **No outside uptime monitor**: if a Worker or an account goes down, nothing tells anyone.
7. **Parts not visible to the audit**: Nour's Cloudflare account, GitHub secrets, installed GitHub
   Apps, Cloudflare API tokens, R2. Each is marked [OWNER TO CONFIRM].

## Rules that carry over

The products' rules live in each repository's `AGENTS.md` and in `SAQR_AGENT_INSTRUCTIONS.md` here. The ones a new
team breaks most easily: English and Arabic are equal in everything a person reads; old addresses keep working when a
new one is added; nothing is stored about a person beyond what each privacy page says; Sidra and CGS weights are
never released; the budget is $0, so every new service states its free limit before it is used.
