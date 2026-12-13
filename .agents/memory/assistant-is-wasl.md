---
name: assistant-is-wasl
description: Sadim's assistant panel is Wasl, with the Wasl mark from SaqrCorp/Wasl in Sadim's colours; the built-in add-on, plus Firefox's chatbot entry until Wasl's tab-handoff sign-in lands; the Zaki mark is not used in Sadim.
---

# Sadim's assistant panel is Wasl, with the Wasl mark

**Rule.** The assistant panel in Sadim is named Wasl and shows the Wasl mark (owner, 2026-12-10): the Wasl character
from `SaqrCorp/Wasl`, `apps/web/src/components/WaslMark.tsx` and `apps/web/src/components/waslLayers.ts`. Never draw a
new one. The gradient Zaki mark in row 2 of `docs/design/Branding.svg` is not used in Sadim.

**Two Wasl entries until the add-on signs in (2026-12-11).** The built-in add-on (`extensions/wasl/`) is the Wasl
panel to keep. It cannot sign in to Wasl yet (Wasl requires Turnstile), so Firefox's chatbot sidebar stays beside it,
showing Wasl's web app (`patches/0003-wasl-provider.patch`, `browser.ml.chat.*` in `settings/prefs.js`), and
Ctrl+Alt+X opens that entry. The tab-handoff sign-in (a sign-in on Wasl's website in a tab that hands the session to
the add-on) is follow-up work on the Wasl side (`SaqrCorp/Wasl`). Once it lands, the chatbot entry, its prefs and
the patch go, and the add-on is the only Wasl entry. An add-on-only build without the chatbot entry (commit 9bc4300
on `iiGreenFOXYT/sadim-combined`) was reverted because it left no way to chat with Wasl in the sidebar.

**The mark takes Sadim's colours (owner, 2026-12-13).** In Sadim the Wasl mark follows the same colours as Sadim's
other icons, not Wasl's gold `#daa842`: the add-on's icon and the panel's mark (`extensions/wasl/extension/icons/wasl.svg`)
draw the bubble in steel `#3a5a7a` and the eyes in violet `#6c4f98` (`#899caf` and `#a795c1` on dark); the sidebar
entry (`wasl-16.svg`) and the address bar's actions (`theme/browser/themes/shared/sadim/wasl.svg`) draw it in the icon
colour through `context-fill`. Recolour only: the shape stays Wasl's, never redrawn. `tests/identity/test_identity.py`
(`test_wasl_mark_in_sadims_colours`) checks the colours and that every copy keeps the same geometry.

**Why.** The owner's interface concept (`docs/design/Elements.svg`) labels the panel "Zaki Ai"; the owner chose Wasl,
the assistant Sadim's plan is built around.

**How to apply.**

- Name the panel Wasl (وصل) in every string, and take its mark's shape from Wasl's components, not from
  `Branding.svg` or `Elements.svg`; colour it with Sadim's palette or `context-fill`, never Wasl's gold. Copying Wasl's code needs the owner's release under MPL-2.0 first (`AGENTS.md` section 5).
- Add no new Wasl entry point through Firefox's chatbot sidebar; new ones go through the add-on. Keep the chatbot's
  page, selection and menu shortcuts locked off (`settings/locked-prefs.js`).
- Treat the "Zaki Ai" label in `Elements.svg` as superseded.
- Details: `docs/ARCHITECTURE.md` section 5, `docs/DESIGN.md` Concepts.
