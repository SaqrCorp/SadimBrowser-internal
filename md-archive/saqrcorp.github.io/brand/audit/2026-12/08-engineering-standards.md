# 8. Engineering standards

Audit date: 13 December 2026. Labels and scales: [README](README.md#labels).

Standards for a codebase written mostly by AI agents and reviewed by one person. Each rule answers a finding in
[B1](research/B1-wasl-engineering.md), [B2](research/B2-nour-sshield-sadim-icons.md) or
[AE §6](research/AE-strategy-benchmarks.md#61-what-the-studies-say). Rules are Opinion; the findings behind them are
Verified unless marked.

## 8.1 What is already good

Keep these; several are better than many larger projects. (Verified)

| Area | Practice | Source |
| --- | --- | --- |
| Wasl | Strict CSP kept in step by a test; SSRF guard on every redirect; `__Host-` cookies and hashed guest sessions; contracts checked against shared Zod schemas; model-call harness with retries, circuits and token buckets; privacy-aware logging with a closed field list; payments refuse to start while notebook models hold a primary role | [B1 §7](research/B1-wasl-engineering.md#7-things-that-work-well) |
| Supply chain | 0 audit findings, actions pinned by commit, Dependabot, knip; no real credentials found in history | [B1 §7](research/B1-wasl-engineering.md#7-things-that-work-well) |
| Sadim | Verifies Mozilla's and Tor's signatures before building; every patch has a reason checked by `check-patches.py` and `rebase-check.py`; MAR keys made offline at 4096 bits behind an approval step | [B2 §8](research/B2-nour-sshield-sadim-icons.md#8-what-works-well) |
| Nour | Zero runtime dependencies; correct Wikipedia attribution; internal audit found and fixed resource-exhaustion bugs with tests | [B2 §8](research/B2-nour-sshield-sadim-icons.md#8-what-works-well) |
| SShield | Lists chosen by licence; Ed25519 signing with a pinned key; reuses the blocker engine Firefox already vendors | [B2 §8](research/B2-nour-sshield-sadim-icons.md#8-what-works-well) |

## 8.2 Code tiers and review limits

From [AE §6.3](research/AE-strategy-benchmarks.md#63-mitigations-opinion). Wasl took 947,243 inserted lines in 30
days; at 400 lines an hour, reading even 10% of that is about 237 hours a month (Estimate).

| Tier | Covers | Rule |
| --- | --- | --- |
| 1 | Authentication, payments, signing and release gates, sandboxes, browser patches, anything holding user data | About 400 changed lines per pull request; human line-by-line review; tests required; no merge on the day it was written; external review before any public release |
| 2 | Product features | CI gate and tests; the human reads the diff summary and the tests |
| 3 | Documentation, generated files | Automated checks only |

Path lists for tier 1 live in each repository's `CODEOWNERS` or `AGENTS.md`, so an agent can tell which tier it is in.
When the review queue holds more than one person can read in a week, agents stop opening pull requests.

## 8.3 Repository protection

| Rule | Why | Source |
| --- | --- | --- |
| Branch protection on `main` with required CI in every repository that deploys | Wasl's `main` has no required checks and deploys automatically | [B1 §6](research/B1-wasl-engineering.md#6-top-10-problems-ranked-by-severity) item 4 |
| `production` environments restricted to `main`; deploy tokens scoped to one Worker | Same | B1 §6 item 4 |
| Agents open pull requests only in repositories listed active in `brand/SLOTS.md` | Work-in-progress limit as a constraint, not a statement | [AE §5.2](research/AE-strategy-benchmarks.md#52-what-to-establish-now-founder-plus-ai-agents) |
| Parked repositories are read-only or archived | Same | AE §5.2 |
| A second person holds every signing key and account recovery | One human holds every key today | AE §5.2 |

## 8.4 Account security and data

| Rule | Finding | Source |
| --- | --- | --- |
| Turn on email verification and password reset in Wasl production | Both are off (`/api/info`), which opens the documented Firebase-link bypass of two-factor | [B1 §3.3](research/B1-wasl-engineering.md#33-security) |
| Weekly backup outside Cloudflare, with one tested restore | Only 7 days of D1 Time Travel; the export path is blocked by the FTS5 tables | [B1 §6](research/B1-wasl-engineering.md#6-top-10-problems-ranked-by-severity) item 5 |
| Send mail through a domain and an email API with a processing agreement | Four products send through one Gmail app password | [B1 §3.9](research/B1-wasl-engineering.md#39-waitlist-hub-over-gmail-smtp) |
| Retire the notebook relay and its secret from the deployed path | Public chats went through Kaggle and Colab during the beta period | B1 §6 item 6 |
| Raise password hashing above PBKDF2 at 100,000 iterations | Lower than current guidance | B1 §6, lower severity |
| Add browser end-to-end tests for sign-in, chat and payment paths | None exist | B1 §6, lower severity |

## 8.5 Release and signing

| Rule | Finding | Source |
| --- | --- | --- |
| `scripts/check-package-names.py` is a blocking job in Sadim's `release.yml` | Beta 1 shipped with Mozilla's name and art in the binaries and uninstall entry; the fix is PR #54 | [B2 §7](research/B2-nour-sshield-sadim-icons.md#7-top-10-problems-ranked-by-severity) item 1 |
| Rehearse a full ESR point release on a branch before 2027-01-08 (ESR 153.10) | 2 of 11 release runs succeeded; the Linux job takes 3 h 52 min of a 6 h limit; no point release has passed through yet | [B2 §4.3](research/B2-nour-sshield-sadim-icons.md#43-rebase-burden-and-the-two-days-after-mozilla-claim) |
| No "two days after Mozilla" line on public pages until three releases meet it | Untested promise | B2 §4.3 |
| Sign Windows installers (SignPath Foundation application) and show `SHA256SUMS` until then | The certificate table is empty | [B2 §4.4](research/B2-nour-sshield-sadim-icons.md#44-update-and-installer-signing) |
| SShield's `tools/sign.mjs` accepts the key format the secret holds; `server.json` points at the live host; one pipeline copy | `sign.mjs:100` DECODER error; `server.json:3` answers 404 | [B2 §3](research/B2-nour-sshield-sadim-icons.md#3-sshield-content-blocker) |
| An updater URL is live before an app ships with it | TWLM Playground's updater answers 404; releases sit in a private repository | [B1 §4](research/B1-wasl-engineering.md#4-twlm-playground) |
| Every bundle carries the full licence texts of its sources | SShield ships only names and URLs for GPL-3.0 and CC BY-SA lists | B2 §7 item 9 |

## 8.6 Documentation that stays true

Agents write code from `AGENTS.md`, so a stale fact becomes wrong code. In Wasl, 3 of 5 spot checks failed
([B1 §3.11](research/B1-wasl-engineering.md#311-documentation-accuracy-five-spot-checks-of-agentsmd)); Nour's
`AGENTS.md` said nothing is deployed and Sadim's `RELEASING.md` said nothing is released
([B2 §7](research/B2-nour-sshield-sadim-icons.md#7-top-10-problems-ranked-by-severity)). (Verified)

1. Generate facts that change from the running system in CI (Wasl's production model list from `/api/models`).
2. Keep `AGENTS.md` a map; move detail into the code or a single design document.
3. A CI check fails when a documented constant differs from the code.
4. `SAQR_AGENT_INSTRUCTIONS.md` is copied from one source; a check flags copies that differ (see C9 and C10 in
   [07](07-brand-communications.md#72-contradictions-inside-the-brand-system)).

## 8.7 Surface and maintenance

| Rule | Finding | Source |
| --- | --- | --- |
| Freeze features in Wasl; switch off, then delete, subsystems with no measured use | About 159,000 production lines in ten days, 161 routes, 21 admin sections and 59 tables for 6 accounts | [B1 §6](research/B1-wasl-engineering.md#6-top-10-problems-ranked-by-severity) item 3 |
| Freeze Sadim's features; Tor, VPN and sponsored off by default or removed until releases are routine | Scope beyond what one person can keep patched | B2 §7 item 3 |
| A deletion budget each cycle: lines removed tracked beside lines added | Duplication rises in agent-written code | [AE §6.1](research/AE-strategy-benchmarks.md#61-what-the-studies-say) |
| Monthly comprehension audit of one tier-1 module | The founder cannot have read most of the code | AE §6.2 |
| Archive Zaki-Chat, or label it GPL-3.0 with attribution and a passing test | GPL code under a root MIT label, no CI, a failing test | [B1 §5](research/B1-wasl-engineering.md#5-zaki-chat) |
| Quality numbers come from a held-out set graded by two people, never by the agent that tunes the system | Nour's figures are graded by one AI judge on 90 queries | B2 §7 item 6 |

## 8.8 Order of work

Tied to the [roadmap](09-roadmap.md#93-the-first-90-days). Estimate.

| Week | Work |
| --- | --- |
| 1 | Branch protection and required checks on every deploying repository; email verification on in Wasl; `check-package-names.py` blocking; merge Sadim PR #54 |
| 2 | Code tiers written into each active repository; review queue cap; SShield signing fix |
| 3 to 4 | Weekly off-Cloudflare backup with a tested restore; mail moved off Gmail once a domain exists; second key holder named |
| Before 2027-01-08 | Sadim point-release rehearsal, or Sadim parked (see [10](10-founder-decision-brief.md)) |
| Monthly | Comprehension audit; deletion budget; documentation drift check |
