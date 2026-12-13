# 9. Roadmap

Audit date: 13 December 2026. Labels and scales: [README](README.md#labels).

Every step below is Opinion. Dates are planning targets for the founder, never public promises (growth plan decision
17). A stage ends when its gate is met, not when its date passes.

## 9.1 Where the plan starts

| Measure on 2026-12-13 | Value | Label | Source |
| --- | --- | --- | --- |
| Weekly active Wasl accounts | 5, owner accounts included; the gate is 20 | Verified | [C §1](research/C-economics.md#1-key-findings-in-one-page) |
| Revenue | EGP 0; payments off | Verified | same |
| Legal person | None | Verified | [D §1](research/D-legal.md#1-summary) |
| Active repositories | 14, against three slots in growth plan decision 1 | Verified | [AE §1.2](research/AE-strategy-benchmarks.md#12-decisions-written-versus-decisions-acted-on-verified) |
| Free compute | One Colab account, about 520 to 1,040 T4-hours a year; TRC never granted | Estimate | [B3 §6](research/B3-research-programs.md#6-compute-reality-across-the-portfolio-estimate) |
| Next forced date | Firefox ESR 153.10 on 2027-01-08, if Sadim stays public | Verified | [B2 §4.3](research/B2-nour-sshield-sadim-icons.md#43-rebase-burden-and-the-two-days-after-mozilla-claim) |

## 9.2 Stages and gates

The growth plan's Stages A, B and C stay. Stage A is split into four steps so each has a checkable gate.

| Step | Target window | Work | Gate to leave |
| --- | --- | --- | --- |
| **A0. Reduce** | 14 Dec 2026 to 10 Jan 2027 | The first four weeks of 9.3: slots file, parked repositories read-only, Sadim decided, public claims corrected, branch protection, email verification on | `brand/SLOTS.md` lists at most three active items; agents can open pull requests only there; every claim in [02 §2.11](02-product-audit.md#211-public-claims-to-correct-now) fixed or removed |
| **A1. Register** | January to February 2027 | Entity decision ([10](10-founder-decision-brief.md)), GAFI incorporation, tax card, data protection licence application, IP assignment, domain and company email ([05 §5.2](05-legal-incorporation.md#52-checklist-before-registration-and-launch)) | Company exists with a tax card; licence application filed; assignment signed; letters of intent from business buyers at named prices (gate A4 in the company's own study) |
| **A2. First income** | Registration to month 3 | B2B integration contracts by bank transfer; Wasl Enterprise re-priced ([C §10](research/C-economics.md#10-recommended-revenue-sequence)) | Contracts covering the first registered year, about EGP 45,000 or 1.2 base contracts (Estimate, [C §8](research/C-economics.md#8-break-even)) |
| **A3. Plus** | Months 3 to 6 | Growth plan §10.5 steps: serving on terms that allow paid use, legal texts reviewed, Paymob merchant account in the company's name, Plus brief, waitlist, soft launch to 50 | 20 weekly Wasl users outside the owner's accounts, with day-7 and day-30 retention measured; cost per message near plan at the true exchange rate |
| **B** | 2028, per the growth plan | Wasl revenue covers serving; a Saqr Tech model answers inside Wasl with a published evaluation | Growth plan §11.1 |

A step that misses its window does not open the next one. If A3's gate is not met by the end of 2027 after a real
attempt, the slot is reviewed, as [AE §8](research/AE-strategy-benchmarks.md#8-recommendations-and-a-90-day-plan-opinion)
says: a different product may be the better candidate.

## 9.3 The first 90 days

From [AE §8](research/AE-strategy-benchmarks.md#8-recommendations-and-a-90-day-plan-opinion), with the engineering items
from [08 §8.8](08-engineering-standards.md#88-order-of-work). Week 1 starts on Monday 14 December 2026.

| Week | Dates | Action |
| --- | --- | --- |
| 1 | 14 to 20 Dec | One-page strategy (diagnosis, guiding policy, three actions). Publish `brand/SLOTS.md`; parked repositories read-only for agents. Add door type and the 14-day cooling rule to the decision log; re-open growth plan rows 22 to 24 under it |
| 1 | 14 to 20 Dec | Decide Sadim: park, or freeze at builds and security rebases. Remove "public beta" from the products page until a release engineer exists. Merge PR #54 either way, since b1 is public with Mozilla's name in it |
| 1 | 14 to 20 Dec | Branch protection with required checks; email verification and reset on in Wasl; company wording replaced with "operated by" the founder ([05 §5.2](05-legal-incorporation.md#52-checklist-before-registration-and-launch) item 2) |
| 2 | 21 to 27 Dec | Code tiers written into each active repository; weekly review cap; first written weekly review with the review queue as a metric |
| 2 | 21 to 27 Dec | Narrow Nour's brief to Wasl's Arabic news and Wikipedia search API; no consumer launch |
| 3 | 28 Dec to 3 Jan | Archive Zaki-Chat with a note. Park ZakiPipeline and D-MoE. Stop the Zaki alpha. Correct the TRC record in every repository |
| 4 | 4 to 10 Jan | Name a key backup or escrow procedure for every credential and signing key. Weekly off-Cloudflare backup with a tested restore. If Sadim stays public: ESR 153.10 security release by 2027-01-08 |
| 4 to 8 | 4 Jan to 7 Feb | All agent capacity on Wasl's growth study items (retention by sign-up week, `?ref=` links, waitlist) and on the TWLM v2 run (9.5). Incorporation work (A1) |
| 8 | 1 to 7 Feb | First quarterly-style review: weekly Wasl users against the 20-user gate, review queue, founder hours by item |
| 12 | 1 to 7 Mar | If Wasl has 20 weekly users and revenue design is cleared: write the brief for hire 1 and put the company-form question for an ESOP to a lawyer |

## 9.4 Revenue sequence

From [C §10](research/C-economics.md#10-recommended-revenue-sequence); detail in
[04 §4.7](04-business-economics.md#47-revenue-sequence-opinion).

| Order | When | Revenue | Precondition |
| --- | --- | --- | --- |
| 1 | Now to registration | None. Fix the exchange rate, the shadow meter and the token tables; collect letters of intent | None |
| 2 | Registration to month 3 | B2B integration contracts by bank transfer | Company, tax card, invoices |
| 3 | Months 2 to 4 | Wasl Enterprise, re-priced to what its ceiling carries | Same |
| 4 | Months 3 to 6 | Wasl Plus through Paymob wallets | Step A3 gate |
| 5 | Months 6 to 12 | Nour API, cleared sources only | Two human judges; feed licence review |
| 6 | Later | Spotlight and Nour sponsored results | Tens of thousands of weekly users |
| Not planned | Within 3 years | Sadim sponsored shortcut and search deals | |

Start IT (ITIDA and TIEC, EGP 480,000, no equity) is the most realistic outside money in 2027; whether it needs an
incorporated company first is unverified ([C §9](research/C-economics.md#9-funding-options-in-egypt)). Equity money
is excluded by the growth plan's no-equity decision.

## 9.5 Model and research line

From [B3 §10](research/B3-research-programs.md#10-recommendations-opinion). One active model line and one narrowed research
line fit about 300 to 600 T4-hours, 4 months to a year of free Colab (Estimate,
[B3 §6](research/B3-research-programs.md#6-compute-reality-across-the-portfolio-estimate)).

| Line | Next step | Kill or continue rule |
| --- | --- | --- |
| TWLM v2 | Port to one Colab T4; train twlm50 on 5.24B tokens; SFT; run Needle 3 and SmolLM2-135M fine-tune baselines on the same SFT build. Resolve the GPT-4o-derived Arabic data before any release | Kill the from-scratch line if it scores below Needle 2's 52.0% core exact or 35.8% Arabic tool name, or if a fine-tuned Apache model of similar size beats it on both ([B3 §1.9](research/B3-research-programs.md#19-the-experiment-that-validates-or-kills-it-opinion)) |
| CGS | Test-time memory question only, at 39M or below, against backbone-only and Gated DeltaNet baselines | Publish the result either way; no 124M race until a module shows positive evidence |
| Zaki | Paused. Run the v0.1 held-out measurement (a few hours). Product model later by adapting an Apache-2.0 base | Restart only in Stage B, with a fixed data offset |
| D-MoE | Paused | Inference-only routing analysis on an existing open MoE, if anything |

The growth plan targets TWLM weights in June 2027 (decision 8). That holds only if the Colab port and the kill gate
come first.

## 9.6 What stops

From [C §11](research/C-economics.md#11-projects-that-consume-resources-without-a-path-to-revenue) and
[02 §2.3](02-product-audit.md#23-recommended-state-per-item). The cost of each is founder time, the company's only
resource.

| Item | State | Revisit when |
| --- | --- | --- |
| Sadim | Parked, or frozen at builds and security rebases | A funding source or a browser release engineer exists |
| SShield | Folded into Sadim's state, or lists and code published only | Sadim reactivates |
| Nour | Narrowed to Wasl's search backend | Two human judges and a licence review are done |
| Actopoth, job runner included | Documents only | Wasl has 20 weekly users |
| ZakiPipeline, D-MoE | Parked | Stage B |
| Zaki-Chat | Archived | Never, unless relicensed |
| Saqr Icons | Maintenance | No change |

C and AE differ on CGS: C §11 says park it until Wasl earns, AE §4.3 keeps it as the research slot with documents and
CPU runs. This roadmap follows AE and B3 (narrowed, small runs), because the research slot is already recorded in
decision 1 and the narrowed line costs little compute. The founder decides in [10](10-founder-decision-brief.md).

## 9.7 Calendar to December 2027

Growth plan §11, with the corrections this audit found. Changed rows are marked.

| Month | Milestones |
| --- | --- |
| Dec 2026 | Changed: step A0 (9.3 weeks 1 to 3). Weekly written review starts |
| Jan 2027 | Changed: Sadim decision applied; register the company once the entity question is settled. TRC is not a January application: the form was sent on 2026-05-24 with no reply. Move Wasl serving to terms that allow paid use |
| Feb 2027 | Startup programme applications (they need a company). Plus legal texts reviewed. Paymob application. First quarterly-style review |
| Mar 2027 | Arabic evaluation v1. Changed: Plus soft launch only if step A3's gate is met; otherwise B2B contracts continue |
| Apr 2027 | Start IT application (quarterly intake). Startup ID. CGS memory-test report |
| May 2027 | Quarterly review: keep, park or kill each active item |
| Jun 2027 | TWLM model card, evaluation and Apache-2.0 weights, if the kill gate passed |
| Jul to Dec 2027 | As in the growth plan, gated by step A3 |

## 9.8 What would change this roadmap

From [AE §8](research/AE-strategy-benchmarks.md#8-recommendations-and-a-90-day-plan-opinion):

- A funding source dedicated to Sadim.
- A co-founder with browser release experience.
- Evidence that Sadim or Nour has outside users who came on their own.
- Wasl failing its gate after a real attempt, which would make a different product the better slot candidate.
