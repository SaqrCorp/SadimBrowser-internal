---
name: How CGS research is planned and reported
description: Owner decisions in ROADMAP §11, then CGS_CONTEXT.md, then legacy files as history; rules 1 to 11 bind every agent; version labels name internal experiments, never releases; runs are pre-registered and logged to CSV; data has one named third-party exception; every number carries its method.
---

**Rule.**
- Precedence: (1) the owner's decisions made in this project's sessions,
  recorded in `docs/ROADMAP.md` §11, which are newer and win where
  `CGS_CONTEXT.md` is older (compute, data, weights, evaluation); (2)
  `CGS_CONTEXT.md`, which outranks the published report and every plan here and
  is never edited by agents; (3) the legacy files in `archive/legacy-2026/` and
  earlier notes, as history only. Conflicts among the lower sources need no
  owner answer.
- Rules 1 to 11 of `CGS_CONTEXT.md` §12 bind every agent (copied in `AGENTS.md`
  §5.1): contracts before code; one module change per experiment; liveness and
  task tests, not loss alone; pre-registered pass marks; every claim labelled
  verified, reported or hypothesis; no conflating with QZaki, Zaki Alpha or
  TWLM; bits per byte across tokenisers; CSV logs; reference implementations
  first; teaching mode (explain why, step by step, concisely); honest negatives.
- Version labels (v1, v2, CGS-2, CGS-0.0.1, sidra-3m, v4, v5, v5.5, the 10M
  prototype, the v6 documents) are internal experiment labels, not releases.
  Every one of them is a failed or unfinished experiment; none was released or
  shipped. The v6.0 baseline and v6.x ablations are planned internal
  experiments. Public text (reports, papers, the website) never uses the labels
  and refers to the report by its title and date.
- The CGS expansion is the published one, "Continually Growing Self-aware"
  (owner decision, 2026-12-09).
- The archived notes in SaqrCorp/Wasl `docs/archive/sidra/` are history
  (owner decision, 2026-12-09).
- Test sets: publish the method and a small sample only; the scored split stays
  private (owner decision, 2026-12-09).
- Run logs are CSV files in `results/` (`results/README.md`). This replaced the
  earlier JSON choice on 2026-12-09.
- Training data never includes user data from Wasl or any other product. No new
  synthetic data from other companies' models without the owner. The one
  exception, approved by the owner on 2026-12-09, covers Cosmopedia v2 by name
  only (`docs/ROADMAP.md` §11.2); OpenHermes-2.5 was dropped the same day
  (decision 17). New identity and ethics data is written by us from
  `docs/PHILOSOPHY.md` (decision 19); humanstatement.org is never crawled or
  trained on (decision 18). It is not a reversal of
  the rule. ASIDE is used as a method only, never with its GPT-4 data.
- Every number is produced under the pinned settings in `docs/EVAL.md` §9 and
  published with its method. Numbers from papers or leaderboards are sanity
  checks, never pass marks, and never mixed into tables of our own runs.
- An unverified item that blocks future work is marked `[CONFIRM YYYY-MM-DD]`
  and listed in `docs/ROADMAP.md` §11.3. Questions that only reconcile old
  experiments are recorded in `docs/lineage.md` §6 as historical, not needed,
  and are not asked.

**Why.** The owner wrote `CGS_CONTEXT.md` on 2026-12-09 after reviewing the
earlier plan; it reflects what was actually built and run. The published report
says CGS has no released model and that iteration numbers are not public
versions. `brand/SAQR_TECH.md` §5 requires method and numbers together, and §3
commits to publishing what did not work. SaqrCorp/Wasl
`.agents/memory/no-third-party-distillation.md` keeps other companies' model
outputs out of Saqr training data; the owner made one named exception.

**How to apply.**
- Before writing about CGS, read `CGS_CONTEXT.md` and `docs/ROADMAP.md` §11,
  then `docs/lineage.md` and `docs/ARCHITECTURE.md`. A direction is not a result.
- Never write that a labelled version was released, shipped or worked.
- Before code for a module, complete its file in `docs/contracts/`.
- Before a run, commit its pass/fail rule; after it, add its CSV row, even if it
  failed.
- Before adding a dataset, record its licence and whether it is model-generated.
  If it is, and it is not Cosmopedia v2 (the one named exception), ask the owner.
- Before publishing, strip version names and CC BY-NC set scores.
- Behaviour principles live in `docs/PHILOSOPHY.md`, in our own words. Identity
  and ethics data is written from it by people, never by another company's model.
  We "align with" the Pro-Human AI Declaration; we have not signed it, and its
  text is never crawled, copied or trained on.
- Recent work is in `docs/literature.md`; its ablation ideas are in
  `docs/ROADMAP.md` §6.1 and §6.1.1; decisions 25 to 29 accepted P1, P7 to P9,
  P11, P12 stage 1 and P16, and the rest stay proposals until the owner accepts
  them. Gated DeltaNet-2's
  official code is non-commercial: never use it in company work.
- Dataset licences: `docs/ROADMAP.md` §11.5 and `docs/EVAL.md` §7. Model-made
  sets (MetaMathQA, NuminaMath, OpenHermes-2.5) are out under decision 6;
  only Cosmopedia v2 is excepted.
