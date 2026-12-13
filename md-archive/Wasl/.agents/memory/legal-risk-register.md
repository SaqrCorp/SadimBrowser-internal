---
name: Legal risk register
description: docs/legal/RISK_REGISTER.md ranks Wasl's open legal risks with costs and runbooks; keep it current when a risk closes or a provider, market or data flow is added.
---
Rule:
- `docs/legal/RISK_REGISTER.md` is the list of open legal risks (R1 to R26): Egypt's PDPL licence from the PDPC,
  transfers abroad, child sexual abuse material, minors, sensitive data, a data protection officer, notice drift
  and the rest, each with likelihood, impact, current control, what to do now and later with a rough cost.
- When code closes a risk, mark it in the register in the same PR. When a new provider, country, market or data
  flow is added, add or update a row and the Privacy Policy together.
- It is not legal advice: items marked [CONFIRM] wait for a lawyer (PDPC portal status, Law 175, Kaggle and Colab
  terms).

Why: the owner asked for a legal audit before launch; the policies had drifted from the code (location, memory
auto-save, guests and scheduled tasks were not disclosed), and a register keeps that from recurring.

How to apply: read it before a launch, a new market or a new processor; follow its runbooks for a rights request,
a breach, an authority request or child abuse material.
