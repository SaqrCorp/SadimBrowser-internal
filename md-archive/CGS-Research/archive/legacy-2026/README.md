# Legacy Sidra and CGS files (read-only archive)

Status: archived 2026-12-09. The owner found these files in old working folders,
untouched for months, and uploaded them so the plan in `docs/` can be checked
against them.

**These are historical sources, not the plan.** They predate December 2026 and
carry the old "Saqr Corp" branding; the company has been Saqr Tech since
2026-11-24. The files were scattered over months, so they conflict with each
other. They decide nothing. The order is: the owner's decisions made in this
project's sessions ([docs/ROADMAP.md](../../docs/ROADMAP.md) §11), then
[CGS_CONTEXT.md](../../CGS_CONTEXT.md), then these files as history. Where a file
here disagrees with either, or with another file here, the higher source wins and
the conflict needs no owner answer. Conflicts are recorded in
[docs/lineage.md](../../docs/lineage.md); nothing here is adopted by being
archived.

The version labels in these files (v5, v5.5, v6, sidra-3m, the 10M prototype and
others) are internal experiment labels, not releases. Every experiment they
describe failed or was left unfinished; none was released or shipped.

Rules for this folder:

- **Read-only.** Files are kept byte for byte as uploaded. Do not edit, reformat
  or "fix" them; record findings in `docs/` instead.
- **The `.py` files are archive only.** They are never imported, run, copied into
  new code or used as a starting point. This keeps rule 1 of
  CGS_CONTEXT.md §12: no model code before the module contracts in
  [docs/contracts/](../../docs/contracts/README.md) are complete. Their known
  faults are listed in those contracts so v6.0 does not repeat them.
- **No weights, ever.** Nothing in this folder, and nothing built from it, is
  released as open weights or uploaded to Hugging Face or any public host
  ([.agents/memory/no-open-weights.md](../../.agents/memory/no-open-weights.md)).
  Some files plan a Hugging Face push or a public GGUF preview; both are
  overridden.
- **Private.** This repository is private. Public reports never quote these files
  or their version names.

| File | What it is | Date in the file |
|---|---|---|
| `Sidra_CGS_v5_Research_Note_SaqrCorp.pdf` | Internal research note on the v5 experiment, run `0pqeyiqn` (W&B `sidra_1779251813`): telemetry for steps 3420 to 4960 and the run's config snapshot | 2026-05-20 |
| `Sidra_CGS_v5_Research_Report_Saqr_Corp.pdf` | Overview of the v5 experiment written for outside readers; its claims are checked in `docs/lineage.md` §3 | 2026 |
| `RESEARCH_GUIDE.md` | v5 "Research Edition" guide for `sidra-3m`, a small unfinished experiment: data sources and training steps | May 2026 (last updated 2026-05-22) |
| `SIDRA_V6_DESIGN.md` | First v6 design, never built: Mamba plus sliding-window attention, about 274M | May 2026 |
| `SIDRA_CGS_V6_PREPLAN_FINAL.md` | Second v6 plan, marked "Locked" but never built and superseded by CGS_CONTEXT.md §6: GatedDeltaNet-2 parallel hybrid and many added modules, about 310M | August 2026 |
| `current-state.md` | Notes on the unfinished CPU prototype and its last training state | 2026-08-02 |
| `sidra.py` | Experiment code, about 335M parameters by count (dim 896, 28 Mamba plus 4 attention layers) | none |
| `CGS.py` | Experiment code whose header claims about 100M; it counts to about 38M | none |
| `CGS_100M.py` | Experiment code whose header claims about 300M; it counts to 7,464,203 (the "10M-class" prototype) | none |
| `ASIDE.pdf` | Zverev et al., "ASIDE: Architectural Separation of Instructions and Data in Language Models", ICLR 2026, [arXiv:2503.10566](https://arxiv.org/abs/2503.10566) | 2026-02-09 (arXiv v4) |
