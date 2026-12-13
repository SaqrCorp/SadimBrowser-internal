# Vision: D-MoE-Research

Status: research plan, written 2026-12-09 and revised the same day after the
owner clarified what "dynamic" means (O16 in `docs/ROADMAP.md`). Only E0's CPU
checks have run (`docs/E0.md`). Every claim below links to a source and carries
a label: **verified** (we checked it ourselves, in a run, in code or in the
source's own text), **reported** (the source's claim, not reproduced by us) or
**hypothesis** (ours, untested). Numbers we computed are marked as estimates.
Anything not checked is marked `[CONFIRM 2026-12-09]`.

## 1. The idea

**The inspiration.** H-Net ([Hwang et al. 2025](https://arxiv.org/abs/2507.07955))
removes the fixed tokenizer from a language model. A small byte-level network
reads the input, and a learned "dynamic chunking" module decides where each
chunk ends, from the content and its context. Only the chunk boundaries go on
to the large main network, so the model spends its large compute where it has
decided a new unit starts, instead of where a fixed vocabulary says a token
starts. A loss term holds the average compression near a chosen ratio while
each boundary stays free (verified, paper section 2.2 and the official code
`hnet/modules/dc.py`). The paper reports that this matches or beats a
BPE-token Transformer at the same compute (reported).

**The D-MoE idea, in the owner's terms.** Dynamic chunking lets the model
decide its own chunk boundaries instead of a fixed tokenizer. By the same
idea, D-MoE (dynamic mixture of experts) lets the model decide its own expert
computation for each token instead of a fixed top-k and a fixed expert setup.
H-Net is the inspiration, not the design: D-MoE is designed from the
mixture-of-experts literature (`docs/ARCHITECTURE.md`), and H-Net's own
techniques appear there only as optional variants, labelled as such.

### 1.1 What "dynamic experts" means here

A mixture-of-experts (MoE) layer replaces one feed-forward block with many
smaller ones ("experts") and a router. In Switch, GShard, Mixtral, OLMoE and
Qwen3 the router sends every token to the same number of experts, top-1, top-2
or top-8, in every layer (verified for the configs we read;
[Switch](https://arxiv.org/abs/2101.03961),
[GShard](https://arxiv.org/abs/2006.16668),
[Mixtral](https://arxiv.org/abs/2401.04088),
[OLMoE](https://arxiv.org/abs/2409.02060),
[Qwen3](https://arxiv.org/abs/2505.09388)).

D-MoE makes two things learned instead of fixed. Definitions:

- **Dynamic compute per token (the core, decided).** For token t in layer l,
  the router picks a set of experts R_l(t) whose size k_l(t) = |R_l(t)| is a
  learned, content-dependent number, from 0 up to a cap. The model is trained
  under a budget on the average, E[k] = k_target, not on each token. So a token
  may take 0 experts and another 6, as long as the average holds. The feed-forward
  compute of the token is proportional to k_l(t).
- **Dynamic expert set (tested later, O17 decided 2026-12-09).** The number of experts N_l in a layer, or
  the experts themselves, change during training: experts are added, split,
  merged or pruned. This is a second, separate meaning. `docs/ARCHITECTURE.md`
  section 3.3 evaluates it. The owner decided to test it only in E5, after
  the per-token design settles, because it changes the total parameter count and
  so moves the axis the main comparison is measured on (hypothesis).

Published work supports the per-token idea (all reported):

- Top-p routing used fewer than two experts per token on average, and lower
  layers took more experts than upper ones
  ([Huang et al. 2024](https://arxiv.org/abs/2403.07652)).
- A ReLU router with a sparsity penalty whose weight is adapted toward a target
  beat top-k routing at matched compute
  ([ReMoE](https://arxiv.org/abs/2412.14711)).
- Zero-computation experts let a 560B model activate 18.6B to 31.3B parameters
  per token, about 27B on average, with a controller holding the average
  ([LongCat-Flash](https://arxiv.org/abs/2509.01322)).
- Null experts cut 14.5% of FLOPs in a Mixtral fine-tune with a 1.69-point
  ARC-C gain ([AdaMoE](https://arxiv.org/abs/2406.13233)).

## 2. The question

> At a fixed training budget, does a model that decides its own number of
> experts per token reach lower held-out loss than the same model with a fixed
> top-k at the same average active compute, or the same loss with less
> compute? Does the gain come from the content-dependent decision rather than
> from varying k at random? And does the answer differ between Arabic and
> English tokens?

The second sentence matters. A model with a variable k could improve simply
because varying k changes training, not because the router chooses well. E1
includes a control in which each token's k is drawn at random from the same
distribution (`docs/ROADMAP.md`, E1).

## 3. Why Saqr Tech asks it

- **Compute is the constraint.** The budget is $0 for compute: Colab's free
  tier, one T4 per session. TPU Research Cloud is not available: the owner
  sent its interest form on 2026-05-24 and has had no reply, and its use
  would need a hard spending cap first (S0). Kaggle is not used: its terms
  limit it to personal, non-commercial use (`docs/ROADMAP.md` section 1). A
  method that spends compute only where a token needs it fits that budget.
- **Arabic is under-served.** Recent work finds that MoE models route
  low-resource languages through language-specific experts in early and late
  layers ([Bandarkar et al.](https://arxiv.org/abs/2510.04694),
  [Chen et al.](https://arxiv.org/abs/2601.14050)), and that routing for a
  low-resource language can collapse in deep layers until continued pretraining
  fixes it ([Bar Joseph et al.](https://arxiv.org/abs/2605.17598)) (reported).
  LongCat-Flash reports that English tokens received more compute than Chinese
  and math tokens (reported, appendix A.1). Nobody we found has measured how
  many experts Arabic tokens take under dynamic routing. That is a result we
  can publish whatever its sign.
- **It builds on Zaki.** Zaki is Saqr Tech's own small language model
  (ZakiPipeline). D-MoE starts from tiny models trained from scratch and then
  converts a small Zaki checkpoint into a D-MoE model (`docs/ROADMAP.md`).

## 4. What success looks like

1. A plotted frontier of static top-k models (k = 2, 3, 4) at equal training
   tokens, with a D-MoE point at an average of 3 experts that lies below it by
   more than the pre-registered margin, and below the random-k control
   (`docs/EVAL.md` section 9).
2. A routing report: average experts per token by layer, by language (Arabic
   MSA, Egyptian Arabic, English), by token type, and per byte of text.
3. A D-MoE model converted from a small Zaki checkpoint that keeps the
   parent's quality while using fewer FFN FLOPs per token on average.
4. Code and a write-up others can rerun on free hardware.

A negative result (no gain over the static frontier, or no gain over random k)
is still a result. We report it as measured.

## 5. What this repository is not

- **Not H-Net.** D-MoE keeps the fixed tokenizer and the standard Transformer
  layout (`docs/ARCHITECTURE.md` section 1). It borrows H-Net's idea, a learned
  decision in place of a fixed rule, not its architecture.
- **Not CGS.** Sidra and its CGS line (Mamba blocks, TTT layers, curiosity
  module; Wasl `docs/archive/sidra/`) live in SaqrCorp/CGS-Research. The
  experiments in this plan start from scratch or from Zaki. A D-MoE model built
  on Sidra or CGS is closed work: allowed on TRC, if a grant arrives, with a
  public write-up and no weights, and on private Colab (owner decisions, 2026-12-09;
  `docs/ROADMAP.md` section 1). Closed code, checkpoints and data never enter
  an open release.
- **Not a frontier model.** The largest model in the plan is the Zaki alpha at
  about 0.5B parameters (optional experiment E7). It was trained on Kaggle, so
  its weights, and anything converted from them, stay internal.
- **Not a product.** Wasl may serve a D-MoE model later. That is a separate
  decision.

## 6. Weights and lineage

The rules are in `.agents/memory/model-lineage-and-weights.md`:

- D-MoE models built on Zaki may be released as open weights, decided per
  model. ZakiPipeline decision D1 (revised by the owner on 2026-12-09) allows
  open Zaki weights, so a model converted from a Zaki checkpoint needs no
  exception. The licence is open decision O1 (`docs/ROADMAP.md`, section 7;
  Apache 2.0 recommended, `[CONFIRM 2026-12-09]`).
- Anything built on Sidra or CGS is never released as open weights. Its
  checkpoints stay in private repositories; `KarimSaqr/Sidra-300m` on Hugging
  Face stays private (owner decision, 2026-12-09).
- No initialisation from and no distillation from another company's model.
  This is the founder rule in Wasl `.agents/memory/no-third-party-distillation.md`.
  Public papers and their methods are fine; their weights and outputs are not
  training inputs. H-Net's experiment that initialises its main network from
  a Llama 3.2 checkpoint (the paper's appendix on distilling token-level
  models) is an example of what this repository does not do.
