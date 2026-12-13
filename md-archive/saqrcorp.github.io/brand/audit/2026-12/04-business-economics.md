# 4. Business and economics

Audit date: 13 December 2026. Labels and scales: [README](README.md#labels).

All money at the Central Bank of Egypt rate of EGP 54.2565 to USD 1 unless stated. Every figure here comes from
[C-economics](research/C-economics.md); the formulas are there.

## 4.1 Summary

| # | Finding | Label | Source |
| --- | --- | --- | --- |
| 1 | Nothing earns. Production Wasl: 6 accounts, 5 active in 7 days (owner included), 327 messages, 0 guests, 0 waitlist, 0 subscriptions, real model cost $0 | Verified | [C §3](research/C-economics.md#3-what-is-measured-today) |
| 2 | A message costs **$0.00243** at list price against the plan's **$0.00107** (about 2.3 times). Production input is 6,129 to 8,790 tokens a message against the plan's 4,475 to 5,000 | Estimate on Verified data | [C §2](research/C-economics.md#2-the-companys-economic-assumptions-checked) |
| 3 | The code uses USD 1 = EGP 50; the CBE rate is 54.2565, so every ceiling is about 8% too generous | Verified | same |
| 4 | Plus (EGP 199) nets EGP 189.34 = $3.49. Gross margin 14%, 69% or 91% in the conservative, base and optimistic cases; 1%, 64%, 89% once VAT-registered | Estimate | [C §7.3](research/C-economics.md#73-a-wasl-plus-subscriber-per-30-days) |
| 5 | The "about 950 full-model messages" Plus promise holds only about 400 at the measured mix | Estimate | [C §7.4](research/C-economics.md#74-the-about-950-full-model-messages-promise) |
| 6 | Enterprise (EGP 5,000) nets $89.20; its 40% ceiling of $35.68 carries about 1,170 API requests a day against 10,000 advertised (8.5 times over) | Estimate | [C §7.6](research/C-economics.md#76-an-api-customer) |
| 7 | At a 3.5% free-to-paid rate each payer carries 27.6 free users; above about 36 free messages per free user a month the payer's contribution turns negative | Estimate | [C §8](research/C-economics.md#8-break-even) |
| 8 | First money is B2B: one base Enterprise contract contributes EGP 3,188 a month, 24 times a Plus subscriber (EGP 130) | Estimate | [C §5](research/C-economics.md#5-revenue-model-fit-and-which-can-earn-first) |
| 9 | The shadow cost meter understates list-price cost about 4.3 times ($0.185 recorded against $0.794 re-priced), and the two token tables disagree by 43%. Every ceiling and margin view depends on them | Verified | [C §3](research/C-economics.md#3-what-is-measured-today) |

## 4.2 Assumptions that fail

From [C §2](research/C-economics.md#2-the-companys-economic-assumptions-checked). Assumptions that hold (Paymob fees,
VAT threshold, Groq prices, the Plus price below ChatGPT Go on the App Store, market size, minimum wage) are listed
there.

| Assumption | Where | Verdict |
| --- | --- | --- |
| USD 1 = EGP 50 | `economics.ts`, `BUSINESS_PLAN.md` | Stale by 8.5%. Set 54.26 and review monthly |
| A typical message costs $0.00107 | `economics.ts` `typicalMessageUsd` | Understated about 2.3 times |
| "Wasl serves Saqr Tech's own models, so there is no per-token margin paid to another company" | `MONETIZATION.md` | False. Remove the claim |
| "No ads" | `MONETIZATION.md` | Conflicts with Spotlight and the Sadim sponsored shortcut, both built |
| Free's ceiling of $0.47 includes $0.45 of free-tier value | `economics.ts` | Free-tier value is not money; after free tiers end, Free costs real dollars against $0 revenue |
| 10,000 monthly users cost about $1,100 and 4% conversion covers it | `FEASIBILITY_STUDY.md` | Counts sponsorship that does not exist and an old price. Redo |
| One Person Company in January 2027 | `GROWTH_PLAN.md` decision 4 | Conflicts with `BUSINESS_FEASIBILITY_2026-12.md` (LLC with two partners). See [05](05-legal-incorporation.md) |
| No outside equity in 2027 | `GROWTH_PLAN.md`, the no-equity decision | Conflicts with the feasibility study's Flat6Labs and pre-seed round |

**Inflation.** Urban inflation was 14.3% in November 2026. A fixed EGP 199 loses about 12.5% of its real value in a
year while model prices are set in dollars. (Reported and Estimate)

## 4.3 Market viability per product

From [C §4](research/C-economics.md#4-market-viability-per-product). No dollar market size is given: there is no
sourced share of Egyptians who pay for AI, so any such figure would be invented.

| Product | Strongest evidence | Verdict (Opinion) |
| --- | --- | --- |
| Wasl consumer | Grey-market resellers sell shared ChatGPT seats for EGP 250 to 350 a month through wallets, because many Egyptian cards are restricted for foreign currency. Counter: Google AI Plus is free for a year to Egyptian students who register by 2026-12-31 | Viable as a low-price local tier with wallet payment, only if cost per message is controlled and distribution is earned. Not yet evidenced |
| Wasl API and Enterprise | No sales; the same card friction applies to firms | Viable as a B2B wrapper sold with integration work; weak as a self-serve token reseller |
| Spotlight | 0 campaigns. At today's volume about $0.65 a week | Not a revenue line until tens of thousands of weekly users |
| Nour | Google holds 97.38% of search in Egypt | Viable as cost avoidance for Wasl and a small API later; not a consumer business at this scale |
| SShield | Ad blocking is common in Egypt (30%) | Not a standalone revenue product |
| Sadim | 18 beta downloads, 0 stars; Brave's ads came about 3 years after its browser | No revenue path inside 3 years |
| Saqr Icons | Comparable sets earn little | Keep as goodwill |
| Research | No product, no buyer | Value only through grants or lowering Wasl's cost per message; the cheapest commercial models already cost $0.0007 to $0.0009 a message |

## 4.4 Cost structure

From [C §6](research/C-economics.md#6-cost-structure-today-and-at-three-stages). Monthly, before variable model cost.

| Stage | What it contains | Monthly burn | Label |
| --- | --- | --- | --- |
| 0, today | Founder, free tiers | EGP 0 | Verified |
| First registered year | Company fees, accountant, auditor (planning figure in the growth plan) | EGP 45,000 a year, EGP 3,750 a month | Company figure |
| 1 | Registered, 2 to 3 hires | EGP 78,338 to 199,339 ($1,444 to $3,674) | Estimate |
| 2 | About 10 people | EGP 336,339 to 511,179 ($6,199 to $9,422) | Estimate |

## 4.5 Unit economics and break-even

From [C §7](research/C-economics.md#7-unit-economics) and [C §8](research/C-economics.md#8-break-even).

| Unit | Contribution a month (conservative / base / optimistic) | Label |
| --- | --- | --- |
| Plus subscriber | EGP 113.6 / 130.1 / 171.9 | Estimate |
| Enterprise contract | EGP 3,187.7 (base) | Estimate |

| Target | Plus subscribers, no free users | Plus with free users | Enterprise contracts | Source |
| --- | --- | --- | --- | --- |
| First registered year | 29 | 65 (about 1,860 monthly actives) | 1.2 | [C §8.3](research/C-economics.md#83-units-needed-estimate) |
| Stage 1, low | 602 | 1,365 (about 39,000 monthly actives) | 24.6 | same |

A Nour API alone would need about 722,000 calls a month at $2 per 1,000 to cover Stage 1 low. (Estimate)

## 4.6 Funding in Egypt

From [C §9](research/C-economics.md#9-funding-options-in-egypt). Every programme needs a registered company.

| Option | Terms | Fit | Label |
| --- | --- | --- | --- |
| ITIDA and TIEC Start IT | EGP 480,000, 0% equity | Best non-dilutive fit | Primary source |
| ITAC | Up to EGP 5M reimbursement, rounds | For research, after registration | Company figure |
| AUC Venture Lab, Falak | Programmes, terms vary | Possible | Reported |
| Flat6Labs Cairo | EGP 500,000 to 750,000 for 10% | Conflicts with the no-equity decision | Primary source |
| Angels | Unspecified | Conflicts with the no-equity decision | Opinion |
| Startup Charter, Law 6 of 2025 | Simplified turnover tax at 0.4% to 1.5% for small firms | Ask the accountant ([05](05-legal-incorporation.md)) | Reported |
| Cloud credits | Vendor programmes | Useful for compute; check terms | Reported |

Context: MENA venture funding fell 22% in the first half of 2026, and Egypt took about 2% of MENA AI funding.
(Reported)

## 4.7 Revenue sequence (Opinion)

From [C §10](research/C-economics.md#10-recommended-revenue-sequence):

1. **Before registration: no sales.** Correct `usdToEgp`, fix the shadow meter and the token tables, set
   `typicalMessageUsd` from measurement, keep preview models and notebooks out of the paid path, and collect letters
   of intent from business buyers at named prices. Cost $0.
2. **Registration to month 3: B2B integration contracts by bank transfer.** About 1.2 base contracts cover the first
   registered year.
3. **Months 2 to 4: Enterprise re-priced** to what its ceiling carries (about 1,000 requests a day at EGP 5,000), or
   per-token billing in EGP with a minimum.
4. **Months 3 to 6: Plus through Paymob wallets**, only after cost per message is back near plan and the promise is
   recomputed. Lead with wallet payment and no card. Hold Free near 36 messages a month.
5. **Months 6 to 12: Nour API**, after two human judges and the licence review, reselling only cleared sources.
6. **Later:** Spotlight and Nour sponsored results, only with tens of thousands of weekly users.
7. **Not in a 3-year plan:** the Sadim sponsored shortcut and search deals.

Review prices every quarter against inflation and the dollar rate.

## 4.8 Work with no path to revenue

From [C §11](research/C-economics.md#11-projects-that-consume-resources-without-a-path-to-revenue): Sidra and CGS,
D-MoE, Zaki and Zaki-Chat, Actopoth's job runner, and Sadim have no revenue path inside a year; TWLM earns only if it
lowers Wasl's cost. The cost is the founder's time, which is the company's only resource. The states proposed in
[02](02-product-audit.md#23-recommended-state-per-item) follow from this.

## 4.9 Internal conflicts to resolve

From [C §12](research/C-economics.md#12-internal-conflicts-to-resolve):

1. One Person Company against LLC with partners.
2. No outside equity against Flat6Labs and a pre-seed round.
3. "No ads" against Spotlight and the sponsored shortcut.
4. "Own models" against production on Groq, Workers AI and notebooks.
5. Plus "about 950 messages" against measured cost.
6. Enterprise's 10,000 requests a day against its ceiling.
7. `usdToEgp` 50 against 54.26.
8. The two token tables, and the shadow meter against list price.
9. The growth plan's park list (Sadim and Nour) against this week's Sadim beta and Nour deploy.
10. Feasibility study tables that count sponsorship that does not exist.

## 4.10 What to measure next ($0)

From [C §13](research/C-economics.md#13-what-to-measure-next-owner-0): cost per message by model and account weekly
from a corrected meter; weekly actives excluding admins with day-7 and day-30 retention; messages per free user
against the 36-message line; letters of intent by count, value and product; Nour searches a day from people; Sadim
downloads and update-file reads.
