# Handover audit: Actopoth

Audited on 2026-12-13 at `main` `001324c`. The repository holds no code: it was a plan (vision, research,
architecture, roadmap, design), owner decisions, and brand sketches (four mark sketches and 25 mascot states as
SVG). The plans, memory, agent change log, long AGENTS.md and the two sketch descriptions moved here (18 files,
same paths). The repository keeps a short README and AGENTS.md, the `.github` notes, `.editorconfig`,
`.gitattributes` and the SVG sketches.

Pull request: SaqrCorp/Actopoth#8 (move plans and notes).

## High

None (no code).

## Medium

- OPEN. The plan reuses Wasl helpers and MCP reads that run without asking, while Actopoth's rule is that every
  action asks first (`docs/ARCHITECTURE.md` sections 7 and 13). Any code taken from Wasl must gain the approval
  pause before it ships.
- OPEN. Shared code is to be vendored from Wasl into `vendor/saqr` at a pinned commit; the planned
  `scripts/sync-shared.mjs` must fail on local edits, or the copies will drift.

## Low

- OPEN. The SVG sketches are drafts: the size and contrast checks in `brand/concepts/README.md` (archived) are
  not done.
- OPEN. No `.gitignore`; not needed until code lands.

## Owner items

- Not confirmed: desktop only through v1.0, npm workspaces with Node 24, waiting for Wasl's 20 weekly users
  before the rest of the app, and the licence.
- TRC was never granted, so the TRC target and the TRC parts of job runner milestone J2 are blocked.

## Cleaned in the move (#8)

- `.github` notes point at README.md and AGENTS.md; stale copies of SAQR_AGENT_INSTRUCTIONS.md and
  brand/SAQR_TECH.md removed (the shared archive copy belongs in `md-archive/shared/`).

## Domain and launch

Added 2026-12-13 with SaqrCorp/Actopoth#9. Nothing is hosted and no host, email or operator value is in code.

- `.github/GOVERNANCE.md` line 3 now reads "owned and maintained by **Saqr Tech**" instead of the registered-entity
  name. `docs/LAUNCH-RUNBOOK.md` lists the two literals to edit on domain day: `saqrcorp@gmail.com` in
  `.github/SECURITY.md` (becomes `security@DOMAIN`) and `.github/CODE_OF_CONDUCT.md` (becomes `hello@DOMAIN`).
- Hugging Face `SaqrCorp/...` ids and GitHub URLs stay unless the org is renamed.
- OPEN (owner, 2026-12-13). The future Tauri bundle id, and whether it says Saqr Tech or Saqr Corp, is decided when
  the app is first published.
- Domain: the Student Pack path (free Name.com domain, zone on kimo) is in the org runbook, section 4 step 1.

Org-wide order of work: `md-archive/LAUNCH-RUNBOOK.md`. This repository's steps: its `docs/LAUNCH-RUNBOOK.md`.
