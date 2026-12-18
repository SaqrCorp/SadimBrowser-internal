---
name: assistant-is-wasl
description: Sadim's assistant panel is Wasl, with the Wasl mark from SaqrCorp/Wasl; the built-in add-on, plus Firefox's chatbot entry until Wasl's tab-handoff sign-in lands; the Zaki mark is not used in Sadim; drawn as the sidebar's own pages (SaqrCorp/SadimBrowser #128's answer to the owner's feedback of 2026-12-18).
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

**Why.** The owner's interface concept (`docs/design/Elements.svg`) labels the panel "Zaki Ai"; the owner chose Wasl,
the assistant Sadim's plan is built around.

**How to apply.**

- Name the panel Wasl (وصل) in every string, and take its mark from Wasl's components, not from `Branding.svg` or
  `Elements.svg`. Copying Wasl's code needs the owner's release under MPL-2.0 first (`AGENTS.md` section 5).
- Add no new Wasl entry point through Firefox's chatbot sidebar; new ones go through the add-on. Keep the chatbot's
  page, selection and menu shortcuts locked off (`settings/locked-prefs.js`).
- Treat the "Zaki Ai" label in `Elements.svg` as superseded.
- The owner found the panel messy on 2026-12-18 ("wasl needs some ui improvements its messy the side panel has
  broken layout"). SaqrCorp/SadimBrowser #128's answer (`.agents/memory/decisions-2026-12-18.md`) draws it as the
  sidebar's own pages: Firefox's header as its only title, the sidebar's tone, cards at 24 px with Firefox's 8 px
  controls and rows inside, the account menu and notices at 12 px, no pills, steel for the primary button and focus,
  and Wasl's gold only on its mark, send, the account and the browse switch. This repository's panel follows Wasl's
  look until #128 is ported.
- Details: `docs/ARCHITECTURE.md` section 5, `docs/DESIGN.md` Concepts.
