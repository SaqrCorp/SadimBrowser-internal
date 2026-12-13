# Architecture: the Zaki pipeline

Status: design, 2026-12-09, with the owner's decisions of the same day
(`docs/ROADMAP.md`, "Decisions"). Nothing in this document is built yet. The
code that exists is the alpha in `alpha/`, kept as a record. Read
`docs/RESEARCH.md` first for the facts behind each choice.

Hub repositories are named `SaqrCorp/zaki-500m-*` (D7). Working repositories
(runs, optimizer state, shards) stay private. Zaki weights may be released
openly (D1); a release goes to a release repository that is made public only
after the licence is confirmed (`[CONFIRM]`, Apache 2.0 recommended,
`docs/ROADMAP.md` Q2).

Sidra and CGS (Contextual Generative Systems) are outside this pipeline. No
Sidra or CGS weights, data or code is copied in or published from here, and
they are never released as open weights (AGENTS.md, section 5).

## 1. What goes in and what comes out

```mermaid
flowchart LR
  A[Hub datasets] --> B[data: stream, filter, dedup, decontaminate]
  B --> C[tokenizer: train and measure]
  C --> D[shards: tokenized, versioned]
  D --> E[train: Colab GPU, TRC Cloud TPU only if granted]
  E --> F[checkpoints in private Hub repositories]
  F --> G[eval: held-out loss, benchmarks, scoreboard]
  G --> H[release: card, GGUF, Wasl entry, public once licensed]
  H --> I[Zaki-Chat, Wasl, Playground]
```

- **In:** the datasets in `docs/RESEARCH.md`, section 2, streamed from the Hub.
- **Out:**
  - versioned model files: working copies in the private
    `SaqrCorp/zaki-500m-base`, releases in the release repository;
  - an evaluation report whose numbers all come from result files;
  - a model card in English and Arabic;
  - a GGUF that Zaki-Chat can list;
  - a config entry for Wasl.

## 2. Proposed layout

Python package `zaki/`. It mirrors SaqrCorp/twlm-model-dev, so code moves
between the two repositories with little change.

| Path | Purpose | Contract |
| --- | --- | --- |
| `zaki/model/` | Config, layers and model. Presets: `zaki-500m` (the alpha layout) and the v1 layout | Load is strict (no `strict=False`). A test checks that the parameter count equals the config's estimate (506,511,104 for `zaki-500m`). Cached decoding equals a full forward pass |
| `zaki/tokenizer.py`, `zaki/tok_train.py` | SentencePiece wrapper, tokenizer training with a target Arabic share, fertility report | v1 tokenizer: 32,768 entries, about 40% Arabic (D5). Evaluation text is never read during training |
| `zaki/data/` | Streams (`name:weight[:epochs]`), resumable mixing, hash holdout, filters, Arabic normalisation, dedup, shard writer | Resuming continues where the stream stopped. Never restart from the first document (the alpha's finding 2) |
| `zaki/decontam/` | n-gram index of every evaluation set; matches against training shards | Arabic is normalised before matching. A report lists every hit |
| `zaki/train/` | Loop, optimizer and schedules (cosine, WSD), backends (DeepSpeed fp16 on a Colab T4, PyTorch/XLA bf16 on TRC Cloud TPU if a grant arrives), Hub sync, resume | One checkpoint format for all backends. `best` is chosen by held-out loss, never by training loss |
| `zaki/eval/` | Held-out loss per source, repetition test, lighteval and lm-evaluation-harness adapters, scorer with Wilson intervals, scoreboard | Every model on the scoreboard is run by us, with the same settings |
| `zaki/export/` | Hugging Face `transformers` export, GGUF via llama.cpp's converter, Wasl config entry | The exported model gives the same logits as ours on a fixed prompt set (tolerance in the test) |
| `zaki/release/` | Model card (EN and AR), ship bar, `release.json`, tagged upload to the release repository | A number missing from a result file appears as "not measured". A version tag is never overwritten. Refuses to publish without a confirmed licence, and refuses any file that is not Zaki's own |
| `configs/` | Model presets, data mixes, run settings as JSON | One file per run. Never edit a config after its run has started |
| `notebooks/make_notebooks.py` | Generates the Colab training and evaluation notebooks; tokens come from Colab's secrets panel | Notebooks hold no logic. Edit the generator, not the `.ipynb`. No Kaggle notebooks for company work (D9) |
| `results/` | Result files (JSON) behind every published number | Never edited by hand |
| `results/internal/` | Scores on CC BY-NC sets (ArabicMMLU, MadinahQA) | Never read by the card, report or release builder (D10) |
| `tests/` | CPU tests | Run in CI |
| `alpha/` | The alpha run as imported | Never edited |

## 3. Code to reuse from Saqr Tech repositories

| Need | Take from | Notes |
| --- | --- | --- |
| Token-weighted, resumable stream mixing with per-shard state; hash holdout; document filters | twlm-model-dev `twlm/data/streams.py` (`parse_spec`, `open_stream`, `MixedStream`, `_held`) | This directly fixes the alpha's stream restart |
| Hub sync and resume from the furthest of local state, Hub state or Hub weights | `twlm/train/hub.py` (`HubSync`, `plan_resume`) | |
| Cosine and WSD schedules, rewarm, parameter groups | `twlm/train/optim.py` (`lr_at`) | |
| Signal handling, time budget, NaN guard, per-source eval, `best` by eval loss | `twlm/train/loop.py` | |
| Contamination check (word 8-grams) | `twlm/eval/contamination.py` | Add Arabic normalisation |
| Wilson confidence intervals | `twlm/eval/score.py` | |
| Release: collect facts, ship bar, assemble, upload with a tag | `twlm/release/build.py`, `card.py`, `tables.py` | The "not measured" rule carries over. The licence comes from the release config; there is no default until Q2 is confirmed |
| Generated notebooks that clone the repository at a ref | twlm-model-dev `kaggle/make_notebooks.py` (`CLONE`, `INSTALL`), adapted for Colab (Drive or Hub for state, Colab secrets) | A shallow clone needs a branch, tag or full 40-character SHA |
| Tokenizer training with an Arabic share; fertility report | `twlm/tok_train.py`, `scripts/tokenizer_report.py` | |
| CI on Blacksmith with pinned actions | `.github/workflows/ci.yml` | `blacksmith-4vcpu-ubuntu-2604`, checkout and setup-python pinned by commit |
| Serving from a Colab notebook to Wasl | Wasl `notebooks/wasl_relay.py`, `notebooks/build_notebook.py` | `VllmServer` runs vLLM with `--dtype half`; `TransformersEngine` runs one call at a time. Wasl's own beta notebooks also run on Kaggle; that is Wasl's question, not this repository's |
| GPU and TPU trainers that already run this model | `alpha/src/train.py`, `alpha/src/train_tpu.py` | Take the backend pieces (DeepSpeed config, XLA remat, GQA expansion on XLA); leave the data path behind. The alpha itself keeps running the Hub copies of these files on Colab (D12; TRC only if a grant arrives) |

Copy code instead of depending on another repository. Each copy gets a line in
`docs/DEPENDENCIES.md` saying where it came from and at which commit.

## 4. Model layout for v1

The alpha's layout is custom:

- QK-norm;
- a sliding window of 512 with every fourth layer global;
- a final logit softcap of 30;
- tied embeddings.

`[CONFIRM]` We have not checked every llama.cpp architecture, but none of the
ones we know matches this combination. Gemma 2 and Gemma 3 add a norm after
each sublayer and scale the embeddings; Zaki does neither.

A custom layout costs work at every consumer:

| Consumer | What a custom layout needs |
| --- | --- |
| llama.cpp, for Zaki-Chat | A new architecture in a llama.cpp fork, and a matching `llama_cpp_dart` build |
| vLLM, for Wasl | A custom model class |
| `transformers`, for lighteval and our own runs of the OALL v2 tasks | `trust_remote_code` |
| twlm-playground | Its own engine |

**Decided (D4, 2026-12-09): v1 uses the Qwen3 dense layout:**

- GQA;
- QK-norm with RMSNorm;
- SwiGLU;
- RoPE;
- pre-norm;
- tied embeddings, as in Qwen3-0.6B.

That is the alpha minus the sliding window and the softcap. Qwen3 is supported
by `transformers`, vLLM and llama.cpp, so export becomes a weight rename and
every consumer loads Zaki with stock code. Keep z-loss in training; it does not
change the architecture.

**Context (D8, 2026-12-09): 2,048 tokens.** Zaki-Chat runs 1,024 tokens on
mobile and 2,048 on desktop. Extend later with YaRN if needed.

The alpha keeps its custom layout and runs to step 200,000 (D3), finishing on
Colab instead of Kaggle (D12, `docs/ROADMAP.md`, "Moving the alpha"); its TRC
step is blocked until a grant arrives. Its weights were trained on Kaggle, so
they stay internal. To serve it
in Wasl or on a test device, it needs a dedicated converter: our layout to GGUF
through a small llama.cpp patch, or to `transformers` with remote code. Build
it only if someone needs to run the alpha.

## 5. Data flow in detail

1. **Stream** each source from the Hub (`datasets` streaming). Store nothing
   raw.
2. **Filter.** Language ID, quality score (the source's own, such as
   FineWeb-Edu `score >= 3`), length.
3. **Normalise Arabic for matching only.** The training text keeps its
   diacritics and letter forms.
4. **Deduplicate** with MinHash (datatrove, Apache 2.0), within each source
   and across Arabic sources that share Common Crawl.
5. **Decontaminate** against every evaluation set in `zaki/eval/`: 13-grams
   for English, normalised 8-grams for Arabic. Drop the matching documents and
   log every hit to `results/`.
6. **Hold out** a fixed share of documents per source by content hash. They
   are never trained on, and the held-out loss is computed on them.
7. **Tokenize** into `uint16` shards with a manifest: source, document count,
   token count, tokenizer hash. Upload them to a private Hub dataset.
8. **Mix** at training time by token weight. Each source's position is saved
   with every checkpoint.

## 6. Training

- One checkpoint format for every backend: weights as safetensors, optimizer
  state per backend, and `training_state.json` with the step, tokens seen,
  data positions, config hash and git commit.
- Hub layout per run, in the private `SaqrCorp/zaki-500m-base` repository:
  `runs/<run-id>/checkpoints/{latest,best,final}/` and
  `runs/<run-id>/optimizer_state/`. One commit per folder. Tokenized shards go
  in a private dataset, `SaqrCorp/zaki-500m-data` (D7).
- `best` is the lowest held-out loss, evaluated every N steps on the held-out
  documents.
- The WSD schedule makes any stable-phase checkpoint usable after a short
  decay.
- Logging goes to trackio (local SQLite, optional free Space) and to
  `metrics.jsonl` in the run folder.

## 7. Evaluation

| Stage | What runs | When |
| --- | --- | --- |
| Every checkpoint | Held-out loss per source; the repetition test (loss on the first documents of each stream against unseen documents) | Automatically |
| Milestones | FineWeb ablation tasks and the FineTasks Arabic cloze set, 0-shot | Every few billion tokens |
| Release | SmolLM2's English set, the OALL v2 tasks (all but ALRAGE, which needs a judge), dialect sets, contamination report | Before the card is written. OALL submission only after the model is public, and `[CONFIRM]` against a legal reading (D10) |
| Internal | ArabicMMLU and MadinahQA (CC BY-NC 4.0) | With the release suite; results go to `results/internal/` and never into the card, reports or charts (D10) |
| Scoreboard | The same release suite on every comparator in `docs/RESEARCH.md`, section 1 | Once per harness version |

Lighteval and lm-evaluation-harness both take a custom model class. With the
Qwen3 layout, the stock `transformers` backend works and no adapter is needed.

## 8. Release and export

1. Choose the checkpoint (`best`, or `final` after the WSD decay).
2. Export to `transformers` and check that its logits match ours.
3. Convert to GGUF (`Q4_K_M` and `Q8_0`) with llama.cpp's converter, and check
   that its perplexity is close on held-out text.
4. Write the card in English and Arabic from result files. Anything missing
   is "not measured". The card states training tokens, data, licence and
   limits.
5. Check the release folder: only Zaki's own files, nothing from Sidra or CGS.
6. Upload to the release repository in one commit and tag `v<version>`. Make
   it public only once the licence is confirmed (`docs/ROADMAP.md`, Q2).
7. Open pull requests in Zaki-Chat (the repository name matches
   `saqrcorp/zaki*` and has a GGUF; a prompt format for the Instruct model)
   and in Wasl (the config entry, with a context window of 2,048 and
   `vision: false`).
8. Submit to OALL v2 once public, if the legal reading allows it: OALL
   publishes ArabicMMLU and MadinahQA scores (D10).

## 9. Security and secrets

- Tokens: `HF_TOKEN` and `GITHUB_TOKEN`, as Colab secrets or environment
  variables. They are never in a notebook, a config or a log.
- Working repositories (runs, optimizer state, shards) stay private. Only the
  release step makes a repository public, and only with a confirmed licence.
- Sidra and CGS weights, data and code never enter this repository, its Hub
  repositories or its notebooks.
- GCP (TRC, only if a grant arrives; the application sent on 2026-05-24 has
  had no reply): before any VM, TPU or bucket, the project has a $1 a month
  budget with email alerts (D11) and a Pub/Sub budget that triggers a function which disables
  billing (`docs/ROADMAP.md`, v0.0; D11). Google warns that disabling billing
  shuts down all resources and may delete them, so every checkpoint is also
  pushed to the Hub.
- One Colab account for training; never several to get around limits.
- Every new dependency gets a line in `docs/DEPENDENCIES.md`.
