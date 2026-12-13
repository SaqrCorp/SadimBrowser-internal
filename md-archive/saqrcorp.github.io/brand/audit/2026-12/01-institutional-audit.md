# 1. Institutional audit

Audit date: 13 December 2026. Labels and scales: [README](README.md#labels). Evidence and derivations live in the
research files linked from each section.

## 1.1 The judgement

Saqr Tech is a capable one-person engineering operation with the surface area of a 40-person company and the legal and
financial footing of a hobby. The products are better than the company around them. The written strategy is good and
does not bind behaviour. The next 90 days should remove work, not add it. (Opinion)

## 1.2 What exists, measured

| Area | State on 2026-12-13 | Label | Source |
| --- | --- | --- | --- |
| Repositories | 14; 8 created 2026-12-08 to 2026-12-12; 10 since 2026-12-01 | Verified | [AE §1.1](research/AE-strategy-benchmarks.md#11-repositories-and-activity-verified-measured-2026-12-13) |
| Code volume | Wasl 598 commits and 947,243 inserted lines in 30 days; Nour 223 commits (175 by the agent); Sadim-internal 107 commits (77 by the agent), 101,011 lines inserted in four days | Verified | same |
| Public surfaces | Company site, Wasl, Nour, Sadim beta site, SShield, Saqr Icons | Verified | [F §2](research/F-brand-ux.md#2-findings-per-surface) |
| Users | Wasl: 6 accounts, 5 active in 7 days (owner accounts included), 327 messages in 7 days; 0 guests, 0 waitlist, 0 subscriptions. Sadim b1: 18 downloads. 0 stars on every public repository | Verified | [C §1](research/C-economics.md#1-key-findings-in-one-page) |
| Revenue | EGP 0. Payments switched off (`/api/info` `payments:false`) | Verified | [C §3](research/C-economics.md#3-what-is-measured-today) |
| Models in products | 0 Saqr Tech models. Wasl answers with `backup-gpt-oss-120b` on Groq's free tier only | Verified | [B1 §3.7](research/B1-wasl-engineering.md#37-which-models-answer-users-and-the-kaggle-and-colab-question), [B3 §0](research/B3-research-programs.md#0-summary-of-findings) |
| Research | 4 programmes; no trained model with a held-out measurement in any of them; the CGS-specific modules tested so far showed no measurable function | Verified | [B3 §0](research/B3-research-programs.md#0-summary-of-findings) |
| Compute | One free Colab account. TPU Research Cloud applied for on 2026-05-24 and never granted, though four repositories say it was accepted | Verified | [B3 §6](research/B3-research-programs.md#6-compute-reality-across-the-portfolio-estimate) |
| Legal person | None. Public texts name "Saqr Tech for Software and Technology Development, a company based in Cairo" | Verified | [D §1](research/D-legal.md#1-summary) |
| Data protection | Egypt's PDPL grace period ended 31 October 2026; no licence, no transfer permit, no DPO | Reported | [D §10](research/D-legal.md#10-data-protection-compliance-gaps) |
| People | One human, by the brief. Commits carry three human identities (`iiGreenFOXYT`, `KarimSaqr`, `KarimYossry`) plus the agent | Verified, meaning unconfirmed | [AE §1.1](research/AE-strategy-benchmarks.md#11-repositories-and-activity-verified-measured-2026-12-13) |

## 1.3 Five core findings

### Finding 1. Scope exceeds capacity by an order of magnitude

The portfolio is shaped like Brave plus Kagi: assistant, search engine, browser, content blocker, plus four model
programmes. Kagi took about six years, about 40 people and about $5.5M of founder and angel money to reach break-even
with that shape ([AE §0](research/AE-strategy-benchmarks.md#0-summary-of-findings)). Comparable Firefox forks with a
patch set Sadim's size are maintained by 3 to 8 engineers; Sadim has 88 patches and 269 replaced files after a week
([AE §2.4](research/AE-strategy-benchmarks.md#24-sadim-firefox-esr-fork-browser),
[B2 §4](research/B2-nour-sshield-sadim-icons.md#4-sadim-firefox-esr-fork)).

Review capacity is the binding limit. If only 10% of Wasl's 30-day insertions need human reading, that is about 237
review hours a month at the 400-lines-an-hour guidance, before any other repository
([AE §6.2](research/AE-strategy-benchmarks.md#62-saqr-techs-exposure-measured-and-opinion)). Most code in the
company is, in practice, unreviewed, and the bus factor is one. (Estimate and Opinion)

### Finding 2. No revenue, no own model, and a cost base carried by free tiers

Every Wasl answer comes from a third-party model on a free tier whose terms restrict paid use. Measured cost per
message at list price is $0.00243, 2.3 times the plan's $0.00107, and the code's exchange rate (50) is 7.8% off the
central bank rate (54.2565) ([C §2](research/C-economics.md#2-the-companys-economic-assumptions-checked),
[C §7](research/C-economics.md#7-unit-economics)). Freemium at list price loses money above about 36 free messages per
free user per month ([C §8](research/C-economics.md#8-break-even)). The company's public research pages describe
capabilities no trained model has shown ([B3 §5](research/B3-research-programs.md#5-public-claims-against-repository-evidence)).

### Finding 3. There is no legal person, and the public texts say there is

Products are live and process personal data, while the operator in law is the founder as an individual. The texts
present a registered company. Payments are built. The data protection licence is overdue. No IP assignment exists, and
much of the code may not be protectable as human-authored work ([D §1](research/D-legal.md#1-summary),
[D §4.2](research/D-legal.md#42-ai-generated-code-and-content)). The names are unregistered and several are crowded
([D §7](research/D-legal.md#7-trademark-clearance-the-five-names)).

### Finding 4. Decisions are written well and do not bind

`brand/GROWTH_PLAN.md` decision 1 (2026-12-09) set three active slots and parked Sadim and Nour. Wasl's growth study
said no second product before 20 weekly Wasl users. Within four days Sadim shipped a public beta, Nour went live, the
audience widened from Egyptian students to "MENA-wide and international", and eight repositories were created
([AE §1.2](research/AE-strategy-benchmarks.md#12-decisions-written-versus-decisions-acted-on-verified)). The same
pattern shows in the documents: 3 of 5 AGENTS.md spot checks in Wasl failed
([B1 §3.11](research/B1-wasl-engineering.md#311-documentation-accuracy-five-spot-checks-of-agentsmd)), and four
repositories record TRC as accepted when it was not. (Verified)

### Finding 5. The way out is narrow and cheap

The pieces of a credible small company exist: a working, well-secured assistant with a careful cost model in code
([B1 §7](research/B1-wasl-engineering.md#7-things-that-work-well)); a disciplined research process in CGS and D-MoE
([B3 §8](research/B3-research-programs.md#8-research-governance)); a near-zero-cost public good in Saqr Icons. The
recommended path keeps those and parks the rest: Wasl as the one product, TWLM as the one model line, CGS narrowed to
CPU work, a One Person Company registered first, B2B contracts as the first income, and a cooling rule that makes
reversing a recorded decision slow. (Opinion)

## 1.4 Strengths worth protecting

- Security craft in Wasl: CSP with a test, SSRF guard on link reading, `__Host-` cookies, secret hygiene, pinned
  actions, Zod contracts on every wire shape ([B1 §7](research/B1-wasl-engineering.md#7-things-that-work-well)).
- Economics as code: `economics.ts` holds ceilings and a shadow price per call, so margin rules are enforceable once
  the inputs are corrected ([C §7](research/C-economics.md#7-unit-economics)).
- Honest record keeping: decision logs, pre-registration files, failed runs kept, `SERVING_TERMS.md`,
  `commercialUse.ts` ([B3 §8](research/B3-research-programs.md#8-research-governance)).
- Bilingual by construction: compile-time EN/AR key parity in every app.

## 1.5 Risk register (top 10)

| # | Risk | Likelihood | Impact | Mitigation | Deliverable |
| --- | --- | --- | --- | --- | --- |
| 1 | PDPL enforcement against unlicensed processing | Medium | High | Incorporate, then licence and transfer permit; minimise data meanwhile | [05](05-legal-incorporation.md) |
| 2 | Free-tier provider changes terms or quota; Wasl stops answering | High | High | Paid fallback budget only after registration; B2B revenue first | [04](04-business-economics.md) |
| 3 | Founder unavailable; nobody holds keys or understands the code | Medium | Critical | Key escrow, risk tiers, fewer active repositories | [06](06-management-blueprint.md), [08](08-engineering-standards.md) |
| 4 | Sadim ships with Mozilla marks or misses a security point release | High | High | Freeze or park; b2 with blocking name check; rehearse before 2027-01-08 | [02](02-product-audit.md), [08](08-engineering-standards.md) |
| 5 | Payments taken in a personal capacity under a non-existent company's name | Medium if switched on | High | Keep payments off until OPC, tax card and merchant account exist | [05](05-legal-incorporation.md) |
| 6 | Name conflict (Saqr Tech in the UAE, Wasl in Dubai) | Medium | Medium | Professional search, composite marks, house mark and Wasl first | [05](05-legal-incorporation.md) |
| 7 | Public claim without an artifact (CGS calibration, TWLM multi-step, "failures included") | High | Medium | Status-before-story standard; remove the listed claims | [07](07-brand-communications.md) |
| 8 | Agent vendor outage or price change stops all work | Medium | High | Fewer active items; human-readable architecture notes | [06](06-management-blueprint.md) |
| 9 | Personal Gmail account suspended; sign-in and four waitlists stop | Medium | High | Transactional email on a domain with a processing agreement | [05](05-legal-incorporation.md) |
| 10 | Kaggle-trained or GPT-4o-derived artifacts released commercially | Low now | High | Legal reading before any release; keep them internal | [02](02-product-audit.md) |
