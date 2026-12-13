---
name: no-third-party-distillation
description: Saqr models are trained from scratch; no distillation from other companies' models.
---

**Rule.** Copied from SaqrCorp/Wasl `.agents/memory/no-third-party-distillation.md`:
the founder decided Saqr models are trained from scratch with no distillation
from other companies' models; future distillation only uses Saqr's own models.

**Why.** It is a founder decision about what "trained from scratch" means for
Saqr Tech. Distillation is a known way to make small models better
(`docs/RESEARCH.md`, section 4), so it will keep coming up.

**Confirmed.** The owner kept this rule on 2026-12-09 (decision D2 in
`docs/ROADMAP.md`): no teachers from other companies, whether their weights are
open or not.

**How to apply.** Do not add a teacher model, teacher logits or synthetic data
written by another company's model to the training mix. Distillation from
Saqr Tech's own models stays allowed. Change this file only if the owner
changes the rule.
