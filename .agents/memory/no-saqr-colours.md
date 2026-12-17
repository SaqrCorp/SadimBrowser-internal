---
name: no-saqr-colours
description: No Saqr Tech colour in Sadim; its colours come from its own mark (steel and violet), except inside the Wasl panel and the Wasl chatbot entry.
---

# No Saqr Tech colour in a product

**Rule.** Sadim never draws in Saqr Tech's colours (owner, 2026-12-11): no gold (`#DAA842`, `#c0902f`, `#8a6420`)
and no Saqr ink (`#14171D`) as a brand colour, in the frame, the new tab, Settings, the private tile, the Tor window
or any page Sadim adds. Sadim's colours come from its own mark: steel `#3a5a7a` and violet `#6c4f98`
(`scripts/make-branding-art.py`), with the tokens and contrasts in `docs/design/IDENTITY.md` section 6. The Wasl panel
(`extensions/wasl/`) and the Wasl chatbot entry keep Wasl's colours, because they are Wasl.

**Why.** The owner's second round of feedback on pull request #31 (2026-12-11): Saqr Tech's palette belongs to the
company, and each product takes its colours from its own mark, so Sadim is not read as a Saqr Tech page.

**How to apply.**

- `tests/identity/test_identity.py` (`NoSaqrColours`) fails on a Saqr colour or a gold token in a shipped file; the
  Wasl files are its only exceptions. CI runs it (`.github/workflows/security.yml`).
- A new accent, focus or surface colour starts from the mark's steel or violet and records its contrast in
  `docs/design/IDENTITY.md` section 6.
- Glass (owner, 2026-12-16) adds no colour: the frame's glass is Sadim's own frame tone made translucent
  (`--sadim-glass` in `tokens.css`) with a white line, and the new tab's glass is a neutral near-black tint. Its
  muted text (`--sadim-glass-text-muted`) and the search box's focus line on glass are steel-family greys, never gold.
- `SAQR_AGENT_INSTRUCTIONS.md`, the docs and old changelog rows may still name the colours: they describe Saqr Tech
  or history, not what Sadim draws.
