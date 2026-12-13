# Saqr Tech institutional audit, December 2026

Audit date: 13 December 2026. Commissioned by the founder. Carried out by [code]smith, an AI agent, from the
repositories, the live services and public sources. Nothing here has been reviewed by a lawyer, an accountant or a
second human. Read it as a structured first pass, not as professional advice.

This folder is internal. The repository is private; if it is ever made public, this folder becomes public with it
(`AGENTS.md` §7.17).

## The verdict in five lines

1. Saqr Tech has built far more than one person can maintain, review or sell: about 14 repositories, five public
   surfaces and four research programmes in roughly six weeks, almost all written by an AI agent.
2. It earns nothing. Wasl, the one product with users, has 6 accounts and 327 messages in the last 7 days, and every
   answer comes from a third-party model on a free tier.
3. It is not a legal person, yet its public texts present a registered company, and the data protection licence
   grace period ended on 31 October 2026.
4. Its written strategy (three slots, a 20-user gate, parked products) is sound, and its behaviour in the same week
   reversed it five times. Decisions do not bind.
5. The way forward is narrower, not bigger: Wasl plus one model line, a registered One Person Company, B2B income
   first, and a rule that makes reversing a decision slow.

The full reasoning is in [01-institutional-audit.md](01-institutional-audit.md). The ten choices the founder has to
make are in [10-founder-decision-brief.md](10-founder-decision-brief.md).

## Deliverables

| # | File | What it answers |
| --- | --- | --- |
| 1 | [01-institutional-audit.md](01-institutional-audit.md) | What Saqr Tech is today, measured, and the overall judgement |
| 2 | [02-product-audit.md](02-product-audit.md) | Each product and programme scored, with its top problems and what works |
| 3 | [03-benchmarking.md](03-benchmarking.md) | How comparable companies sequenced products, what they cost to run, how they stopped things |
| 4 | [04-business-economics.md](04-business-economics.md) | Unit economics, burn, break-even, funding, revenue order |
| 5 | [05-legal-incorporation.md](05-legal-incorporation.md) | Entity choice, the pre-registration checklist, IP, data protection, names, licences |
| 6 | [06-management-blueprint.md](06-management-blueprint.md) | How one founder plus agents should decide, review and stop; what changes at 3, 10 and 30 people |
| 7 | [07-brand-communications.md](07-brand-communications.md) | Brand architecture, names, writing standard, design system |
| 8 | [08-engineering-standards.md](08-engineering-standards.md) | Risk tiers, review limits, release and backup rules, doc drift |
| 9 | [09-roadmap.md](09-roadmap.md) | Stages with gates, and a 90-day plan |
| 10 | [10-founder-decision-brief.md](10-founder-decision-brief.md) | The decisions only the founder can make, each with a recommendation |
| 11 | [11-plan-and-status.md](11-plan-and-status.md) | Status per product, the plan, what needs fixing, Sadim code signing, and every change merged from 12 December |

## Research inputs

The deliverables integrate seven research files. Each holds the evidence, the sources and the method for its area.
Where a deliverable states a number, the research file has the derivation.

| File | Division | Scope |
| --- | --- | --- |
| [research/B1-wasl-engineering.md](research/B1-wasl-engineering.md) | B1 | Wasl, TWLM Playground, Zaki-Chat: code, security, operations |
| [research/B2-nour-sshield-sadim-icons.md](research/B2-nour-sshield-sadim-icons.md) | B2 | Nour, SShield, Sadim, Saqr Icons |
| [research/B3-research-programs.md](research/B3-research-programs.md) | B3 | TWLM v2, Zaki, CGS and Sidra, D-MoE; compute; claims against evidence |
| [research/C-economics.md](research/C-economics.md) | C | Assumptions, measured cost, unit economics, break-even, funding |
| [research/D-legal.md](research/D-legal.md) | D | Egyptian law, entity, IP, trademarks, licences, data protection |
| [research/AE-strategy-benchmarks.md](research/AE-strategy-benchmarks.md) | A and E | Benchmarks, portfolio focus, governance, agent-built code risk, stop rules |
| [research/F-brand-ux.md](research/F-brand-ux.md) | F | Live surfaces, consistency, brand architecture, writing, design system |

Figures are in [img/](img/): eight screenshots of the live surfaces taken on 2026-12-13.

## Method

- **Sources.** Every repository in the SaqrCorp organisation, read at its `main` branch on 2026-12-13; the live
  services (`saqrtech.sqr.workers.dev`, `wasl.sqr.workers.dev`, `search.nourengine.workers.dev`,
  `sadimbrowser.sqr.workers.dev`, the SShield and Icons sites); aggregate queries on the production Wasl database
  (counts only, no content); GitHub release and workflow data; and public sources cited in each research file.
- **Independence.** Each division worked from the evidence, not from the company's own summaries, and recorded where
  the two disagree. Where the company's documents and the code disagree, the code and the live service win.
- **Limits.** One auditor, one day, no interviews, no legal or tax professional, no access to the founder's personal
  accounts or bank. Market sizes and salaries come from public secondary sources. Estimates are marked as such.

## Labels

Every factual statement in the research files carries one of these labels. The deliverables keep them where the
distinction matters.

| Label | Meaning |
| --- | --- |
| **Verified** | Checked by the auditor against a file, a live response, a database count or a primary source, on the date given |
| **Reported** | Stated by a secondary source or by the company's own documents, not independently checked |
| **Estimate** | Calculated by the auditor; the formula and inputs are in the research file |
| **Opinion** | The auditor's judgement, built on the evidence cited beside it |

Some research files use short forms: `[V]` Verified, `[E]` Estimate, `[O]` Opinion, `[C]` company document,
`[D]` production data, `[P]` primary source, `[S]` secondary source.

## Scales

**Products** (B1, B2): 1 to 5 on technical quality, security and reliability, maintainability by one person, product
maturity, and complexity-to-value. 1 is absent or broken, 3 is adequate for a beta, 5 is industry grade. For
complexity-to-value a low score means much complexity for little delivered value.

**Research programmes** (B3): 1 to 5 on scientific rigour, evidence of results, feasibility at current resources and
strategic value. 1 is none, 3 is a plausible plan with partial evidence, 5 is reproduced results.

## Evidence log (headline numbers)

| Fact | Value | Label | Source |
| --- | --- | --- | --- |
| Repositories in the organisation | 14 | Verified | `gh repo list`; [AE §1.1](research/AE-strategy-benchmarks.md#11-repositories-and-activity-verified-measured-2026-12-13) |
| Repositories created 2026-12-08 to 2026-12-12 | 8 (10 since 2026-12-01) | Verified | same |
| Wasl commits since 2026-11-13 | 598, with 947,243 lines inserted | Verified | `git log` |
| Nour commits | 223, 175 by the agent | Verified | `git shortlog` |
| Sadim-internal commits | 107, 77 by the agent | Verified | `git shortlog` |
| Wasl accounts | 6 | Verified | production D1, 2026-12-13 |
| Wasl accounts active in 7 days | 5, owner accounts included | Verified | production D1 |
| Wasl messages in 7 days | 327 | Verified | production D1 |
| Guests, Plus waitlist, subscriptions | 0, 0, 0 | Verified | production D1 |
| Models answering Wasl users | `backup-gpt-oss-120b` only (Groq free tier) | Verified | `/api/models`, 2026-12-13 |
| Saqr Tech models in any product | 0 | Verified | [B1 §1](research/B1-wasl-engineering.md#1-executive-summary), [B3 §0](research/B3-research-programs.md#0-summary-of-findings) |
| Sadim 153.9.0.1b1 downloads | 18 asset downloads | Verified | GitHub release API |
| Stars on public repositories | 0 on every one | Verified | `gh repo view` |
| Revenue | EGP 0 | Verified | production D1, no Paymob account |
| Cost per Wasl message at list price | $0.00243 against the plan's $0.00107 | Estimate | [C §7](research/C-economics.md#7-unit-economics) |
| Data protection grace period | ended 31 October 2026 | Reported (law firm briefing) | [D §1](research/D-legal.md#1-summary) |
| TPU Research Cloud | applied 2026-05-24, never granted | Verified | [B3 §6](research/B3-research-programs.md#6-compute-reality-across-the-portfolio-estimate) |

## Open questions for the founder

These could not be answered from the evidence. Several recommendations depend on them.

1. **Commit identities.** Commits carry `iiGreenFOXYT`, `KarimSaqr` and `KarimYossry` besides the agent identity.
   Are all three the founder? If yes, consolidate them (signing, audit trail, CODEOWNERS). If not, the "one human"
   premise in this audit is wrong and the IP assignment must cover each person.
2. **Founder's age.** Egyptian law sets majority at 21. Below that, incorporating and managing a company alone needs
   a guardian or court permission ([D §3.4](research/D-legal.md#34-founder-capacity)).
3. **One Person Company or LLC.** The growth plan (decision 4) chose an OPC; the business feasibility document of
   2026-12-11 removed every one-person form in favour of an LLC with two partners. Which instruction stands, and is
   there a second partner?
4. **Domain budget.** One owned domain is the cheapest credibility fix in the audit, and the zero-budget rule forbids
   it. Will the founder allow one exception?
