---
name: best-by-held-out-loss
description: The best checkpoint is chosen by loss on held-out documents, never by training loss.
---

**Rule.** Every training run evaluates loss on documents held out by content
hash, and `best` is the checkpoint with the lowest held-out loss. Training loss
is logged but never selects a checkpoint or appears as a quality claim.

**Why.** The alpha chose `best` by the training cross-entropy of the last
micro-batch and reported 0.12 nats per token, far below what a model of this size
reaches on fresh text. Its streams restart on every resume, so the model likely
saw the same opening documents again and again (`alpha/PROVENANCE.md`, findings
1 and 2).

**How to apply.** Keep the holdout in `zaki/data` and the selection in
`zaki/train`; a run config without an eval interval fails to start. Dashboards
show held-out loss per source next to training loss.
