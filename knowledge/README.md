# Sadim internal knowledge

Everything we know about the Sadim browser and its site, kept in one place, written
2026-12-21. This is the archive a contributor reads when they need to know what was
measured, what was decided and why, and what is still broken.

Two standing facts about this repository, so nobody is misled by what is next to this folder:

- The browser source that sits in this repository is a **point-in-time snapshot**. It is
  not the live tree and must not be treated as one. The live tree is
  [SaqrCorp/SadimBrowser](https://github.com/SaqrCorp/SadimBrowser) (public, main at
  `fe180f0` on 2026-12-21). Anything you read here as code is history, not state.
- As of 2026-12-21 the only checks that had run on the audited head were **CodeQL and
  CodeRabbit**. No repository workflow had run on it, which is how a red static check
  (`scripts/check-names.sh`) sat unnoticed. If that is no longer true, fix this line and
  date the change.

## Index

| Document | Date | What it is |
| --- | --- | --- |
| [state/2026-12-21-state.md](state/2026-12-21-state.md) | 2026-12-21 | Where the browser, the site and the deploys stood at the end of the day, with the commits. |
| [OPEN.md](OPEN.md) | 2026-12-21 | Everything still open, one line each, with an owner and what closes it. Start here. |
| [decisions/2026-12-21-decisions.md](decisions/2026-12-21-decisions.md) | 2026-12-21 | The day's decisions with the reason each was taken, including the ones taken by the owner in his own words. |
| [decisions/2026-12-21-zen-arc-comparison.md](decisions/2026-12-21-zen-arc-comparison.md) | 2026-12-21 | Fifteen surfaces where we differ from Zen or Arc, with the cost of each and one of three answers: declined, carried, or agreed right and not this cycle. |
| [audits/2026-12-21-source-audit-above-esr.md](audits/2026-12-21-source-audit-above-esr.md) | 2026-12-21 | The audit of our own code above Firefox ESR: seven findings, and the method and verdict per category. |
| [audits/2026-12-21-independent-audit.md](audits/2026-12-21-independent-audit.md) | 2026-12-21 | The independent audit: external claims checked against live sources, and which of them were false. |
| [audits/2026-12-21-hands-on-build-audit.md](audits/2026-12-21-hands-on-build-audit.md) | 2026-12-21 | What a real build of `527fffa` did when driven: panels, menus, shield, the measurements and their limits. |
| [reconciliation/2026-12-21-dev2.5-ledger.md](reconciliation/2026-12-21-dev2.5-ledger.md) | 2026-12-21 | The dev 2.5 reconciliation ledger: 140 rows of what he asked for, their verdicts, and the corrections recorded against it. |
| [defects/2026-12-21-defects.md](defects/2026-12-21-defects.md) | 2026-12-21 | Every defect found, with its status, including the ones we could not fix and the ones that turned out to be false alarms. |
| [research/2026-12-21-research.md](research/2026-12-21-research.md) | 2026-12-21 | The research behind claims on his site and in his plans: capacity, the ESR 153 glass bug, MSIX, font licences, Arc's shutdown, and the licence position on our upstream references. |
| [corrections/2026-12-21-claims-that-were-wrong.md](corrections/2026-12-21-claims-that-were-wrong.md) | 2026-12-21 | The confident claims that did not survive checking, including ours, and the rule that came out of them: a green suite on a tree that fails at step 13 proves nothing about whether it builds. Read this before trusting any number elsewhere in the archive, and before reporting a check as green. |
| [lessons/2026-12-21-lessons.md](lessons/2026-12-21-lessons.md) | 2026-12-21 | Two things learned that outlast the findings: that a project counting only rows of work loses its checks first - with the answer to whether our own ledger names how a row is verified - and the two rules the day produced. |
| [sources/2026-12-21-sources.md](sources/2026-12-21-sources.md) | 2026-12-21 | Where every document here came from: files, transcripts, published Files and repository paths. |

## Documents that live in the product repositories

These are internal knowledge that already sits in the browser repository. They are linked,
not copied, because a copy goes stale:

- [docs/AUDIT-RELEASE-2026-12.md](https://github.com/SaqrCorp/SadimBrowser/blob/main/docs/AUDIT-RELEASE-2026-12.md) - first-release readiness audit.
- [docs/AUDIT-STABILITY-2026-12.md](https://github.com/SaqrCorp/SadimBrowser/blob/main/docs/AUDIT-STABILITY-2026-12.md) - stability audit.
- [docs/PERFORMANCE.md](https://github.com/SaqrCorp/SadimBrowser/blob/main/docs/PERFORMANCE.md) - what Sadim costs on a machine, measured.
- [docs/NETWORK.md](https://github.com/SaqrCorp/SadimBrowser/blob/main/docs/NETWORK.md) - every connection a fresh profile makes.
- [docs/audit-inventory-2026-12-20.md](https://github.com/SaqrCorp/SadimBrowser/blob/main/docs/audit-inventory-2026-12-20.md) - the inventory of audit material.
- `docs/STOCK.md` - **not found** in either repository on 2026-12-21. If it exists somewhere, link it here; until then treat references to it as unresolved.
- [docs/CAPACITY.md](https://github.com/SaqrCorp/NourSearch/blob/main/docs/CAPACITY.md) - capacity measurement, and note it is **Nour's file in Nour's repository** (`SaqrCorp/NourSearch`, main at `441b13c`), not Sadim's. Do not go looking for it under Sadim's docs.

## How this archive is organised

By kind, not by author or by day. Every document is dated, and every claim carries its
source: a repository path with a line number, a live URL, a transcript event, or a File.
Where two sources disagree, the document says so and names both instead of picking one.
Where something could not be verified, it says that too - an honest gap is worth more than
a confident sentence that is wrong.
