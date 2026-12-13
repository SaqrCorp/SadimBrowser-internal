# Wasl business plan: no loss per user

Status: December 2026. Written with the code that enforces it (`packages/core/src/economics.ts`,
`server/src/store/economy.ts`, `/admin`, Economics). `docs/MONETIZATION.md` keeps the plan list and the payment
providers; this file is the arithmetic behind them and the rules the gateway holds every account to. Figures marked
**[S]** come from a secondary source and **[CONFIRM]** needs checking before it is relied on; the rest were read
on the provider's own page on 7 December 2026 (sources at the end).

## The rule

**No account may cost more than its plan brings in, at list price.** Not on average: per account, every 30 days.
The gateway measures what each account's model calls would cost if every free tier ended today (the shadow cost),
compares it with what the account's plan can carry (its ceiling), and economises before it ever loses money:
lighter models from 70% of the ceiling, shorter answers from 90%, a pause at 100% with the day it ends. The app
says so each time; nothing is degraded silently.

Why per account and at list price:

- The AI labs show what the average hides. OpenAI lost about $5bn on $3.7bn of revenue in 2024 and reported a
  $20.9bn operating loss on $13.1bn in 2025; about $3.9bn of its 2025 inference served people who pay nothing
  **[S]**. Anthropic's first-half 2026 net loss was $80.7bn, most of it non-cash **[S]**. A small company cannot
  carry a heavy user on the hope that light users pay for them.
- Today most of Wasl's calls cost nothing (Groq's free plan, Workers AI's 10,000 free neurons a day, Kaggle
  notebooks), but none of those is promised: Groq raised gpt-oss-120b from $0.15 to $0.33 per million input tokens
  around 1 December 2026 **[S]**, and Kaggle's and Colab's terms do not allow serving a public product (see Risks).
  A price set against $0 breaks the day a free tier does.

## What a message costs

Measured on the example config's backup, gpt-oss-120b on Groq at $0.33 in, $0.165 cached, $0.71 out per million
tokens, with the input sizes of `docs/HARNESS.md` ("Measured") and a 600-token answer. Small model: Qwen2.5 7B at
DeepInfra's $0.04 in, $0.10 out **[S]**.

| Message | Large model | With prefix cache | Small model |
| --- | --- | --- | --- |
| Short Arabic message (4,475 tokens in) | $0.0019 | $0.0019 | $0.00024 |
| Long chat, cut to Groq's minute (4,950) | $0.0021 | $0.0021 | $0.00026 |
| Web search, 2 calls (9,673) | $0.0036 | $0.0032 | $0.00045 |
| Five tools, 5 calls (26,827) | $0.0093 | $0.0078 | $0.0011 |

The small model costs about an eighth of the large one. Of 20 representative messages (10 Arabic, 10 English:
thanks, greetings, "make it shorter", a definition, a study plan, the weather, a code fix, a link to read), 10 are
light turns that Auto now sends to the small model (`router/costRoute.ts`, `lightTurn`); the other 10 keep the
large model. The test is deliberately narrow: a wrong "light" costs answer quality, a wrong "heavy" only money.

## What each plan brings in

A plan is a 30-day pass paid through Paymob (`docs/MONETIZATION.md`). From each payment:

- **VAT:** Saqr Tech is not VAT-registered (owner, 2026-12-09), so the prices carry no VAT and every screen says
  so (`vatRate: 0`). Registration is required from EGP 500,000 of sales a year [CONFIRM with an accountant]; from
  then the prices carry 14% VAT (`vatRate: 0.14`) and Plus needs EGP 219 to keep its promise (below).
- **Paymob:** 2.75% + EGP 3 per card payment, plus 14% VAT on the fee, which Paymob charges either way
  (`paymob`, `PAYMOB_FEE_VAT`). Wallet fees are not published **[CONFIRM with Paymob]**; Fawry is not offered at
  launch.
- **Exchange rate:** EGP 50 to the dollar (`usdToEgp`) [CONFIRM monthly].
- **Target margin:** 60% of net revenue is kept for everything that is not model calls: hosting, email, staff,
  tax on profit (22.5%, or 0.4% to 1.5% of turnover under Law 6 of 2025 for small enterprises).

| Plan | Price | Net per payment | Net in USD | Ceiling per 30 days | Large-model messages | Small-model messages | Promised with the full models |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Free | 0 | 0 | 0 | $0.47 | about 245 | about 1,950 | about 300 |
| Plus | EGP 199 | EGP 189.34 | $3.79 | $1.51 | about 795 | about 6,300 | about 950 |
| Enterprise | EGP 5,000 | EGP 4,839.83 | $96.80 | $38.72 | about 20,400 | about 161,000 | about 25,300 |

The last column is what the plans promise (`fullMessages` in `economics.ts`, shown on `/pricing` and the plan page):
the typical messages (`typicalMessageUsd`, $0.00107: half light turns on the small model, half on the large one)
that fit under the `lean` share (70%) of the ceiling, rounded down to 50. It moves with the price and the config.

Free's ceiling is what sponsorship and the free tiers carry: Spotlight's expected $0.05 a month per free account
(30 cards at a $1 to $2 CPM, Egypt's Meta range **[S]**), held to the same margin, plus $0.45 of free-tier use
(`free.sponsorUsd`, `free.freeTierUsd`). The Economics view measures both; change them when the measurement says so.

**Why Plus is EGP 199 (owner, 2026-12-09).** Plus used to promise "750 messages a day" at EGP 149, which its
ceiling could never hold (750 a day is 22,500 a month; the ceiling held about 515 large-model messages). The owner
chose to raise Plus within EGP 199 to 249 and to make the promise match the ceiling. The promise to cover is the
typical Plus user above, up to 30 messages a day (900 in 30 days), all with the full models:

| Price, not VAT-registered | Ceiling | Full-model messages (70% of it at $0.00107) |
| --- | --- | --- |
| EGP 149 | $1.13 | 737: short of 900 |
| EGP 199 | $1.51 | 991: covers 900, promised as about 950 |
| EGP 249 | $1.90 | 1,244 |

EGP 199 is the lowest price in the range that covers it: (199 - 9.66 Paymob) / 50 = $3.79 net, times 0.4 = $1.51,
times 0.7 = $1.06, / $0.00107 = 991. The plans now say "About 950 messages every 30 days with the full models" and
"Up to 750 messages a day" (the daily cap), with what happens past them. Once VAT-registered, EGP 199 nets EGP
164.90 and holds 863, so raise Plus to EGP 219 (952) or accept the smaller promise, which the plans then show by
themselves.

**What Plus first brings (owner, 2026-12-09): more messages a day and larger files.** Both live in `WASL_CONFIG.billing`
(`plus.messagesPerDay`, `plus.files`, `freeFiles`) and reach the plan cards and the waitlist card from there:

| | Free | Plus |
| --- | --- | --- |
| Messages a day (the daily cap) | 150 (`accounts.limits.messagesPerDay`) | 750 |
| Messages every 30 days with the full models (the promise) | about 300 | about 950 |
| PDF and Office file, read on the device | 32 MB | 64 MB |
| Text in one file | 500,000 characters | 2,000,000 characters |
| Files on one message (images stay at 8) | 24 | 40 |

The daily cap is a burst limit, not the cost: no daily cap above 33 fits inside Plus's ceiling if used every day
(991 messages / 30 days), and Free's 150 already exceeds Free's. The 30-day ceiling holds the cost, through the
economy levels: lighter models past 70% of it, shorter answers past 90%, a pause at 100%, each told to the user
(`economyOf`). So 750 stays the owner's cap of 2026-12-09, five times Free's, and the promise stays about 950 at
EGP 199: 950 x $0.00107 = $1.02, under the `lean` share of the $1.51 ceiling ($1.06). Larger files do not raise
what one message costs: a turn stays under 200,000 characters (`CHAT_LIMITS.turnChars`), whole files share 12,000
(`ATTACHMENT_LIMITS.inlineTotal`), and a longer file goes as a 1,500-character excerpt (40 of them are 60,000
characters) that the model reads further only through `open_file`, which the same ceiling meters. The 64 MB and
2,000,000-character limits are set by the browser's memory while it reads a file, not by cost.

Enterprise has room to spare: its ceiling is about 18,000 large-model messages against an allowance of 3,000 app
messages a day plus API requests, which are charged the same ceiling (`/api/v1`, 429 `insufficient_quota`).

## Efficiency, built

| Lever | Where | Effect |
| --- | --- | --- |
| Light turns to the small model | `router/costRoute.ts` `lightTurn`, `routing.small` | About half of messages at an eighth of the cost |
| Economy levels | `economics.ts` `economyOf`, `server/src/store/economy.ts` | `lean`: small model and cheapest backups first; `brief`: 700-token answers, 6,000-token calls, 16,000 per message; `over`: 429 `limit: "cost"` |
| Prefix caching priced | `ModelPriceSchema.cachedInput`, `usage.cachedTokens` | The 2,300-token stable prompt at half price on Groq after the first call |
| Fewer tool schemas, prompt order, input caps | `docs/HARNESS.md` | 10% to 30% fewer input tokens per message |
| Shadow cost per account and plan | `model_costs.shadow_micros`, `plan` (migration 25) | Every price decision can be checked against what accounts really cost |

Not built, on purpose: a response cache. Every answer carries the user's clock, personalization and memories, so
two identical questions rarely have identical prompts, and a shared cache of answers would risk one user's context
reaching another. Prefix caching gets most of the saving without that risk.

## Owning GPUs

Rental per GPU-hour, on demand: RunPod L4 $0.69, A100 80 GB $2.09, H100 PCIe $2.89; Vast.ai single verified GPU
median L4 $0.82, A100 SXM $1.10, H100 SXM $2.34; Lambda H100 PCIe $3.79. Purchase **[S]**: L4 $2,000 to $3,500,
A100 80 GB used $7,000 to $9,500, H100 about $29,400 new.

One L4 running Qwen2.5 7B serves the small model for one month at about $500 (RunPod, always on). At the small
model's list price that buys about 2 million short messages; renting only makes sense above that volume, or for
data residency (Enterprise's "data kept in Egypt"). Until then, list-price APIs are cheaper and nothing is paid
when nobody chats. Revisit when the Economics view shows the small model's shadow cost above $400 a month.

## Market

Egypt has 119 million people and 98.2 million internet users (82.7%), with 121 million mobile connections
(DataReportal 2026). Standard Arabic has about 335 million speakers and Egyptian Arabic about 118 million
**[S]**. The minimum private-sector wage is EGP 7,000 a month, EGP 8,500 from January 2027 **[S]**: Plus at EGP 199
is about 2.8% of it, ChatGPT Go at EGP 249.99 **[S]** about 3.5%. Regional free competitors (Jais, HUMAIN Chat,
Falcon) have no paid consumer plan **[S]**, so Wasl's paid plans sell limits and features, not access.

## Risks

| Risk | What happens | What the code does | Owner's action |
| --- | --- | --- | --- |
| A free tier ends or reprices | Real cost jumps to shadow cost | Ceilings already use shadow cost, so no plan starts losing | Update `price` in `WASL_CONFIG`; the Economics view re-prices the period |
| Kaggle or Colab terms | Kaggle allows only "internal, personal, non-commercial use" **[S]**; Colab's FAQ disallows "web service offerings" and its terms forbid providing access to third parties | Notebook models are priced at list (`freeTier: true`), so ending them changes no ceiling | Move the beta models to rented or owned GPUs before launch, or keep them for the owner's testing only [CONFIRM with a lawyer] |
| Groq preview models | qwen3.8-27b is a preview: "not to be used in production" | It is a backup and the image reader | Replace it with a production model before launch |
| The pound falls | Revenue in dollars falls | `usdToEgp` lowers every ceiling at once | Update it monthly; reprice when the Economics view shows margins under target |
| Heavy accounts | One account burns a backup's day | `backupShare`, the shared daily budgets, now the 30-day ceiling | None |
| Unpriced models | Their calls count as $0 | Alert `unpriced_models` in /admin, Economics | Give every model a `price`, including our own servers (GPU-hour / tokens per hour) |

## Sources

| Fact | Source |
| --- | --- |
| Paymob 2.75% + EGP 3, weekly payouts | https://web.archive.org/web/20261102141631/https://paymob.com/en/pricing |
| VAT on Paymob's fees paid by the merchant | https://www.paymob.com/support/Terms |
| Egypt VAT 14%, corporate tax 22.5% | https://taxsummaries.pwc.com/egypt/corporate/other-taxes |
| VAT registration at EGP 500,000 | https://www.eta.gov.eg/sites/default/files/2024-02/VAT-Executive-Regulations-English.pdf |
| Law 6 of 2025, small enterprises | https://www.ey.com/en_gl/technical/tax-alerts/egypt-introduces-tax-incentives-and-benefits-for-small-enterprises |
| Groq prices, free tier, cached input at half | https://console.groq.com/docs/models, https://console.groq.com/docs/rate-limits, https://console.groq.com/docs/prompt-caching |
| Groq price rise [S] | https://pricingsaas.com/news/article/groq-raised-gpt-oss-120b-and-20b-token-prices |
| Workers AI $0.011 per 1,000 neurons, 10,000 free a day | https://developers.cloudflare.com/workers-ai/platform/pricing/ |
| DeepInfra Qwen3 30B-A3B; Qwen2.5 7B [S] | https://deepinfra.com/Qwen/Qwen3-30B-A3B, https://futureagi.com/llm-cost-calculator/deepinfra/qwen-qwen2-5-7b-instruct/ |
| GPU rental | https://www.runpod.io/pricing, https://console.vast.ai/api/v0/bundles/, https://lambda.ai/pricing |
| Kaggle terms [S], Colab FAQ and terms | https://www.kaggle.com/terms, https://research.google.com/colaboratory/faq.html, https://research.google.com/colaboratory/tos_v6.html |
| Groq services agreement | https://console.groq.com/docs/legal/services-agreement |
| OpenAI 2024 and 2025 | https://www.cnbc.com/2024/09/27/openai-sees-5-billion-loss-this-year-on-3point7-billion-in-revenue.html, https://arstechnica.com/ai/2026/06/leaked-financial-docs-show-openai-is-losing-billions-of-dollars-a-year/ |
| Free users' share of inference [S] | https://safeguard.sh/resources/blog/openai-gross-margin-and-inference-spend-what-has-been-reported |
| Anthropic S-1 [S] | https://leverageshares.com/us/insights/anthropic-s-1-filing/ |
| ChatGPT Go and Google AI Plus in Egypt [S] | https://aipriceatlas.com/en/regions/eg |
| Egypt digital | https://datareportal.com/reports/digital-2026-egypt |
| Wages [S] | https://english.ahram.org.eg/UI/Front/Inner.aspx?NewsContentID=582552 |
| Meta CPM in Egypt [S] | https://adculator.com/benchmarks/facebook-cpm-by-country/ |
