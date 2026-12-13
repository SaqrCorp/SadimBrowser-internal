# alpha/: the Zaki 500M alpha run, as imported

This folder holds the code, notebook, config and run state of the pretraining
run in progress on 2026-12-08. It is a record, not the pipeline: nothing here is
edited, and the run itself keeps pulling its code from the Hub (cell 2 of the
notebook), not from this repository. The pipeline that replaces it is planned in
[docs/ARCHITECTURE.md](../docs/ARCHITECTURE.md) and
[docs/ROADMAP.md](../docs/ROADMAP.md).

## Source

Every file is a byte-for-byte copy of a file in the private Hugging Face model
repository `SaqrCorp/zaki-z1-1b-base`, downloaded on 2026-12-08 (UTC) with
`huggingface_hub.hf_hub_download` at revision
`88208d38e45c336f467177f03c9c99fdda5e8222` (`main`, last modified
2026-12-08 07:42:54 UTC, created 2026-08-23). The first commit on this branch
copied them unchanged under `imports/zaki-z1-1b-base/` with the Hub's paths; the
second moved them here. Only file locations changed.

| File here | Path on the Hub | Bytes | SHA-256 | What it is |
| --- | --- | --- | --- | --- |
| `src/zaki.py` | `zaki.py` | 16,284 | `c235b64e85811b9f89a4233b4d40442c72d3124cdad78838bc5a9bd029ba33b9` | Model (`ZakiConfig`, `ZakiModel`) and SentencePiece wrapper (`ZakiTokenizer`) |
| `src/zaki_tpu.py` | `zaki_tpu.py` | 16,739 | `9651b94425cd17035021b2dc0193d059362d27eec5268016d9c477113a50f877` | The same model with XLA-friendly GQA expansion, a boolean mask and XLA remat |
| `src/train.py` | `train.py` | 61,836 | `f705284b51bffbe7fde5cbcae1850b34de39099139b9c2718a654b66107b7852` | Pretraining on Kaggle 2x T4: DeepSpeed ZeRO-2, fp16, cosine schedule, Hub resume |
| `src/train_tpu.py` | `train_tpu.py` | 29,640 | `0261ff4bbb015a41cfa206824c5eb1f62cd036489b83efa5e1ba6109f66c3c90` | Port of `train.py` to PyTorch/XLA on Kaggle TPU v5e-8 |
| `notebooks/zaki_tpu_runner.ipynb` | `zaki_tpu_runner.ipynb` | 4,873 | `886a4dc0471a7ec115839d586f87fb6d77eeff79c9e8ba14498eabca56975671` | Kaggle TPU notebook: install, pull code from the Hub, smoke test, real run (no outputs saved) |
| `configs/zaki-500m.json` | `checkpoints/latest/config.json` | 383 | | Model config. `checkpoints/best/config.json` is byte-identical and was not kept twice |
| `run-state/2026-12-08/best/manifest.txt` | `checkpoints/best/manifest.txt` | 64 | | Step 125,800, training loss 0.122083, 2026-12-07 22:16 UTC |
| `run-state/2026-12-08/best/training_state.json` | `checkpoints/best/training_state.json` | 207 | | Step, best loss, total steps, learning rate |
| `run-state/2026-12-08/latest/manifest.txt` | `checkpoints/latest/manifest.txt` | 64 | | Step 127,000, training loss 0.196478, 2026-12-08 07:42 UTC |
| `run-state/2026-12-08/latest/training_state.json` | `checkpoints/latest/training_state.json` | 208 | | Step 127,000 of 200,000, learning rate 1.4687e-4 |
| `run-state/2026-12-08/optimizer_state/manifest.txt` | `optimizer_state/manifest.txt` | 65 | | Full DeepSpeed state at step 126,000 |

The files in `src/` import each other by bare name (`from zaki import ...`), so
they stay together in one folder.

## Not copied

| Path on the Hub | Size | Why |
| --- | --- | --- |
| `checkpoints/latest/model.safetensors` | 1,080,154,784 B | Weights |
| `optimizer_state/*.pt` (3 files) | about 7.1 GB | Weights and optimizer state |
| `tokenizer.model`, `tokenizer.vocab` | 866,960 B and 653,743 B | Trained tokenizer artefact; outside the "code, notebooks, scripts, configs, model card" scope of this import. Needed for the Arabic coverage measurement in `docs/RESEARCH.md` |
| `.gitattributes` | 1,519 B | The Hub's default Git LFS rules; not project content |
| Model card (`README.md`) | | The repository has none |

No file holds a secret. Before the first commit the files were checked with
`detect-secrets scan --all-files` and a regular-expression search for Hugging
Face, GitHub, OpenAI and AWS key shapes, private keys and passwords: no
findings. The scripts read the token from the `HF_TOKEN` environment variable or
a Kaggle secret at run time.

Other Zaki repositories on the same Hub account (not imported):
`SaqrCorp/Zaki-Alpha-0.5B` (only a 21-byte `README.md`, 2026-09-02) and
`KarimSaqr/zaki-alpha-sft-ckpt` (a Hugging Face Trainer state with 2.0 GB of
weights, last modified 2026-11-12).

## What the files say (read on 2026-12-09)

**Size.** The repository is named `1b`, the model is not. From
`configs/zaki-500m.json` (22 layers, `d_model` 1024, 16 query heads and 4
key/value heads of 64, SwiGLU 6,144, vocabulary 32,768, tied embeddings):

| Part | Parameters |
| --- | --- |
| One block: attention 2,621,568 (q 1,048,576, k 262,144, v 262,144, o 1,048,576, QK-norm 128), SwiGLU 18,874,368, two RMSNorms 2,048 | 21,497,984 |
| 22 blocks | 472,955,648 |
| Token embedding (shared with the output layer) | 33,554,432 |
| Final RMSNorm | 1,024 |
| **Total** | **506,511,104 (506.5M)**; 472,956,672 without the embedding |

The `zaki.py` docstring says "~507M". The 1,080,154,784-byte safetensors file
matches 540,065,536 16-bit values plus a header: the embedding and the output
layer are written as two tensors, so the file looks 1.08B-sized while the
model has 506.5M distinct parameters. "Zaki 500M" is the accurate name.

**Run settings.** The step-127,000 learning rate (1.4687e-4) is exactly what
`get_lr` in `src/train.py` returns for peak 4e-4, 1,000 warmup steps, cosine to
10% over 200,000 steps, the settings in cell 4 of the notebook. The
`latest` state was written by `src/train.py` (its `training_state.json` has
`best_loss` and `learning_rate`, the keys `train.py` writes; `train_tpu.py`
writes `tokens_per_step` and `backend`). `train_tpu.py` states that the GPU run
uses 65,536 tokens per optimizer step (1,024 tokens x 32 x 2 GPUs). With that
batch: 8.32B tokens seen at step 127,000 (63.5%), 13.1B planned, 25.9 tokens
per parameter at the end. The batch size is not recorded in the run state, so
these token counts are inferred.

**Data.** Cell 4: FineWeb-Edu dumps CC-MAIN-2024-10 (40%), -18 (30%), -26
(20%), filtered to score 3 and above, and Arabic Wikipedia 20231101 (10%). No
code, no math, no Arabic web text.

**Findings that matter for the next version** (the run in progress is not
changed):

1. `best` is chosen by training loss, and that loss is the cross-entropy of
   the last micro-batch of each optimizer step, averaged over the logging
   window (`src/train.py`, the `ce_accum += ce_loss` line in the training
   loop). It is noisy and is not a held-out measurement. `eval_steps`
   defaults to 0, so no eval loss is computed.
2. A training cross-entropy of 0.12 to 0.20 nats per token is far below what
   any model of this size reaches on fresh FineWeb-Edu text (the optimizer
   state recorded 1.38 at step 126,000). The likely cause, stated in
   `src/train_tpu.py` itself: "train.py re-read the start of every stream each
   resume". Each Kaggle session restarts every streaming dataset from its first
   document (`PackedDataIterator` builds fresh iterators; only the mixing seed
   changes), so the model keeps seeing the same opening documents. This is a
   hypothesis until a held-out loss is measured on unseen documents
   (`docs/ROADMAP.md`, v0.1).
3. Training uses fp16 with dynamic loss scaling on T4 and bf16 autocast on
   TPU; the two trainers write different state formats, so a full-state resume
   does not cross between them.
4. `zaki.py` `from_pretrained` loads with `strict=False`, which hides missing
   keys.
