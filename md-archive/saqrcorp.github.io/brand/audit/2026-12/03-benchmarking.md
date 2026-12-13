# 3. Benchmarking against comparable companies

Audit date: 13 December 2026. Labels and scales: [README](README.md#labels).

Comparisons are with what each company did at Saqr Tech's stage, not at its peak. Figures come from public reporting
collected in [AE §2](research/AE-strategy-benchmarks.md#2-benchmarks-per-product-deliverable-1) and
[AE §3](research/AE-strategy-benchmarks.md#3-what-the-comparables-cost-to-run-summary-table); each is Reported unless
marked.

## 3.1 Per product: who did this before, and the lesson

| Saqr product | Comparables | Lesson for Saqr Tech | Label |
| --- | --- | --- | --- |
| Wasl | Kagi Assistant, Perplexity, Inflection, Humain and Jais | Assistants that lasted won with one visible quality for one group doing one job. Inflection had the money and the model and still folded into a larger company | Opinion on Reported cases |
| Nour | Neeva, Kagi, DuckDuckGo, Cuil, Brave Search, Ecosia | The scarce asset in search is the default setting, not the index. Neeva spent about $77.5M and shut. Nour's best use is as Wasl's search backend | Opinion on Reported cases |
| SShield | uBlock Origin, AdGuard, Brave Shields | The filter lists are the product and the liability: their licences and their upkeep decide what can ship | Opinion |
| Sadim | Tor Browser (about 8 people), Zen (about 12), Floorp, LibreWolf, Waterfox (1), Vivaldi (about 60), Brave, Arc, Mozilla | A Firefox fork with Sadim's patch count (88 patches, 269 replaced files) needs about 3 to 8 engineers to keep secure. Arc's sidebar feature that Sadim copies was used by 5.52% of Arc users (Spaces) | Reported and Estimate |
| Saqr Icons | Lucide, Feather | A small, well-licensed set can be kept by one person indefinitely | Opinion |
| TWLM Playground | Desktop model runners | A model runner without its own model is a commodity; ship it with TWLM weights or not at all | Opinion |
| Zaki-Chat | Its own GPL upstream | Archive | Opinion |
| Research programmes | Mistral, SILMA, Jais, ALLaM; the Chinchilla rule of about 20 tokens per parameter | Small labs that shipped adapted open weights first and trained from scratch later, with money | Opinion on Reported cases |
| Actopoth | Brooks's second-system effect | The second system designed before the first has users carries every idea deferred from the first | Opinion |

Source: [AE §2](research/AE-strategy-benchmarks.md#2-benchmarks-per-product-deliverable-1),
[AE §2.4](research/AE-strategy-benchmarks.md#24-sadim-firefox-esr-fork-browser).

## 3.2 What the comparables cost to run at the start

| Company | People | Money | Outcome | Label |
| --- | --- | --- | --- | --- |
| Kagi | Under 10 for years; about 40 by June 2025 | About $3M from the founder, about $2.5M from angels | Break-even since mid-2024, about 50,000 paying members | Team Verified, money Reported |
| DuckDuckGo | 1 person from 2008 to 2011 | First round in 2011 | Profitable since 2014 | Verified |
| Neeva | Former Google team | About $77.5M | Consumer search shut after about four years | Reported, shutdown Verified |
| Hugging Face | 30 in 2021, 220 in July 2024 | $15M Series A in 2019 with no revenue | Profitable at 220 people | Reported |
| Mistral | About 6 at seed (June 2023) | EUR 105M seed | | Reported |
| Perplexity | 4 founders in 2022, 52 in 2024 | Venture | | Reported |
| Inflection | About 70 | Venture | Team hired by Microsoft, about $650M licence fee | Reported |
| 37signals | About 60 (2024) | Profitable, no outside control | | Reported |
| AdGuard | 10 to 49 (databases disagree) | $1.3M to $5.4M estimated revenue | | Reported |
| Tor Browser, Zen, Waterfox | 8, 12 core, 1 | Grants and donations | Browser forks kept alive | Verified |
| **Saqr Tech** | **1 founder plus AI agents** | **$0** | **14 repositories, 6 Wasl users** | Verified, [01](01-institutional-audit.md) |

Source: [AE §3](research/AE-strategy-benchmarks.md#3-what-the-comparables-cost-to-run-summary-table).

**Reading (Opinion).** No comparable ran several product lines at once on one person and no money. The ones that grew
on little money (DuckDuckGo, 37signals) did one thing for years before adding a second.

## 3.3 How successful companies sequenced products

| Company | First product | Second product, and how it was paid for | Gap | Label |
| --- | --- | --- | --- | --- |
| Amazon | Books (1995) | AWS (2006), paid for by retail cash flow | About 11 years | Verified |
| Google | Search (1998), AdWords (2000) | Gmail (2004) | About 6 years | Verified |
| NVIDIA | RIVA 128, after NV1 failed | CUDA (2006), paid for by GeForce | About 8 years | Reported |
| Apple (1997) | Line cut to a 2 by 2 grid of four products | iMac first | | Reported |
| DuckDuckGo | Search (2008) | Browser apps years later | Years | Verified |
| Hugging Face | Transformers library | Hub, Spaces, paid tiers | About 2 years | Reported |
| Brave | Browser (2016) | Search (2021), by acquisition | About 5 years | Verified |
| 37signals | Basecamp (2004), then several more | Renamed itself Basecamp in 2014 and focused on one product; HEY in 2020 | 6 years of focus | Verified |
| Kagi (counterexample) | Orion browser and search in parallel | Orion took about six years to reach 1.0; break-even in 2024 | | Verified |

Source: [AE §4.1](research/AE-strategy-benchmarks.md#41-how-successful-companies-sequenced-products).

**Reading (Opinion).** One product finds paying users, then its cash pays for the second. Kagi did run several products
at once, and it took six years, about $5.5M and a paid team to reach break-even. That is the realistic price of the
shape Saqr Tech has chosen.

## 3.4 What happened to companies that ran many products at once

| Case | What happened | Label |
| --- | --- | --- |
| Mozilla | Firefox OS moved to a community tier in 2016 and ended; Pocket and Fakespot shut in 2025 to concentrate on Firefox | Verified |
| The Browser Company | Arc's features spread thin; Arc feature work stopped, team moved to Dia | Verified |
| Google | About 300 retired products by community count | Reported |
| Swvl (Cairo) | Expanded markets and products, then cut 32% of staff and 50% of the rest six months later (2022) | Verified |
| Neeva | Consumer search, a paid tier and AI features; consumer search shut | Verified |
| Inflection | Consumer chat plus enterprise ambitions; team left for Microsoft | Reported |

Source: [AE §4.2](research/AE-strategy-benchmarks.md#42-what-happened-to-companies-that-ran-many-products-at-once).

**Honest limit.** No population study comparing single-product and multi-product seed-stage startups was found. These
are cases. They are consistent, and they are still cases.

## 3.5 How companies decide what to stop

From [AE §7](research/AE-strategy-benchmarks.md#7-how-companies-decide-what-to-stop-deliverable-5):

| Company | Mechanism | Label |
| --- | --- | --- |
| Apple (1997) | One person draws the portfolio on one page (a 2 by 2 grid); everything outside it stops | Reported |
| Google X | Teams try to kill a project at the outset; killing early is rewarded | Reported |
| Google products | Announced end dates and export paths, sometimes refunds | Reported |
| Amazon | Type 1 and Type 2 decisions; Fire Phone written off ($170M charge) and its lessons moved to Echo | Verified |
| Basecamp | Six-week bets; unfinished work gets no automatic extension | Verified |
| Mozilla | A product moves to a community-maintained tier before it ends; Pocket and Fakespot shut to concentrate resources | Verified |
| The Browser Company | Stopped Arc features, kept security and Chromium upgrades; the CEO wrote the data showed it a year earlier | Verified |
| 37signals | Renamed to Basecamp to focus on one product (2014); stopped new Highrise sign-ups (2018) | Verified |
| Neeva, Swvl | Stopped when the money ran short | Verified |

What the good stoppers shared (Opinion): a stop rule written before the project started; a maintenance state between
active and dead; one page that names what continues; and the data in hand before the decision. For Saqr Tech the
scarce resource is not money but the founder's attention and review hours, and the same rule applies to it.

**Proposed rule for Saqr Tech (Opinion).** At the end of every two-week cycle, any item that is not in one of the three
slots in `brand/SLOTS.md`, or that missed its dated artifact, is parked automatically unless the founder writes a
reason. At each quarterly review an item parked twice is closed: repository archived, a one-paragraph post-mortem, the
name released. The rule is set out in [06](06-management-blueprint.md) and its first
application in [10](10-founder-decision-brief.md).
