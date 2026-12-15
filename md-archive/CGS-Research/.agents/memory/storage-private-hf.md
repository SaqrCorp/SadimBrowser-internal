---
name: Artifacts live only in private Hugging Face repositories
description: Train on Colab (TRC after S0, if a placement comes), never on the owner's computer; checkpoints, token files, datasets and result artifacts only in private Hugging Face repositories; CSV rows to git; CPU runs in CI or on a Colab CPU runtime.
---

**Rule.**
- Training runs only on Google Colab, and on TPU Research Cloud after step S0 if
  a placement comes (not available as of 2026-12-09). CGS research may also run
  on Kaggle (decision 30, 2026-12-15) under this same rule: checkpoints never go
  to `/kaggle/working` or a Kaggle dataset, only to private Hugging Face
  repositories.
  Nothing is trained or stored on the owner's computer.
- Checkpoints, token files, datasets and result artifacts (logs, plots, zips) are
  stored only in **private** Hugging Face repositories under the owner's account
  or the Saqr organisation. Google Drive is not a store. Git never holds them.
- CSV result rows, run configs and pre-registrations are still committed to git
  (`results/`).
- CPU validation runs in CI on Blacksmith runners (the `CPU runs` workflow,
  `.github/workflows/cpu-runs.yml`) or on a Colab CPU runtime.
- Repository names: `{HF_NAMESPACE}/cgs-ckpt-<run>` (private model repository,
  one per run), `{HF_NAMESPACE}/cgs-results` and `{HF_NAMESPACE}/cgs-data-<name>`
  (private dataset repositories).
- Checkpoints: save every 60 minutes of training and at the end of each Colab
  session, one commit per save, keep the last 2 plus the best, resume from the
  newest. Squashing history is the owner's call.

**Why.** Owner decision 24, 2026-12-09 (`docs/ROADMAP.md` §11.1 and §1.6). The
parent session called it "decision 21"; that number was already taken. A Colab
runtime is wiped when its session ends, so anything not uploaded is lost; one
private store keeps every artifact in one place and out of public view (Sidra
and CGS are never open weights, `no-open-weights.md`). Hugging Face counts files
still referenced by history toward the 100 GB private limit, so retention is
part of the rule.

**How to apply.**
- Write checkpoints with `cgs_harness.hf_store.CheckpointStore` and artifacts
  with `upload_artifacts`. Both create the repository private and refuse a
  public one; never bypass them with a direct `push_to_hub` or `upload_file`.
- A notebook that saves to Google Drive, downloads results to the user's
  computer, or keeps checkpoints on the runtime disk alone is wrong.
- A doc or script that tells the owner to run the ladder or training on their
  own machine is wrong; point it at the workflow or Colab. `CGS_CONTEXT.md` §7
  says "owner's CPU"; decision 24 supersedes it.
- Never make a CGS or Sidra repository public; that is a weight release.
- `HF_NAMESPACE` defaults to `SaqrCorp` (the Hugging Face organisation, owner 2026-12-09).
- Notebooks read `HF_TOKEN`, `HF_NAMESPACE` and `GH_TOKEN` from Colab secrets
  and never print them.
