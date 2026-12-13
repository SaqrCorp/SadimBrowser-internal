# Launching payments: the owner's checklist

The steps to start taking money through Paymob on the hosted service, in order, with what each costs. The code side
is in `docs/DEPLOYMENT.md` ("Plans and payments") and `docs/ARCHITECTURE.md` ("Plans, payments and business API
keys"); the numbers are in `docs/BUSINESS_PLAN.md`; the weekly checks are in `docs/OPERATING_MANUAL.md`. Items marked
**[CONFIRM]** could not be checked without Paymob test keys (audit of 2026-12-09) and must be tried in Paymob's test
mode before going live.

## 1. Decisions (owner, 2026-12-09)

| Decision | Decided | Where it lands |
| --- | --- | --- |
| Plus price | EGP 199: the lowest price whose ceiling covers the promise. Net EGP 189.34 a pass holds about 950 full-model messages over 30 days, above a typical user's 900 (30 a day); the plan page and `/pricing` promise that number, not a daily figure alone | `WASL_CONFIG.billing.plus.priceCents`, `billing.economics`; `docs/BUSINESS_PLAN.md` |
| Plan switches | The new plan starts now and the old days end (already the behaviour); the paid card warns first | `server/src/store/billing.ts` `completeCheckout`; `plan.switchEnds` |
| Payment methods at launch | Cards and mobile wallets. Fawry stays off (its kiosk integration id empty in `/admin`) until its later, pending payment is tested; the code stays | Integration ids in `/admin`, Payments |
| VAT | Not registered: pricing, the plan page and the terms say no VAT is added. Paymob's own fee still carries 14% VAT | Terms "Plans and payments", `pricing.currency`, `plan.noVat` |
| Models behind paid plans | Take the notebook models off the hosted service and move the Groq preview model out of first place; see section 8 | `WASL_CONFIG.models`, `routing` |
| "No advertising" on `/welcome` | Dropped: the card says no trackers or data sales, and that labelled sponsored cards may show without a paid plan | `apps/web/src/features/site/content/{en,ar}.ts` |
| Refund handling | Refund in Paymob's dashboard only (the pass now ends by itself); also add an admin tool to add or end days | Terms "Refunds"; a future `/admin` change |

## 2. Paymob account (free to open; Paymob takes a fee per payment)

Payments wait for registration: Saqr Tech registers as a company with partners first, once the proof gates are met
(`docs/research/BUSINESS_FEASIBILITY_2026-12.md`, sections 9 to 11). No individual account is opened.

1. Open a Paymob account (Egypt) in the company's name and finish KYC: commercial register, tax card, and the
   company bank account that receives payouts. **[CONFIRM]** with Paymob the full list of documents for a company and
   whether wallets and Fawry are offered.
2. Ask Paymob to turn on cards and mobile wallets (section 1). Each method has its own integration id, once in Test mode
   and once in Live mode; a key works only with integration ids of its own mode.
3. Fees: cards 2.75% + EGP 3, plus 14% VAT on the fee (`docs/BUSINESS_PLAN.md`). **[CONFIRM]** wallet and Fawry fees,
   which Paymob does not publish.

## 3. Secrets and setup (free)

1. `npx wrangler secret put PAYMOB_SECRET_KEY` and `npx wrangler secret put PAYMOB_HMAC_SECRET` from `server/`
   (test values first), then redeploy. Never paste them into `/admin`.
2. In `/admin`, Payments: paste the public key and the card and wallet integration ids, leave Fawry and kiosks
   empty, Save. In Paymob's merchant settings leave any tax or VAT number empty.
3. In Paymob's dashboard, for each integration, paste the two addresses `/admin`, Payments shows:
   - Transaction processed callback: `https://wasl.sqr.workers.dev/api/billing/paymob`
   - Transaction response callback: `https://wasl.sqr.workers.dev/?billing=done`

   Wasl sends both with every checkout, so this is a safety net. Paymob returns only card and wallet buyers to the
   response address; a Fawry buyer pays later and is never sent back.

## 4. Legal (a lawyer's review is the only cost)

1. Have the Terms, Privacy Policy and Acceptable Use reviewed (`docs/legal/README.md`): payment terms, the 14-day
   refund rule, fair use against the real ceilings (section 1), VAT wording.
2. In `/admin`, Legal pages: publish them. Payments refuse to switch on while they are closed (`missing: legal`),
   and stop selling if they are taken down again. The plan page then says "Paying means you accept the Terms of
   Service, including how refunds work".

## 5. Test mode run (free)

With test keys and test integration ids, switch "Accept payments" on and go through each line. The checkout price
cannot go below EGP 1 (`PaidPlanSchema`, 100 piastres); for a cheap live check later, set Plus to EGP 1 for a few
minutes and set it back.

| Check | Expect |
| --- | --- |
| Pay Plus with Paymob's test card | Back on `/account/plan`: "Payment confirmed. Plus is yours until …"; the usage limit is 750; a `plan_paid` log line |
| Pay with a card that is declined | "The payment did not go through, and your plan has not changed" |
| **[CONFIRM]** the return address | Paymob appends its response to `/?billing=done` with `&` or a second `?`; both are read. Check the address Paymob actually opens |
| Pay with a wallet | **[CONFIRM]** `billing_data.phone_number` is sent as `NA` (Paymob requires the field): check the wallet page asks for the real number |
| Fawry reference, then pay it (only before turning Fawry on later) | **[CONFIRM]** the callback's HMAC verifies with no card number (`source_data.pan` empty); the pass starts when it is paid |
| Paymob's receipt email | No VAT line, and the amount is the plan's price |
| **[CONFIRM]** the reference | The callback carries the checkout's reference as `order.merchant_order_id`; a `payment_not_applied` log line with `unknown` means it does not |
| Pay Plus again | The pass ends 30 days later than before |
| Refund the payment in Paymob's dashboard | The pass loses those 30 days, never ending before now; a `plan_reversed` log line |
| Buy Enterprise while on Plus | The Enterprise card warned that Plus ends now |

## 6. Go live (free)

1. Swap in the live secret key, HMAC secret, public key and live integration ids; redeploy.
2. Pay once with a real card, check the plan, refund it in Paymob's dashboard, check the pass ended.
3. Announce.

## 7. First week watch list

- Logs (`wrangler tail` or the Workers dashboard): `checkout_failed`, `payment_not_applied` (with Paymob's
  transaction and order ids: find the payment in Paymob and add the days by hand), `reversal_not_applied`,
  `bad_signature` bursts.
- `/admin`, Economics: margin per plan, accounts at `lean`, `brief` or `over`; the alerts.
- `/admin`, Contact us and the support inbox: buyers whose plan did not change.
- Paymob's dashboard: payouts reach the bank account.

## 8. Model terms: what a paid plan may run on

Checked 2026-12-09 against the models in `server/wasl.config.example.json`; check the live `WASL_CONFIG` against
the same list before switching payments on. Not legal advice: give this section to the lawyer with the legal pages.

| Model (config id) | Where it runs | Terms that apply | Paid plans may use it? |
| --- | --- | --- | --- |
| `zaki`, `twlm-50m` | Saqr Tech's own server and model | Ours | Yes |
| `backup-gpt-oss-120b` | Groq (production model) | Apache 2.0 and the gpt-oss usage policy [1][2]; Groq Services Agreement [3] | Yes |
| `backup-gpt-oss-20b` | Workers AI `@cf/openai/gpt-oss-20b` | Apache 2.0 and the gpt-oss usage policy [1][2]; Cloudflare's terms, which leave each model's own licence in force [4] | Yes |
| `backup-llama-4-scout` (image and link reader) | Workers AI `@cf/meta/llama-4-scout-17b-16e-instruct` | Llama 4 Community License [5] and Acceptable Use Policy [6] | Yes, once "Built with Llama" is shown (below) |
| `backup-qwen3.8-27b` (first image reader) | Groq, **preview** | Apache 2.0 [7]; Groq: "Preview models are intended for evaluation purposes only and should not be used in production environments as they may be discontinued at short notice" [8] | Not as a model a paid feature depends on |
| `beta-qwen2.5-14b`, `beta-qwen2.5-7b` (`routing.small`), `beta-qwen3-30b-a3b` | Kaggle or Colab notebooks | Weights Apache 2.0 [9][10]; the hosts forbid it (below) | **No**, and not for free users either |
| `dev-qwen2.5-0.5b` | Ollama on a developer's machine | Apache 2.0 | Not on the hosted service |

**Groq and the API.** Groq grants the right "to integrate the Cloud Services and AI Model Services into your
Customer Application and to make [them] available to End Users through your Customer Applications" (§3.1), and
forbids reselling "access to its Account" (§3.2) or to "sell, resell, sublicense, transfer, or distribute any of the
Cloud Services except as expressly approved by Groq" (§6.3(c)) [3]. Wasl in the browser is a Customer Application:
Wasl's prompt, tools and routing sit between the user and Groq. `/api/v1` is closer to the line, so it stays the
same: it lists only Wasl's own models and `auto` (`publicModels` leaves out `role: "fallback"`), and a Groq model
reaches an API caller only as Wasl's fallback. Before listing a Groq model by name on `/api/v1`, ask Groq in writing.
Groq's agreement also makes us responsible for end users' compliance with its Acceptable Use Policy and for apps
"likely to be accessed by individuals under the age of majority" (§6.3), which covers kids accounts.

**Llama 4 Scout.** Commercial use is allowed below 700 million monthly active users [5]. Whoever makes available "a
product or service (including another AI model) that contains" Llama Materials must "prominently display 'Built
with Llama' on a related website, user interface, blogpost, about page, or product documentation" (§1.b.i) [5].
Calling it through Workers AI arguably does not "contain" it, but the line costs nothing: add "Built with Llama" to
Settings, About and the Help center's model article. The EU restriction on Llama 4's multimodal models binds a
licensee based in the EU and "does not apply to end users of a product or service that incorporates" them [6], so
neither Saqr Tech (Cairo) nor EU users are affected. Never train TWLM or Zaki on Llama outputs without putting
"Llama" at the start of the model's name (§1.b.i) [5].

**The notebooks.** Kaggle: "You will only use the Services for your own internal, personal, non-commercial use, and
not on behalf of or for the benefit of any third party" [11], and its Acceptable Use Policy names "server farming"
[12]. Colab disallows, on all managed runtimes, paid or free, "file hosting, media serving, or other web service
offerings not related to interactive compute with Colab" [13]. Serving Wasl's users from either breaks those terms
whether or not they pay; selling a plan that reaches them makes it plainly commercial.

Closed options for the blocked models:

| Model | A (recommended now) | B | C |
| --- | --- | --- | --- |
| Notebook models | Remove the notebook endpoints from the hosted `WASL_CONFIG` before payments go on; `routing.small` and the beta picks move to Groq or Workers AI production models | Serve the same Qwen weights from a paid host (a Workers AI Qwen model if the catalogue has one, or a rented GPU), costed in `docs/BUSINESS_PLAN.md` | Keep a notebook for the owner's own tests only, never in the hosted config |
| `backup-qwen3.8-27b` | Swap `routing.imageReader` to `["backup-llama-4-scout", "backup-qwen3.8-27b"]`, so the preview model is only the second try | Replace it with a Groq production vision model when Groq lists one | Remove it; Llama 4 Scout reads images alone |
| Llama 4 Scout | Add "Built with Llama" (Settings, About; Help) | Replace it with a non-Llama vision model on Workers AI | None needed beyond A |

Not covered here: the voice providers (Groq Orpheus and Whisper, Workers AI Aura-2 and Whisper, Gemini TTS) and the
search and live-data sources (`docs/DEPLOYMENT.md`, "Voice" and "Live data sources"). Check their commercial terms
the same way before paid plans advertise voice.

Sources (read 2026-12-09):

1. gpt-oss licence: https://huggingface.co/openai/gpt-oss-120b/blob/main/LICENSE
2. gpt-oss usage policy: https://github.com/openai/gpt-oss/blob/main/USAGE_POLICY and
   https://help.openai.com/en/articles/11870455-openai-open-weight-models-gpt-oss
3. Groq Services Agreement: https://console.groq.com/docs/legal/services-agreement
4. Your Data and Workers AI: https://developers.cloudflare.com/workers-ai/platform/data-usage/
5. Llama 4 Community License: https://github.com/meta-llama/llama-models/blob/main/models/llama4/LICENSE
6. Llama 4 Acceptable Use Policy: https://www.llama.com/llama4/use-policy/
7. Qwen3.8-27B licence: https://huggingface.co/Qwen/Qwen3.8-27B/blob/main/LICENSE
8. Groq supported models (preview note): https://console.groq.com/docs/models
9. Qwen2.5-14B-Instruct licence: https://huggingface.co/Qwen/Qwen2.5-14B-Instruct/blob/main/LICENSE
10. Qwen3-30B-A3B licence: https://huggingface.co/Qwen/Qwen3-30B-A3B/blob/main/LICENSE
11. Kaggle Terms of Use: https://www.kaggle.com/terms
12. Kaggle Acceptable Use Policy: https://www.kaggle.com/aup
13. Colab FAQ, "Which activities are restricted in Colab?": https://research.google.com/colaboratory/faq.html

## Not built yet (known gaps)

- No receipts, payment history, payment emails or expiry reminders.
- No admin tool to add, end or extend a pass; do it in `subscriptions` by hand.
- A partial refund takes the whole 30 days back.
- Deleting an account deletes its checkouts and subscription, so revenue reports undercount it.
- The callback does not compare `integration_id` with the configured ids (`docs/SECURITY.md`).
- `adFree` and the usage limit refresh on the next page load after a payment, not at once.
