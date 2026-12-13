---
name: compute-colab-and-trc
description: Company training runs use Colab and TPU Research Cloud, never Kaggle; TRC is not available (applied 2026-05-24, no reply), so free Colab is the only compute; nothing is created on the TRC Google Cloud project before a $1 hard spending cap and billing alert exist; closed (Sidra, CGS) work is allowed on TRC, if a grant arrives, with a public write-up, and on private Colab.
---

**Status (2026-12-09, `docs/ROADMAP.md` section 1; confirmed by the December
2026 audit).** TRC is not available and was never granted: the application
(its interest form) was sent on 2026-05-24 and has had no reply. Free Colab is
the only compute, and plans that rely on TRC (E0b, the long runs) are blocked
until a grant arrives. The TRC rules below stay in force for if a grant
arrives. Never write that TRC is accepted or granted.

**Rule.** Owner decisions, 2026-12-09:

- Saqr Tech's training runs, D-MoE included, do not run on Kaggle. They run on
  Google Colab and on TPU Research Cloud (TRC). Kaggle numbers in `docs/` are
  reference only.
- On Colab: one account per person, never shared, never used to sell or rent
  access, and no extra accounts to get around limits.
- On TRC: no VM, TPU, bucket or other resource is created on the Google Cloud
  project until step S0 in `docs/ROADMAP.md` is done: a hard spending cap of
  $1 (a spend cap budget, or a budget that disables billing automatically)
  plus budget alert emails to the owner.
- Closed work (a model built on Sidra or CGS) is allowed on TRC, with a public
  write-up and no weights released, and on Colab in private notebooks. It
  follows the same S0 guard.

**Why.** Kaggle's Terms of Use limit it to "your own internal, personal,
non-commercial use, and not on behalf of or for the benefit of any third
party" (https://www.kaggle.com/terms, read by the owner on 2026-12-09).
Training a company's models is company use. Colab's Additional Terms
(https://research.google.com/colaboratory/tos_v6.html, last modified
2026-08-13) have no non-commercial clause but forbid account sharing and
reselling access, and the Colab FAQ disallows using several accounts to work
around limits. TRC TPUs are free, but the VMs and storage that drive them are
billed (https://sites.research.google/trc/faq/), and the budget is $0. An
alerts-only budget does not stop spending
(https://cloud.google.com/billing/docs/how-to/budgets).

**How to apply.**

- Do not add Kaggle notebooks, Kaggle datasets as a run's storage, or Kaggle
  hours to a plan. Do not reintroduce Kaggle as a fallback without the owner.
- Write every training loop to resume after a Colab session ends without
  warning, and upload checkpoints to a private Hugging Face repository
  (every 30 minutes in E0, every 60 minutes for long runs), never to the
  founder's computer or Google Drive (founder decision 21,
  `storage-private-hf-only.md`).
- Before any TRC command that creates a resource, check that S0 is recorded as
  done in `docs/ROADMAP.md`. If it is not, stop.
- Keep every checkpoint in a private Hugging Face repository too: disabling
  billing can delete Cloud Storage data.
- With a $1 cap, keep billed VM and storage use near zero and stream data
  instead of storing it in a bucket where possible.
- Never share a closed-work Colab notebook publicly.
