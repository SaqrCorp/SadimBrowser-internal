# SLOTS.md: the three active items

**Status: proposed.** Written by [code]smith on 13 December 2026 from the plan in
`brand/audit/2026-12/11-plan-and-status.md` §3.2 and decision 1 of
`brand/audit/2026-12/10-founder-decision-brief.md`. It awaits the founder's confirmation as a dated row in the
decision log (`brand/GROWTH_PLAN.md` §13). Until that row exists, nothing here binds.

## The slots

| Slot | Item | Repository | Work in the slot |
| --- | --- | --- | --- |
| Product | Wasl | SaqrCorp/Wasl | Growth study items (retention by sign-up week, `?ref=` links), the share loop, then Wasl Plus once the company exists |
| Model | TWLM v2 | SaqrCorp/twlm-model-dev | Colab port, the twlm50 run, SFT, fine-tune baselines, the kill gate. The TWLM Playground ships only with TWLM weights |
| Research | CGS, narrowed | SaqrCorp/CGS-Research | The test-time memory question at 39M parameters or below, against backbone-only and Gated DeltaNet baselines |

## What "active" means

- Only the three items above get new features.
- Nour, SShield, Saqr Icons and Sadim take fixes, security releases and family links only. Sadim stays in beta; b2
  is a fix release.
- Fixes outrank features in every repository (`11-plan-and-status.md` §3.3, ordered list in §5).
- A feature for any other item waits until a slot changes under the cooling rule below.

## Door type and the cooling rule

- Door type: decision 1 is a **two-way door** (cheap to reverse). Every row in the decision log names its door:
  one-way (hard to reverse) or two-way (`brand/audit/2026-12/06-management-blueprint.md` §6.2).
- Cooling rule: once decision 1 is taken, a later reversal of any of the thirteen decisions in
  `10-founder-decision-brief.md`, including a change of slot, waits **14 days**. Write the proposed change with its
  date in the decision log, and act on it no sooner than 14 days later.
- Decision 1 also recommends re-opening growth plan rows 22 to 24 under this rule (in its words: audience widening,
  Nour live, Sadim public beta).

## Changing this file

Change a slot only through a dated row in `brand/GROWTH_PLAN.md` §13 that has passed its 14 days. Update this file
in the same commit, and the status line once the founder confirms it.
