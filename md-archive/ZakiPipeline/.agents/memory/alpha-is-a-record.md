---
name: alpha-is-a-record
description: alpha/ is a byte-for-byte copy of the Zaki 500M alpha run; never edit it or push to its Hub repository.
---

**Rule.** Files in `alpha/` stay byte-identical to `SaqrCorp/zaki-z1-1b-base`
at revision `88208d38e45c336f467177f03c9c99fdda5e8222`; `alpha/PROVENANCE.md`
lists their SHA-256. New code goes in `zaki/`, copied from `alpha/src/` where
useful, never edited in place.

**Why.** The run in progress pulls its code from the Hub, not from here. An
edited copy would no longer describe what trained the model, and a push to the
Hub repository would change a live run.

**Where the run finishes.** The alpha moves off Kaggle to Colab (owner
decision D12, 2026-12-09, `docs/ROADMAP.md`, "Moving the alpha"). Its TRC step
is blocked: the TRC application was sent on 2026-05-24 and has had no reply.
Its weights were trained on Kaggle, so they stay internal. Its notebooks download the checkpoint and code from the Hub copy, and
the run's own `train.py` keeps pushing checkpoints there. That is the run, not
this repository: nothing here pushes to it.

**How to apply.** To fix something you find in `alpha/src/`, port the file into
`zaki/` and fix it there; record the finding in `alpha/PROVENANCE.md` only if it
is new. New run state (a later snapshot) goes in a new dated folder under
`alpha/run-state/`.
