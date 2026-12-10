# Memory index

Durable product and UX decisions that are easy to regress. One line each:
`- [Decision title](decision-file.md): one-line summary of the invariant to preserve.`
See SAQR_AGENT_INSTRUCTIONS.md §7.1 for the file format.

- [Sadim is a Firefox fork on Gecko](engine-gecko-fork.md): Gecko, not Chromium or Tauri (2026-12-10); an add-ons store; Mozilla's security releases ship before features; small patch set; signing stays on.
- [Every interface icon is a Saqr Icons icon](saqr-icons.md): Saqr Icons outline at a pinned commit (2026-12-10); no other set, no emoji; mirror only directional icons.
- [The assistant panel is Wasl](assistant-is-wasl.md): named Wasl, with the Wasl mark from SaqrCorp/Wasl (2026-12-10); never draw a new one; the Zaki mark is not used in Sadim.
- [Sadim's updates are signed with Sadim's keys only](update-signing.md): Sadim's host and certificates on every channel (2026-12-10); private keys never in the repository or a pull request build; no fallback key; roll back with a newer build ID, never an older version.
