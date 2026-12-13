---
name: e0-stand-in-tokenizer
description: The Mistral-7B-v0.3 tokenizer is a stand-in for E0 timing only; E1 onward uses the Zaki v0.3 tokenizer or one trained to its spec, never the stand-in.
---

**Rule.** E0 (harness and throughput) tokenizes its sample with the
`tokenizer.json` of `mistralai/Mistral-7B-v0.3` at revision
`caa1feb0e54d415e2df31207e5f4e273e33509b1` (Apache 2.0, exactly 32,768
entries). Only that file is downloaded, never the model's weights. No result
from E1 onward may use it: E1 to E7 use the Zaki v0.3 tokenizer, or one
trained here to the same spec (decision O3; O13 in `docs/ROADMAP.md`).

**Why.** Zaki v0.3 had no trained tokenizer on 2026-12-09 (ZakiPipeline
`main` at `472e03a`), and E0 measures speed, which depends on vocabulary size,
not on which tokens are in it. The stand-in splits Arabic into 5.14 tokens per
word against 1.49 for English (E0 sample manifest), so any routing or loss
result by language would describe the tokenizer, not the model. Using it is
not distillation: no model weights or outputs are used
(`.agents/memory/model-lineage-and-weights.md`).

**How to apply.**

- Before an E1 or later run, check the token file's manifest (`data/*.json`,
  `tokenizer.repo`). If it names the stand-in, stop.
- Never publish a loss, routing or language result computed with the
  stand-in.
- Keep the stand-in's revision pinned; never switch to a moving branch.
