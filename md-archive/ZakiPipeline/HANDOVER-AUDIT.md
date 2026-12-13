# Handover audit: ZakiPipeline

Audited on 2026-12-13 at `main` `8a672d6`. There is no code outside `alpha/`: the repository was plans plus a
byte-for-byte record of the Zaki 500M alpha run (model, GPU and TPU trainers, the Kaggle notebook, config and
run state). The plans, memory, agent change log, long AGENTS.md and `alpha/PROVENANCE.md` moved here (17 files,
same paths). The repository keeps a short README and AGENTS.md, the `.github` notes and `alpha/` unchanged.

Pull request: SaqrCorp/ZakiPipeline#7 (move plans and notes, with a `.gitignore`). File and line references are
to `main` at `8a672d6`.

## High

- OPEN (alpha, not edited). `alpha/src/train.py:373` (`PackedDataIterator`): every resume restarts each
  streaming dataset from its first document, so a run that resumed many times keeps training on the same
  opening documents. `alpha/src/train_tpu.py:12` says the same. This is the likely cause of the implausibly low
  training loss (0.12 to 0.20 nats per token). Unconfirmed until a held-out loss is measured; the new pipeline
  must persist stream positions.

## Medium

- OPEN (alpha). `alpha/src/train.py:1171` and `:1240`: `best` is chosen by training loss (the last micro-batch
  of each step, averaged over the logging window), and `--eval_steps` defaults to 0 (`:220`), so no held-out
  loss exists. The pipeline chooses `best` by held-out loss only.
- OPEN (alpha). `alpha/src/zaki.py:350`, `alpha/src/zaki_tpu.py:355`, `alpha/src/train.py:779`: weights load
  with `strict=False`, which hides missing or unexpected keys. Use `strict=True` or check the returned lists, as
  `alpha/src/train_tpu.py:315` does.
- OPEN (alpha). The GPU trainer (fp16, DeepSpeed) and the TPU trainer (bf16, XLA) write different state formats,
  so a full-state resume does not cross between them; moving the alpha from Kaggle to Colab may be weights-only.
- OPEN. No tests, lint or CI exist. Add them with the first pipeline code.

## Low

- FIXED (#7). No `.gitignore`: nothing stopped a `.pt`, `.safetensors`, `.npy` file or `.env` from being
  committed next to the record. Added.
- OPEN. The Hub repository `SaqrCorp/zaki-z1-1b-base` is named "1b" but the model has 506.5M parameters (the
  file stores the tied embedding twice). Name the release repository by the real size.
- OPEN. The alpha's 65,536 tokens per step is inferred, not recorded in the run state, and its tokenizer was not
  imported, so Arabic coverage is unmeasured.

## Owner items

- TRC was never granted; the alpha's TRC step and the v1 run (v0.5) are blocked and free Colab is the only
  compute. About 630 Colab T4 hours remain for the alpha's last 73,000 steps (an estimate).
- The code licence (Q3) and the Zaki weights licence (Q2, Apache 2.0 recommended) are not chosen.

## Domain and launch

Added 2026-12-13 with SaqrCorp/ZakiPipeline#8. Nothing is hosted and no host, email or operator value is in code.

- `.github/GOVERNANCE.md` line 3 now reads "owned and maintained by **Saqr Tech**" instead of the registered-entity
  name. `docs/LAUNCH-RUNBOOK.md` lists the two literals to edit on domain day: `saqrcorp@gmail.com` in
  `.github/SECURITY.md` (becomes `security@DOMAIN`) and `.github/CODE_OF_CONDUCT.md` (becomes `hello@DOMAIN`).
- Hugging Face `SaqrCorp/...` ids and GitHub URLs stay unless the org is renamed.
- OPEN. The release step, once written, should read the card's author, contact and homepage from one config with
  today's values as defaults (as twlm-model-dev's `twlm/release/publisher.py`).

Org-wide order of work: `md-archive/LAUNCH-RUNBOOK.md`. This repository's steps: its `docs/LAUNCH-RUNBOOK.md`.
