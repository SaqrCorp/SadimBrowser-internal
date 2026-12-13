# Memory index

Durable product and UX decisions that are easy to regress. One line each:
`- [Decision title](decision-file.md): one-line summary of the invariant to preserve.`
See SAQR_AGENT_INSTRUCTIONS.md §7.1 for the file format.

- [Zero budget](zero-budget.md): Actopoth runs at $0; every service states its free limits, later price and source URL with a date.
- [Strict approvals](strict-approvals.md): every action asks before it runs, read-only ones included; tiers shape the card, never skip it.
- [Brand identity](brand-identity.md): its own product, not a Wasl skin; «أكتوبوث», mark A and the octopus mascot, Wasl's rounded UI.
- [Model weights boundary](model-weights-boundary.md): Zaki may be open weight; CGS and Sidra and anything derived stay closed; D-MoE per model, closed by default.
- [Company compute](company-compute.md): company jobs on this computer, Colab and TPU Research Cloud, never Kaggle; TRC only after the $1 billing guard, and TRC is not available (applied 2026-05-24, no reply), so free Colab is the only cloud compute.
- [Non-commercial benchmarks](noncommercial-benchmarks.md): ArabicMMLU and MadinahQA run internally; their scores never reach a public report.
- [Vendored shared code](vendored-shared-code.md): shared Wasl packages are copied into vendor/saqr at a pinned commit and never edited there.
