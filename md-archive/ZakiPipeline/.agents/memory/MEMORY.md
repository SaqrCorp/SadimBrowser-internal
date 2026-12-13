# Memory index

Durable product and UX decisions that are easy to regress. One line each:
`- [Decision title](decision-file.md): one-line summary of the invariant to preserve.`
See SAQR_AGENT_INSTRUCTIONS.md §7.1 for the file format.

- [alpha/ is a record](alpha-is-a-record.md): never edit `alpha/` or push to its Hub repository; port code into `zaki/`.
- [best by held-out loss](best-by-held-out-loss.md): checkpoints are chosen by held-out loss, never training loss.
- [No third-party distillation](no-third-party-distillation.md): no teachers from other companies' models, open or not; confirmed by the owner as D2.
- [Zaki open weights](zaki-open-weights.md): Zaki may be released openly through the release step once the licence is confirmed; working repositories stay private (D1, D7).
- [Sidra and CGS never open](sidra-cgs-never-open.md): hard rule; no Sidra or CGS weights, data or code is copied into or published from ZakiPipeline.
- [Company compute](company-compute.md): no company training on Kaggle and Kaggle-trained weights stay internal; free Colab with one account is the only compute; TRC is not available (applied 2026-05-24, no reply), and if a grant arrives, no GCP resource before the billing hard cap (D6, D9, D11).
- [Non-commercial test sets stay internal](nc-eval-sets-internal.md): ArabicMMLU and MadinahQA scores live only in `results/internal/`, never in a card, report or submission (D10).
