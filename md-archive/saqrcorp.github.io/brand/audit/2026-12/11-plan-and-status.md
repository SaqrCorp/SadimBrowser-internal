# 11. Plan, status and change record

Written 13 December 2026 by [code]smith at the founder's request. Internal. It does four things:

1. States where every product stands today and what still needs fixing.
2. Sets one plan for marketing, coding and fixes across the products, reconciling this audit with the founder's
   decisions of 12 and 13 December.
3. Prepares free Windows code signing for Sadim (section 6), which the founder asked for.
4. Records every change [code]smith made and merged since 12 December, including every change to this website after
   the institutional instructions (section 8).

Labels follow the [README](README.md#labels). Dates are planning targets, never public promises.

**Status update, 13 December 2026, evening.** [code]smith applied every item in this plan that an agent can do (section
7 lists the pull requests). Section 5 now marks each item done, waiting on the founder, or open. Section 9 lists what
only the founder can do.

## 1. The short version

- **Live today:** Wasl (open beta), Nour (search), SShield (signed lists), Saqr Icons (2,055 icons), Sadim
  153.9.0.1b1 (public beta on GitHub). Every product has a public page and a waitlist for its paid features.
- **Not yet true:** no revenue, no registered company, no Saqr Tech model answering any user, 0 stars, 18 Sadim
  downloads, 5 weekly Wasl accounts against a gate of 20 (Verified, [README](README.md#evidence-log-headline-numbers)).
- **The tension to settle:** this audit recommends freezing Sadim and pulling b1 until b2
  ([02 §2.3](02-product-audit.md#23-recommended-state-per-item)); the founder treats Sadim as an active beta and wants
  it signed. Section 4 keeps Sadim in beta and lists the minimum that keeps that safe: no new Sadim features until
  b2 ships without Mozilla's names and the ESR 153.10 security release lands by 8 January 2027.
- **The plan:** Wasl stays the one product that gets growth work. The other products get fixes, honest pages and the
  family links between them. Marketing follows the accepted plan (`brand/marketing/PLAN.md` §4): family defaults and
  developer launches, the Wasl share loop, honest-limit promises underneath, and Ramadan 2027 as a release date.

## 2. Product status

| Product | State today | Evidence | Next |
| --- | --- | --- | --- |
| Wasl | Open beta at `wasl.sqr.workers.dev`; guests get 3 messages a day; accounts, projects, sharing, live cards, Python in the browser, waitlist hub for all products | 6 accounts, 327 messages in 7 days; answers come from one Groq free-tier model (Verified, 13 Dec) | Growth study items, security switches, backups (sections 4 and 5) |
| Nour | Live at `search.nourengine.workers.dev`: Arabic Wikipedia and news, `/api/v1`, Ask Wasl answers with cited results, `/chat`, meaning chips | Feeds working after the UN News feed was dropped; answers from Workers AI cite only returned results; all 6 Arabic test chats correct after deploy 49121228361 (Verified, 13 Dec) | Wasl's search backend first; two human judges before any relevance claim |
| SShield | Built-in blocker of Sadim and a standalone site with signed lists | Lists published from SadimBrowser; SShield-Extended's own signing failed at `tools/sign.mjs:100` because its stored key is not a readable PEM (runs 49017978566, 49115982897). SShield-Extended #13 makes `sign.mjs` name the fault and points `server.json` at the live list host | Founder re-sets the signing secret (section 9) |
| Saqr Icons | 2,055 outline icons derived from Lucide: ISC (and MIT for Feather-derived files), with Saqr Tech's changes under CC BY 4.0 | Live site with an Arabic address `/ar/` and a 404 page; npm package `saqr-icons` ready to publish (icons #5) | Founder adds `NPM_TOKEN` and tags `icons-v1.0.0`; then Iconify and one developer post |
| Sadim | Firefox ESR 153.9.0 fork; prerelease `v153.9.0.1b1` with English and Arabic Windows installers, zip, Linux tar.xz, MARs and `SHA256SUMS` | 18 downloads; the Mozilla names fix is merged (#54) and ships in b2; installers unsigned, so Windows SmartScreen warns | Founder runs `release.yml` for b2; ESR 153.10 by 2027-01-08; signing (section 6) |
| TWLM v2 and Playground | Training code and desktop app; no v2 weights | CPU-verified only | Colab port and the kill gate in [09 §9.5](09-roadmap.md#95-model-and-research-line) |
| CGS and Sidra | Research documents and contracts; no v6 code | Never open weights | Narrowed memory test at 39M or below |
| Zaki, D-MoE | Plans; Zaki alpha moving off Kaggle; Kaggle-trained weights stay internal | TRC applied 2026-05-24, never granted; the four research repositories now say so (section 7) | Paused per the audit unless the founder decides otherwise |
| Actopoth | Documents only | | Waits for Wasl's gate |

## 3. Strategy

### 3.1 Marketing (accepted 13 December, `brand/marketing/PLAN.md` §4)

Zero budget, no people in ads, Modern Standard Arabic in films and posts, no streaks or engagement tricks, no
competitor named in public copy, no claim without a shipped artifact.

| Order | Work | When | What to count |
| --- | --- | --- | --- |
| 1 | Reserve the Saqr Tech name on TikTok, Instagram, YouTube, X, LinkedIn, Snapchat, Telegram and a WhatsApp channel (one account per platform, products as series) | Week of 14 Dec | Accounts held |
| 2 | Family defaults: Nour inside Wasl (done), Nour and SShield inside Sadim (done in b1), shared footers and product links (done, PRs in section 7) | Done; keep | Nour queries from Wasl and Sadim |
| 3 | Honest-limit promises: one checkable line per product with its limit beside it, on a dated promises page | Draft by 20 Dec | Promise kept each week, yes or no |
| 4 | Developer launches, one at a time, signed by the founder: Saqr Icons (npm and Iconify, then Show HN), then SShield (signed-list verification path), then Sadim b2 | Icons in weeks 1 to 4 of January; SShield weeks 5 to 8 | npm downloads, stars, comments answered |
| 5 | Wasl share loop: a public answer page with its sources, made only when the user presses share; Film A from a real, dated answer | Design in January, ship in February | Share pages per 100 answers, guests started from them |
| 6 | Ramadan 2027 (about mid-February, set by moon sighting): ship one useful feature a week before, post after iftar and before suhoor, scheduled by city; no film during the month | Feature chosen by 5 Jan | Use during the month against the month before |
| 7 | Founder posts on X and LinkedIn twice a week: a dated changelog and a technical note; answer every reply | From week 1 | Builder followers, replies |
| 8 | Referral: credit only (names in release notes) until Wasl Plus exists | Now | Contributors who stay |

### 3.2 Coding

One rule from the audit carries the rest: **at most three active items get new features at a time**
([10](10-founder-decision-brief.md) decision 1). Proposed slots:

1. **Wasl** (product): growth study items (retention by sign-up week, `?ref=` links), the share loop, then Plus once
   the company exists.
2. **TWLM v2** (model): Colab port, twlm50 run, SFT, baselines, kill gate.
3. **CGS** (research): the narrowed memory test.

Nour, SShield, Saqr Icons and Sadim take fixes, security releases and family links only. Sadim b2 is a fix release,
not a feature release.

### 3.3 Fixes

Fixes outrank features in every repository. The ordered list is section 5.

## 4. What comes next (four weeks)

| Week | Dates | Work |
| --- | --- | --- |
| 1 | 14 to 20 Dec | Merge Sadim #54 and ship b2 from it. Turn on email verification and reset in Wasl; branch protection with required checks on Wasl, Nour and Sadim. Replace company wording with "operated by" the founder until registration. Reserve social accounts. Fix the CGS, TWLM and Sidra claims in [02 §2.11](02-product-audit.md#211-public-claims-to-correct-now) |
| 2 | 21 to 27 Dec | Fix SShield list signing. Write the Sadim code signing policy page and show the privacy summary in the installer (section 6). Draft the promises page. Weekly off-Cloudflare backup of Wasl's D1 with a tested restore |
| 3 | 28 Dec to 3 Jan | Saqr Icons npm package. Choose the Ramadan feature. Founder submits the SignPath form once section 6.3 is green |
| 4 | 4 to 10 Jan | Sadim ESR 153.10 security release by 8 January. Saqr Icons Show HN. Entity decision ([10](10-founder-decision-brief.md) decision 4) |

After week 4, follow [09 §9.3](09-roadmap.md#93-the-first-90-days) and [09 §9.7](09-roadmap.md#97-calendar-to-december-2027).

## 5. What still needs fixing

Ordered by risk. Owner means only the founder can do it.

| # | Item | Where | Owner or agent | Status, 13 Dec |
| --- | --- | --- | --- | --- |
| 1 | Public texts present a registered company that does not exist; the data protection licence grace period ended 31 Oct 2026 | Site, Wasl legal drafts | Founder decides wording; agent edits | Waiting on the founder: the operator wording needs his full legal name and a lawyer's reading |
| 2 | Wasl email verification and password reset are off | `WASL_CONFIG.accounts` | Founder flips; agent can prepare | Waiting on the founder. Firebase sign-in already verifies email and sends resets; Wasl's own codes need `WASL_CONFIG.accounts` changed (section 9) |
| 3 | No required checks on `main` in any repository | GitHub settings | Founder (admin) | Waiting on the founder: the agent's token cannot read or set branch protection |
| 4 | Sadim b1 names Mozilla in places; b2 needed | SadimBrowser #54 | Agent merges once green; founder runs `release.yml` | #54 merged; waiting on the founder to run `release.yml` |
| 5 | Sadim ESR 153.10 security release due 2027-01-08 | SadimBrowser | Agent rebases; founder releases | Open; due 2027-01-08 |
| 6 | Sadim installers unsigned (SmartScreen warning) | Section 6 | Founder applies; agent prepares | Prepared: licence detected as MPL-2.0, privacy page and installer link, policy draft (SadimBrowser #57); waiting on the founder (section 6.3) |
| 7 | SShield list signing fails at `tools/sign.mjs:100` | SShield-Extended run 49023231703 | Agent | Code fixed (SShield-Extended #13); the stored key must be re-set by the founder |
| 8 | Wasl's waitlist hub could not read Sadim's list (`sadim pending http 503`): Sadim could not fetch Wasl's key inside a call from Wasl | SadimBrowser #56 pins the public key | Agent; confirm in Wasl logs after deploy | Fixed: no `sadim pending http 503` after the 15:03 UTC deploy (Verified in Wasl logs, 13 Dec) |
| 9 | Wasl backups are D1 Time Travel only (7 days) | Wasl | Agent | Built (Wasl #218): weekly encrypted export with a restore test; waiting on the founder to set `BACKUP_AGE_RECIPIENT` and run it once |
| 10 | Transactional email over personal Gmail SMTP (500 a day, no processing agreement) | Wasl | Founder (domain decision) | Waiting on the founder |
| 11 | One free model tier carries every Wasl answer (about 100 to 350 full answers a day) | Wasl routing | Founder (serving terms) | Waiting on the founder |
| 12 | SadimBrowser-internal CI blocked by Actions billing; PRs #39, #41 to #47 open | SadimBrowser-internal | Founder (billing) | Waiting on the founder |
| 13 | Four open questions: commit identities, founder age, OPC or LLC, one domain | [README](README.md#open-questions-for-the-founder) | Founder | Waiting on the founder |
| 14 | Four Nour news feeds whose terms forbid reuse (BBC Arabic, France 24 Arabic, DW Arabic, Al Jazeera English) | NourSearch | Agent | Done: removed with their stored stories (NourSearch #73) |
| 15 | Public claims in [02 §2.11](02-product-audit.md#211-public-claims-to-correct-now) | This website | Agent | Done (#43) |
| 16 | Saqr Icons said every icon was CC BY 4.0 | icons.saqrtech.github.io | Agent | Done (icons #5) |
| 17 | SShield's commercial terms added conditions to GPL and CC BY-SA lists | SShield-Extended `COMMERCIAL.md` | Agent | Done (#13); the badge wording on the SShield page still says "the hosted lists" and needs a native Arabic edit |

## 6. Windows code signing for Sadim

### 6.1 Options at $0

| Option | Cost | Fits Sadim | What blocks it |
| --- | --- | --- | --- |
| **SignPath Foundation** (signpath.org) | Free for open-source projects with an OSI licence | Yes: MPL-2.0, public repository, released, uninstaller present | The conditions in 6.2; the form needs the founder's own name and consent |
| **Microsoft Store**, free individual developer registration since 10 Sept 2025 ([Microsoft](https://blogs.windows.com/windowsdeveloper/2025/09/10/free-developer-registration-for-individual-developers-on-microsoft-store/)) | Free | Partly: the Store signs MSIX packages it distributes; Mozilla's build can make one (`./mach repackage msix`). A Win32 EXE submitted to the Store must already be signed | Founder's ID verification; an MSIX build job; covers Store installs only, not the GitHub installers |
| Azure Trusted Signing, a commercial certificate | Paid monthly or yearly | Yes | Breaks the zero-budget rule |

Recommendation: apply to SignPath Foundation first. Add the Microsoft Store as a second channel once b2 ships, since it
also gives Sadim a listing people trust.

### 6.2 SignPath Foundation conditions against Sadim

From signpath.org/terms, read 13 December 2026.

| Condition | Sadim today | Gap |
| --- | --- | --- |
| OSI-approved licence, no proprietary code | MPL-2.0 in `LICENSE`; the Wasl add-on is Apache-2.0 | None: GitHub now detects `mpl-2.0` (checked 13 Dec) |
| Already released, documented download page | Prerelease `v153.9.0.1b1`; download page on `sadimbrowser.sqr.workers.dev` | None |
| Reputation that can be verified | 18 downloads, 0 stars | **Largest risk of rejection.** Apply after b2 and the first developer posts, not before |
| Fork of an upstream project must be visible as such | Sadim applies patches to Mozilla's signed source tarball; it is not a GitHub fork | State it plainly in the form and the README: upstream is Firefox ESR, pinned in `upstream.txt`, patches in `patches/` |
| Privacy policy, shown in the installer, and options to turn off data transfers | Privacy table on the site's home page; data transfers are listed in `docs/NETWORK.md`; crash reports are opt-in; weather, updates and the sponsored list have prefs | Privacy page at `/en/privacy/` and `/ar/privacy/`, linked from the installer's first screen (SadimBrowser #57; the installer change needs a Windows build to confirm). Options to turn off transfers are settings after install, not installer choices `[CONFIRM]` |
| Uninstaller | Present (`patches/0023`) | None |
| MFA for every team member on GitHub and SignPath | Not checked | Founder turns on MFA |
| Team roles: authors, reviewers, approvers | Drafted in `docs/CODE_SIGNING_POLICY.md` (founder holds all three) | Founder confirms |
| A "Code signing policy" page linked from the home page and the download page | Draft in the repository, not linked | Add after approval, with the exact line SignPath requires; publishing it before approval would break the proof rule |
| Signed files carry the product name and version | Branding sets both | None |
| Every release approved by hand | `release.yml` already waits for the protected `release` environment | Keep it |

### 6.3 Steps

1. Agent: merge #54, make the licence detectable, add the installer privacy page and a site privacy page, draft the
   policy page (held back until approval). **Done 13 Dec (#54, #57).** The founder runs `release.yml` for b2.
2. Founder: turn on MFA; decide the team roles.
3. Founder: submit the form at signpath.org/apply (it asks for a real name and personal consent, so the agent does not
   send it). Prefilled answers:

| Field | Answer |
| --- | --- |
| Project name | Sadim |
| Repository URL | https://github.com/SaqrCorp/SadimBrowser |
| Homepage URL | https://sadimbrowser.sqr.workers.dev/ |
| Download URL | https://sadimbrowser.sqr.workers.dev/en/download/ |
| Privacy policy URL | https://sadimbrowser.sqr.workers.dev/en/privacy/ |
| Tagline | A web browser built on Firefox ESR, in Arabic and English |
| Category | Web browser |
| Description | Sadim is a desktop browser built from Mozilla's signed Firefox ESR source with a small, documented patch set (MPL-2.0). It ships English and Arabic Windows installers and a Linux package, built in public CI from pinned, signature-checked sources. Releases are approved by hand and updates are signed with Sadim's own MAR keys. |
| Reputation | Public CI builds, signed update files, the download page, the release notes; add stars and posts as they come |
| Maintainer type | Individual (until the company is registered) |
| Build system | GitHub Actions (`.github/workflows/release.yml`), Mozilla's `mach` build |
| First name, last name, email | The founder's own; email `saqrcorp@gmail.com` |
| Company | Leave empty until registration |

4. After approval: publish the policy page with SignPath's line, wire SignPath into `release.yml`'s sign job, release
   the next build signed.

## 7. What [code]smith changed, 12 to 13 December 2026

Every item below is a merged pull request unless marked open.

| Repository | Pull requests | What changed |
| --- | --- | --- |
| Wasl | #205 to #219 | Sadim panel sign-in, business plan, voice rules, language switch, Hono 5, footer links, lab copy, no language lines in copy, multi-domain wording, the waitlist (#215), the waitlist hub for every product (#216), the SADIM service binding (#217), weekly encrypted D1 backup with a restore test (#218), `?ref=` sign-up links counted in /admin growth (#219) |
| NourSearch | #53 to #72 | 503 page, landing page, about page, footer links, lab copy, UN News feed dropped, header redraw and Ask Wasl card, timed search pipeline, picture banner, Workers AI answers that cite only returned results, `/chat`, Ask Wasl redesign, waitlist (#70), follow-ups fix (#71), meaning chips (#72), four restricted feeds dropped (#73) |
| SadimBrowser | #10, #13 to #33, #47, #49 to #53, #55 | Release keys, installer size budget, release workflow, site redesigns, 16 GB swap for builds, SShield URL matching, default engine switch, beta b1 offered and published, redesign rounds 1 and 2, crawler, staging draft signing handoff, screenshots and download page, Arabic lines, waitlist (#53), Wasl binding (#55), Mozilla names (#54), pinned waitlist key (#56), privacy page, installer privacy link, code signing policy draft (#57) |
| SadimBrowser-internal | #38, #40 | Merged; #39, #41 to #47 open behind the billing block |
| SShield-Extended | #1 to #13 | Moved out of Sadim, product page, logo, voice, motion, lab copy, scroll browser, redesign, business waitlist (#11), automatic waitlist through Wasl (#12), signing key checks, live list host, commercial terms limited to Saqr Tech's own code (#13) |
| icons.saqrtech.github.io | #2 to #5 | Site and copy updates; licence wording, Arabic address, 404 page, npm package and publish workflow (#5) |
| twlm-playground | #35 | Copy update |
| D-MoE-Research | #12, #13 | Plan update; TRC not granted (#13) |
| CGS-Research | #16, #17 | Plan update; TRC not granted, v5 weights internal (#17) |
| Actopoth | #7 | TRC not granted |
| ZakiPipeline | #6 | TRC not granted; the alpha's Kaggle-trained weights stay internal |

## 8. Changes to this website after the institutional instructions

All merged to `main` of SaqrCorp/saqrcorp.github.io on 12 and 13 December 2026, all by [code]smith.

| PR | Merge commit | Change |
| --- | --- | --- |
| #25 | 5ba3be6 | Add Nour and Saqr Icons as products; presence voice; drop "first" claims; link the Icons repository (21 files) |
| #26 | a4953e9 | English Nour page for international readers |
| #27 | ec4bc21 | SShield product page |
| #28 | 7f5794b | Record SShield's published signed lists |
| #29 | aea1e31 | Link SShield's live site and the Arabic product pages |
| #30 | 9855f2d | Journal post on the week's news; refresh the Wasl post (13 files) |
| #31 | ab22e8b | Six principles; drop the Fitra row |
| #32 | f2bd2b6 | A screenshot of every live product |
| #33 | 05ad5d5 | Institutional pass: present Saqr Tech as a lab with two products and open-source work apart, flat copy (24 files) |
| #34 | 31f3839 | Stop naming languages in public copy |
| #35 | de807df | Describe Saqr Tech as multi-domain, not AI only |
| #36 | 16390ef | Competitor growth research (`brand/marketing/COMPETITORS.md`, 1,106 lines) |
| #37 | b5104b0 | Marketing theory research (`brand/marketing/THEORY.md`, 1,001 lines) |
| #38 | d198c4c | Campaigns research (`brand/marketing/CAMPAIGNS.md`, 2,455 lines) |
| #39 | cf60e04 | Marketing plan synthesis and the waitlist decision (`brand/marketing/PLAN.md`, `brand/GROWTH_PLAN.md`) |
| #40 | 93eb868 | Record the accepted marketing decisions; Nour live, Sadim in beta (`brand/SAQR_TECH.md`, `brand/GROWTH_PLAN.md`, `brand/marketing/PLAN.md`) |
| #41 | 266188e | Institutional audit (27 files, `brand/audit/2026-12/`) |
| #42 | b0b20a8 | This plan, status and change record |
| #43 | b5d4412 | Correct the public claims in [02 §2.11](02-product-audit.md#211-public-claims-to-correct-now) |
| #44 | 7ae61c4 | Proposed active slots (`brand/SLOTS.md`) and the draft promises page (`brand/marketing/PROMISES.md`) |

The status update above is the next change on the same list.

## 9. What only the founder can do

| # | Action | Why the agent cannot |
| --- | --- | --- |
| 1 | Turn on branch protection with required checks on `main` (Wasl, NourSearch, SadimBrowser first) | The agent's token cannot read or set protection |
| 2 | Give the operator wording his full legal name ([10](10-founder-decision-brief.md) decision 5) and have it read by a lawyer | Personal fact, legal sign-off |
| 3 | Turn on MFA on GitHub (and SignPath once applied) | Personal account |
| 4 | Run `release.yml` on `main` with channel `beta` for Sadim b2, approve the `release` environment, publish the draft, merge its `release/channels.json` | Release approval is by hand |
| 5 | Submit the SignPath form (section 6.3) after b2 | Needs his name and consent |
| 6 | Re-set SShield-Extended's `SADIM_SHIELD_SIGNING_KEY` to the full PEM of the pinned key (public half `myqBM2PFZZqmMxoXoJkGwJt2v+AqPxOT6gKuCO8Cdb8=`), and set `SHIELD_PUBLISH_ENABLED=false` until publishing moves there | Secret values |
| 7 | Make an age key offline and set Wasl's `BACKUP_AGE_RECIPIENT`, then run the backup workflow once by hand | Private key stays with him |
| 8 | Create an npm token, save it as `NPM_TOKEN` in icons.saqrtech.github.io, push tag `icons-v1.0.0` | Account and secret |
| 9 | Email verification: keep Firebase, or switch `WASL_CONFIG.accounts` to Wasl's own codes (provider `gmail`, `emailVerification: "required"`, `passwordReset: true`, remove `firebase`) | `WASL_CONFIG` is a secret |
| 10 | Fix Actions billing for SadimBrowser-internal | Billing |
| 11 | [10](10-founder-decision-brief.md) decisions 1 to 4 and 6 to 13: slots, Sadim's state, age and commit identities, entity, payments, domain and email provider, Nour, SShield, Zaki, CGS and D-MoE pauses, the GPT-4o-derived rows in TWLM's data | Founder decisions |
