# AGENTS.md: CGS-Research

Entry point for coding agents (and humans) working in this repository. Read it
before changing anything. Then read
[CGS_CONTEXT.md](CGS_CONTEXT.md) (the owner's full context for CGS; it outranks
every other CGS document here),
[SAQR_AGENT_INSTRUCTIONS.md](SAQR_AGENT_INSTRUCTIONS.md) (the Saqr Tech brand,
voice, UI and engineering rules every repository follows),
[brand/SAQR_TECH.md](brand/SAQR_TECH.md) (who Saqr Tech is; wins on brand
conflicts) and [.agents/memory/](.agents/memory/MEMORY.md).

This file is a map and a contract, not a mirror of the code. It follows the
template in SAQR_AGENT_INSTRUCTIONS.md §7.2. Update it in the same commit as
every change (section 8).

## 1. 30-second summary

CGS-Research holds the research plan for CGS (Continually Growing Self-aware),
the architecture family of the Sidra model
([report, 2026-05-01](https://saqrtech.sqr.workers.dev/en/research/sidra-cgs-report/)).
It is for the owner and the agents that work with him. Research restarted on
2026-12-09 after months paused; the plan is to build v6 in stages: module
contracts, a CPU validation ladder, a throughput benchmark, a v6.0 baseline (the
v5 core with the v5.5 faults fixed), one-module ablations, and a race against a
tuned GPT-2 124M transformer. As of 2026-12-09 the six module contracts are
accepted by the owner (decision 23), and the measuring tools exist: a pure-PyTorch
reference selective scan (ladder rung L0, passed on CPU) and a harness that runs
the ladder, synthetic tasks, bits per byte and the throughput benchmark on a plain
transformer baseline (`docs/HARNESS.md`). The v6.0 model is built in pure
PyTorch to the accepted contracts (`src/cgs_v6/`, `docs/V6.md`) and has run the
CPU ladder at tiny size; the first CPU rerun (P12 stage 1 and P16, decision 27)
is built and pre-registered and waits for the owner to dispatch it. No data
pipeline, trained model or GPU run exists yet.

Which source decides: (1) the owner's decisions made in this project's sessions
(`docs/ROADMAP.md` §11), which are newer and win where `CGS_CONTEXT.md` is older;
(2) `CGS_CONTEXT.md`; (3) the legacy files in `archive/legacy-2026/`, as history
only. Version labels (v1 to v5.5, the v6 documents, sidra-3m, the prototypes)
name internal experiments, all failed or unfinished, never releases; v6.0 and
v6.x are planned internal experiments.

Sidra, CGS and anything made from them are never released as open weights;
public output is papers and reports only (section 5).

Where the work stands (2026-12-10): the tiny-size v6.0 ladder passed L1 to L3
and some liveness tests and failed L5 (CU-I2), SV-L, FI-L, MB-L and HM-P1
(`docs/V6.md` §3). Decisions 25 to 29 set what follows: the P7 noise gate for
every bits-per-byte gain, the first CPU rerun (P12 stage 1 and P16), then the
Hebbian grid P8, then P9 and P1. TPU Research Cloud is not available (applied
2026-05-24, no reply). Free Colab is the training compute, and since decision 30
(2026-12-15) CGS research also runs on Kaggle, research only and private, with
no weights or checkpoints published; the Kaggle notebooks for the first GPU
session and a resume check are ready and have not run. Ten owner items are open
(`docs/ROADMAP.md` §11.3: a to f from the 2026-12-10 audit, g to j from
2026-12-15).

## 2. Fast facts

| | |
| --- | --- |
| Package manager | uv 0.13.4, Python 3.12 (`.python-version`), lockfile `uv.lock`; CPU-only torch from the explicit `pytorch-cpu` index. Every dependency and its reason: `docs/DEPENDENCIES.md` |
| Dev / build / lint / test | `uv sync`; `uv run pytest` (CPU tests in `tests/`). Runs: `uv run python -m cgs_l0_reference.run_l0`, `uv run python -m cgs_harness.runs {ladder,synthetic,bpb-demo}`, `uv run python -m cgs_harness.throughput` (`docs/HARNESS.md` §2); v6.0 ladder: `uv run python -m cgs_v6.ladder {l1-l3,l5,mb-live,hm-live,mb-p1,hm-p1}`; first CPU rerun: `{p12,p16-lr3e-4,p16-lr1e-3,p16-lr3e-3,p16-judge}` (`docs/V6.md` §2). No linter yet |
| Deploy | Nothing is deployed. Outputs are papers and reports, published on the website once cleared |
| Compute | $0. Nothing is trained or stored on the owner's computer (decision 24). CPU runs in CI with the `CPU runs` workflow (`.github/workflows/cpu-runs.yml`, Blacksmith runner) or on a Colab CPU runtime. GPU runs on Google Colab's free tier and, for CGS research only, on Kaggle's GPU T4 x2 (decision 30, 2026-12-15: research only, every Kaggle notebook, dataset and output private, no weights or checkpoints published; Kaggle's terms say "your own internal, personal, non-commercial use"). TWLM and Zaki train on Colab, one account only. TPU Research Cloud is not available (no placement, `docs/ROADMAP.md` §1.1); if one comes, larger runs go there behind a $1 hard spending cap and billing alert (step S0, the billing guard). Lightning AI is dropped, superseding `CGS_CONTEXT.md` §10. Closed Sidra and CGS work may run on private Colab, and on TRC with a public write-up and no weights (decision 12, 2026-12-09) |
| Storage | Checkpoints, token files, datasets and result artifacts only in private Hugging Face repositories under the owner's account or the Saqr organisation (`src/cgs_harness/hf_store.py`, `docs/ROADMAP.md` §1.6); never Google Drive, never git. CSV rows and configs go to git |
| Run logs | CSV files in `results/` (`ladder.csv`, `harness.csv`, `throughput.csv`, `stages.csv`), configs in `results/configs/`, pre-registrations in `results/prereg/` (`results/README.md`) |
| CI | `.github/workflows/ci.yml`: `uv sync --locked`, then `uv run pytest`, on `blacksmith-4vcpu-ubuntu-2604`, actions pinned by commit. New workflows follow the same runner and pinning rules |
| Licence | Not chosen. The repository is private; add a `LICENSE` once decided. |
| Branches | `main`; feature branches `<github-login>/<slug>` |

## 3. Repository map

| Path | Purpose | Contract |
| --- | --- | --- |
| `AGENTS.md` | This map | Update with every change |
| `CLAUDE.md` | Points agents that read `CLAUDE.md` here | Keep it a pointer |
| `CHANGELOG.md` | Every change, one row each | Append a row with every change |
| `CGS_CONTEXT.md` | The owner's full context for CGS (2026-12-09): what CGS is, lineage, modules, evidence, the v6 proposal, the staged plan, validation, efficiency notes, baseline, compute, data, agent rules, missing inputs | **Never edit.** Outranks the published report, every plan here and the legacy files. The owner's later decisions in `docs/ROADMAP.md` §11 outrank it where it is older (compute, data, weights, evaluation); its §10 hardware line is superseded. It contains em dashes; leave them |
| `SAQR_AGENT_INSTRUCTIONS.md` | Org-wide brand, voice, UI and engineering rules, copied from SaqrCorp/Wasl | Shared across repositories; change it upstream first |
| `brand/SAQR_TECH.md` | Source of truth for who Saqr Tech is, copied from SaqrCorp/saqrcorp.github.io | Wins on brand conflicts; `[CONFIRM]` items need a founder decision |
| `.agents/memory/` | Durable decisions that are easy to regress, indexed in `MEMORY.md` | One file per decision |
| `.github/` | Code of conduct, contributing, governance, security, support, CODEOWNERS, issue and pull request templates (from twlm-playground, made general) | Keep links pointing at this repository |
| `.editorconfig`, `.gitattributes` | Editor settings and line endings | |
| `docs/VISION.md` | The owner's thesis and efficiency vision, the published problem, research questions Q1 to Q6, internal and public naming, what is not claimed, how results leave the repository | Every claim labelled verified, reported or hypothesis |
| `docs/lineage.md` | Which source decides; the internal experiment labels (v1, v2, CGS-2, sidra-3m, v4, v5, v5.5, the prototypes, the v6 documents), all failed or unfinished, from CGS_CONTEXT.md §2 and the legacy files; every number labelled, conflicts side by side, v5 telemetry, other Saqr documents, and the questions that are historical, not needed | History only; it never overrides `CGS_CONTEXT.md` or a later owner decision |
| `docs/ARCHITECTURE.md` | The six v6.0 modules, their evidence and red flags, the v5.5 to v6.0 fixes, where each v6 proposal item sits, hypotheses H1 to H6, the published claims mapped to modules | The working description of CGS; a direction is not a result |
| `docs/contracts/` | `README.md` (the contract template, the model-level faults in the legacy code, the "healthy v6.0" rule) and one contract per v6.0 module: purpose, interface, invariants, liveness test, ablation pass/fail, the legacy faults with the check v6.0 must pass, and "What this teaches": `mamba-backbone.md`, `hebbian-memory.md`, `self-vector.md`, `curiosity.md`, `fitra.md`, `coherence-loss.md` | Drafted 2026-12-09 by [code]smith on the owner's instruction and accepted by the owner the same day (decision 23); every threshold marked "accepted 2026-12-09" and listed in `docs/ROADMAP.md` §11.4.1. Module code follows its contract (rule 1); thresholds never move after a run; a change needs a new owner decision first. Each §4 also holds an "Accepted tightening" block (decisions 25 to 29, 2026-12-09): measured without a pass/fail mark in its first run, binding from the next pre-registration |
| `docs/PHILOSOPHY.md` | Saqr Tech's behaviour principles for Sidra and CGS (honest, calm, grounded, non-sycophantic, non-manipulative, says "I don't know", knows it is an AI, human dignity and agency, Arabic-first grounding), each mapped to Fitra, the identity and ethics data we write, and an evaluation check | Our own words, paraphrase only; "aligns with" the Pro-Human AI Declaration (not signed); identity and ethics data is written from it |
| `docs/literature.md` | Literature survey, 2024 to 2026-12-09: checked sources for GatedDeltaNet-2, Mamba-3 and gated attention; linear attention and SSMs, hybrids, test-time memory, sinks and sparse attention, MoE, multi-token prediction, byte-level models, optimisers, residual variants, data efficiency, Arabic models, self-models and calibration; flags for unreproduced claims; §16, the second pass (2026-12-09): evidence for and against each v6.0 module (test-time memory, self-vector, curiosity, Fitra) and on seed noise, liveness and thresholds, with capacity and lag analyses; §17, the third pass (2026-12-10): Arabic models, data and evaluation, the bar a small model must clear, SSM precision and kernels, knowledge injection and calibration, with proposals P17 to P21; §18, the fourth pass (2026-12-15): recall in SSMs, Hebbian memory, seed noise and training on free GPUs, with proposals P22 to P25 | Only papers that were opened; each row names the CGS module it touches and whether it fits a one-module ablation; proposals go to `docs/ROADMAP.md` §6.1 |
| `docs/ROADMAP.md` | Compute (Colab and TRC) and time estimates, step S0 (billing guard, $1 cap), where closed work may run, CPU validation ladder, throughput benchmark, transformer baseline race, v6.0 baseline, ablations in order, later axes, deferred and out-of-scope work, final run, run rules, outputs, owner decisions and precedence, the Cosmopedia-v2 exception (OpenHermes-2.5 dropped), open items that block work, settled items, proposed ablations (§6.1), training data licences (§11.5), CGS_CONTEXT.md §13 item by item; second-pass items P7 to P16 (§6.1.1) and the owner's decisions on them (decisions 25 to 29, §11.4.2) | Recompute every estimate after the throughput benchmark; thresholds pre-registered before each run |
| `docs/EVAL.md` | Validation ladder and synthetic tasks (MAD, copy, selective copy, MQAR, induction), held-out bits per byte with baseline sanity numbers, knowledge injection, calibration, long context and cost, the OALL v2 task list run on our own compute, English sanity checks, contamination, pinned settings, reporting template | Same settings for every model; bits per byte across tokenisers; own runs never mixed with leaderboard numbers |
| `docs/RESEARCH.md` | Related work by topic: what each source shows and which question or stage it informs | Every link opened or checked against the arXiv API; add the date when adding a source. §13 lists the second-pass sources that most change a test; §14 the third-pass sources that change how results are measured; §15 the fourth-pass sources (2026-12-15) that change what the first GPU runs measure |
| `archive/legacy-2026/` | The owner's legacy Sidra and CGS files, received 2026-12-09: `sidra.py`, `CGS.py`, `CGS_100M.py`, `SIDRA_V6_DESIGN.md`, `SIDRA_CGS_V6_PREPLAN_FINAL.md`, `RESEARCH_GUIDE.md`, `current-state.md`, the v5 note and report PDFs, the ASIDE paper; `README.md` lists them | **Read-only.** Never edited, imported or run (rule 1); superseded by `docs/`; read in `docs/lineage.md` and each contract's §6. No weights ever go here |
| `results/README.md` | The CSV format for run logs: required columns (including `peak_rss_gb`), `metric_<name>` columns, monitoring names, internal-only sets, and the files below | Every run, including failed ones, is a row; CC BY-NC set scores may be logged here and are never copied into a public report |
| `results/ladder.csv`, `results/harness.csv`, `results/throughput.csv` | Run rows: L0 and L1 to L3; synthetic tasks and the bits-per-byte demo; throughput (CGS rows add `hebb_fast_norm`, `hebb_slow_norm`, `metric_params`) | Written only by `src/cgs_harness/results_log.py`; rows never edited |
| `results/stages.csv` | Resumable stage rows, one per session segment (`metric_run`, `metric_segment`, `metric_start_step`, `metric_final`, `metric_param_digest`), and the resume-check judge rows | Written by `src/cgs_harness/stage.py`; a session cut before its row was written gets a "recovered" row on the next resume |
| `results/configs/` | Full config of each run as JSON, named by `config_hash` | Written by the harness |
| `results/prereg/` | One pre-registration per experiment; `v6.0-cpu-rerun-p12-p16.md` is the first CPU rerun (decision 27); `kaggle-throughput.md` and `kaggle-stage-resume.md` the first Kaggle session and the resume check (decision 30) | Committed before its runs; never edited after them (rule 4) |
| `docs/HARNESS.md` | Layout, commands, results so far and gotchas of the harness and the L0 reference scan | Update with every harness change |
| `docs/DEPENDENCIES.md` | Every tool, package and CI action with its version and one-line reason | A row before any new dependency |
| `src/cgs_l0_reference/` | Ladder rung L0: the pure-PyTorch selective scan (sequential specification and chunked form) and causal convolution, and `run_l0.py` for its checks | The reference every fast kernel is checked against (rule 9); not a CGS module |
| `src/cgs_harness/` | The plain GPT-2-style transformer baseline, ladder rungs L1 to L3, synthetic tasks, bits per byte, throughput benchmark, CSV logging, and the logged runs (`runs.py`) | Holds no CGS module; settings in `runs.py` are copied from `results/prereg/` |
| `src/cgs_v6/` | The v6.0 model: Mamba backbone on the L0 scan (`backbone.py`), Hebbian memory (`hebbian.py`), self-vector, curiosity, Fitra and coherence loss (`modules.py`), the model (`model.py`) and the CPU ladder runner (`ladder.py`) | Built to the accepted contracts only; contract IDs named in the code; never imports or copies the legacy files |
| `docs/V6.md` | Where each contract lives in code, ladder commands, results and "What this teaches" | Update with every v6 code change or run |
| `results/v6-ladder.csv`, `results/v6-synthetic.csv` | v6.0 ladder rows (L1 to L5, L4 liveness, and the P12 and P16 rerun rows) and L6 synthetic rows | Written by `src/cgs_v6/ladder.py`; rows never edited |
| `tests/` | CPU tests for the above, run by CI | |
| `notebooks/` | `kaggle_first_session.ipynb` (L0 and four throughput arms), `kaggle_stage.ipynb` (a resumable stage; first `resume-check`), `throughput_benchmark_colab.ipynb` (L0 and the GPT-2 throughput run), and `README.md` (owner steps, where each secret goes) | Written by `scripts/make_notebooks.py`, never by hand; a notebook holds only the bootstrap and calls to `cgs_harness.cloud`. Secrets: `GITHUB_TOKEN` (Colab also `GH_TOKEN`), `HF_TOKEN`, optional `HF_NAMESPACE` |
| `scripts/make_notebooks.py` | Writes every notebook; `--check` exits 1 when a committed one differs | `tests/test_notebooks.py` runs the check and parses every code cell |
| `src/cgs_harness/runtime.py` | Platform (Kaggle, Colab, CI), GPU label (`kaggle-t4x2`), secrets from the environment, Kaggle or Colab, the session clock (12 h, a 45-minute reserve), and an early failure on a GPU PyTorch cannot run (sm_60 P100) | Reads only; never prints a secret |
| `src/cgs_harness/stage.py` | Resumable stages (`STAGES`): each session resumes from the newest private checkpoint, trains until done or the session clock stops it, saves, logs one row; the resume-check judge | Exact resume on CPU (model with buffers, optimiser, fp16 scaler, step, RNG; data from `batch_seed`); a resume with another config hash is refused; checkpoints never in git or `/kaggle/working` |
| `src/cgs_harness/cloud.py` | One command per notebook step: `env`, `first-session`, `s3`, `resume-check`, `stage`, `push` | Each run ends by pushing rows to a `<platform>-results/<time>` branch and `results/` to the private dataset; on Kaggle CSVs only are copied to the notebook output |
| `src/cgs_harness/hf_store.py` | Private Hugging Face storage: `CheckpointStore` (one commit per save, keep last 2 plus best, resume from newest; used by `stage.py`), `upload_artifacts` | Creates every repository private and refuses a public one; imports `huggingface_hub` lazily, so it is not in the lock (decision 24) |
| `pyproject.toml`, `uv.lock`, `.python-version` | Project metadata, locked versions, Python version | Change with `uv`, and record the reason in `docs/DEPENDENCIES.md` |
| `.github/workflows/ci.yml` | CI: install from the lock, run the CPU tests | Blacksmith runner, actions pinned by commit |
| `.github/workflows/cpu-runs.yml` | `CPU runs`, started by hand: one pre-registered CPU run (L0, the harness runs, or a v6.0 ladder command `v6-l1-l3` to `v6-hm-p1`, or the first rerun's `v6-p12`, `v6-p16-lr…` and `v6-p16-judge`) on a Blacksmith runner, then commits the new `results/` rows to the branch it ran on | Where CPU runs happen (decision 24); `contents: write`; writes no checkpoint |
| `.gitignore` | Ignores the virtual environment, caches and checkpoints | |
| `.agents/memory/no-open-weights.md` | Sidra and CGS are never open weights; Zaki may be | Owner rule; wins over any plan or archived note |
| `.agents/memory/research-plan.md` | How CGS work is planned and reported: CGS_CONTEXT.md first, rules 1 to 11, version names internal only, CSV logs, data rules and the one exception | |
| `.agents/memory/compute-and-licences.md` | Colab (TRC only if a placement comes; not available); Kaggle for CGS research only, private, no weights published (decision 30); TRC spend capped first; CC BY-NC eval sets internal only | Owner decisions, 2026-12-09 and 2026-12-15 |
| `.agents/memory/storage-private-hf.md` | Train on Colab (TRC after S0, if a placement comes), never on the owner's computer; artifacts only in private Hugging Face repositories; CSV rows to git; CPU runs in CI or Colab | Owner decision 24, 2026-12-09 |
| `.agents/memory/legacy-archive.md` | How the legacy files are used: evidence only, never code to copy or run; their plans to publish weights are overridden | |

## 4. How the system actually works

The documents depend on each other in one direction:

1. The owner's decisions in `docs/ROADMAP.md` §11 come first; they are newer
   than `CGS_CONTEXT.md` and win where it is older. `CGS_CONTEXT.md` decides
   everything else. Legacy files are history only.
2. `docs/lineage.md` records what was built and run before, with conflicts.
3. `docs/ARCHITECTURE.md` names the v6.0 modules and the hypotheses (H1 to H6).
4. `docs/contracts/` fixes, per module, its inputs and outputs, invariants,
   liveness test, ablation task and pass/fail rule, before code.
5. `docs/ROADMAP.md` orders the work: contracts, CPU ladder, throughput benchmark,
   baseline race and v6.0, ablations, final candidate.
6. `docs/EVAL.md` fixes the metrics and settings every run reports with;
   `results/*.csv` holds every run.
7. `docs/VISION.md` states the questions; `docs/RESEARCH.md` and `docs/literature.md` hold the sources; `docs/PHILOSOPHY.md` states the behaviour.

Code, 2026-12-09 (`docs/HARNESS.md`):

- `src/cgs_l0_reference/selective_scan.py` is the specification of the Mamba-1
  scan as a per-step loop, with a chunked form checked against it; `run_l0.py`
  logs the checks.
- `src/cgs_harness/` measures any model: ladder rungs L1 to L3 in `train.py`,
  synthetic tasks in `synthetic.py`, bits per byte in `bpb.py`, throughput in
  `throughput.py`. It measures any model with `forward(idx, targets)`; so far it
  has run the transformer baseline in `gpt.py` and, through `src/cgs_v6/ladder.py`,
  v6.0 at tiny size.
- An experiment is a pre-registration in `results/prereg/`, its settings copied
  into `runs.py` (or a CLI call), then a run that calls `results_log.append_row`,
  which writes the CSV row and the config JSON and stamps `git_commit`.
- `src/cgs_v6/model.py` builds v6.0: embedding, self-vector and Fitra
  injections, Mamba blocks with the Hebbian memory added after block
  `n_layer/2`, tied output; loss = LM + 0.01 curiosity + 0.5 coherence.
  `after_step()` applies the slow rules after each optimiser step (the harness
  training loops call it when a model has it). `ladder.py` runs the
  pre-registered CPU ladder (`docs/V6.md`). The first rerun adds two options
  that leave the accepted design unchanged by default: `CGSConfig.cur_ema` and
  `cur_bias_correct` (the P12 stage 1 curiosity baseline), and
  `train_on_task(eval_every=N)` (the accuracy curve P16 is judged on).
- No data pipeline and no checkpoints yet. Checkpoints go through
  `hf_store.CheckpointStore` to a private Hugging Face model repository, one per
  run (`<ns>/cgs-ckpt-<stage>-<tag>[-<arm>]`), and stay out of git
  (`.gitignore`). CPU runs happen in the `CPU runs` workflow or on Colab;
  `results_log` takes the `hardware` label from `CGS_HARDWARE` there.
- GPU sessions (decision 30): a generated notebook reads the secrets, clones the
  repository into a temporary folder and calls `python -m cgs_harness.cloud`.
  `env` checks the GPU and secrets; `first-session` and `s3` run L0 and the
  throughput arms; `stage` runs one segment of a stage from `stage.STAGES`: it
  loads the newest checkpoint, trains on batches drawn from
  `batch_seed(seed, step)` until the stage ends or `runtime.session()` says 45
  minutes are left, evaluates, logs one row in `results/stages.csv` and saves.
  `resume-check` runs the unbroken arm on GPU 0 and the segmented arm (three
  processes of 1,000 steps) on GPU 1, then writes a judge row. Every command
  ends with `push`. `results_log.append_row` holds an `fcntl` lock on the CSV so
  the two GPUs' processes can append to one file.

## 5. Invariants

### 5.1 Rules for any agent working on CGS (CGS_CONTEXT.md §12)

1. Plan first. No model code until the module's contract in `docs/contracts/`
   exists. The six v6.0 contracts are accepted (decision 23) and `src/cgs_v6/`
   is built to them; a new module needs its contract first. (`CGS_CONTEXT.md`
   §12 states this rule from before the contracts existed; it is left as written.)
2. One module change per experiment, with a fixed seed and the same data and
   steps as its baseline.
3. Never treat loss alone as proof a module works. Require liveness and
   task-specific tests.
4. Pre-register pass/fail before running. Never move a threshold after seeing
   results.
5. Label every claim: **verified** (with source or run id), **reported**, or
   **hypothesis**. Never state an unverified number as fact.
6. Do not conflate Sidra or CGS with QZaki, Zaki Alpha or TWLM (or Wasl and
   Formatix). They are separate projects.
7. Compare across tokenisers in bits per byte only.
8. Log every run to a CSV in `results/` (config hash, seed, tokens, loss,
   metrics, wall-clock, VRAM). The sources of truth are `docs/lineage.md`,
   `docs/contracts/*.md` and `results/*.csv`.
9. Prefer pure-PyTorch reference implementations for correctness; check fast
   kernels against them.
10. **Teaching mode.** The owner wants ML-engineering concepts explained step by
    step as work proceeds. Explain why, not only what. Be concise.
11. Be honest about negative results. A failed validation is a valid outcome.

### 5.2 Repository rules

- `CGS_CONTEXT.md` is never edited by an agent.
- English and Arabic are equal in public text. Every user-facing string exists
  in both; Arabic is written natively, never machine-translated. The model
  itself is Arabic-primary (Egyptian dialect and MSA), English secondary
  (`CGS_CONTEXT.md` §1); that is about training focus, not messaging.
- Every public claim points to something that exists (the proof rule).
- No hype words and no em or en dashes in our files. See
  SAQR_AGENT_INSTRUCTIONS.md §1.5 and brand/SAQR_TECH.md.
- Every dependency gets a one-line reason in a dependency record
  (`docs/DEPENDENCIES.md`).
- Never commit secrets.
- Sidra, CGS and anything made from them are never released as open weights. No
  step uploads their weights, checkpoints or anything they can be rebuilt from.
  A D-MoE model built on Sidra or CGS is always closed. Public output is papers
  and reports only. Zaki models may be open weight and are never
  initialised or distilled from Sidra or CGS (`.agents/memory/no-open-weights.md`).
- Version labels (v1, v2, CGS-2, v5, v5.5, v6 and the rest) are internal
  experiment labels, not releases; every earlier one failed or is unfinished.
  Public text never uses them; refer to the report by its title and date.
- Training data never includes user data from any product, and no new
  synthetic data from other companies' models is added without the owner. The
  one exception, approved 2026-12-09, is Cosmopedia v2
  (`docs/ROADMAP.md` §11.2). OpenHermes-2.5 was dropped the same day. New
  identity and ethics data is written by Saqr Tech from `docs/PHILOSOPHY.md`.
- humanstatement.org is never crawled or trained on; its principles are studied
  and our own philosophy is written in our own words (`docs/PHILOSOPHY.md`). We
  align with the Pro-Human AI Declaration; we have not signed it.
- Every number comes from the pinned settings in `docs/EVAL.md` §9 and is
  published with its method; own runs are never mixed with numbers from papers
  or leaderboards.
- An unverified item that blocks future work is marked `[CONFIRM YYYY-MM-DD]`
  and listed in `docs/ROADMAP.md` §11.3. Questions that only reconcile old
  experiments are recorded in `docs/lineage.md` §6 as historical, not needed.
- Company training runs on Google Colab; TPU Research Cloud only if a placement
  comes (not available as of 2026-12-09, `docs/ROADMAP.md` §1.1). CGS research
  may run on Kaggle (decision 30, 2026-12-15): research only, every notebook,
  dataset and output private, no weights or checkpoints published or written to
  `/kaggle/working`, because Kaggle's terms are personal and non-commercial.
  TWLM and Zaki train on Colab, never Kaggle. Lightning AI is dropped. Closed
  Sidra and CGS work may run on private Colab, and on TRC, if a grant arrives,
  with a public write-up and no weights released (decision 12, 2026-12-09).
- Nothing is trained or stored on the owner's computer. Checkpoints, token
  files, datasets and result artifacts go only to private Hugging Face
  repositories (owner's account or the Saqr organisation), never Google Drive and
  never git; CSV rows go to git; CPU runs happen in CI or on a Colab CPU runtime
  (decision 24, `.agents/memory/storage-private-hf.md`).
- No VM, TPU or storage is created on the TRC Google Cloud project before the
  $1 hard spending cap and billing alert exist (step S0, `docs/ROADMAP.md` §1.5).
- ArabicMMLU and MadinahQA scores stay in a separate internal table and out of
  every public report until a legal reading says otherwise.
- CGS is measured against the transformer baselines `docs/ROADMAP.md` §4
  defines: GPT-2 124M, plain and tuned, trained by us on the same hardware,
  data and tokens; the claim of record is beating the tuned one. Measures:
  bits per byte, ARC, tokens per second and VRAM, and the public benchmarks in
  `docs/EVAL.md` §7 in English (MMLU, ARC, GSM8K) as well as Arabic (the OALL
  v2 task list, own run), with pythia-160m and mamba-130m as harness
  references. Pass marks are pre-registered before each run (rule 4); no CGS
  number exists yet. Owner rule, 2026-12-10: `SAQR_AGENT_INSTRUCTIONS.md` §1.6.

## 6. Quick lookup

| I want to… | Go to |
| --- | --- |
| Understand CGS from the owner's view | `CGS_CONTEXT.md` |
| Check what was run before and which numbers conflict | `docs/lineage.md` |
| Read the owner's legacy code and notes | `archive/legacy-2026/README.md` |
| See the modules, evidence and red flags | `docs/ARCHITECTURE.md` |
| Write or check a module contract | `docs/contracts/README.md` |
| Find the next step or its cost | `docs/ROADMAP.md` §6.1.1 and §11.4.2 (the next CPU rerun), §2 to §8 (the stages and costs) |
| See what v6.0 has run and what failed | `docs/V6.md` §3 |
| Run the CPU validation ladder | `docs/ROADMAP.md` §2, `docs/EVAL.md` §2 |
| Log a run | `results/README.md` |
| Check how a number must be produced and reported | `docs/EVAL.md` §9, §10 |
| Find a paper behind a design choice | `docs/RESEARCH.md`; recent work and proposed ablations in `docs/literature.md` |
| Check how Sidra and CGS should behave, or write identity and ethics data | `docs/PHILOSOPHY.md` |
| Check a dataset's licence | `docs/ROADMAP.md` §11.5 (training), `docs/EVAL.md` §7 (evaluation) |
| See the owner's decisions and open conflicts | `docs/ROADMAP.md` §11 |
| Set up TRC compute (only if a placement comes) | `docs/ROADMAP.md` §1.5, step S0 |
| Run a CPU check, or store a checkpoint | `.github/workflows/cpu-runs.yml`; `docs/ROADMAP.md` §1.6 |
| Check brand, voice or naming | `brand/SAQR_TECH.md`, `SAQR_AGENT_INSTRUCTIONS.md` §1 |
| Report or handle a security issue | `.github/SECURITY.md` |

## 7. Known drift, gotchas and open questions

- torch prints "Failed to initialize NumPy" at import. Harmless: NumPy is not a
  dependency on purpose (`docs/DEPENDENCIES.md`).
- On CPU, "native" fp16 and bf16 in the L0 checks are emulated by casting; they
  passed on CPU, which does not prove a GPU passes. The Colab notebook reruns L0
  on CUDA.
- Every notebook clones the private repository with the GitHub token secret and
  `REF = "main"`; set `REF` to a branch to run code that is not merged. Notebooks
  are written by `scripts/make_notebooks.py`: the hand-edited Colab notebook had a
  SyntaxError (a missing comma in the secrets `assert`), fixed on 2026-12-15 by
  regenerating it.
- Since PyTorch 2.4, `torch.cuda.is_bf16_supported()` returns True on a T4
  (emulated bf16). `throughput.pick_dtype` asks for native bf16 only
  (`including_emulation=False`), so "auto" means fp16 on a T4.
- Kaggle: the P100 was retired on 2026-09-15 and current PyTorch has no sm_60
  kernels, so pick GPU T4 x2; `cloud env --strict` stops on an unusable GPU.
  Secrets reach a notebook run from the web editor (Save & Run All); a
  secondary source says they do not reach kernels pushed through the API, so
  runs start from the editor. An open editor session idles out after about 20
  minutes; a saved version does not.
- On T4 x2 the throughput arms run one after another on GPU 0, not side by side:
  the reference scan's per-step cost is Python-bound, so a second process would
  change the measurement. The resume check uses both GPUs.
- Synthetic results on the transformer baseline (`results/harness.csv`): round 1
  (copy 1,500 steps, the other tasks 3,000) passed copy only; round 2 (10,000 steps) passed selective copy
  and induction, and MQAR missed at 0.885 against 0.90. The contracts compare
  against the transformer's measured scores, not a fixed mark.
- `git_commit` in a row ends in `+dirty` only when `src/`, `pyproject.toml` or
  `uv.lock` differ from the commit.
- `SAQR_AGENT_INSTRUCTIONS.md` and `brand/SAQR_TECH.md` are copies. When the
  originals change in SaqrCorp/Wasl or SaqrCorp/saqrcorp.github.io, copy them
  again.
- `CGS_CONTEXT.md` says "Saqr Corp"; the company was renamed Saqr Tech on
  2026-11-24. Our files say Saqr Tech; the context file is left as written. The
  legacy files say "Saqr Corp" too.
- `CGS_CONTEXT.md` is older than some owner decisions. Its §10 hardware line
  (Kaggle 2×T4 primary, Lightning AI secondary) is superseded by decision 4
  (Colab, and TRC if a placement comes) and, for CGS research, decision 30
  (Kaggle allowed, research only, private). Do not reintroduce Lightning AI, and
  do not use Kaggle for anything but CGS research.
- TRC is not available and was never granted. The application (TRC's interest
  form) was sent on 2026-05-24 and has had no reply; TRC is oversubscribed,
  takes one submission per person and gives no status updates
  (`docs/ROADMAP.md` §1.1). Confirmed by the December 2026 audit
  (SaqrCorp/saqrcorp.github.io `brand/audit/2026-12/10-founder-decision-brief.md`
  decision 13, `09-roadmap.md` §9.7), which found other repositories calling
  TRC accepted; §1.1 no longer uses that word. Every TRC line in the plan is
  conditional on a grant that has not come: plans that rely on TRC are blocked
  until a grant arrives, free Colab is the only training compute, and S0 ($1
  cap) stays the precondition. The form
  said weights would be released openly; that was before decision 12, so if TRC
  ever writes, answer that the write-up is public and the weights stay closed.
- The v5 runs (`0pqeyiqn`, dual T4) were trained on Kaggle (December 2026 audit,
  decision 13). Their weights stay internal: Kaggle's terms allow only internal,
  personal, non-commercial use, and CGS weights are never open anyway
  (section 5.2, `docs/lineage.md` §1).
- `CGS_CONTEXT.md` §11 lists OpenHermes and Cosmopedia-v2. The owner kept
  Cosmopedia v2 as the only third-party synthetic data (`docs/ROADMAP.md` §11.2,
  risk notes kept) and dropped OpenHermes-2.5 (decision 17). Do not reintroduce it
  from the context file. It also lists a humanstatement.org crawl: never crawled
  or trained on (decision 18).
- Four owner items from 2026-12-15, g to j, `[CONFIRM 2026-12-15]` in
  `docs/ROADMAP.md` §11.3: private Kaggle datasets as a checkpoint store
  (recommended: no), the resume-equivalence rule, the first long Kaggle stage and
  its data, and the quota plan. None blocks the first Kaggle session.
- Six open owner items, a to f, all `[CONFIRM 2026-12-10]` in
  `docs/ROADMAP.md` §11.3, from the 2026-12-10 documentation audit: how SV-L and
  FI-L get another chance; which curiosity design v6.0 carries after P12; the
  unit of σ in the noise gate; 3 seeds per ablation arm; the held-out set and
  byte rule for bits per byte; the head-to-head size. None blocks the first CPU
  rerun. The contract thresholds, the ablation size, the modded-nanogpt pin rule
  and merging so the notebook can clone `main` were accepted on 2026-12-09
  (decision 23, §11.4.1). Hindawi books
  only through the CC BY 4.0 `mohres/The_Arabic_E-Book_Corpus` (decision 20);
  AlGhafa, ALRAGE and MMLU-HT run internally, scores labelled "own run" (decision
  21); HellaSwag dropped entirely (decision 22).
- Ablations from `docs/literature.md` are in `docs/ROADMAP.md` §6.1 (P1 to P6)
  and §6.1.1 (P7 to P16, the second pass). The owner accepted the second-pass
  recommendations on 2026-12-09 (decisions 25 to 29, §11.4.2): the noise gate P7
  for every bits-per-byte gain mark (gain ≥ max(mark, 2σ), σ from 3 baseline
  seeds; no gain mark is judged before σ exists); the contracts' §4 "Accepted
  tightening" checks are recorded without a pass/fail mark for one run, then
  binding in the following pre-registration; the next CPU rerun is P12 stage 1
  and P16; then the Hebbian grid P8, then P9 and P1 as separate one-module runs;
  the self-vector stays and SV-P1 must also beat a learned input bias and a
  frozen vector (P11). P2 to P6, P10's arms, P12 stage 2 and P13 are still
  proposals. Accepted thresholds did not move.
- The first CPU rerun (P12 stage 1 and P16) is code and a pre-registration only;
  nothing of it has run, not even a smoke test, because CPU runs happen in the
  `CPU runs` workflow (decision 24). Its new choices appear in the Actions tab
  only once the workflow file is on `main`. P16 is six arm runs in three
  dispatches (`v6-p16-lr…`), then `v6-p16-judge` on the same branch, one at a
  time so the CSV appends do not collide; its
  wall clock per dispatch is a guess (80 to 160 minutes) against the workflow's
  180-minute limit. The P12 per-step log goes to the workflow log only.
- The 2026-12-10 documentation audit left these as they are: the math minus
  sign (U+2212) in formulas is not a dash; the CI job name in
  `.github/workflows/ci.yml` still says "baseline L1 to L3" because renaming a
  check can break a required-check rule; `src/cgs_harness/hf_store.py` still says
  "TRC after S0" in its docstring; frozen pre-registrations keep their wording
  (`s3-throughput-gpt2-124m.md` says v6.0 has no code); there is no root
  `README.md`, `AGENTS.md` and `CLAUDE.md` are the entry points.
- The fourth literature pass (`docs/literature.md` §18, 2026-12-15) reports a
  selective SSM at chance on recall beyond 32 pairs, Mamba's induction running
  through its short convolution, seed noise as large as recipe differences at
  151M, and an fp16 layout change moving a model 0.58x as much as a new seed.
  Its proposals P22 to P25 are not decisions.
- The third literature pass (`docs/literature.md` §17, 2026-12-10) found that
  MMLU and GSM8K carry no signal below about 150M to 400M parameters, that
  letter-answer MMLU is biased against recurrent models, that the OALL v2 copies
  of ArabicMMLU have 3% to 5% defective items, and that a 16-bit recurrent state
  drifts at inference. P17 to P21 there are proposals; until the owner accepts
  them, `docs/EVAL.md` is unchanged apart from one label.
- CU-L cannot see the curiosity baseline: in eval `μ` is a frozen scalar, so
  Spearman(S, loss) equals Spearman(e, loss). The CU-I2 value 0.136 in
  `v6-l5-20261209T180020Z` is the minimum single-step S̄, not the mean
  (`docs/literature.md` §16.3).
- With `s` frozen, the self-vector is exactly a learned input bias, and Fitra is
  exactly a per-token edit of the input embedding table (`docs/literature.md`
  §16.2, §16.4). Inference-time liveness tests cannot show either is more.
- Settled, not to be asked again (`docs/ROADMAP.md` §11.3 and §11.4):
  closed work on private Colab and on TRC with a public write-up and no weights;
  the $1 TRC cap; `KarimSaqr/Sidra-300m` stays private; Hindawi, the unlicensed
  OALL copies and HellaSwag (decisions 20 to 22); Arabic-primary; 10M to 50M ablations then 100M; English round 1; calibration
  has no planned module; the "Iqra 1.0" GGUF preview is overridden; meta tokens,
  hierarchical Fitra and tool-calling tokens are out of scope for v6.0.
- History only (`docs/lineage.md` §6): the 6.87 loss, the code behind run
  `0pqeyiqn`, whether CGS-2 ran, the 2026-08-02 state, where
  `CGS-0.0.1_Project.md` fits, the v4 report, SIDRA_V5_FINDINGS,
  MODULE_LIVENESS_CRITERIA, the v5.5 pseudocode and the list of sizes run. v6.0 is
  built from the contracts, so none of these is asked.
- The legacy files contradict the published v5 report: the owner's design notes
  say v5 ran with `ff_lr = 0.0`, the curiosity loss out of the total and the SV
  updater off (`docs/ARCHITECTURE.md` §3.3). Their code has faults that look like
  working modules (random drift references, a self-update rate of 1.0,
  renormalised Hebbian weights, a generator with no cache); see
  `docs/contracts/README.md` §2 and each contract's §6.
- `CGS.py` fails to import on Python 3.12 and 3.13 (`SidraConfig` undefined) and
  imports on 3.14 only because annotations are lazy there.
- The archived notes in SaqrCorp/Wasl `docs/archive/sidra/` are history, not the
  design. The how-to there plans to publish weights, which section 5 overrides.
- The Open Arabic LLM Leaderboard accepts only public models with an open
  licence, so Sidra and CGS are evaluated on its tasks on our own compute and
  never submitted.
- `CGS_CONTEXT.md` §7 has the CPU ladder on the owner's CPU, and decision 12
  said the same. Decision 24 supersedes both: CPU runs go through the `CPU runs`
  workflow or a Colab CPU runtime. The runs logged on 2026-12-09 before it
  (`hardware` `cpu-x86_64`) ran in [code]smith's cloud sandbox, not on the
  owner's computer.
- Hugging Face counts deleted files toward the 100 GB private limit while the
  history still holds them; only `super_squash_history` (irreversible, the
  owner's call) frees the space. Limits on commits and repository creation are
  not published (`docs/ROADMAP.md` §1.6).
- GitHub lists a `workflow_dispatch` workflow in the Actions tab only once the
  file is on the default branch. `CPU runs` is on `main`: start it from the
  Actions tab or with `gh workflow run cpu-runs.yml --ref <branch>`; a new choice
  appears only once its line is on `main`. Rows it pushes with the workflow token do not trigger CI.
- The parent session called the storage decision "decision 21"; the roadmap
  already used 21 (AlGhafa) and 23 (contracts), so it is recorded as decision 24.
- Colab's free tier publishes no usage limits or GPU types, so the calendar is
  set from the throughput benchmark's usage log, not in advance.
- `mamba-ssm` and `llm.c` need CUDA; TRC TPUs, if a placement comes, need the
  pure-PyTorch reference or a port.
- If a TRC placement comes: TPU Research Cloud TPUs are free, but the Google Cloud VMs and storage they
  need are billed, and Google's alerts-only budgets do not stop spend; step S0
  adds a hard cap (decision 5).
- Mixture-of-experts research lives in SaqrCorp/D-MoE-Research; do not
  duplicate it here.

## 8. Update protocol

| Your change | Update |
| --- | --- |
| New file or folder | A row in section 3 |
| Changed behaviour | The file's row in section 3, and section 4 |
| New dependency | The dependency record, then section 2 or 4 if it changes how things work |
| New gotcha or drift found | A bullet in section 7 |
| Fixed something in section 7 | Remove or update that bullet |
| A run | A row in `results/*.csv`; update `docs/lineage.md` if it settles a conflict |

Then append one row to `CHANGELOG.md`:
`| YYYY-MM-DD | <agent or handle> | <scope> | <one imperative line> | <paths> |`
