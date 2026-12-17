---
name: github-runners
description: The browser builds run on Blacksmith runners (owner, 2026-12-17), reversing the 2026-12-11 move to GitHub-hosted runners; the light checks stay on ubuntu-24.04.
---

# Browser builds run on Blacksmith

**Rule.** `build-linux.yml` and `build-windows.yml` build on `blacksmith-8vcpu-ubuntu-2404`, in
SaqrCorp/SadimBrowser and SaqrCorp/SadimBrowser-internal alike (no `github.repository` gate on the build or its
draft). The jobs around a build run on `blacksmith-4vcpu-ubuntu-2404`: the Windows workflow's `Generated files`,
`publish-draft.yml`, `delete-draft.yml` and `release.yml`'s own jobs; the beta's Windows update test runs on
`blacksmith-4vcpu-windows-2025`. Use 16 vCPU only if 8 runs out of memory or time. The light checks (`security.yml`,
the unit test workflows, `updates.yml`, `upstream-check.yml` and the rest) stay on GitHub's `ubuntu-24.04`, free in
the public repository and skipped in the private one; move one to `blacksmith-4vcpu-ubuntu-2404` if GitHub's billing
blocks it. Every Blacksmith label is listed in `.github/actionlint.yaml`. Actions stay pinned by commit,
`permissions: {}` stays at the top of every workflow, and caches use `actions/cache` (Blacksmith's colocated cache
serves it, same keys). `tests/security` `test_browser_builds_run_on_blacksmith` holds this.

**Why.** The owner's words, 2026-12-17: "Build here in blacksmith instead". GitHub's billing block ("recent account
payments have failed or your spending limit needs to be increased") stops every job on a GitHub-hosted runner in the
private repository, so no build could run on pull requests there. This reverses the 2026-12-11 rule ("for any build
just make it build on github actions instead"), made when Blacksmith's invoice was unpaid.

**How to apply.**

- The earlier Blacksmith builds (2026-12-10 to 2026-12-11, 8 vCPU) took a median of 37 minutes on Linux and 23 on
  Windows, with a memory peak at p95 of 35% (`docs/ENGINEERING.md`, Build minutes and sccache).
- `scripts/ci-disk.sh` and `scripts/ci-swap.sh` were written for GitHub's runners and still run: on Blacksmith they
  find no SDKs to delete and add the 16 GB swap file. Remove them only if they break there.
- The Actions cache is 10 GB per repository: keep sccache capped (2.5 GB Linux, 1 GB Windows) and keys scoped to
  the branch. A pull request builds only with the `build` label; a fork's never builds.
- No sticky disk yet: add one for sccache or `~/.mozbuild` only with a pinned `useblacksmith/stickydisk` and a
  measured gain.
