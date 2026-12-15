# Access: who should hold what after handover

How to give the new team access without sharing a password, and how to take it back from anyone who leaves. The
rule: every person has their own login with two-factor sign-in; every machine (a workflow, a build) has its own
token, scoped to one job on one account, with an expiry date. Nothing is shared between people.

The click-by-click order is in [OWNER-STEPS.md](OWNER-STEPS.md); this file is the target state.

## 1. GitHub organisation `SaqrCorp`

| Role | Who | Why |
| --- | --- | --- |
| Owner | The company owner and the lead engineer (two people, never one) | Billing, members, apps, deleting repositories |
| Team `engineering` | Every engineer | Write to every product repository |
| Team `release` | Whoever may publish Sadim and Playground releases | Maintain on `SadimBrowser`, `twlm-playground` |
| Outside collaborator | Contractors | One repository each, removed when the contract ends |

Settings to set once:

- Authentication security: **require two-factor authentication** for everyone.
- Member privileges: base permission **Read**; members cannot create repositories, delete or transfer them, or
  change visibility.
- Public repositories (`SadimBrowser`, `SShield-Extended`, `icons.saqrtech.github.io`): a ruleset on `main` that
  requires a pull request and the CI checks, and environments (`release`, `shield`, `production`) limited to `main`
  with a required reviewer. GitHub Free allows both on public repositories.
- Private repositories on GitHub Free cannot have branch rules or environment rules: anyone with write access can run
  a workflow that reads a repository secret. So every deploy token must do only its one job (section 3).
- GitHub Apps: list them (Settings, GitHub Apps) and remove any no one uses.

When someone leaves: remove them from the organisation; revoke any deploy token they could read (section 3); check
the audit log (Settings, Logs, Audit log) for the last 90 days.

## 2. Cloudflare

Three accounts hold Saqr Tech's services ([INVENTORY.md](INVENTORY.md) sections 3 to 5). Each needs at least two
members.

| Account | Super Administrator | Administrator |
| --- | --- | --- |
| kimo (domain, Wasl, Saqr ID, site, Sadim, forwarders) | Company owner, on the company address | Lead engineer |
| SShield account (SShield, Community backend) | Company owner | Lead engineer |
| Nour's account (`nourengine`) | Company owner | Lead engineer |

Members are added at Manage account, Members, Invite. Roles: give **Administrator** to engineers; keep **Super
Administrator** (billing, members) to the owner. Workers Free has no per-Worker roles. Ask each member to turn on
two-factor (My Profile, Authentication).

Zero Trust Access (kimo, organisation `digitalaman.cloudflareaccess.com`): the CMS app's policy "Owner only" lists
the people who may edit the website. Add each editor's email; remove them when they leave. Free up to 50 users.

When someone leaves: remove the member on each account, remove them from the Access policy, and delete every API
token they made (My Profile, API Tokens lists only the signed-in user's; account tokens are under Manage account).

## 3. Tokens: one per job

Every token is made in the Cloudflare dashboard (Manage account, Account API tokens, so it belongs to the account and
not to a person), limited to one account (and one zone where it touches DNS), with an end date a year out written in
the team calendar.

| Token | Account | Permissions | Stored in |
| --- | --- | --- | --- |
| Wasl deploy and backup | kimo | Template "Edit Cloudflare Workers" plus Account, D1, Edit; zone `saqrcorp.tech` | Wasl repository secret `CLOUDFLARE_API_TOKEN` |
| Community backend deploy | SShield account | "Edit Cloudflare Workers" plus D1 Edit | -Community `CLOUDFLARE_API_TOKEN` |
| Community front deploy | kimo | "Edit Cloudflare Workers"; zone `saqrcorp.tech` | -Community `FRONT_CLOUDFLARE_API_TOKEN` |
| Nour deploy | Nour's account | "Edit Cloudflare Workers" plus D1 Edit, Queues Edit, Workers AI Edit, Account Analytics Read | NourSearch `CLOUDFLARE_API_TOKEN` |
| Sadim site deploy | kimo | "Edit Cloudflare Workers" plus D1 Edit | SadimBrowser `CLOUDFLARE_API_TOKEN` |
| SShield publish and crawler | SShield account | "Edit Cloudflare Workers" plus D1 Edit, Browser Rendering Edit | SShield-Extended `CLOUDFLARE_API_TOKEN` (environment `shield`) |
| Workers Builds (site, icons) | kimo | Made by Cloudflare for each build trigger | Cloudflare only; never in GitHub |

Tokens with no job are deleted: today "wasl build token", "zakilink build token" and two "digitalaman build token"
on kimo (finding F4).

Other machine credentials:

| Credential | Where | Owner of the account |
| --- | --- | --- |
| `NPM_TOKEN` (icons package) | icons repository secret | npm account [OWNER TO CONFIRM]; an automation token on the package only |
| `HF_TOKEN` | Colab secrets, D-MoE-Research repository secret | Hugging Face: a fine-grained token per repository group, write only to private repositories |
| `RELEASES_TOKEN` (Playground) | twlm-playground secret | A fine-grained GitHub token on the releases repository only, contents write |
| Signing keys (MAR, SShield, Tauri, Apple, Windows) | GitHub secrets in protected environments | Kept offline by the owner too; see [SECRETS.md](SECRETS.md) |

## 4. Google, Firebase, Hugging Face

| Service | Target |
| --- | --- |
| Gmail `saqrcorp@gmail.com` | The owner holds the password and two-step verification; recovery phone and email set. Engineers do not sign in to it: it sends mail through an app password stored as a Worker secret |
| Firebase project `wasl-chat-99381` | Google Cloud console, IAM: add the lead engineer as Editor; owner stays Owner |
| Google Search Console | Add each engineer as a user on the `saqrcorp.tech` domain property |
| Hugging Face `SaqrCorp` | Two admins; engineers as write members; tokens per person, never shared |
| Colab | Personal accounts only: Colab forbids sharing an account. Each researcher uses their own and pushes to the org on Hugging Face |

## 5. The inbox

`hello@` and `security@saqrcorp.tech` forward to `saqrcorp@gmail.com` (Email Routing on kimo, free). To add a
person: Cloudflare, kimo, `saqrcorp.tech`, Email, Email Routing, Destination addresses, add theirs (they confirm by
email), then add it to the rule. Security reports must reach two people.

## 6. Registrar

Namify holds `saqrcorp.tech`. Only the owner should have that login, with two-factor on and auto-renew on. Write
the login email and renewal date in [INVENTORY.md](INVENTORY.md). Losing the domain takes every product down at once.

## 7. Blacksmith

Blacksmith (CI runners, [code]smith): the owner as admin, engineers as members. Set a hard spend limit before adding
anyone ([OWNER-STEPS.md](OWNER-STEPS.md) step 12).

## 8. Last: the builders' access

The products were built with AI agents ([code]smith through its GitHub App, Cloudflare MCP connections, model
provider keys). Remove that access only after the new team can deploy on its own ([OWNER-STEPS.md](OWNER-STEPS.md)
step 13):

- GitHub: uninstall the agent's GitHub App from `SaqrCorp` and revoke any personal access tokens made for agents.
- Cloudflare: delete every API token and OAuth connection made for an MCP server, on each account.
- Rotate every secret an agent saw ([SECRETS.md](SECRETS.md), "Rotate at handover").

## By project

Who needs what to work on each project, beyond GitHub write access to its repository.

## Wasl and Saqr ID

Cloudflare kimo (Administrator) to set Worker secrets and roll back; the Wasl deploy token lives in GitHub only.
Firebase project Editor. Model provider consoles (Groq, Google AI Studio, OpenRouter) under a company login. The
Gmail app password is set by the owner.

## Nour

Nour's Cloudflare account (Administrator); kimo too for the forwarder, which is deployed by hand.

## Community

SShield account (backend) and kimo (front), Administrator on both. `STAFF_WASL_IDS` names moderators by Saqr ID
account id.

## SShield

SShield account (Administrator); kimo for the `sshield` forwarder. The bundle signing key stays with the owner and in
the `shield` environment; nobody needs a copy to work on the code.

## Sadim

kimo (Administrator) for the site Worker. The `release` environment's reviewers decide who can ship an update:
make it two people. MAR signing keys stay offline with the owner.

## Company site and CMS

Editors need a place in the Access policy "Saqr Tech CMS" and their own fine-grained GitHub token (SaqrCorp, the
four editor repositories only, Contents read and write, an expiry). Engineers need kimo only to change Workers
Builds settings.

## Icons site

npm: an owner on the `saqr-icons` package, publishing through trusted publishing; a GitHub environment `npm` with
required reviewers before the first tag.

## Playground

GitHub: write on the releases repository for `RELEASES_TOKEN`'s owner. The Tauri updater key stays with the owner and
in GitHub secrets.

## Zaki-Chat

The Replit workspace: invite the engineer, or move the code off Replit [OWNER TO CONFIRM] who owns it. Google Play
and Apple developer accounts do not exist yet.

## Model and research repos

Hugging Face: a dedicated Saqr Tech account that is a member of `SaqrCorp` (free plan tokens belong to people, not
the organisation), with fine-grained tokens per repository group. Each researcher uses their own Colab account.
