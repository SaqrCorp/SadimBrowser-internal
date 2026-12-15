# Dependencies

Every dependency has a one-line reason ([AGENTS.md](../AGENTS.md) §5.2). Versions
are pinned in `uv.lock`; this file says why each one is here. Added 2026-12-09
with the harness and the L0 reference scan.

## Tools

| Tool | Version | Why |
|---|---|---|
| uv | 0.13.4 (tested) | One tool for the Python version, the virtual environment and a lockfile with hashes, so CI and a Colab CPU runtime install the same packages (`uv sync --locked`) |
| Python | 3.12 (`.python-version`; `requires-python >=3.12,<3.13`) | The version Colab and current torch wheels both support; one version keeps CI and Colab runs identical |
| hatchling | build backend | Lets uv install `src/cgs_harness`, `src/cgs_l0_reference` and `src/cgs_v6` as packages, so tests and notebooks import them without path tricks |

## Runtime

| Package | Locked | Why |
|---|---|---|
| torch | 2.15.0+cpu, from the explicit `pytorch-cpu` index (https://download.pytorch.org/whl/cpu) | The only framework used: the reference scan, the transformer baseline and every test are pure PyTorch (rule 9). The CPU wheel keeps CI free of a 2 GB CUDA download; Colab brings its own CUDA torch |

torch pulls in, and the lock pins: filelock 4.4.1, fsspec 2026.9.0, jinja2 3.1.6,
markupsafe 3.0.4, networkx 3.7, sympy 1.14.0, mpmath 1.3.0, typing-extensions
4.16.0, setuptools 84.2.1. None is imported by our code.

NumPy is deliberately absent. torch prints "Failed to initialize NumPy" at import;
the warning is harmless because no code converts tensors to NumPy arrays.

## Development

| Package | Locked | Why |
|---|---|---|
| pytest | 9.2.0 | Runs the CPU checks in `tests/` in CI; the standard runner, no plugins. Pulls in packaging 26.4, pluggy 1.7.0, iniconfig 2.3.1, pygments 2.21.0, and colorama 0.4.6 on Windows only |

## CI actions

Pinned by commit ([AGENTS.md](../AGENTS.md) §2).

| Action | Pin | Why |
|---|---|---|
| `actions/checkout` | `3d3c42e5aac5ba805825da76410c181273ba90b1` (v7.0.1) | Check out the repository |
| `astral-sh/setup-uv` | `36300bab3f61b84e19f32b6bd26b7897f3c7e951` (v10.4.2) | Install uv and cache its downloads |

## Not dependencies

- `mamba-ssm`, `causal-conv1d`, llm.c, modded-nanogpt: not installed. They need
  CUDA, and each will be checked against the pure-PyTorch reference before use
  (rule 9). Adding any of them needs a row here first.
- Google Colab's and Kaggle's own packages (`google.colab.userdata`,
  `kaggle_secrets`) are used only inside the notebooks and by
  `cgs_harness.runtime.secret`, imported lazily; they are not part of the lock.
  Both platforms bring their own CUDA PyTorch, and its version goes into every
  row.
- `huggingface_hub` (`>=1.2`, installed by the Colab and Kaggle notebooks only,
  not in the lock): writes checkpoints and artifacts to private Hugging Face repositories
  (decision 24, [ROADMAP.md](ROADMAP.md) §1.6). 1.2.0 is the first version that
  retries rate-limited (429) calls by itself; 2.6.0 was the newest on PyPI on
  2026-12-09. `cgs_harness.hf_store` imports it lazily, so CI and the tests never
  need it.
