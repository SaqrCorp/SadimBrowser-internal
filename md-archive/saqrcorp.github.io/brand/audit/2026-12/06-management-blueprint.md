# 6. Management blueprint

Audit date: 13 December 2026. Labels and scales: [README](README.md#labels).

Saqr Tech is one founder working with AI coding agents. The blueprint below is sized for that, with what to add at 3,
10 and 30 people. Sources are in [AE](research/AE-strategy-benchmarks.md) sections 5 to 7.

## 6.1 Principles from the literature

From [AE §5.1](research/AE-strategy-benchmarks.md#51-principles-from-the-management-literature-books-confirmed-to-exist).
Every book was confirmed to exist; the reading of each is Opinion.

| Source | Principle used here | Label |
| --- | --- | --- |
| Grove, High Output Management | A manager's output is the output of the organisation he influences; few leverage activities; leading indicators; short regular one-to-ones | Opinion |
| Rumelt, Good Strategy Bad Strategy | A strategy has a kernel: diagnosis, guiding policy, coherent actions. A list of goals is not a strategy | Opinion |
| Horowitz, The Hard Thing About Hard Things | Write down what good looks like for each role before hiring | Opinion |
| Christensen, The Innovator's Dilemma | Entrants win by starting with a segment incumbents ignore | Opinion |
| Moore, Crossing the Chasm | Win one beachhead segment before the next | Opinion |
| Larson, An Elegant Puzzle | Managers carry about 6 to 8 engineers; a set order of fixes for a team falling behind | Opinion |
| Helmer, 7 Powers | For a tiny company the reachable powers are counter-positioning and, later, a cornered resource such as native Arabic evaluation data | Opinion |
| Brooks, The Mythical Man-Month | Brooks's law; the second-system effect; conceptual integrity needs one architect | Opinion |
| Schmidt and Rosenberg, How Google Works | 70/20/10 allocation: core, adjacent, new | Opinion |
| Bryar and Carr, Working Backwards | PR/FAQ, single-threaded leaders, written narratives | Opinion |
| Singer, Shape Up | Fixed six-week bets; unfinished work gets no automatic extension | Opinion |

Google's 70/20/10 assumes a core that already earns; Wasl does not yet. Recommended allocation for now: **80% Wasl, 15%
one model line, 5% research documents, 0% everything else.** (Opinion)

## 6.2 What to establish now

From [AE §5.2](research/AE-strategy-benchmarks.md#52-what-to-establish-now-founder-plus-ai-agents). All Opinion.

| # | Practice | Detail |
| --- | --- | --- |
| 1 | Decision log with door types | Each decision recorded as one-way (hard to reverse) or two-way (cheap to reverse) |
| 2 | 14-day cooling rule | A decision that reverses or bypasses a recorded one waits 14 days. Security fixes are exempt |
| 3 | One-page strategy | Rumelt's kernel on one page, reviewed each quarter |
| 4 | One-page brief per item | "No brief, no repository": a new repository needs a brief first |
| 5 | Weekly written review | 30 minutes, "Top 5 Things": shipped, measured, blocked, decided, next |
| 6 | Work-in-progress limit | `brand/SLOTS.md` names the active items; agents open pull requests only in active repositories |
| 7 | Kill criteria with dates | Each item states the dated artifact it must reach and what happens if it does not |
| 8 | Named backup for credentials | A second person who can recover signing keys, domains and accounts |

The evidence for 2 and 6: 14 repositories, 8 of them created between 2026-12-08 and 2026-12-12, and several recorded
decisions reversed within days ([AE §1.2](research/AE-strategy-benchmarks.md#12-decisions-written-versus-decisions-acted-on-verified)).
(Verified)

**Bureaucracy to avoid now:** OKRs, councils, per-repository governance files, review boards. They cost a one-person
company more than they return. (Opinion)

## 6.3 What to add as the team grows

From [AE §5.3](research/AE-strategy-benchmarks.md#53-what-to-add-at-3-10-and-30-people). Opinion.

| Size | Add |
| --- | --- |
| 3 people | One owner per active item; a second human reviewer on security paths (auth, payments, update signing, sandbox, browser patches); a shared on-call note for Wasl; a 45-minute weekly written review; weekly one-to-ones |
| 10 people | An engineering lead; a written hiring loop; an ESOP (needs a change of company form, see [05](05-legal-incorporation.md#53-entity)); six-week bets; a quarterly portfolio review |
| 30 people | Functional leads; a research lead; a named security owner |

## 6.4 Founder role and first hires

From [AE §5.4](research/AE-strategy-benchmarks.md#54-founder-role-and-first-hires-for-this-portfolio-opinion). Opinion.

The founder stays architect and final reviewer until hire 1 arrives. Hires in order:

1. **Senior full-stack engineer with security judgement**, who also becomes the second key holder.
2. **ML evaluation and data engineer**, for TWLM's held-out sets and data cards.
3. **Arabic content, community and support**, for native review and the first users.
4. **Browser release engineer**, only if Sadim is reactivated with funding.

## 6.5 Research management

From [AE §5.5](research/AE-strategy-benchmarks.md#55-research-management-how-labs-gate-research) and
[B3 §8](research/B3-research-programs.md#8-research-governance). Every research line passes one gate:

```mermaid
flowchart LR
  P[Proposal, one page] --> C[Contract: metric and threshold fixed]
  C --> T[Cheap test on free compute]
  T --> G{Go or park}
  G -->|Go| A[One active line]
  G -->|Park| X[Written note, repository read-only]
```

One research line is active at a time. (Opinion)

## 6.6 Hiring and pay in Egypt

From [AE §5.6](research/AE-strategy-benchmarks.md#56-hiring-and-compensation-in-egypt).

| Item | Figure | Label |
| --- | --- | --- |
| Backend junior, median a month | EGP 16,000 | Reported (egytech.fyi 2024) |
| Backend mid-level | EGP 33,800 | Reported (egytech.fyi 2024) |
| Backend senior | EGP 53,500 | Reported (egytech.fyi 2024) |
| Lead | EGP 60,000 | Reported (egytech.fyi 2024) |
| AI engineer | EGP 28,000 | Reported (egytech.fyi 2024) |
| Levels.fyi median, Egypt | EGP 44,234 | Reported |
| Minimum wage | EGP 7,000, rising to EGP 8,500 in 2027 | Reported |
| Employer social insurance | About 18.75% | Reported |
| First team (a senior backend plus a mid-level ML engineer at the medians, with about 19% added) | About EGP 104,000 a month, EGP 1.25 million a year | Estimate (2024 data) |
| ESOP pool | 10% to 12.9%, 4-year vesting with a 1-year cliff | Reported |

An OPC cannot have employee shareholders, so an option pool needs an LLC or a joint stock company first. (Reported
**[LAWYER]**)

## 6.7 Working with AI agents

### What the studies say

From [AE §6.1](research/AE-strategy-benchmarks.md#61-what-the-studies-say). Reported.

| Study | Finding |
| --- | --- |
| METR (July 2025), randomised trial, 16 developers, 246 tasks | Tasks took 19% longer with AI tools; developers still believed they had been about 20% faster |
| DORA 2024 | A 25% rise in AI adoption was associated with 1.5% lower delivery throughput and 7.2% lower stability |
| DORA 2025 | AI acts as an amplifier; it increases instability where practices are weak |
| GitClear | Duplicated code blocks up eightfold |
| Perry et al., CCS 2023 | Developers with an AI assistant wrote less secure code |
| Veracode 2025 (vendor) | Generated code introduced a security flaw in 45% of tests |
| Watanabe et al. 2025, 567 agent pull requests | 83.8% merged; 45.1% of merged ones needed human revision |
| Sadowski et al. 2018, Google | Median reviewed change modifies 24 lines |
| SmartBear and Cisco (vendor) | Review no more than 200 to 400 lines at a time |
| Avelino et al. | 65% of projects have a truck factor of 2 or less |

### Saqr Tech's exposure

From [AE §6.2](research/AE-strategy-benchmarks.md#62-saqr-techs-exposure-measured-and-opinion).

| Measure | Value | Label |
| --- | --- | --- |
| Wasl, last 30 days | 947,243 lines inserted, including generated files and documentation | Verified |
| Review time Wasl alone would need if 10% of that were read at 400 lines an hour | About 237 hours a month | Estimate |
| Nour | About 45,000 lines in 5 days | Verified |
| Sadim internal | 101,011 lines in 4 days | Verified |
| Agent vendors | One | Verified |
| People who can review or hold keys | One | Verified |

### Mitigations

From [AE §6.3](research/AE-strategy-benchmarks.md#63-mitigations-opinion). Opinion. Engineering detail in
[08](08-engineering-standards.md).

1. **Code tiers.** Tier 1: authentication, payments, signing, sandboxes, browser patches, user data. Tier 2: features.
   Tier 3: documentation.
2. **Tier-1 cap.** About 400 changed lines per pull request; human line-by-line review; tests required; no merge on the
   day it was written.
3. **Review queue cap.** When the queue is full, agents stop opening pull requests.
4. **Reduce surface.** Fewer active repositories (see [09](09-roadmap.md)).
5. **Monthly comprehension audit.** The founder explains one tier-1 path from memory and checks it against the code.
6. **Deletion budget.** Each cycle removes code as well as adding it.
7. **External review** of tier-1 paths before payments.
8. **Second key holder** for every signing key and account.

## 6.8 How to stop work

From [AE §7](research/AE-strategy-benchmarks.md#7-how-companies-decide-what-to-stop-deliverable-5). Companies that stop
well share four habits: a stop rule written in advance, a maintenance state between active and dead, one page that
names what continues, and data in hand before the decision. (Reported)

**Proposed rule** (Opinion): at the end of each two-week cycle, an item that is not in a slot, or that missed its dated
artifact, is parked unless the founder writes a reason. An item parked twice is killed at the quarterly review: the
repository is archived, a short post-mortem is written, and the name is released.
