---
name: assistant-is-wasl
description: Sadim's assistant panel is Wasl, the built-in add-on only, with the Wasl mark from SaqrCorp/Wasl; Firefox's chatbot sidebar stays off; the Zaki mark is not used in Sadim.
---

# Sadim's assistant panel is Wasl, with the Wasl mark

**Rule.** The assistant panel in Sadim is named Wasl and shows the Wasl mark (owner, 2026-12-10): the Wasl character
from `SaqrCorp/Wasl`, `apps/web/src/components/WaslMark.tsx` and `apps/web/src/components/waslLayers.ts`. Never draw a
new one. The gradient Zaki mark in row 2 of `docs/design/Branding.svg` is not used in Sadim.

**Wasl is the add-on only (owner, 2026-12-11).** Firefox's AI chatbot sidebar stays off and locked
(`browser.ml.chat.enabled`), so the sidebar never shows a second Wasl entry. Ctrl+Alt+X (Control+X on macOS) and the
Wasl page actions open the add-on's panel (`patches/0003-wasl-shortcut.patch`, `window.SadimWasl`).

**Why.** The owner's interface concept (`docs/design/Elements.svg`) labels the panel "Zaki Ai"; the owner chose Wasl,
the assistant Sadim's plan is built around.

**How to apply.**

- Name the panel Wasl (وصل) in every string, and take its mark from Wasl's components, not from `Branding.svg` or
  `Elements.svg`. Copying Wasl's code needs the owner's release under MPL-2.0 first (`AGENTS.md` section 5).
- Never turn Firefox's chatbot sidebar back on or add Wasl to its provider list; a new Wasl entry point goes through
  the add-on.
- Treat the "Zaki Ai" label in `Elements.svg` as superseded.
- Details: `docs/ARCHITECTURE.md` section 5, `docs/DESIGN.md` Concepts.
