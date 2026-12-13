---
name: storage-private-hf-only
description: Nothing is trained or stored on the founder's computer and Google Drive is not a store; training runs on Colab (TRC after S0, but TRC is not available) and checkpoints, token files, datasets and result artifacts go only to private Hugging Face repositories; CSV rows are still committed to git; CPU validation runs in CI or on a Colab CPU runtime.
---

**Rule.** Founder decision 21, 2026-12-09 (amends O15, which had chosen
Google Drive):

- Nothing is trained or stored on the founder's own computer.
- Training runs only on Google Colab, and on TRC once S0 is done (TRC is not
  available: applied 2026-05-24, no reply; `compute-colab-and-trc.md`).
- Checkpoints, token files, datasets and result artifacts go only to private
  Hugging Face repositories under the founder's account or the SaqrCorp org.
  Never public. Google Drive is not a store.
- Sidra, CGS and anything built on them are never open weights.
- Result CSV rows are still committed to git (`results/`).
- CPU validation runs in CI on Blacksmith runners or on a Colab CPU runtime,
  never on the founder's computer.

**Why.** The founder's hardware cannot train or hold the runs. Colab runtimes
lose their disk when a session ends, so every run needs an off-runtime store
it can resume from, and one place for it keeps access and privacy simple.

**How to apply.**

- Use `dmoe/hub.py` (`HubStore`) for every upload. It creates repositories
  with `private=True` and stops if a repository is public. Do not call
  `create_repo` or `upload_*` elsewhere without the same check.
- Never write instructions that run training, tests or checks "locally" or
  download checkpoints, tokens or rows to the founder's computer. Point to
  CI (`.github/workflows/`) or a Colab runtime.
- Keep storage inside the free tier (Hub docs, read 2026-12-09): 100 GB of
  private storage, and deleted files count while history references them.
  Keep the last 2 checkpoints plus the best by held-out loss (never training
  loss), squash history after deleting, upload every 60 minutes on long
  runs, and run one long run per account at a time
  (`docs/ROADMAP.md` section 1, "Storage").
- Closed work (Sidra, CGS) uses its own private repositories, never the
  D-MoE ones, and is never mixed into an open release.
- Making any repository public needs a separate owner decision per model
  (O1), and never applies to Sidra or CGS.
