---
name: The legacy Sidra and CGS files are evidence, not code
description: archive/legacy-2026/ is read-only history; never import, run or copy its code, and never follow its plans to publish weights.
---

**Rule.** `archive/legacy-2026/` holds the owner's older Sidra and CGS files
(model code, design notes, the v5 note and report, a training guide). They are
read-only. Never edit them, import them, run them, or copy their code into new
modules. v6 code is written from the contracts in `docs/contracts/`, each of
which lists the faults found in this code (§6) and the check that must catch
them. Numbers taken from these files are labelled **reported** (from the file),
or **verified (code)** when the code was read but not run.

**Why.** Received 2026-12-09, after CGS_CONTEXT.md rule 1 (plan first, no code
before contracts). Reading them found faults that make dead modules look alive:
random drift references, a self-update rate of 1.0 that replaces the
self-vector, Hebbian weights renormalised every step, a slow buffer that only
updates in eval, a generator with no state cache, and design notes that say
v5 ran with its Hebbian, curiosity and self-update paths switched off. Copying
the code would carry those faults into v6.

**How to apply.**
- Cite a file and line (`sidra.py:404`) when using it as evidence.
- Precedence: the owner's decisions in `docs/ROADMAP.md` §11, then
  CGS_CONTEXT.md, then these files. The files were scattered over months and
  conflict with each other; the higher source wins and no conflict needs an
  owner answer. Record conflicts in `docs/lineage.md`.
- Their version labels name internal experiments, all failed or unfinished,
  never releases. Questions that only reconcile them are historical, not needed
  (`docs/lineage.md` §6).
- The preplan's public "Iqra 1.0" GGUF preview and the push to
  `KarimSaqr/Sidra-300m` are overridden by no-open-weights.md.
- The files say "Saqr Corp" and use version names. Never quote either in public
  text.
- Never add weights, checkpoints or W&B exports with model state here.
