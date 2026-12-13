---
name: zaki-open-weights
description: Zaki weights may be released openly through the release step, once the licence is confirmed; working repositories stay private.
---

**Rule.** The owner decided on 2026-12-09 (decision D1 in `docs/ROADMAP.md`,
revising an earlier "stay private" answer the same day) that Zaki models may be
released as open weights. The licence is still to confirm; Apache 2.0 is
recommended (`[CONFIRM]`, open question Q2). Repositories are named
`SaqrCorp/zaki-500m-*` (D7): `zaki-500m-base` (runs, optimizer state) and
`zaki-500m-data` (shards) stay private; a release repository, proposed
`SaqrCorp/zaki-500m`, is made public at release. The alpha's
`SaqrCorp/zaki-z1-1b-base` is left as it is.

**Why.** Open weights let Zaki-Chat list and download Zaki, let OALL score it,
and fit Saqr Tech's "Open research" principle. Making a repository public too
early, or without a licence, cannot be undone: copies spread.

**How to apply.**
- Only the release step makes a repository public, and it refuses to without a
  confirmed licence in the release config.
- Never make the working repositories public; they hold optimizer state and
  shards built from gated sources.
- A release contains only Zaki's own files. This permission never extends to
  Sidra or CGS (`sidra-cgs-never-open.md`).
