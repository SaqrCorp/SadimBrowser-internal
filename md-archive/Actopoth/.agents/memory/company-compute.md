---
name: Company compute
description: Saqr Tech's jobs run on this computer, Google Colab and TPU Research Cloud, never Kaggle; TRC only after the billing guard; TRC is not available (applied 2026-05-24, no reply).
---
Rule: Actopoth never sends a Saqr Tech job (training, tokenizing, evaluation, any company work) to Kaggle. Company jobs
run on this computer, on Google Colab's free tier, or on TPU Research Cloud (TRC). A Colab step is a manual, interactive
notebook in one person's own Google account: Actopoth never stores a Google password, never shares an account, never
splits a job across accounts for more GPU time, and never drives a free runtime from outside the notebook. No VM, disk
or bucket is created in the TRC project until the billing guard exists and has been tested: a $1 budget scoped to the
project (a hard cap, owner 2026-12-09), alert emails to the owner, and a Pub/Sub function that turns billing off when
the budget is passed. Every TRC card checks that the budget and its Pub/Sub link are there, and lists deleting the VM.

Status (December 2026 audit): TRC is not available. The application was sent on 2026-05-24 and has had no reply. The
TRC target is blocked until a grant arrives, and free Colab is the only cloud compute. The billing guard above stays
the precondition if a grant arrives. Never write that TRC is accepted or granted.

Why: the owner decided on 2026-12-09. Kaggle's terms (https://www.kaggle.com/terms) say "You will only use the
Services for your own internal, personal, non-commercial use, and not on behalf of or for the benefit of any third
party". Colab's Additional Terms (last modified 2026-08-13) have no non-commercial clause but forbid sharing accounts
and reselling access, and its FAQ restricts free runtimes to interactive notebook use. TRC's TPUs are free; the VMs
and storage around them are not (TRC FAQ). Google budgets only alert, and Google says the billing-off function
"doesn't guarantee that you won't spend more than your budget" because cost data arrives late.

How to apply: keep Kaggle figures in `docs/RESEARCH.md` §4 as reference only. A person's own Kaggle or Colab notebook
for personal use through Wasl's beta stream is separate and stays personal. Keep the budget at $1, expect late cost data
to pass it slightly, and download checkpoints that matter, because turning billing off can delete the project's
resources. Closed work (CGS, Sidra, closed D-MoE) may run on TRC, if a grant arrives, with a public write-up of the research and no weights
or other closed artifacts released, and in private Colab notebooks (owner, 2026-12-09; `model-weights-boundary.md`).
Details: `docs/ARCHITECTURE.md` §21.9.
