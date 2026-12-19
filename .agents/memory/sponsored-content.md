---
name: sponsored-content
description: Sadim's only ad is one signed, contextual sponsored shortcut, labelled «إعلان»; nothing about the reader is sent; Mozilla's ads stay off.
---

# Sadim's ads: one signed, contextual sponsored shortcut

**Rule.** The owner's rules for ads (2026-12-10): contextual only (country and language, never a profile); no pixels,
third-party scripts or ad cookies; nothing about the reader goes to an advertiser; counting is aggregate per day or
off; labelled «إعلان» / "Sponsored"; "why this ad", hide that sponsor, at most one per page, no animation, never on
sensitive topics; images from the list's own host or the build; campaigns in one small static file the owner edits.

**Why.** Sadim needs income without becoming the tracking it promises to avoid. Every product in
`docs/research/sponsored.md` that shows ads also counts them; Sadim starts with none of that.

**How to apply.**

- The only ad surface is the new tab's sponsored shortcut (`sponsored/`, `patches/0110` to `0113`). A new placement
  needs an owner decision and a new entry in `PLACEMENTS`.
- Never fetch an ad per reader. One signed list for everyone, matched on the device; images inside the list.
- Never set an impression or click address on a tile, never add an identifier, cookie, ETag or referrer to the list
  download, never accept an unsigned list. Keep Mozilla's sponsored content, Contile, MARS and frecency-boosted
  sponsors off.
- Keep `SENSITIVE_TOPICS` at least as strict as Wasl's (`packages/core/src/spotlight.ts`).
- Counting stays off until the owner chooses the design in `docs/MONETIZATION.md`, Counting.
- The label «إعلان» / "Sponsored" is plain text on its own line under the shortcut's name, in the muted colour
  Firefox uses for secondary text (Saqr slate): no pill, border, background or shadow (owner, 2026-12-11).
- Defaults are international for everyone, everywhere, including readers in MENA (owner, 2026-12-11; recorded in
  `.agents/memory/international-defaults.md` on #13). A campaign marked `"regional": true` shows only when the reader
  turned on `sadim.regional.sponsored.enabled` (false by default; its switch is in Settings, Regional) `[CONFIRM]`,
  and since 2026-12-18 only in MENA, where that switch shows (owner, `regional-by-os-region.md`).
- The research docs may name products; Sadim's interface never names another product or advertiser it has not signed.
