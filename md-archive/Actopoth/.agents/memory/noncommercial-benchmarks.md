---
name: Non-commercial benchmarks
description: ArabicMMLU and MadinahQA (CC BY-NC 4.0) run internally; their scores stay out of every public report.
---
Rule: Saqr Tech may run ArabicMMLU and MadinahQA on its models internally. Their scores live in a separate internal
table labelled "Internal" («داخلي») and are left out of every public report, model card, release page, website and
export for publishing until a legal reading says otherwise. In a pipeline file every benchmark names its licence;
any non-commercial licence sends its scores to the internal table. The release checklist refuses a model card that
contains them.

Why: the owner decided on 2026-12-09. Both datasets are licensed CC BY-NC 4.0 on their Hugging Face cards
(`MBZUAI/ArabicMMLU`, `MBZUAI/MadinahQA`, checked 2026-12-09), and Saqr Tech is a company. Whether publishing scores
from them counts as commercial use has not had a legal reading.

How to apply: never copy these scores into `docs/`, a README, a model card, the website or a public evaluation page
(the proof rule's evaluation for v1.0 included). The full JSONL export may keep them, marked internal; "Export for
publishing" drops them. Add any other non-commercial benchmark to the same rule. Details:
`docs/ARCHITECTURE.md` §21.6.
