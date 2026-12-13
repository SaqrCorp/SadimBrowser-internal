# 2. Product and programme audit

Audit date: 13 December 2026. Labels and scales: [README](README.md#labels).

Scores are Opinion, grounded in the Verified evidence of the research files. Product scale: 1 absent or broken, 3
adequate for a beta, 5 industry grade; for complexity-to-value a low score means much complexity for little delivered
value. Research scale: 1 none, 3 plausible plan with partial evidence, 5 reproduced results.

## 2.1 Product scores

| Product | Technical quality | Security and reliability | Maintainability by one person | Maturity | Complexity-to-value | Source |
| --- | --- | --- | --- | --- | --- | --- |
| Wasl | 4 | 3 | 2 | 3 | 1 | [B1 §2](research/B1-wasl-engineering.md#2-scores) |
| TWLM Playground | 3 | 3 | 3 | 2 | 2 | same |
| Zaki-Chat | 2 | 2 | 1 | 1 | 3 | same |
| Nour | 3 | 3 | 3 | 2 | 2 | [B2 §6](research/B2-nour-sshield-sadim-icons.md#6-scores) |
| SShield | 3 | 3 | 2 | 3 | 3 | same |
| Sadim | 3 | 2 | 2 | 2 | 2 | same |
| Saqr Icons | 4 | 4 | 3 | 3 | 4 | same |

## 2.2 Research programme scores

| Programme | Rigour | Evidence of results | Feasibility | Strategic value | Source |
| --- | --- | --- | --- | --- | --- |
| TWLM (about 50M, tool calling) | 4 | 2 | 3 | 3 | [B3 §9](research/B3-research-programs.md#9-scores-1--none-3--plausible-plan-with-partial-evidence-5--reproduced-results) |
| Zaki (500M, from scratch) | 2 | 1 | 1 | 2 | same |
| CGS and Sidra | 4 | 1 | 2 | 2 | same |
| D-MoE | 4 | 1 | 2 | 1 | same |

## 2.3 Recommended state per item

| Item | Recommended state | One-line reason |
| --- | --- | --- |
| Wasl | **Active, product slot** | Only product with users, a payment design and a gate |
| TWLM v2 and Playground | **Active, model slot**; the Playground ships only with TWLM weights | Cheapest programme with a product path; Arabic tool calling is open ground |
| CGS and Sidra | **Active, research slot, narrowed** to the test-time memory question at 39M or below, CPU and small Colab runs | Best process in the company; no module has positive evidence yet |
| Nour | **Narrowed** to Wasl's Arabic news and Wikipedia search API; no consumer launch | One existing customer (Wasl); consumer search fails on distribution, not on the index |
| Sadim | **Frozen** at builds and security rebases, no new features, beta pulled until b2; or **parked** | Largest fixed cost and largest security surface; no external users |
| SShield | **Folded into Sadim's freeze**, or lists and code published only | Its list service is a release-blocking dependency |
| Saqr Icons | **Maintenance** | Near-zero cost, public good |
| Zaki | **Paused**; alpha stopped until its data offset is fixed; product model by adapting an Apache-2.0 base | About 2,600 T4-hours for v1 against 520 to 1,040 a year available |
| D-MoE | **Paused** | No product role; controller fails its own pre-registered rule |
| Zaki-Chat | **Archived** with a note | Dormant GPL fork under an MIT label |
| Actopoth | **Documents only** until Wasl has 20 weekly users, job runner included | Wasl's own gate |

Source of the states: [AE §4.3](research/AE-strategy-benchmarks.md#43-applying-it-to-saqr-tech-opinion),
[B3 §10](research/B3-research-programs.md#10-recommendations-opinion).

## 2.4 Wasl

**What it is.** About 159,000 production lines and 58,000 test lines uploaded on 2026-12-04 and grown since; 161 routes,
59 tables, 39 migrations, 21 admin sections, 2,007 core tests. 597 of its 600 commits fall between 12-04 and 12-13.
(Verified, [B1 §1](research/B1-wasl-engineering.md#1-executive-summary))

**Top problems, ranked** ([B1 §6](research/B1-wasl-engineering.md#6-top-10-problems-ranked-by-severity)):

1. **The documents say Saqr models answer; none does.** Production serves only `backup-gpt-oss-120b`. Notebook models
   served users from 12-04 to 12-09 against Kaggle's and Colab's terms and are now off (commit `68728d1c`).
2. **One free tier carries everything.** It supports about 100 to 350 full answers a day against 150 messages per
   account promised.
3. **Scope with a bus factor of one.** Freeze features. Delete or switch off the waitlist hub, Spotlight, family links,
   the planner, the inspector guard and the notebook relay.
4. **Account security switches off.** Email verification and reset are off, which lets Firebase sign-in bypass the
   intended second factor path; `main` has no required checks.
5. **Backups.** Seven days of D1 Time Travel only; export blocked by the FTS5 tables.
6. **Legal texts are drafts**; a stale `WASL_NOTEBOOK_SECRET` should be deleted.
7. **Transactional email over personal Gmail SMTP** (500 a day, no processing agreement).
8. Smaller: the 10 ms CPU limit on Workers Free, PBKDF2 at 100,000 iterations, no end-to-end tests, under a week of
   status history.

**Works well:** CSP with a test, SSRF guard, `__Host-` cookies, secret hygiene, supply chain pinning, Zod contracts, the
model-call harness, `SERVING_TERMS.md`, `commercialUse.ts`, economics as code, privacy-preserving logs, the status page
([B1 §7](research/B1-wasl-engineering.md#7-things-that-work-well)).

## 2.5 TWLM Playground and Zaki-Chat

- **Playground** ([B1 §4](research/B1-wasl-engineering.md#4-twlm-playground)): sound sidecar isolation, but releases
  sit in a private repository, the updater returns 404, one download, and the Linux build failed. It has no reason to
  exist without TWLM weights. Ship it with them or not at all.
- **Zaki-Chat** ([B1 §5](research/B1-wasl-engineering.md#5-zaki-chat)): a GPL-licensed upstream relabelled MIT, last
  push 2026-12-04. Archive it.

## 2.6 Nour

Top problems ([B2 §7](research/B2-nour-sshield-sadim-icons.md#7-top-10-problems-ranked-by-severity)):

- English queries return Arabic: `python tutorial` gave 10 of 10 results from ar.wikipedia. Make DuckDuckGo the
  default for English until English leads are indexed.
- nDCG 0.40 (Arabic) and 0.24 (English) were graded by the agent, not by people. Build a 300-query held-out set graded
  by two humans before any public claim.
- Feeds whose terms forbid reuse are ingested (France 24, Al Jazeera English, DW, BBC); 22 more are unreviewed. Showing
  news may need a media website licence ([D §4.8](research/D-legal.md#48-press-and-media-law-180-of-2018)).

**Works well:** one folding package with a parity test against Wasl, honest fallbacks, a page with no script, a
measured performance budget ([B2 §8](research/B2-nour-sshield-sadim-icons.md#8-what-works-well)).

## 2.7 SShield

- Signing fails (`tools/sign.mjs:100`, DECODER error) and `server.json:3` points at a host that returns 404, so the
  dangerous-site list Sadim's release gate needs is not live.
- Bundled lists carry GPL and CC BY-SA terms; `COMMERCIAL.md` adds conditions those licences forbid
  ([D §8](research/D-legal.md#8-licence-compliance-table-per-repository)).
- The name collides with Sadim's own blocker naming and uses a second "S" mark ([F §4.4](research/F-brand-ux.md#44-names-to-keep-rename-or-keep-internal)).

## 2.8 Sadim

Top problems ([B2 §7](research/B2-nour-sshield-sadim-icons.md#7-top-10-problems-ranked-by-severity),
[B2 §4.3](research/B2-nour-sshield-sadim-icons.md#43-rebase-burden-and-the-two-days-after-mozilla-claim),
[B2 §4.4](research/B2-nour-sshield-sadim-icons.md#44-update-and-installer-signing)):

1. **b1 shipped with Mozilla names and artwork.** Merge #54, ship b2, make `scripts/check-package-names.py` blocking,
   and pull b1 from the release page.
2. **Release pipeline.** 2 of 11 release runs succeeded; the Linux build takes 3 h 52 min of a 6 h job limit. Rehearse
   a full point release before ESR 153.10 (2027-01-08) and drop the "within two days of Mozilla" claim until it is met.
3. **Scope.** Tor window, VPN handler and sponsored shortcut were built before one external user. Freeze them.
4. **Unsigned installer.** Apply to SignPath (open-source signing) and keep the MAR keys out of every pull request
   build.

**Works well:** signature-checked source fetch, a dry-run rebase checker that lists every break, locked
privacy defaults, a security test suite in CI.

## 2.9 Saqr Icons

Strong and cheap. Fix two things: the licence page overstates CC BY 4.0 coverage of files derived from Lucide (ISC)
and Feather (MIT), and the site has an unstyled 404 and no Arabic address ([B2 §5](research/B2-nour-sshield-sadim-icons.md#5-saqr-icons),
[F §2](research/F-brand-ux.md#2-findings-per-surface)).

## 2.10 Research programmes

| Programme | Verdict | First step | Source |
| --- | --- | --- | --- |
| TWLM | Continue, narrowed | Port notebooks to one Colab T4; one pretrain and SFT; run the fine-tune baselines (SmolLM2-135M and similar); kill gate if a fine-tuned base wins. Resolve the GPT-4o-generated Arabic data before any release | [B3 §1.10](research/B3-research-programs.md#110-verdict) |
| Zaki | Pause v1, stop the alpha | Run the v0.1 held-out measurement (a few hours). If the stream-restart bug is confirmed, do not spend the remaining 620 T4-hours. Build the product model by continued pretraining of an Apache-2.0 base, labelled "adapted from" | [B3 §2.10](research/B3-research-programs.md#210-verdict) |
| CGS | Narrow | Keep only test-time memory at 39M or below against backbone-only and Gated DeltaNet baselines. No 124M race until a module shows positive evidence. Publish negative results | [B3 §3.8](research/B3-research-programs.md#38-verdict) |
| D-MoE | Pause | If kept alive at all, an inference-only routing analysis on an existing open MoE | [B3 §4.8](research/B3-research-programs.md#48-verdict) |

**Compute arithmetic** ([B3 §6](research/B3-research-programs.md#6-compute-reality-across-the-portfolio-estimate)):
all four programmes need about 3,800 to 4,500 T4-hours (excluding the Zaki alpha remainder); free Colab gives an
assumed 520 to 1,040 a year. TWLM plus the Zaki measurement plus narrowed CGS is about 300 to 600 T4-hours, 4 months
to a year. (Estimate)

**Own base models or adapt open weights** ([B3 §7](research/B3-research-programs.md#7-own-base-models-from-scratch-or-fine-tune-open-weights)):
a from-scratch 0.5B on 20B tokens costs about 2,600 T4-hours; continued pretraining of an Apache-2.0 0.6B base on 2B
Arabic tokens about 300. For Zaki, adapt. For TWLM at 50M, scratch is defensible if the fine-tune baseline confirms
it. (Estimate and Opinion)

## 2.11 Public claims to correct now

From [B3 §5](research/B3-research-programs.md#5-public-claims-against-repository-evidence) and
[F §2](research/F-brand-ux.md#2-findings-per-surface):

- CGS page and Sidra report: "says when it is unsure" and calibration measures. No planned module carries this. Remove,
  or mark it as an evaluation goal.
- TWLM page: "continues until the task is done". TWLM v2 emits one call; chaining is Wasl's router.
- Sidra report dated 1 May 2026 though rewritten on 2026-11-30: show a revised date.
- Company site: the hardware principle, "failures included", and Fitra in the present tense ([F §2](research/F-brand-ux.md#2-findings-per-surface), S3 to S5).
