# CGS-10M Current State

Updated: 2026-08-02

## Project Context

This folder is the Sidra CGS v6 10M-class prototype / ablation project.
The active implementation is under `v6/`.

Important naming note: `v6/CGS_100M.py` is a stale/misleading filename and docstring.
The active `SidraConfig` in that file instantiates a 7.46M parameter model:

- vocab size: 8192
- hidden / Mamba dim: 256
- Mamba blocks: 10
- sliding-window attention blocks: 2
- total layers in stack: 12
- parameter count observed: 7,464,203

Treat this as the 10M-class CGS prototype, not a 100M model.

## Research Thesis

The project tests the Persistent Accumulated State (PAS) hypothesis:
a model with persistent internal state should learn more sample-efficiently,
maintain more coherent behavior, and keep more stable values than an equivalent
stateless model.

Core modules in scope:

- Mamba-style sequence backbone
- Sliding-window attention for local precision / retrieval
- SelfVector persistent identity state
- Fitra constitutional prior
- Hebbian associative memory
- Curiosity adaptive learning signal
- Semantic drift tracking
- Ablation and baseline comparisons

The v6 pre-plan also describes future/target modules such as Verification,
ReflectionLoop, WorkingMemory, ASIDE rotation, LatentMoE, and MTP. Those are
research targets to check against code before assuming they are implemented.

## Python Environment

The original `.venv` is broken on this machine. It was created with:

`C:\Users\Karim\AppData\Local\Programs\Python\Python314\python.exe`

That interpreter does not exist here.

A fresh working environment was created:

`.venv312`

Use:

```powershell
.\.venv312\Scripts\python.exe
```

Verified installed/importable:

- Python 3.12.13
- torch 2.13.0+cpu
- numpy 2.5.1
- sentencepiece
- datasets
- transformers
- wandb
- huggingface_hub
- bitsandbytes
- python-dotenv

## Mamba Status

Mamba is important to the architecture and is still present in code.

`MambaBlock` first tries to import CUDA `mamba_ssm.Mamba`. If unavailable, it
uses the Python scan fallback in `v6/CGS_100M.py`.

On this Windows CPU environment:

- `mamba-ssm` failed to build because `nvcc` is unavailable.
- The model uses the Python scan fallback.
- This is correct for local smoke testing, but slow.
- Serious training should use a CUDA/Linux environment with `mamba-ssm`
  installed.

Observed constructor output:

```text
Sidra v6: 7.5M params | 10 MambaBlocks (0 CUDA) + 2 SlidingAttn | 12 total layers
WARNING: mamba-ssm not found - using Python scan (slow)
```

## Verification Performed

Working import check:

```powershell
.\.venv312\Scripts\python.exe -c "import torch, numpy, sentencepiece"
```

Parameter-count check:

```powershell
.\.venv312\Scripts\python.exe -c "import sys; sys.path.insert(0, 'v6'); from CGS_100M import SidraConfig, SidraModel; c=SidraConfig(); m=SidraModel(c); print(m.count_parameters())"
```

Tiny forward smoke test passed:

```text
forward ok (1, 16, 8192) curiosity_loss 0.0
```

## Existing Training State

`research/training_state.json` says a prior run stopped at:

- step: 7542
- current loss: 19.51542043685913
- best loss: 9.452764511108398

The stored metadata still points to older `F:\karim\sidra-3m` paths, so paths
should be audited before resuming training from checkpoints.
