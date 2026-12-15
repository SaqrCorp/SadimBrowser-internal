---
name: Where company training runs, and which eval sets stay internal
description: Company training runs on Google Colab (TPU Research Cloud only if a grant arrives; not available: applied 2026-05-24, no reply); CGS research may also run on Kaggle, research only and private, with no weights or checkpoints published (decision 30, 2026-12-15); this overrides CGS_CONTEXT.md §10. TRC spend is capped before anything is created; CC BY-NC eval sets stay out of public reports.
---

**Rule.**
- TRC is not available and was never granted: the application (its interest
  form) was sent on 2026-05-24 and has had no reply (`docs/ROADMAP.md` §1.1;
  December 2026 audit). Every TRC rule below applies only if a grant arrives;
  plans that rely on TRC are blocked until then, and free Colab is the only
  training compute. Never write that TRC is accepted or granted.
- Company training runs on Google Colab, and on TPU Research Cloud (TRC) only if
  a placement comes. The
  CPU validation ladder runs in CI on Blacksmith runners or on a Colab CPU
  runtime, never on the owner's computer, and artifacts go only to private
  Hugging Face repositories (decision 24; see `storage-private-hf.md`).
- CGS research may run on Kaggle (owner, 2026-12-15; decision 30, which
  supersedes decision 4 for CGS research). Research only: the output is papers
  and reports. Every Kaggle notebook, dataset and output stays private; weights
  and checkpoints are never published and never written to `/kaggle/working`
  (they go to private Hugging Face repositories). TWLM and Zaki train on Colab,
  one account only, never Kaggle.
- `CGS_CONTEXT.md` §10 names Kaggle 2×T4 as primary and Lightning AI as
  secondary. That line is superseded: the owner replaced both on 2026-12-09,
  and on 2026-12-15 allowed Kaggle again for CGS research only (decision 30).
  Lightning AI is dropped. This is a resolved decision, not an open conflict.
- Closed Sidra and CGS work may run on private Colab, and on TRC, if a grant
  arrives, with a public write-up and no weights released (owner, 2026-12-09; decision 12 in
  `docs/ROADMAP.md` §11.1). The earlier hold is lifted.
- Before any VM, TPU or storage is created in the Google Cloud project that
  receives TRC quota, that project has a billing alert and a hard spending cap
  of $1 (decision 15; step S0, the billing guard, in `docs/ROADMAP.md` §1.5). No TRC run starts without the recorded
  cap.
- On Colab: each researcher uses their own account; no shared accounts and no
  giving access to anyone else. Runs checkpoint to a private Hugging Face
  repository and resume,
  because sessions end at 12 hours or earlier.
- ArabicMMLU and MadinahQA (CC BY-NC 4.0) are run internally only. Their scores
  appear in no public report, paper, slide or web page until a legal reading
  says otherwise.

**Why.** Owner decisions, 2026-12-09 and 2026-12-15 (decision 30). Kaggle's Terms of Use
(https://www.kaggle.com/terms) allow "your own internal, personal, non-commercial
use, and not on behalf of or for the benefit of any third party"; training a
company's models is company use. Decision 30 accepts that risk for research
only: a Kaggle run produces papers and reports, everything on Kaggle stays
private, and nothing trained there is published or becomes a product. Colab's Additional Terms
(https://research.google.com/colaboratory/tos_v6.html, last modified 2026-08-13)
have no non-commercial clause; they forbid sharing accounts and reselling access.
TRC TPUs are free but the Google Cloud VMs and storage they need are billed, and
Google's alerts-only budgets do not stop spending by themselves.

**How to apply.**
- A notebook, script or doc that points product training (TWLM, Zaki, a
  release) at Kaggle, or anything at Lightning AI, is wrong; move it to Colab or
  TRC (TRC only after S0). CGS research notebooks on Kaggle are fine when private
  and when they write checkpoints only to private Hugging Face repositories.
- Never make a Kaggle notebook, dataset or output public. Storing checkpoints in
  private Kaggle datasets is not decided (`docs/ROADMAP.md` §11.3 item g).
- Time estimates in `CGS_CONTEXT.md` §10 assume 2×T4 on Kaggle; use the one-GPU
  figures in `docs/ROADMAP.md` §1.3 until the throughput benchmark replaces them.
- Before the first TRC resource, do S0 and log the cap amount, alert recipients
  and date. The cap is $1.
- When building a public table, drop ArabicMMLU and MadinahQA rows.
- Hindawi books: only `mohres/The_Arabic_E-Book_Corpus` (CC BY 4.0, attribute
  Hallberg, University of Gothenburg). Never the CC BY-NC copy, never hindawi.org
  (decision 20).
- AlGhafa, ALRAGE and MMLU-HT: run internally; published scores say "own run".
  Never a leaderboard submission (decision 21).
- HellaSwag is dropped, internal and public (decision 22). The race uses
  validation loss in bits per byte, ARC, tokens per second and VRAM.
