---
name: Vendored shared code
description: Code shared with Wasl is copied into vendor/saqr at a pinned Wasl commit, never edited there.
---
Rule: the generic modules Actopoth shares with Wasl (`@saqr/harness`, `@saqr/tool-calls`, `@saqr/web-tools`,
`@saqr/sandbox`, `@saqr/i18n`, `@saqr/ui`, `@saqr/notebook-protocol`, `@saqr/mcp`, `@saqr/agents`) live as workspace
packages in SaqrCorp/Wasl and are copied into Actopoth's `vendor/saqr` at a pinned Wasl commit by
`scripts/sync-shared.mjs`, the same pattern as Wasl's `scripts/sync-icons.mjs`. Not a git dependency, not GitHub
Packages, not a fork.

Why: the owner decided on 2026-12-09. `@wasl/core` is private and has no build step; a vendored copy needs no token in
CI and pins exactly what Actopoth runs.

How to apply: never edit files under `vendor/saqr`; fix the module in Wasl, then bump the pinned commit and run the
sync. The sync script must fail when a vendored file differs from the pinned commit. Publish a real package only when
a third product needs the code, and only after a new owner decision.
