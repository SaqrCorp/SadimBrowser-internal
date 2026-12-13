---
name: no-saqr-colours
description: No Saqr Tech colour in Sadim; its colours come from its own mark (steel and violet), except inside the Wasl panel's own interface; the Wasl mark itself takes Sadim's colours.
---

# No Saqr Tech colour in a product

**Rule.** Sadim never draws in Saqr Tech's colours (owner, 2026-12-11): no gold (`#DAA842`, `#c0902f`, `#8a6420`)
and no Saqr ink (`#14171D`) as a brand colour, in the frame, the new tab, Settings, the private tile, the Tor window
or any page Sadim adds. Sadim's colours come from its own mark: steel `#3a5a7a` and violet `#6c4f98`
(`scripts/make-branding-art.py`), with the tokens and contrasts in `docs/design/IDENTITY.md` section 6. The Wasl panel's
own interface (`extensions/wasl/extension/panel/`: its buttons, focus ring and accent) keeps Wasl's colours, because
it is Wasl. The Wasl mark does not: wherever Sadim shows it (the add-on's icon, the panel's mark, the sidebar entry,
the address bar's actions) it is recoloured in Sadim's steel and violet or `context-fill`, never redrawn (owner,
2026-12-13; `assistant-is-wasl.md`).

**Why.** The owner's second round of feedback on pull request #31 (2026-12-11): Saqr Tech's palette belongs to the
company, and each product takes its colours from its own mark, so Sadim is not read as a Saqr Tech page.

**How to apply.**

- `tests/identity/test_identity.py` (`NoSaqrColours`) fails on a Saqr colour or a gold token in a shipped file; the
  Wasl panel's own interface is its only exception, and `test_wasl_mark_in_sadims_colours` keeps the mark out of
  gold. CI runs it (`.github/workflows/security.yml`).
- A new accent, focus or surface colour starts from the mark's steel or violet and records its contrast in
  `docs/design/IDENTITY.md` section 6.
- `SAQR_AGENT_INSTRUCTIONS.md`, the docs and old changelog rows may still name the colours: they describe Saqr Tech
  or history, not what Sadim draws.
