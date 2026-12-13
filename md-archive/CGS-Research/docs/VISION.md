# CGS: vision and research questions

Status: plan, rewritten 2026-12-09 to follow [CGS_CONTEXT.md](../CGS_CONTEXT.md),
which outranks the published report and earlier plans. The owner's later
decisions ([ROADMAP.md](ROADMAP.md) §11) win where CGS_CONTEXT.md is older;
legacy files are history only. Research has restarted after months paused. The
v6.0 model is built (`src/cgs_v6/`) and has run the CPU ladder at tiny size
([V6.md](V6.md) §3); no data pipeline, trained model or GPU run exists. Labels follow CGS_CONTEXT.md rule 5: verified, reported or
hypothesis. Open items that block work are listed in
[ROADMAP.md](ROADMAP.md) §11.3.

## 1. What CGS is

Sidra (سدرة) is the model; CGS is the architecture family. Both are built from
scratch, not fine-tuned from another model (CGS_CONTEXT.md §1). The name expands
to "Continually Growing Self-aware", as in the
[published report](https://saqrtech.sqr.workers.dev/en/research/sidra-cgs-report/)
(decision 1).

The owner's thesis (CGS_CONTEXT.md §1, hypothesis): a model that lives in time.

- Weights or state that adapt during inference (the Hebbian memory).
- A persistent identity vector (the self-vector).
- An internal curiosity signal that gates how strongly it updates.
- A constitutional ethical prior, Fitra, built into the model rather than given
  as a prompted persona.

The efficiency vision, added in November 2026: CGS should be much faster and
less demanding than transformers and tuned transformers, in the model, the
training pipeline and the tokeniser, and match transformer quality at a fraction
of the resources. CGS_CONTEXT.md calls it "a hypothesis to measure, not a result".
The baseline race in [ROADMAP.md](ROADMAP.md) §4 measures it.

The modules, their evidence and their red flags are in
[ARCHITECTURE.md](ARCHITECTURE.md). The version history and its conflicts are in
[lineage.md](lineage.md).

### 1.1 Language

Sidra is Arabic-primary (Egyptian dialect and Modern Standard Arabic), English
secondary (CGS_CONTEXT.md §1, settled). Public text still treats English and
Arabic as equals (`brand/SAQR_TECH.md` §6): that rule is about messaging, not the
model's training focus. The baseline race runs English first only for a cleaner
architecture signal, then Arabic ([ROADMAP.md](ROADMAP.md) §4).

### 1.2 Not CGS

QZaki (a Qwen2.5-1.5B QLoRA fine-tune with an Observer model), Zaki Alpha (a
separate from-scratch pretraining family), TWLM and TWLM Playground, Wasl and
Formatix are separate projects (CGS_CONTEXT.md §1). Results, data and decisions
from them are never attributed to CGS, and the reverse (rule 6).

### 1.3 Internal and public names

v1, v2, CGS-2, v5, v5.5, v6 and the other labels in [lineage.md](lineage.md) are
internal experiment labels, not releases. Every earlier one is a failed or
unfinished experiment; none was released or shipped. The planned v6.0 baseline
and v6.x ablations are internal experiments too. Public text (reports, papers,
the website) never uses these labels; the published report says internal
iteration numbers are not public versions.

## 2. The problem CGS targets

The published report states it in three sentences:

- A trained language model's weights are fixed.
- Teaching it something new means retraining, fine-tuning, or putting the
  information in the context window.
- Retraining and fine-tuning cost compute; a long context costs latency, and what
  it holds is gone when the session ends.

The journal post adds catastrophic forgetting: losing what was learned before
while learning from a stream of new data
([Sidra CGS research notes, 2026-05-20](https://saqrtech.sqr.workers.dev/en/journal/sidra-cgs-research-notes/)).

## 3. Research questions

Each question maps to hypotheses in [ARCHITECTURE.md](ARCHITECTURE.md) §6 and to
a stage in [ROADMAP.md](ROADMAP.md).

| ID | Question | Hypothesis | Where it is tested |
|---|---|---|---|
| Q1 | Liveness. Does each module do what its contract says, measured by switching it off, not by the training loss? | H1 | CPU ladder L4 and the v6.0 run |
| Q2 | Trainability. Does v6.0, with the v5.5 faults fixed, train to a healthy loss curve? | H2 | v6.0 baseline, [ROADMAP.md](ROADMAP.md) §5 |
| Q3 | Module design. Does each proposed change (SV Gated Friction, a learned Hebbian gate or delta rule, the Contextual Curiosity Filter, ASIDE, a new backbone) beat v6.0 on its own task? | H3 | Ablations, [ROADMAP.md](ROADMAP.md) §6 |
| Q4 | Efficiency. Does CGS match a tuned transformer at equal tokens, equal wall-clock and equal memory? | H4 | Baseline race, [ROADMAP.md](ROADMAP.md) §4 and §8 |
| Q5 | Memory. Can the model use a fact given at inference later, without losing what it knew? | H5 | Knowledge-injection tests, [EVAL.md](EVAL.md) §4 |
| Q6 | Tokeniser. Does a normalised Arabic tokeniser, and later a byte-level chunker, lower bits per byte at equal compute? | H6 | Tokeniser axis, [ROADMAP.md](ROADMAP.md) §7.1 |

Calibration, named in the published report, has no planned module
([ARCHITECTURE.md](ARCHITECTURE.md) §7). [EVAL.md](EVAL.md) §5 measures it on
any trained model. No planned module carries it.

A question is answered when its run is logged in `results/` against a
pre-registered pass mark and written up. A negative answer is a result (rule 11;
`brand/SAQR_TECH.md` §3).

## 4. What this plan does not claim

- It does not claim CGS works. No reported run has shown a healthy loss curve
  ([lineage.md](lineage.md)).
- It does not claim the efficiency vision holds; that is what §4 of the roadmap
  measures.
- It does not set a release date.
- It does not compare CGS with any product or company in public copy
  (`brand/SAQR_TECH.md` §6).
- The archived specification in SaqrCorp/Wasl `docs/archive/sidra/` is history
  (decision 9).

## 5. How results leave this repository

Sidra and CGS are never released as open weights. Public output is papers and
reports only ([AGENTS.md](../AGENTS.md) §5,
[.agents/memory/no-open-weights.md](../.agents/memory/no-open-weights.md)).

A paper or report may contain the method, data recipe, evaluation settings,
numbers with their uncertainty, and what failed. It may not contain Sidra or CGS
weights, checkpoints, or files from which they can be rebuilt, internal version
names, or scores on the CC BY-NC 4.0 sets (decision 3).

Public reports are in English and Arabic, both written natively, and every
benchmark number is published with its method (`brand/SAQR_TECH.md` §5 and §6).

## 6. Budget

The budget is $0. CPU validation runs in CI or on a Colab CPU runtime, never on
the owner's computer, and every artifact is kept in private Hugging Face
repositories ([ROADMAP.md](ROADMAP.md) §1.6, decision 24). GPU runs use Google
Colab's free tier, the only training compute. Larger runs would use TPU
Research Cloud only if a grant arrives (the application was sent on 2026-05-24
and has had no reply), after a hard spending cap and a billing
alert are set on the Google Cloud project (step S0, the billing guard, $1 cap).
Closed Sidra and CGS work may run on private Colab, and on TRC, if it comes,
with a public write-up and no weights ([ROADMAP.md](ROADMAP.md) §1.1). Kaggle is out
for company use (its terms allow personal, non-commercial use) and Lightning AI is
dropped, superseding CGS_CONTEXT.md §10. Details and time
estimates are in [ROADMAP.md](ROADMAP.md) §1.
