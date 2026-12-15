# Memory index

Durable product and UX decisions that are easy to regress. One line each:
`- [Decision title](decision-file.md): one-line summary of the invariant to preserve.`
See SAQR_AGENT_INSTRUCTIONS.md §7.1 for the file format.

- [Sidra and CGS are never open weights](no-open-weights.md): public output is papers and reports only; anything made from Sidra or CGS (including a D-MoE model on them) is closed; Zaki models may be open weight, and are never built from Sidra or CGS.
- [How CGS research is planned and reported](research-plan.md): owner decisions in ROADMAP §11, then CGS_CONTEXT.md (never edited), then legacy files as history; version labels are internal experiments, never releases; rules 1 to 11 (including teaching mode); version names internal only; CSV run logs; Cosmopedia v2 is the only third-party synthetic data (OpenHermes-2.5 dropped); humanstatement.org never crawled; identity and ethics data written by us.
- [Where company training runs, and which eval sets stay internal](compute-and-licences.md): Colab (TRC only if a grant arrives; not available: applied 2026-05-24, no reply); Kaggle for CGS research only, private, no weights or checkpoints published (decision 30, 2026-12-15); never Lightning AI (supersedes CGS_CONTEXT.md §10); closed work allowed on private Colab and on TRC (public write-up, no weights); S0 $1 cap before anything is created; ArabicMMLU and MadinahQA internal only; Hindawi only via the CC BY 4.0 e-book corpus; AlGhafa, ALRAGE, MMLU-HT as "own run"; HellaSwag dropped.
- [Artifacts live only in private Hugging Face repositories](storage-private-hf.md): train on Colab (TRC after S0, if a placement comes; Kaggle for CGS research, decision 30), never on the owner's computer; checkpoints, token files, datasets and result artifacts only in private Hugging Face repositories, never Google Drive; CSV rows to git; CPU runs in CI or on a Colab CPU runtime (decision 24).
- [The legacy Sidra and CGS files are evidence, not code](legacy-archive.md): `archive/legacy-2026/` is read-only; never import, run or copy it; v6 code comes from the contracts, which list its faults; its plans to publish weights are overridden.
