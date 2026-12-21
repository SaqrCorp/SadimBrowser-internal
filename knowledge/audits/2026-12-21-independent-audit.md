# The independent audit, 2026-12-21

Written by the audit task agent, reproduced here in its own words. Every line in it is
something it read itself: a file at a commit, a live page, or a cited source. Where it could
not read something, it says so.

How to use it. Section 5 is the part most worth keeping: the errors the audit itself made and
what each one cost, including the Cloudflare correction that was wrong and reached the owner
before it was caught. Section 4 is a checklist waiting for an artifact, not a placeholder -
when a build exists it becomes results. Section 6 is the open list.

Its tally, in its own numbers: of 48 rows, 18 verified, 1 regressed after verification, 8
code-present-but-unproven, 1 partial, 1 unfounded, 2 not work rows, 17 unaudited. Two earlier
cuts of the same tally said 20 verified and then 19; the document explains every move, and the
stricter numbers are the ones in it. The regressed row is ن1, the waitlist count page, which
answered when the audit read it and was 404 by the time it looked again.

Two things it found are carried as their own entries elsewhere rather than left buried: the
empty `release` update channel, and the count page's regression. Both are in
[the defects document](../defects/2026-12-21-defects.md), and the second one's history - a
page described as public that travelled as a leak - is in
[the corrections document](../corrections/2026-12-21-claims-that-were-wrong.md).

---

# dev 2.5 audit — 21 December 2026

Written by the audit task agent. Every line here is something I read myself: a file at a commit, a live page, or a source I cite with its URL. Where I could not read something, the line says so. Times are EET (UTC+2) unless marked with Z.

The audit was asked for three things: check the external claims put to the owner as settled, check the 48 rows the ledger calls applied against the actual code rather than the ledger's status column, and exercise a build. Part 1 and Part 2 are done. Part 3 has not started, because there is no build: the newest published release is `v153.9.0.1b3` from 18 December at `3b91161`, read at 13:12.

## 1. External claims

Six claims were checked. Four held. One held in part. One was reported false by me and the original claim was right — that is item 1.1, and it is the most instructive thing in this document.

### 1.1 Cloudflare Workers static asset limits — limits right, capacity conclusion right, my correction wrong

**The limits.** `developers.cloudflare.com/workers/platform/limits/` states 20,000 static asset files per Worker version on Free, 100,000 on Paid, and 25 MiB per individual file on both. The claim given to the owner was exactly this. It holds.

**The capacity conclusion.** The owner was told that three million pages would be about 80,000 files — four times the Free ceiling and just under Paid. That is right, and it is right at the rate that matters:

| set | files | documents | files per 1,000 |
| --- | --- | --- | --- |
| Arabic Wikipedia | 5,383 | 200,000 | 26.9 |
| English Wikipedia | 1,619 | 200,000 | 8.1 |
| Arabic Wiktionary | 899 | 200,000 | 4.5 |
| live Worker, total | 7,901 | 600,000 | 13.2 |

3,000,000 × 26.9/1,000 = **80,700 files** for three million Arabic Wikipedia pages: about four times Free, inside Paid with roughly 13% left. R2 is not needed before about 3.6 million. (The figure reported by the Nour agent is 83,263, which implies 27.75 per thousand — 3% higher, same direction, same verdict.)

**What I got wrong.** I reported this claim as false, using 13.2 files per thousand and arriving at 39,500 files. The 13.2 is real, but it is the **blended average across three document sets**, taken from a sentence in the Nour agent's report at 11:46:26 ("about 7,900 asset files for 600,000 documents across the three builds"). I multiplied one set's target by three sets' average, and the set I was extrapolating is the most expensive of the three. The multiplication was correct; the input was wrong. It was not an invented number, it was an averaged number used as if it were a rate for one set.

**It reached the owner.** My wrong correction went out in `chatevent-01MAC0257Q0000000000000000` at 11:48:58 as item 2 of five corrections. The other four items in that message (glass, MSIX, ج6/ج9, ب2) are correct. Item 2 needs a correction from the main agent.

**Lesson.** A number that agrees with your reasoning is not thereby checked. Where a claim rests on a rate, find the measurement behind the rate and check that it was measured on the same population before calling the claim false.

### 1.2 Glass on ESR 153 — the narrow claim holds, the sentence built on it did not

The claim put to the owner was narrow: Gecko on ESR 153 does not blur the page under the browser chrome. **That holds.**

- Bug 1799334, "backdrop-filter doesn't blur remote element": RESOLVED FIXED.
- Fixed by bug 2079476, "Read a backdrop-filter's backdrop from the slices below it instead of merging them into one slice": target milestone **161 Branch**, `cf_status_firefox161: fixed`, `cf_status_firefox_esr153: ---`, and the bug carries the `behind-pref` flag.
- So ESR 153 does not have it, and the three rows closed as "cannot on this base" were correctly closed for this base.
- `backdrop-filter` itself is supported in Gecko from Firefox 103 (caniuse, MDN Baseline 2024), so "Gecko cannot do glass" would be false. The repo's own research document, `docs/research/2026-12-20-glass.md`, records the same bug numbers and the same esr153 status, so the agent that closed those rows had a source.

**What was wrong** was the sentence laid over it: "not something we can fix in our own source" (sent to the owner at 11:45:07, `chatevent-01MABZV42H0000000000000000`, and earlier at 11:43:22, `chatevent-01MABZQXMS0000000000000000` as "not our decision"). The fix exists upstream; a backport or a rebase reaches it. That is heavy work, not a wall. It was corrected to the owner at 11:48:58 (`chatevent-01MAC0257Q0000000000000000`, item 1).

The correct status for د1, د2, د3 is "not in this base, reachable by backport or rebase", not "engine-bound".

### 1.3 MSIX and the Microsoft Store — holds, and no money is needed

- `learn.microsoft.com` "Steps to open a Microsoft Store developer account": **"there are no registration fees for either account type"** (Individual or Company). Onboarding is a government-issued ID plus a selfie for identity verification.
- A package's `Package/Identity/Name` and `Package/Identity/Publisher` must come from the Partner Center reservation (`app-package-requirements`, `create-app-submission`). The Store re-signs for Store distribution, so no code-signing certificate is needed on that route.
- Therefore "the browser can build a Store package; only the Partner Center identity is missing" is accurate.
- Two consequences worth having: there is no fee to budget, and an **Individual** account needs no registered company — so ش1 (the company is not registered) does not block a Store account.

### 1.4 Arc — the date is right and it was tomorrow

Arc sunsets **22 December 2026**: no access on macOS or Windows, accounts deactivated, personal data deleted within 30 days. Confirmed on arc.net's own timeline, the Arc Help Center, TechCrunch (22 October 2026) and MacRumors (14 December 2026). The /arc campaign page's value is concentrated in the next day; that is a timing fact, not a defect.

### 1.5 Speedometer and the 28% — real benchmark, correct arithmetic, numbers not verified by me

- Speedometer 3.1 is real: announced 31 March 2025 by Apple, Google, Microsoft and Mozilla as a minor bump fixing harness accuracy.
- 21.8 → 15.7 is −28.0%. The percentage is right.
- The run exists and is public: run 50762329914, "Bench against ESR #11", head `a198b51`, success, 16m37s, artifact `bench-results` 1.95 KB.
- I could not read the artifact (needs auth) or re-run it. So the four numbers are **reported with a run that exists**, not verified. Anyone quoting "28% slower" should quote it that way.

### 1.6 Fonts — no licensing exposure, one compliance duty

Instrument Serif and Amiri are both **SIL Open Font License 1.1**, and neither declares a Reserved Font Name (checked in the licence files themselves, not in a summary). The OFL permits bundling, embedding and redistributing the fonts with any software, commercially included, provided the fonts are not sold on their own and the copyright notice and licence travel with them. With no RFN, subsetting or modifying for the build needs no renaming.

So the exposure is not licensing. It is one duty: ship the two `OFL.txt` files with the build. I have not confirmed whether they are in the package; that needs an artifact.

## 2. The 48 rows called "applied"

**Method.** The repository is public (`github.com/SaqrCorp/SadimBrowser`), so I read files at the commits with `raw.githubusercontent.com` and commit diffs with the commit pages, and I loaded the live service where the row was about a live service. I did not accept the ledger's status column, and I did not accept an agent's statement that something was done.

**Refs as read:** `main` = `cb1eb79` (a site commit); `fix/first-run-welcome` = `3701a40`; `fix/about-update-state-and-version` = `488b793` at 12:45:41 EET, with `d094d664` dated 10:44:34Z existing but not yet in the cached listing.

### 2.1 The tally

| verdict | count | meaning |
| --- | --- | --- |
| verified | 18 | a file and line, or the live page, read by me |
| regressed after verification | 1 | ن1: the page answered when I read it and is 404 now |
| code present, behaviour unproven | 8 | the code exists; only a running window can say it works |
| partial | 1 | part of the row is real, part is not |
| unfounded | 1 | the row is an objection, not a completed item |
| not a work row | 2 | a bucket and a date, neither of which can be "applied" |
| unaudited | 17 | 12 paper rows judged in one line each, 5 not opened |

The state line I sent at 12:48 was a rougher cut (20 verified / 5 build-gated / 20 unaudited). The difference is the last five rows read and a stricter split: `ح2`, `ج1`, `ج10` and `و4` moved from "verified" to "behaviour unproven", and `ط7` from "verified" to "partial". `ن1` then moved out of "verified" at 13:17, when the page I had read was no longer there. The stricter numbers are the ones in this table.

### 2.2 Verified in code or against the live service — 18

| row | what the row asked | what proves it |
| --- | --- | --- |
| ج6 | the owner's three drawings as the background, taking turns | `homepage/lib/backgrounds/` holds `sadim-bg-1-windows`, `-2-orbits`, `-3-network`, each in `-dark` and `-light`; commit `61594ce` is titled with this row |
| ج9 | a real default picture when no daily image arrives | the same three SVGs are the default ground |
| ل5 | the three drawings local, not fetched | `SADIM_BACKGROUNDS` in `homepage/lib/SadimHomeRules.mjs` lists exactly those three, with the owner's words in the comment and a note that the artwork turns at the reader's midnight |
| ب8 | the spaces icon invisible in the compact sidebar | `tabs/tabs.css:771` quotes his words verbatim; 773-779 hide the name and dots in the compact sidebar and leave the icon |
| ز1 | the sidebar's settings button should not look like browser settings | `features/SadimSettingsDoor.sys.mjs` plus `features/tests/settingsdoor.test.mjs` and both ftl strings: a "Sadim settings" door beside Firefox's customiser gear, with the reason in the header comment |
| ي5 | remove the diagram | `site/lib/pages.mjs:782`: "came off on 2026-12-20 with the diagram (owner)" |
| ن1 | a waitlist, and a way to see how many registered | **regressed since.** `https://sadim.saqrcorp.tech/waitlist/count` answered with the counts at 11:48:32 (3 addresses, 1 confirmed, 2 unconfirmed) and returns 404 at 13:17:39. The page was public by design per `worker/src/waitlist.js:585-597`; it was closed at 11:57, which also closed it to the owner |
| ن2 | open the waitlist now | both `/en/waitlist` and `/ar/waitlist` serve |
| ن3 | make it work without a secret | the count page answers with no token and with a bogus token |
| ن9 | the waitlist stays until 1.0 is opened | no download path anywhere on the site; the page says 1.0 is not out |
| أ1 | the focused address field's look | `urlbar.css:60` cites his words ("trash, not chic, not professional") and the focused-field-as-panel rules follow |
| ز2 | the settings scrollbar covering the tab buttons | `settings.css:95` has his words, `scrollbar-gutter: stable`, and the fix named in the comment |
| هـ2 | SShield handles safe browsing | `settings/prefs.js:437-440` turns off Firefox's four safe-browsing prefs with his decision cited; `sadim.shield.*` carries SShield's level and lists |
| و1 | Wasl in Arabic | `features/locales/ar/features.ftl`, 425 lines |
| و3 | a Wasl button beside the menu | `extensions/wasl/extension/manifest.json` with its own action, icon and `sadimWasl` parent script |
| ب1 | the spaces switcher is not a generic dropdown | `tabs/SadimSpaces.sys.mjs buildChips()` builds the chip with its own icon, name and per-space dots in both layouts |
| م6 | the source organised and maintainable | `patches/README.md`, 50 KB |
| ص1 | audit every row in the code, always search the web | `AGENTS.md`, 4 KB |
| ص4 | new-tab shortcuts on by default | `settings/prefs.js:360-366` carries his words from today and the block is on. The ledger's cited evidence (`@01cfc51`) is the wrong commit — that one is a test guard |

**One business fact from this pass:** the count page read **3 addresses on the list, 1 confirmed, 2 waiting** at 11:48:32, and it was readable by anyone with the URL. The owner said at 11:59:53 that the entries were only his own testing ("رستر العداد عشان كل الموجدين مجرد إحنا بس بنجرب السيستم"). The page is now 404: it was closed nine minutes after my read, and closing it removed the only door he had to his own number. The code documents the page as public by design, so the correct description is "public by design, then closed", not "a leak".

### 2.3 Code present, behaviour unproven — 8

These are not doubts about the code; they are rows only a running window can settle, and I have no display.

| row | what exists | what is missing |
| --- | --- | --- |
| أ5 | `#sadim-shield-button` and `#sadim-shield-button-settings` both in `urlbar.css` (105, 214); the second is a menu item's gear, not a second button | whether the duplication he complained about is gone |
| ب2 | the space name clips at `max-inline-size: 12em` with ellipsis | the ledger's citation (`tabs.css:1142 max-inline-size: 68px`) does not exist: the file is 1,107 lines at `61594ce` and 1,092 at `488b793`, and there is no 68px in either |
| ب3 | `browser.css` moves the sidebar panel to the window's end with order 8-11 | the file's own comment says the sidebar button sits "before the field", which argues against "moved to the right" |
| ب7 | `buildChips` makes two chips, one per layout, each hidden outside its layout | whether he still sees two buttons in one window |
| و4 | the Wasl manifest has **no `sidebar_action`**; it hooks the browser through an experiment parent script (`sadimWasl`, `addon_parent`) | whether it opens in a sidebar as he asked |
| ح2 | `sync/` with `src`, `schema.sql`, `wrangler.toml`, tests and a Saqr ID contract document | "tested on dev2" |
| ج1 | `homepage/lib/SadimHome.mjs` and the whole page tree | whether the rebuilt new tab renders as designed |
| ج10 | the same page tree | whether the search field is on it |

### 2.4 Partial — 1

**ط7** (a public and an internal update channel): `updates/channels.json` has a `beta` channel carrying b3 (buildID 20261218033807, sha512, download URLs) and a `release` channel that exists with `"targets": {}` — **empty**. The second channel is built and has never been fed. When 1.0 goes out, that empty channel is what feeds everyone not on beta.

### 2.5 Unfounded — 1

**أ4** ("what have you done to the address bar, it looks like macOS loading"): the ledger's own note says the item is still under review and he is not convinced. It is a live objection marked applied. It is the one real overclaim in the 48.

### 2.6 Not work rows — 2

- **هـ3** ("fix all this and sort SShield out") is a bucket. It cannot be applied or verified as one item; it should be split into the defects it contains or closed as a duplicate of أ6 and هـ1.
- **ط11** ("the deadline is the 22nd") is a constraint he stated. Counting it as a row inflates the denominator.

### 2.7 Paper rows, one line each

- **م7** (no work without an issue) — holds: 203+ issues, and the recent ones are pull requests naming their row.
- **ص3** ("the build after all 73, then a full audit") — this audit, in flight. Not applied.
- **م8** ("did you verify what I told you") — a question, not a work item.
- **ص8** ("the blur was in b3 and it worked") — his statement of fact, not work.
- **ح3** (how Brave does sync) — `sync/` and issue #190 exist; the study itself is not in this repo's docs. Unverified here.
- **ك6** (research search-engine architectures) — no such file among the 13 in `docs/research/`. Unverified here.
- **ن8** (how to earn before spending) — the waitlist page lists the paid features, unpriced and unsold. Consistent; the thinking is not written down where I can read it.
- **ق1** (apply the paid-layers decisions) — same evidence, same verdict.
- **ع1** (the twlm html as reference only) — no record in this repo.
- **ع4** (read the SaqrCorp repos, change nothing) — a read task; nothing to verify.
- **م9** (read every chat) — process; not verifiable from here.
- **ص7** (release review required) — a repository setting I cannot read with the tools I have.

### 2.8 Not opened — 5

`و2` (the duplicated profile row), `ك3` (Nour covers English), `أ6` (the shield duplicated in two places), `ع5` (the Windows build notice), and the remainder of the "proved in code" column.

## 3. Commit message against diff

Four rows rest only on a commit hash. Each was checked against the commit, not the message.

| cited | what the message says | what the commit is |
| --- | --- | --- |
| `7d6257b` (ف14) | the ground is the owner's three drawings, one per scheme | **the pre-rebase twin of `61594ce`**: same message, same timestamp (2026-12-21T08:15:18Z), same stat (+240 −46 in 15 files), different SHA, and not in the branch history. The code proof is `61594ce` |
| `2026120` (ك3) | — | **not a commit.** It is the date 2026-12-20 written to look like a hash; commit page and raw path both 404 |
| `cba96a4` (أ2) | — | a **merge commit** ("Merge branch 'loading/address-bar-field' into HEAD", +194 −0 in 2 files). A merge diff is not the work |
| `01cfc51` (ص4) | the new-tab shortcuts default | a **test guard** ("a module that names a window global bare fails here"). The row is right; the citation is not |

Separately: **`929aa05`, the commit that carries today's glass blur, is not on the remote.** At 10:49:01Z the commit page returned 422 and the raw tree returned not found, while `d094d664`, `488b793` and `61594ce` all resolved. It is local-only, so no artifact cut from the remote can contain it. It needs pushing before the row can be called applied.

## 4. Part 3 — the build

**State:** no artifact exists. The newest release is `v153.9.0.1b3`, 18 December 12:58, commit `3b91161`, read at 13:12. `main` is `cb1eb79`, a site commit, and does not carry the branch work.

**Why that matters:** `release.yml` is `workflow_dispatch` only and refuses a non-main ref in shell — its Plan step's first three lines are `if [ "$GITHUB_REF" != refs/heads/main ] … exit 1`. So the release path builds `main`, and the pull-request path (`build-linux.yml`, `build-windows.yml`) builds the PR head, which is a fourth sha again. The artifact's **SourceStamp** in `platform.ini` is the one string that settles which tree is in the box.

**What I can verify from an artifact without a display:** `application.ini`'s `Version` starts with `platform.ini`'s `Milestone`; `BuildID` and `SourceStamp` identical in both files; sha256 against the publisher's claim; Sadim branding rather than Firefox's; and the packaged `omni.ja` contains the new modules — the check that would have caught "the code is in the jar but the group does not render" without launching anything.

**What I cannot do:** click. Behaviour claims need an agent with a display, and I will check their screenshots against the commit.

**What an artifact must come with:** the artifact itself (URL or attachment), the PR head sha it was built from with the time, and the publisher's claimed BuildID, SourceStamp and sha256.

## 5. Errors I made, and what each one cost

1. **I grepped `github.ref` and not `GITHUB_REF`.** I told the main agent that `release.yml` had no guard against running off main, characterising the file from its `on:` block and its header comment. The guard is at `release.yml:127-130`, in the Plan step's shell. Two dispatches were sent on the strength of it; they failed earlier, for other reasons, so nothing was lost. Lesson: a guard can live in shell inside a step; grep the variable in both spellings and quote the lines.
2. **I used a blended rate to extrapolate one set** (§1.1), and my wrong correction reached the owner. Lesson: check that the rate was measured on the same population before calling a claim false.
3. **I reported a "head" that was one branch's tip.** I wrote "head unchanged at `488b793`" when that was the tip of `fix/about-update-state-and-version`; `main` was `cb1eb79` and `fix/first-run-welcome` was `3701a40`. Nothing was wrong with the reading, only with the word. Every sha in this document now carries the ref and the time it was read.

## 6. What is still open

- No build, so no Part 3. The verification list in §4 is ready to run the moment an artifact exists.
- `929aa05` needs pushing before the glass work can be in any artifact.
- The owner has my wrong Cloudflare number and needs a correction from the main agent.
- `ن1` is regressed: the count page is 404, and the owner has no working door to his own number. The code says the page is public by design, so the fix is to set `WAITLIST_COUNT_TOKEN` and restore the page, not to leave it closed.
- 17 rows remain unaudited: 12 judged on paper above, 5 not opened.
- The `release` update channel is empty and will be the one that matters at 1.0.


---

## Where this document sits in the archive

This is the audit's record of what it checked, not a summary of it. Where it disagrees with
another document here, it is because the other document was written earlier or from a
different source, and the disagreement is named in
[the corrections document](../corrections/2026-12-21-claims-that-were-wrong.md) rather than
quietly resolved.
