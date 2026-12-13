---
name: company-compute
description: Company training runs on free Colab, never on Kaggle; Kaggle-trained weights stay internal; TPU Research Cloud is not available (applied 2026-05-24, no reply) and, if a grant arrives, runs only behind a billing hard cap.
---

**Rule.** Saqr Tech's models are not trained on Kaggle. Small jobs run on
Google Colab with one account; pretraining is planned on TPU Research Cloud
(owner decisions D6, D9 and D11, 2026-12-09, `docs/ROADMAP.md`). TRC is not
available: the application was sent on 2026-05-24 and has had no reply
(December 2026 audit). Free Colab is the only compute, and plans that rely on
TRC are blocked until a grant arrives.

**Why.** Kaggle's Terms of Use say "You will only use the Services for your
own internal, personal, non-commercial use, and not on behalf of or for the
benefit of any third party" (https://www.kaggle.com/terms, quoted by the
owner). Colab's Additional Terms
(https://research.google.com/colaboratory/tos_v6.html) have no such clause,
but forbid sharing account access, and the Colab FAQ
(https://research.google.com/colaboratory/faq.html) disallows using several
accounts to get around limits. TRC gives TPU time free, but host VMs and
storage are billed, and Google's native spend caps do not cover Compute
Engine, Cloud TPU or Cloud Storage
(https://cloud.google.com/billing/docs/how-to/budgets-spend-caps).

**How to apply.**
- Generate Colab notebooks, not Kaggle ones. Never suggest a second Colab
  account for more hours.
- The budget is $1 a month (D11, 2026-12-09). Stream data in from the Hub
  (inbound is free); keep shards out of Cloud Storage; push full optimizer
  state rarely, since outbound data is $0.12 per GiB
  (https://cloud.google.com/storage/pricing).
- Sidra and CGS may also use TRC (with a public write-up, no weights) and
  private Colab (D13), but in their own Google Cloud project, never Zaki's.
- Before any GCP VM, TPU or bucket: a budget with email alerts and a budget
  that disables billing through a function
  (https://cloud.google.com/billing/docs/how-to/disable-billing-with-notifications),
  tested once (`docs/ROADMAP.md`, v0.0). Disabling billing can delete
  resources, so every checkpoint is also pushed to the Hub.
- The alpha moves off Kaggle too (D12): start no new Kaggle session for it;
  it resumes on Colab from the Hub copy, and moves to TRC only if a grant
  arrives. Do not describe Kaggle numbers as our compute; label them
  reference.
- Kaggle-trained weights stay internal: the alpha's checkpoints, and any
  checkpoint resumed from them, are never released or sold (Kaggle's terms:
  internal, personal, non-commercial use).
- Never write that TRC is accepted or granted. Until a grant arrives, write
  that the application was sent on 2026-05-24 with no reply.
