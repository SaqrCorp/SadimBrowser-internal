---
name: github-runners
description: Every Sadim job runs on GitHub-hosted runners; no workflow uses a Blacksmith label or a useblacksmith action.
---

# Every build runs on GitHub-hosted runners

**Rule.** All jobs in `.github/workflows/` run on GitHub's `ubuntu-24.04` (the Windows build is a cross-compile on
Linux; only the beta's Windows update test runs on `windows-2025`). No `blacksmith-*` label, no `useblacksmith/*`
action, no runner choice or `SADIM_RUNNER` variable (owner, 2026-12-11). Actions are pinned by commit with a version
comment. Caches use `actions/cache`.

**Why.** The owner's words: "for any build just make it build on github actions instead". Blacksmith is billed and its
invoice is unpaid; the repository is public, so GitHub-hosted runners are free with no minute limit.

**How to apply.**

- A standard runner has 4 vCPU, 16 GB RAM, about 14 GB free disk and a 6 hour job limit. Both build workflows free disk
  (`scripts/ci-disk.sh`), add a 16 GB swap file (`scripts/ci-swap.sh`) and record peak memory (`scripts/ci-memory.sh`).
  The `jobs` input (`SADIM_JOBS`, `MOZ_PARALLEL_BUILD`) caps compile parallelism; the Linux release link uses two
  ThinLTO jobs (`SADIM_LINK_JOBS`). PGO and LTO stay release-only (`SADIM_OPTIMIZE`).
- GitHub's Actions cache is 10 GB per repository, oldest entries evicted: keep sccache capped (2.5 GB Linux, 1 GB
  Windows) and keys scoped to the branch. Sizes and measured builds: `docs/ARCHITECTURE.md` section 11.
- Do not bring a Blacksmith runner back without a new owner decision that says the invoice is paid.
