---
name: assistant-is-wasl
description: Sadim's assistant panel is Wasl and shows the Wasl mark from SaqrCorp/Wasl; the Zaki mark is not used in Sadim.
---

# Sadim's assistant panel is Wasl, with the Wasl mark

**Rule.** The assistant panel in Sadim is named Wasl and shows the Wasl mark (owner, 2026-12-10): the Wasl character
from `SaqrCorp/Wasl`, `apps/web/src/components/WaslMark.tsx` and `apps/web/src/components/waslLayers.ts`. Never draw a
new one. The gradient Zaki mark in row 2 of `docs/design/Branding.svg` is not used in Sadim.

**Why.** The owner's interface concept (`docs/design/Elements.svg`) labels the panel "Zaki Ai"; the owner chose Wasl,
the assistant Sadim's plan is built around.

**How to apply.**

- Name the panel Wasl (وصل) in every string, and take its mark from Wasl's components, not from `Branding.svg` or
  `Elements.svg`. Copying Wasl's code needs the owner's release under MPL-2.0 first (`AGENTS.md` section 5).
- Treat the "Zaki Ai" label in `Elements.svg` as superseded.
- Details: `docs/ARCHITECTURE.md` section 5, `docs/DESIGN.md` Concepts.
