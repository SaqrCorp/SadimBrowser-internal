# Roadmap

Written 2026-12-09; compute moved from Kaggle to Colab and TPU Research Cloud
the same day (owner decision, section 1). TRC is not available: the
application was sent on 2026-05-24 and has had no reply, so free Colab is the
only compute and plans that rely on TRC are blocked until a grant arrives. E0's CPU checks ran on 2026-12-09
(`docs/E0.md`); nothing has run on a GPU or TPU yet. Every GPU-hour
figure is an estimate from `docs/ARCHITECTURE.md` section 5 (about 20 hours per
1B tokens for a tiny model on one T4 at an assumed 4 TFLOPS effective). E0
replaces the assumption with a measurement, E0b adds the TPU figure, and every
figure below is updated then.

Order: tiny models trained from scratch first (harness on Colab, long runs on
TPU Research Cloud once the TPU path works, blocked until a TRC grant
arrives), then a small Zaki checkpoint
converted to D-MoE. Each step has a hypothesis, a metric, a
baseline, an hour estimate and a rule for what happens next. Experiments E1
to E5 were reordered on 2026-12-09 after the owner clarified that D-MoE means
dynamic experts (O16): E1 now tests the per-token decision against static
top-k at matched compute, and its pass or fail rules are fixed in
`docs/EVAL.md` section 9.

## 1. Resources

Owner decision, 2026-12-09: Saqr Tech's training runs do not use Kaggle. They
run on Google Colab and on TPU Research Cloud. TRC is not available (below),
so free Colab is the only compute today.

- **Kaggle: not used for D-MoE.** Kaggle's Terms of Use say: "You will only
  use the Services for your own internal, personal, non-commercial use, and
  not on behalf of or for the benefit of any third party"
  ([kaggle.com/terms](https://www.kaggle.com/terms), as read by the owner on
  2026-12-09; the page did not render outside a browser for us). Training
  Saqr Tech's models is company use. Kaggle figures in this repository (30 T4 x2
  hours a week, 12-hour sessions, from ZakiPipeline `docs/RESEARCH.md` section
  6.2, and the 15.2M tokens per hour Zaki measured there) are kept as
  reference only.
- **Colab (free tier).** Colab's Additional Terms (last modified 2026-08-13)
  have no non-commercial clause. They forbid sharing account access, using
  someone else's account, and selling or renting access
  ([terms](https://research.google.com/colaboratory/tos_v6.html)). The FAQ
  says free notebooks run for at most 12 hours "depending on availability and
  your usage patterns", GPU access is "heavily restricted", limits are not
  published and fluctuate, Colab favours users who are actively programming,
  and using several accounts to get around limits is disallowed
  ([FAQ](https://research.google.com/colaboratory/faq.html)). So: one account
  per person, no account rotation, one GPU per session. The GPU type (we plan
  on one T4) and the weekly hours are not published. We plan with an assumed
  10 to 20 T4 hours a week. `[CONFIRM 2026-12-09]`
- **TPU Research Cloud (TRC).** Not available. The owner sent TRC's interest
  form on 2026-05-24 and has had no reply; the form says TRC is oversubscribed,
  takes one submission per person, gives no status updates and writes only if
  placement becomes possible. On 2026-12-09 the owner agreed to use TRC if a
  placement comes; that is not a grant, and none has arrived. Plans that rely
  on TRC (E0b and the long runs) are blocked until a grant arrives. The rest
  of this item applies only if TRC ever writes. Cloud
  TPUs are free for participants, who are expected to share their research
  ([TRC](https://sites.research.google/trc/about/)). Other Google Cloud
  services are not free: participants use small VMs to drive the TPUs and
  Cloud Storage buckets for data ([TRC FAQ](https://sites.research.google/trc/faq/)).
  Those are billed, so step S0 below comes before anything else on TRC. The
  TPU type, count and grant length are not known yet. `[CONFIRM 2026-12-09]`
  TPU code needs static shapes (`docs/ARCHITECTURE.md` section 4), which is
  step E0b.
- **No shared quota with the alpha.** D-MoE does not use Kaggle, so it no
  longer competes with the Zaki alpha's Kaggle hours (decision O5).
- **Closed work (Sidra and CGS).** A D-MoE model built on Sidra or CGS is
  closed. Owner decisions, 2026-12-09 (O8, O9):
  - On TRC, if a grant arrives: allowed, with a public write-up of the method
    and results and no weights released. TRC expects shared research
    ([TRC](https://sites.research.google/trc/about/)); the write-up is what
    closed work shares. It follows `docs/EVAL.md` section 6 like every public
    report.
  - On Colab: allowed in private notebooks (not shared publicly), on the same
    one-account-per-person terms as above.
  - Checkpoints of closed work go only to private Hugging Face repositories.
    `KarimSaqr/Sidra-300m` stays private (O10).
- **Never the founder's computer.** Founder decision 21, 2026-12-09: nothing
  is trained or stored on the founder's own computer. Training runs on Colab
  (TRC after S0 only if it ever offers a placement). CPU validation runs in CI on Blacksmith runners
  (`.github/workflows/cpu-tests.yml`, `e0-cpu-checks.yml`) or on a Colab CPU
  runtime.
- **Storage: private Hugging Face repositories only.** Same decision:
  checkpoints, token files, datasets and result artifacts are saved only to
  private Hugging Face repositories under the founder's account or the
  SaqrCorp org, never public. Google Drive is not a store. Sidra, CGS and
  anything built on them are never open weights. Result CSV rows are also
  committed to git. The Hub's own docs, read 2026-12-09 (`docs/RESEARCH.md`
  section 8):
  - A free user or org has 100 GB of private storage. Deleted files still
    count while git history references them. A history squash frees them,
    and the quota reflects it within 36 hours.
  - Free users get 1,000 Hub API requests and 5,000 file downloads per
    5 minutes (table dated September 2025, "subject to change"). Limits on
    commits and repository creation are not published, and neither is the
    free egress allowance (`[CONFIRM 2026-12-09]`).
  - Sizes (verified, `torch.save` of weights and AdamW state): T-dense
    0.49 GB, T-moe and T-dmoe 1.17 GB per checkpoint.
  - Retention: each run keeps its last 2 checkpoints plus the best by
    held-out loss (never training loss). Older ones are deleted and the
    history squashed after each deletion (`dmoe/hub.py`).
  - Frequency: E0 checkpoints every 30 minutes and at the end of each run.
    Its runs take minutes, so in practice once per run, and one invocation
    stores at most about 6.2 GB (computed). Long runs from E1 on checkpoint
    every 60 minutes. A 20-hour run uploads about 20 checkpoints (23 GB)
    and keeps about 3.5 GB. Because the quota updates up to 36 hours after a
    squash, plan as if up to 25 GB per long run counts at once (estimate).
    So run one long run at a time per account, and keep D-MoE under about
    30 GB of the 100 GB. Zaki's private repositories may share the same quota
    (`[CONFIRM 2026-12-09]`).
  - Requests: one checkpoint costs about 4 Hub API requests (an upload
    commit, an index read, a retention commit, a squash). E0 makes well
    under 100 per invocation, far below 1,000 per 5 minutes.

### S0: Cloud project with a hard spending cap (before any TRC resource)

Owner decision, 2026-12-09: no VM, TPU, bucket or other resource is created on
the TRC Google Cloud project until this step is done.

1. Create a Google Cloud project used only for D-MoE TRC work (open and
   closed), with its own billing account.
2. Set a hard cap of $1 (owner decision, 2026-12-09). Google Cloud offers spend cap budgets on a project "if
   supported for your service"; whether Compute Engine, Cloud TPU and Cloud
   Storage are supported is `[CONFIRM 2026-12-09]`
   ([budgets](https://cloud.google.com/billing/docs/how-to/budgets)). If they
   are not, set a budget that disables billing on the project automatically
   when reached ([disable billing with notifications](https://cloud.google.com/billing/docs/how-to/disable-billing-with-notifications)).
3. Add budget alert emails (for example at 50%, 90% and 100%) to the owner.
   An alerts-only budget "doesn't automatically cap" spending
   ([budgets](https://cloud.google.com/billing/docs/how-to/budgets)), so the
   alert is in addition to the cap, not instead of it.
4. Record here that S0 is done, with the date, the cap ($1), the alert
   thresholds and who receives them. Until then, no TRC use of any kind, open
   or closed.

A $1 cap leaves room for almost no billed VM or storage time, so a TRC run
must keep billed resources to a minimum (for example, data streamed from
Hugging Face instead of a bucket) and expect the cap to stop the project if
they grow. Which billed resources a TRC run needs on the TPU type granted is
`[CONFIRM 2026-12-09]`.

Known limits of the cap: budget notifications arrive with a delay, so some
cost can land after the limit; disabling billing stops every service in the
project and resources "might be irretrievably deleted"
([disable billing with notifications](https://cloud.google.com/billing/docs/how-to/disable-billing-with-notifications)).
So every checkpoint is also copied to a private Hugging Face repository, never
kept only in a Cloud Storage bucket.

## 2. Data, tokenizer and evaluation sets

- **Tokenizer:** the Zaki v0.3 tokenizer (SentencePiece, 32,768 entries, about
  40% Arabic; Zaki D5), shared with Zaki (decision O3, 2026-12-09). If it is
  not ready when E1 starts, train one to the same spec here and replace it
  later.
- **Training data:** the Zaki v1 mix proposal (FineWeb-Edu 45 to 55%,
  FineWeb2 `arb_Arab` 30 to 40%, `arz_Arab` and `ary_Arab` 2 to 3%, Arabic
  Wikipedia 3%, FineMath 3%, Stack-Edu 3%; ZakiPipeline `docs/ROADMAP.md`
  v0.2). Each tiny run reads the same 1B tokens in the same order.
- **Held-out sets:** separate Arabic and English held-out shards from the same
  sources, plus [FLORES+](https://huggingface.co/datasets/openlanguagedata/flores_plus)
  dev (`arb_Arab`, `arz_Arab`, `eng_Latn`) for routing on parallel sentences.
  See `docs/EVAL.md`.
- **Non-commercial test sets.** ArabicMMLU and MadinahQA (CC BY-NC 4.0) are
  run internally only, their scores kept in a separate internal table and out
  of every public report (owner decision, 2026-12-09; `docs/EVAL.md` section 6).
- **No third-party models.** No weights from another company's model are used
  to initialise, and no outputs are used as training data
  (`.agents/memory/model-lineage-and-weights.md`).

## 3. Phase 1: tiny models from scratch

Sizes are in `docs/ARCHITECTURE.md` section 5. Every run: 1B tokens (about 25
tokens per active parameter; [Chinchilla](https://arxiv.org/abs/2203.15556)
scales tokens with parameters, and its often-quoted ratio of about 20 tokens
per parameter is `[CONFIRM 2026-12-09]`, abstract only), the same data order, the same
learning-rate schedule, one seed unless stated.

### E0: Harness and throughput

- **Build:** the T-dense and T-moe models, the loop dispatch, global-batch
  balancing, router z-loss, fp16 with loss scaling, a checkpoint every 30
  minutes uploaded to a private Hugging Face repository, resume from it after a session ends without warning,
  and the export to stock `Qwen3MoeForCausalLM`. Runs on Colab, one T4.
- **Hypothesis:** the harness trains T-moe top-4 at no less than half the
  tokens per hour of T-dense.
- **Metric:** tokens per hour and effective TFLOPS on one T4; peak memory;
  max difference between our forward pass and the stock `transformers` forward
  pass on the exported file.
- **Baseline:** T-dense on the same harness.
- **Hours:** about 10 T4 hours (short runs only).
- **Next:** if MoE throughput is below half of dense, fix dispatch before E1
  (sorted gather, fewer kernel launches). If export logits differ by more than
  fp16 tolerance, fix export before anything is published.
- **Status (2026-12-09):** harness built (`dmoe/`, `docs/E0.md`); thresholds
  pre-registered in `docs/EVAL.md` section 8. CPU checks pass: gradient flow,
  overfit, bit-for-bit resume after SIGKILL, the fp16 scaler, and fp32 export
  to stock `transformers` (max logit difference 1.67e-6, routing 100%).
  H-E0 and the fp16 export check wait for the owner to run
  `notebooks/e0_colab_t4.ipynb` on a Colab T4. Stand-in tokenizer for E0
  only (O13, decided). The router stays in fp32 at inference, and the fp16
  export check compares with an fp32 stock router (O14, decided); the stock
  all-fp16 router agreed 99.61% to 99.76% on CPU and is still reported.
  Checkpoints, the token file and result rows go to private Hugging Face
  repositories, and runs resume from there (O15 as amended by founder
  decision 21, 2026-12-09).
- **Status (2026-12-10):** E1's D1 budget multiplier, the random-k control
  and the η sweep are built and tested on CPU (`docs/E0.md` section 3.7). A
  development sweep found no η that holds every layer within 0.05 of target
  on `micro-d1`; above about η = 0.001 the multiplier makes routing
  all-or-nothing (`docs/E0.md` section 5). Before E1 the owner chooses
  (`[CONFIRM 2026-12-10]`): (a) keep the loss term but update the router
  with plain SGD, so λ's size sets the step (keeps O20; untested, and it
  changes how the router learns from the language-model loss too); (b)
  control the hard count directly: a per-layer bias on the null logits
  before top-k, moved after each step by the count error, as loss-free
  balancing moves its biases ([Wang et al.](https://arxiv.org/abs/2408.15664))
  and as DTop-p's controller moves its threshold
  ([arXiv 2512.13996](https://arxiv.org/abs/2512.13996), reported). The
  stock Qwen3MoE router has no bias, so (b) means amending O20 (a stock file
  plus one bias per null expert, or our own loader); (c) relax the η rule to
  V1's own per-layer band (±0.2) and test again. Recommendation: (b), the
  only option with published evidence of holding a count during
  pretraining; if O20 must stand, (a).

### E0b: TPU port (only if TRC offers a placement, after S0)

**Status: blocked until a TRC grant arrives.** The application was sent on
2026-05-24 and has had no reply. The plan stays as written; S0 is its
precondition if a grant arrives.

- **Build:** the same models on TRC TPUs with fixed-size expert buffers (a
  capacity factor), since XLA recompiles on data-dependent shapes
  (`docs/ARCHITECTURE.md` section 4). Null experts need no buffer.
- **Hypothesis:** with a capacity factor of 1.5 to 2.0, under 1% of real
  expert assignments are dropped and the loss after a short run matches the
  dropless GPU run within seed spread.
- **Metric:** tokens per hour, drop rate per layer, loss against E0's GPU run
  at the same step.
- **Baseline:** the E0 run on Colab.
- **Hours:** a few TPU hours (estimate); cost on the capped project is VM and
  storage time only.
- **Needs:** listed in `docs/E0.md` section 7 (static expert buffers built
  without host syncs, drop-rate logging, PyTorch/XLA in bf16, streamed data,
  checkpoints to a private Hugging Face repository, S0 first).
- **Next:** if drops stay under 1% and loss matches, run E1 to E3 and E5 on
  TPU and keep Colab for checks and analysis. If not, they run on Colab at the
  single-T4 hours below, which takes months (section 5). Dropping tokens makes
  training routing depend on other tokens in the batch; inference stays
  dropless and causal, and E1's frontier is drawn from runs on the same
  hardware. D2 and top-p (E2) also need a per-token cap on TPU
  (`docs/ARCHITECTURE.md` section 4).

### Order from E1 on (revised 2026-12-09)

The owner clarified that D-MoE means dynamic experts: the model decides its
own expert computation per token (O16, `docs/VISION.md` section 1). So the
first experiments after the harness test that decision directly against
static top-k at the same average active compute. Designs D1, D2 and D3 are in
`docs/ARCHITECTURE.md` section 3. Every pass or fail rule below is fixed in
`docs/EVAL.md` section 9 before any of these runs, and uses one margin:
δ = max(2 × seed spread, 0.005 nats per token) on held-out loss. The old
dense-against-MoE experiment is now a sanity check inside E1, and the old E5
(Arabic and English routing) is now E4.

### E1: The per-token decision against static top-k at matched compute (the main experiment)

- **Design:** D1, null-expert slots with a per-layer budget multiplier, N = 16
  real experts, M = 16 null, K = 6 slots, target an average of 3 real experts
  per token in every layer (`docs/ARCHITECTURE.md` 3.1). Matched against
  static top-3 (same active parameters, 36.2M against 36.3M).
- **Runs** (1B tokens each, same data order, schedule and tokenizer):
  1. Static top-2, top-3 and top-4, to draw the frontier.
  2. D1 at an average of 3.
  3. Random-k control: each token's k in each layer is drawn at random,
     independent of content, from D1's measured per-layer histogram of k over
     its last 10% of training; the token then takes the top-k of a softmax
     router over the 16 real experts. Same balancing and z-loss. It runs after
     D1, because it needs D1's histogram.
  4. T-dense, as a reference.
  5. A second seed of static top-3 and of D1, which sets the seed spread.
- **Hypotheses** (thresholds in `docs/EVAL.md` section 9):
  - H-E1a: D1 reaches lower held-out loss than static top-3 at matched
    compute, by at least δ and at least a quarter of the step from top-3 to
    top-4.
  - H-E1b: D1 reaches lower held-out loss than the random-k control by at
    least δ. This is what separates a content-dependent decision from merely
    varying k (Mixture-of-Depths reports that random routing was much worse,
    [Raposo et al.](https://arxiv.org/abs/2404.02258), reported).
  - H-E1c: D1 at 3 is within δ of static top-4, which uses one more expert
    per token in every layer (about 9.6% more forward FLOPs, estimate).
  - H-E1d (sanity): static top-4 beats T-dense by at least δ, as OLMoE found
    at larger scale ([OLMoE](https://arxiv.org/abs/2409.02060), reported).
- **Metric:** held-out loss (all, English, MSA, Egyptian) against measured
  average real experts per token; per-layer k; the health checks of
  `docs/EVAL.md` section 5.
- **Hours:** 8 runs of about 20 T4 hours, about 160 (estimate), or the TPU
  equivalent after E0b.
- **Next:**
  - H-E1d fails: the tiny scale is too small to show MoE effects. Move to
    d = 768 and re-estimate hours before anything else.
  - H-E1a and H-E1b pass: run E2 and E3 to fix the design, then Phase 2.
  - H-E1a passes and H-E1b fails: the gain comes from varying k, not from the
    decision. Report it, then run E2 before Phase 2.
  - H-E1a fails: run E2 before concluding that the idea does not help at this
    scale.

### E2: A second family of dynamic routers at the same budget

- **Runs:** D2, a ReLU router with an adaptive sparsity penalty
  ([ReMoE](https://arxiv.org/abs/2412.14711)), capped at K_max = 6; top-p
  routing ([Huang et al.](https://arxiv.org/abs/2403.07652)) with a controller
  on p. Both at an average of 3 real experts. One seed each.
- **Hypothesis H-E2:** D2 reaches lower held-out loss than D1 by at least δ.
  ReMoE reports that its router beats top-k at matched compute (reported);
  whether it beats a dynamic top-K with null experts is open.
- **Metric:** as E1, plus dead experts (no token in the last 10% of
  training), the share of tokens where the cap binds, and per-token k spread.
- **Baseline:** D1 from E1.
- **Hours:** about 40 T4 hours.
- **Next:** keep D1 unless D2 or top-p wins by at least δ. If one does, bring
  it to the owner as a change to O18: it needs its own model class, so it does
  not load in stock code (O20).

### E3: Budget and balance

- **Runs** (D1 base, target 3, one seed each):
  1. No multiplier: balance over all N + M experts only, as built in E0
     ([AdaMoE](https://arxiv.org/abs/2406.13233)). Its measured average is
     reported and compared through the frontier.
  2. A selection bias on every expert, nulls included, updated each step, in
     place of the multiplier
     ([LongCat-Flash](https://arxiv.org/abs/2509.01322),
     [Wang et al.](https://arxiv.org/abs/2408.15664)). Also tests loss-free
     balancing of real experts (O7).
  3. An H-Net-style ratio loss in place of the multiplier, as the one
     inspiration-derived option tested in Phase 1 (`docs/ARCHITECTURE.md`
     3.4).
  4. One global multiplier, so layers can differ while the average over all
     layers is 3.
  5. Balancing weight 0.001 instead of 0.01.
- **Hypothesis H-E3:** run 4 (global budget) reaches lower held-out loss than
  D1's per-layer budget by at least δ, because published dynamic routers give
  different layers different numbers of experts
  ([Huang et al.](https://arxiv.org/abs/2403.07652),
  [Ada-K](https://arxiv.org/abs/2410.10456), reported). Runs 1, 2, 3 and 5 are
  compared with D1 by the same δ rule and reported, with no hypothesis.
- **Metric:** held-out loss; budget error |kbar − 3| over the last 10% of
  training, per layer; maximum expert load over the mean.
- **Baseline:** D1 from E1.
- **Hours:** 5 runs, about 100 T4 hours.
- **Next:** the budget stays a training-only loss term (O20, decided). If run
  2 wins by at least δ, report it and bring it to the owner with O7; a
  selection bias does not fit a stock Qwen3MoE file.

### E4: Arabic and English routing

- **Hypothesis H-E4:** Arabic tokens use more real experts than English
  tokens in early and late layers and about the same in middle layers, in line
  with [Bandarkar et al.](https://arxiv.org/abs/2510.04694) and
  [Chen et al.](https://arxiv.org/abs/2601.14050) (hypothesis from reported
  work). LongCat-Flash reports that English got more compute than Chinese
  (reported), so the sign is open.
- **Metric:** real experts per token and per UTF-8 byte, by language, layer
  and token type; expert overlap between Arabic and English on FLORES+
  parallel sentences (`docs/EVAL.md` section 3). Per byte matters because the
  tokenizer splits the two languages at different rates.
- **Baseline:** static top-3 routing overlap and the random-k control from E1.
- **Hours:** about 4 T4 hours (inference only, Colab).
- **Next:** if Arabic is starved (fewer experts and higher loss), test a
  higher Arabic share or a per-language budget in Phase 2.

### E5: A dynamic expert set (exploratory)

The second meaning of "dynamic" (`docs/ARCHITECTURE.md` 3.3, decision O17).
Runs only after E1 to E3 have fixed the per-token design.

- **Runs:**
  1. Growth: the chosen design with 8 real experts per layer, grown to 16 at a
     quarter of training by copying, more copies to experts with a larger
     gradient norm, router rows copied with small noise, optimizer state reset
     ([Expert Upcycling](https://arxiv.org/abs/2604.19835)).
  2. Pruning, on E1's D1 checkpoint: keep the 12 of 16 experts per layer that
     best reconstruct the layer's output on calibration data with Arabic and
     English ([Lu et al.](https://arxiv.org/abs/2402.14800)); measure with no
     retraining and after 50M more tokens.
- **Hypotheses:** H-E5a: the grown model ends within δ of D1 trained with 16
  experts throughout. H-E5b: pruning to 12 experts raises held-out loss by
  less than half the step from static top-3 to top-2, and raises Arabic loss
  by no more than English loss plus δ.
- **Hours:** about 25 T4 hours.
- **Next:** decides whether Phase 2 uses growth or pruning (O17, decided:
  the expert set is tested here only).

## 4. Phase 2: a small Zaki checkpoint

Starts only if H-E1a passes and E2 and E3 have fixed the per-token design
(D1 unless one of them changes it). The parent is the Zaki v0.4
150M ablation model (decision O2, 2026-12-09; the 500M alpha is the
fallback). Its config is not set yet; hours are
scaled from a 150M dense model at about 0.9 training GFLOP per token
(estimate).

### E6a: MoEfication for compute saved

- **Method:** split each dense FFN into 16 slices by neuron
  ([MoEfication](https://arxiv.org/abs/2110.01786)), add the per-token
  design fixed in E1 to E3 (D1: null experts and a router with K = 16 slots,
  budget target an average of 12 real slices), continue training.
  [D2DMoE](https://arxiv.org/abs/2310.04361) is the fallback conversion: its
  threshold can be moved after training (reported).
- **Hypothesis:** after 1B tokens the D-MoE model matches the parent's
  held-out loss while using about 25% fewer FFN FLOPs on average.
- **Metric:** held-out loss and Zaki's evaluation tasks against average active
  parameters; real experts per token by language.
- **Baseline:** the parent continued dense on the same 1B tokens.
- **Hours:** about 120 T4 hours (two runs of about 60, estimate).

### E6b: Upcycling for capacity

- **Method:** copy each FFN into 2 replicas, split each into fine-grained
  experts ([He et al.](https://arxiv.org/abs/2410.07524)), re-initialise part
  of each copy ([Drop-Upcycling](https://arxiv.org/abs/2502.19261)), add null
  experts.
- **Hypothesis:** at the parent's average active parameters, the upcycled
  D-MoE reaches lower loss than the parent continued dense.
- **Baseline:** the same as E6a.
- **Hours:** about 70 T4 hours.
- **Caveat:** OLMoE found upcycling's head start disappears with long training
  ([OLMoE](https://arxiv.org/abs/2409.02060)). At 1B tokens we are far from
  that regime, so the result says nothing about long runs.

### E7 (optional): the Zaki 500M alpha

The alpha has a custom layout (sliding window, softcap) and a tokenizer that
is not the v1 tokenizer, so a D-MoE alpha would not export to stock Qwen3MoE.
Run E6a on it only if the v0.4 models are not available and the result is
needed sooner. About 66 T4 hours for 0.5B tokens, taking half of the 15.2M
tokens per hour Zaki measured on a Kaggle T4 x2 pair as the figure for one T4
(estimate); MoE dispatch will be slower. The alpha was trained on Kaggle, whose
terms allow only internal, personal, non-commercial use, so its weights stay
internal; a D-MoE alpha made from it stays internal too and is never open
weight.

## 5. Totals

Hours are for one T4 (Colab). On a TPU the same steps take a different
number of hours, measured in E0b.

| Step | T4 hours (estimate) |
| --- | --- |
| E0 | 10 |
| E0b | TPU only (blocked until a TRC grant arrives) |
| E1 | 160 |
| E2 | 40 |
| E3 | 100 |
| E4 | 4 |
| E5 | 25 |
| E6a and E6b | 190 |
| E7 (optional) | 66 or more |
| Total without E7 | about 530 |

At the assumed weekly hours below, E1 alone takes 8 to 16 weeks; O22 lists
ways to shorten it. On Colab alone, at the assumed 10 to 20 T4 hours a week (`[CONFIRM 2026-12-09]`),
Phase 1 (about 340 hours) takes about 17 to 34 weeks and Phase 2 (about 190
hours) about 10 to 19 more (estimate). That is too slow, and TRC is not
available (section 1), so E1 comes first on Colab and the rest waits on its
result. If TRC ever offers a placement, training runs go there once the TPU path
matches the GPU runs (E0b), and Colab keeps E0, E4, checks and analysis. If time runs short, E1 is the experiment
that answers the question; E2, E3 and E5 refine it. With Kaggle (reference only, not used) the
same work was about 240 T4 x2 hours, or about 8 weeks at 30 hours a week.

## 6. What a T4 can and cannot train

A T4 has 16 GB of memory, 65 TFLOPS of mixed FP16/FP32 peak and 300 GB/s of
memory bandwidth, and connects over PCIe Gen3
([datasheet](https://www.nvidia.com/content/dam/en-zz/Solutions/Data-Center/tesla-t4/t4-tensor-core-datasheet-951643.pdf)).
In practice Zaki measured about 12.8 TFLOPS effective on two of them for a
dense 500M model (ZakiPipeline `docs/RESEARCH.md` section 6.1).

Colab's free tier gives one GPU per session, so everything below is for one
T4 unless it says otherwise.

It can:

- Train the tiny models here (about 100M total parameters) from scratch on 1B
  tokens in about 20 hours (estimate), which is two or more 12-hour sessions
  with resume.
- Continue training a 150M to 500M model for a few billion tokens over several
  weeks.
- Run inference and routing analysis of these models, and of MoE models of a
  few billion total parameters in fp16 on one card (estimate: weights must fit
  in 16 GB).

It cannot:

- Train in bf16. The datasheet lists no bf16, and FlashAttention-2 and bf16
  both need Ampere or newer
  ([FlashAttention](https://github.com/Dao-AILab/flash-attention)). We use fp16
  with loss scaling and a float32 router.
- Run Triton kernels with official support (Triton lists compute capability
  8.0 and up, [Triton](https://github.com/triton-lang/triton)), so MegaBlocks
  and `torch.compile` are not counted on. `[CONFIRM 2026-12-09]`
- Train models much above 0.5B total parameters. On one card, fp16 weights
  and gradients plus fp32 Adam states and master weights take about 16 bytes
  per parameter, so 0.5B is about 8 GB and 1B about 16 GB before activations
  (estimate). With ZeRO-2 across two cards (not available on Colab's free
  tier) it was about 9 GB per card at 1B.
- Train anything above about 100M parameters to the compute-optimal token
  count in a reasonable time. A 500M model at about 20 tokens per parameter
  (the ratio is `[CONFIRM 2026-12-09]`)
  needs about 10B tokens, which is about 1,300 hours on one T4 at half the
  15.2M tokens per hour Zaki measured on a pair (estimate): years of Colab's
  free tier at the assumed weekly hours.

## 7. Decisions and open questions

O2, O3, O5, O6 and O8 to O21 were decided by the owner on 2026-12-09.
The others are open, each with a recommendation. O13 to O15 came up while
building E0 and were decided by the owner the same day; founder decision 21
(2026-12-09) amended O15. O16 is the owner's clarification of what D-MoE
means; O17 to O21 follow from it, and the owner accepted the recommended
option (a) of each the same day.

| # | Question | Status | Decision or recommendation |
| --- | --- | --- | --- |
| O1 | Licence for D-MoE models | Open | Apache 2.0, decided per model `[CONFIRM 2026-12-09]`. Zaki D1 now allows open Zaki weights (revised 2026-12-09; licence Q2 in ZakiPipeline, Apache 2.0 recommended there too), so a D-MoE model converted from a Zaki checkpoint may be open weight with no exception. Use the same licence as its Zaki parent. Models built on Sidra or CGS are never open. A model converted from the Zaki 500M alpha stays internal: the alpha was trained on Kaggle (internal, personal, non-commercial use only). |
| O2 | Which Zaki checkpoint to convert | Decided 2026-12-09 | Start from the planned Zaki v0.4 model of about 150M: Qwen3 layout, v1 tokenizer, cheap to train. Fallback: the 500M alpha (E7), accepting a custom layout and that the result stays internal (the alpha was trained on Kaggle). |
| O3 | Tokenizer | Decided 2026-12-09 | Share Zaki's v0.3 tokenizer. If it is not ready by E1, train one to its spec here and swap it in later. |
| O4 | Data licences for an open release | Open | Review the licence of every source in the mix before any open release; Phase 1 can start on the Zaki mix while the review runs. |
| O5 | Where D-MoE runs | Decided 2026-12-09 | Colab and TPU Research Cloud. TRC is not available (no reply to the 2026-05-24 interest form, section 1), so in practice Colab only. No Kaggle, and no separate Kaggle account: Kaggle's terms limit it to personal, non-commercial use (section 1). |
| O6 | Whether the TRC application covers D-MoE | Decided 2026-12-09 | Yes: name D-MoE in the TRC application. TRC expects shared research, and D-MoE results are publishable whatever their sign. TRC work starts only after S0. The application was sent on 2026-05-24 and has had no reply, so no TRC work is possible until a grant arrives. |
| O7 | Router bias (loss-free balancing) against stock export | Open | Keep the stock-compatible router (no bias) unless E3 (run 2) shows the bias wins by at least δ. If it does, export with a custom architecture or a DeepSeek-style one `[CONFIRM 2026-12-09]`. |
| O8 | Closed (Sidra or CGS) work on TRC | Decided 2026-12-09 | Allowed, with a public write-up and no weights released. Only after S0, and only if a TRC grant arrives (none so far). |
| O9 | Closed (Sidra or CGS) work on Colab | Decided 2026-12-09 | Allowed, in private notebooks. |
| O10 | Visibility of `KarimSaqr/Sidra-300m` on Hugging Face | Decided 2026-12-09 | Stays private. |
| O11 | TRC billing cap | Decided 2026-12-09 | $1, a hard cap plus a billing alert, set in S0 before any TRC use. It stays the precondition if a grant arrives (none so far). |
| O12 | OpenHermes-2.5 | Dropped 2026-12-09 | Not used in any D-MoE data mix or exception. |
| O13 | Tokenizer for E0, and for E1 if Zaki's is late | Decided 2026-12-09 | E0 uses the Mistral-7B-v0.3 `tokenizer.json` (Apache 2.0, 32,768 entries) as a stand-in, because Zaki v0.3 has no trained tokenizer yet (ZakiPipeline `main` at `472e03a`). It splits Arabic into 5.14 tokens per word against 1.49 for English, so it is for timing only. From E1 on, the Zaki v0.3 tokenizer; if it is not trained by then, one trained here to its spec (O3). Never the stand-in. |
| O14 | Router precision at inference, and the fp16 export check | Decided 2026-12-09 | The router stays in fp32 at inference (weights and math); the rest may run in fp16. Exports store router weights in fp32, and the pre-registered fp16 export check compares against stock `transformers` with its router in fp32. Threshold unchanged: routing agreement >= 99.9% and <= 5e-2 over identically routed tokens (`docs/EVAL.md` section 8, amendment). The stock all-fp16 router is still compared and reported, with no threshold (on CPU it agreed 99.61% and 99.76%). With the fp32 stock router, CPU agreement rose to 99.85% and 99.88%, still under 99.9%: the rest comes from fp16 differences in the hidden states, so the T4 check may still fail and is reported as it comes out. |
| O15 | Where checkpoints and run artifacts are kept | Decided 2026-12-09; amended the same day by founder decision 21 | Was: a private folder in the owner's Google Drive. Now (decision 21): Google Drive is not a store. Checkpoints, token files, datasets and result artifacts go only to private Hugging Face repositories under the founder's account or the SaqrCorp org, created with `private=True` (`dmoe/hub.py` refuses a public one). Each run keeps its last 2 checkpoints plus the best by held-out loss, and squashes history after deleting. Runs resume by downloading the newest checkpoint. Result CSV rows are also committed to git. Sizing is in section 1, "Storage". |
| O16 | What "dynamic" means in D-MoE | Decided 2026-12-09 (owner) | Inspired by H-Net's dynamic chunking, which lets a model decide its own chunk boundaries instead of a fixed tokenizer, D-MoE lets the model decide its own expert computation per token instead of a fixed top-k and a fixed expert setup. H-Net is the inspiration, not the design; its techniques appear only as labelled options (`docs/ARCHITECTURE.md` 3.4). `.agents/memory/dmoe-dynamic-experts.md`. |
| O17 | Should "dynamic" also cover the expert set (grow, split, merge, prune)? | Decided 2026-12-09 (a) | The expert set stays fixed in E1 to E3; growth, merging and pruning are tested only in E5, after the per-token design settles, and may feed Phase 2. Reason: changing the set moves total parameters, the axis E1 is measured on. Not chosen: (b) growth or pruning in E1; (c) leaving the expert set out. |
| O18 | Which per-token design to try first | Decided 2026-12-09 (a) | D1, null-expert slots with a per-layer budget term, first (E1). Reason: E0's harness plus one scalar per layer, static shapes, stock export. D2 is tested in E2. Not chosen: (b) D2 first; (c) both in E1. |
| O19 | The budget E1 matches against | Decided 2026-12-09 (a) | An average of 3 real experts of 16, matched to static top-3. Reason: leaves room above (top-4) and below (top-2) on the frontier. Not chosen: (b) 2 against top-2; (c) 4 against top-4. |
| O20 | How the budget is enforced, given export | Decided 2026-12-09 (a) | A training-only loss term (the per-layer multiplier on router mass), so the export stays a stock Qwen3MoE file. E3 still measures a selection bias (run 2) and reports it; adopting it would need a new owner decision with O7. Not chosen: (b) a selection bias with a custom export; (c) deciding after E3. |
| O21 | The pre-registered pass margin (`docs/EVAL.md` section 9) | Decided 2026-12-09 (a) | δ = max(2 × seed spread, 0.005 nats per token), plus a quarter of the top-3 to top-4 step for H-E1a, fixed in `docs/EVAL.md` section 9 before E1. Not chosen: (b) max(3 × seed spread, 0.01); (c) 2 × seed spread only. |
| O22 | How to fit E1's 160 T4 hours into Colab | Open, `[CONFIRM 2026-12-10]` | E1 is 8 runs of about 20 hours (estimate), 8 to 16 weeks at 10 to 20 hours a week. Options: (a) stage it: first static top-3, top-4 and D1 (about 60 hours). Since δ >= 0.005 nats whatever the seed spread, L_top3 − L_D1 < 0.005 fails H-E1a without the second seeds, and E1's "Next" then goes to E2; only otherwise run random-k, the second seeds, top-2 and T-dense (about 100 hours). The rules in `docs/EVAL.md` 9.3 do not change, only the order. (b) A second person runs half the runs on their own Colab account (one account per person is allowed; V4 needs all runs on T4s, not on one account). (c) 500M tokens per run (about 80 hours), which changes V3 and trains below about 20 tokens per active parameter. (d) Smaller models, which moves every size in `docs/ARCHITECTURE.md` section 5. Recommendation: (a), plus (b) if someone can run it. Not (c) or (d): they change what E1 measures. E1 is also blocked on D1's budget (E0 status, 2026-12-10). |
| O23 | Written speed, size and error budgets and the leader to measure against (`SAQR_AGENT_INSTRUCTIONS.md` §1.6) | Open, `[CONFIRM 2026-12-10]` | Adopt the table proposed in `docs/EVAL.md` section 10: the static top-k frontier and random-k control in Phase 1; the parent continued dense plus LFM2-350M and SmolLM2 in Phase 2, rerun in our harness. Most rows restate thresholds already fixed; the new ones are D1 speed >= 0.90 of top-3, peak memory <= 14 GB, checkpoint <= 1.2 GB, zero-real-expert rate <= 5% and scaler skips <= 1%. Recommendation: accept before E1. |
