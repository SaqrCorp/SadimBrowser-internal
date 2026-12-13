# Memory index

Durable product and UX decisions that are easy to regress. One line each:
`- [Decision title](decision-file.md): one-line summary of the invariant to preserve.`
See SAQR_AGENT_INSTRUCTIONS.md §7.1 for the file format.

- [Model lineage and weights](model-lineage-and-weights.md): D-MoE models come from scratch or from Zaki; Zaki-derived ones may be open weight, decided per model once the licence is confirmed; Sidra and CGS closed (private weights, `KarimSaqr/Sidra-300m` private); no initialisation from or distillation of other companies' models.
- [Compute: Colab and TRC](compute-colab-and-trc.md): company training runs never use Kaggle; TRC is not available (applied 2026-05-24, no reply), so free Colab is the only compute; nothing is created on the TRC Google Cloud project before a $1 hard cap and billing alert; closed work allowed on TRC, if a grant arrives, with a public write-up, and on private Colab.
- [Non-commercial test sets stay internal](nc-eval-sets-internal.md): ArabicMMLU and MadinahQA scores go only in the internal table, never in a public report.
- [E0 stand-in tokenizer](e0-stand-in-tokenizer.md): the Mistral-7B-v0.3 `tokenizer.json` is for E0 timing only; E1 onward uses the Zaki v0.3 tokenizer or one trained to its spec.
- [Storage: private Hugging Face only](storage-private-hf-only.md): nothing trained or stored on the founder's computer, no Google Drive; checkpoints, tokens, datasets and results only in private Hugging Face repositories; CSV rows in git; CPU validation in CI or Colab CPU (decision 21).
- [D-MoE means dynamic experts](dmoe-dynamic-experts.md): the model decides its own expert computation per token instead of a fixed top-k (O16); H-Net's dynamic chunking is the inspiration only, its techniques never the default design.
- [Router in fp32 at inference](router-fp32-inference.md): router weights and math stay fp32 (O14); exports store them in fp32; the fp16 export check compares with an fp32 stock router at the unchanged 99.9% threshold.
