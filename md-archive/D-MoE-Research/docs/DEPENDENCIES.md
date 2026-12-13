# Dependencies

Written 2026-12-09 with the E0 harness. Every package, tool and downloaded
file the code uses, with one line on why. Add a row here in the same change
that adds a dependency (AGENTS.md section 5).

Versions are the ones the CPU checks ran with (`results/e0_runs.csv` records
them in every row's `notes`). On Colab, PyTorch is the version Colab ships;
the notebook prints it and every row records it.

## Python packages

| Package | Pin | File | Why |
| --- | --- | --- | --- |
| `torch` | 2.15.0 (CPU wheel for tests; Colab's own build on a T4) | installed first, see `requirements.txt` | The model, training loop, fp16 autocast with `GradScaler`, SDPA attention and the loop dispatch. Pure PyTorch keeps the harness on standard kernels, which a T4 runs (`docs/ARCHITECTURE.md` section 4). |
| `numpy` | 2.5.5 | `requirements.txt` | Token files are `uint16` arrays (`.npy`), read with memory mapping so a sample never has to fit in RAM twice. |
| `safetensors` | 0.8.0 | `requirements.txt` | Writes the exported model in the file format stock `transformers` and llama.cpp read. |
| `transformers` | 5.27.0 | `requirements.txt` | Only for the export check: loads the exported file in stock `Qwen3MoeForCausalLM` and `Qwen3ForCausalLM` to compare logits. Training never imports it. |
| `pytest` | 9.2.0 | `requirements.txt` | The CPU tests in `tests/`, run in CI or on a Colab CPU runtime (decision 21). |
| `huggingface_hub` | 2.6.0 | `requirements.txt`, notebook | `dmoe/hub.py` imports it directly: creates private repositories, uploads checkpoints and rows in one commit each, deletes old checkpoints, squashes history and downloads for resume (founder decision 21). Also downloads the stand-in `tokenizer.json` at a fixed revision. Version 1.2.0 and later retries on HTTP 429 (Hub rate-limit docs). |
| `datasets` | 5.2.0 | `requirements-data.txt` | Only for `scripts/prepare_tokens.py`: streams FineWeb-Edu and FineWeb-2 from the Hub without downloading whole shards. |
| `tokenizers` | as pulled in by `transformers` (0.23.3 in the CPU run) | transitive | Runs the stand-in `tokenizer.json`. Not pinned separately because `transformers` pins a compatible range. |
| `pandas` | Colab's own | notebook only | Shows the new result rows in the notebook. Preinstalled on Colab; not used by the harness. |

## Downloaded files and data

| What | Revision | Licence | Why |
| --- | --- | --- | --- |
| `tokenizer.json` from [`mistralai/Mistral-7B-v0.3`](https://huggingface.co/mistralai/Mistral-7B-v0.3) | `caa1feb0e54d415e2df31207e5f4e273e33509b1` | Apache 2.0 | Stand-in tokenizer for E0 only: exactly 32,768 entries, so model shapes match the plan. Only this file is downloaded, never model weights. E1 onward uses the Zaki tokenizer (O13 in `docs/ROADMAP.md`). |
| [`HuggingFaceFW/fineweb-edu`](https://huggingface.co/datasets/HuggingFaceFW/fineweb-edu), config `sample-10BT` | `87f09149ef4734204d70ed1d046ddc9ca3f2b8f9` | ODC-By | English text for E0's token sample, streamed. |
| [`HuggingFaceFW/fineweb-2`](https://huggingface.co/datasets/HuggingFaceFW/fineweb-2), config `arb_Arab` | `af9c13333eb981300149d5ca60a8e9d659b276b9` | ODC-By | Arabic text for E0's token sample, streamed. |

Token files are written to `data/`, which `.gitignore` blocks; the manifest
next to each (`.json`) records sources, revisions, counts and a sha256.

## Storage (founder decision 21)

| Repository | Type | Holds | Why |
| --- | --- | --- | --- |
| `SaqrCorp/dmoe-e0-runs` | model, private | `e0/checkpoints/<stamp>/<run>/step-*.pt` with `index.json`, `e0/rows/e0_t4_rows.csv`, `e0/unfinished_stamp.txt` | Colab runtimes lose their disk when a session ends; runs resume from here. Created by the notebook if missing. |
| `SaqrCorp/dmoe-tokens` | dataset, private | `e0/e0-t4-sample.npy` and its manifest | Tokenizing once and restoring saves about 10 minutes per new session. |

Both are created with `private=True`; `dmoe/hub.py` stops if one is public.
`HF_NAMESPACE` in the notebook switches to the founder's own account.

## CI

| What | Pin | Why |
| --- | --- | --- |
| `actions/checkout` | v7.0.1, `3d3c42e5aac5ba805825da76410c181273ba90b1` | Checks out the code; pinned by commit as AGENTS.md section 2 requires. |
| `actions/setup-python` | v7.1.0, `6d4fd22b20465ccc0f7354476588e8df7c9ca0e0` | Python 3.12 with a pip cache. |
| Runner `blacksmith-4vcpu-ubuntu-2604` | | The repository's default for new workflows (AGENTS.md section 2); `cpu-tests.yml`. |
| Runner `blacksmith-8vcpu-ubuntu-2604` | | `e0-cpu-checks.yml`: the CPU checks train three T models of about 100M parameters, and the logged run used 8 threads. |

## Not used, on purpose

- **DeepSpeed, MegaBlocks, Triton kernels, `torch.compile`.** Triton lists
  compute capability 8.0 and up and a T4 is 7.5, so none of these is counted
  on (`docs/ARCHITECTURE.md` section 4). The loop dispatch uses only standard
  kernels.
- **FlashAttention-2.** Needs Ampere or newer; PyTorch SDPA is used instead.

## What this teaches

Every dependency is code someone else can change under you. Pinning versions
(and commits for CI actions and Hub files) makes a result rerunnable months
later; writing down why each one is here makes it easy to see which ones a
change can drop. Keeping heavy libraries out of the training path
(`transformers` is used only to check the export) means the code that
produces results stays small enough to read in one sitting.
