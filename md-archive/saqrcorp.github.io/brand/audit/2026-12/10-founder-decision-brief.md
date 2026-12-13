# 10. Founder decision brief

Audit date: 13 December 2026. Labels and scales: [README](README.md#labels).

Thirteen decisions only the founder can make, in the order they block other work. Each has a recommendation (Opinion)
and the evidence it rests on. Door type follows the decision-log method in
[06 §6.2](06-management-blueprint.md#62-what-to-establish-now): one-way means hard to reverse, two-way means cheap to
reverse. Once decision 1 is taken, any later reversal of these waits 14 days.

## 10.1 Summary

| # | Decision | Recommendation | Door | Needed by |
| --- | --- | --- | --- | --- |
| 1 | Slots and the cooling rule | Three active items in `brand/SLOTS.md`, enforced by tooling; 14-day cooling rule | Two-way | 20 Dec 2026 |
| 2 | Sadim | Park, or freeze at builds and security rebases; drop "public beta"; merge #54 | One-way if users depend on it | 20 Dec 2026; hard date 2027-01-08 |
| 3 | Founder facts | State the founder's age and who the three commit identities are | Fact | Before 4 |
| 4 | Entity | One Person Company now; convert when a partner joins | One-way | January 2027 |
| 5 | Operator wording | "Saqr Tech, operated by [full name], Cairo, Egypt" until the company exists | Two-way | 20 Dec 2026 |
| 6 | Payments | Keep off until company, tax card and merchant account exist | Two-way | Standing |
| 7 | Domain and email | Buy one domain; role addresses; mail through an API with a processing agreement | Two-way | January 2027 |
| 8 | Nour | Wasl's Arabic news and Wikipedia search API; no consumer launch | Two-way | 27 Dec 2026 |
| 9 | SShield | Fold into Sadim's state, or publish lists and code only; rename if kept | Two-way | With 2 |
| 10 | Zaki | Pause v1, stop the alpha, adapt an Apache-2.0 base later | Two-way | 3 Jan 2027 |
| 11 | CGS | Narrow to the test-time memory question at 39M or below | Two-way | 3 Jan 2027 |
| 12 | D-MoE | Pause | Two-way | 3 Jan 2027 |
| 13 | Model training data and compute | Replace the GPT-4o-derived Arabic data or get a legal reading; keep Kaggle-trained weights internal | One-way once released | Before any TWLM release |

## 10.2 Decisions

### Decision 1. Slots and the cooling rule

- **Question.** Does growth plan decision 1 (three active slots) bind, and how?
- **Evidence.** Within four days of decision 1, Sadim shipped a beta, Nour went live, the audience widened and eight
  repositories were created (Verified, [AE §1.2](research/AE-strategy-benchmarks.md#12-decisions-written-versus-decisions-acted-on-verified)).
  Review capacity is about 237 hours a month short for Wasl alone (Estimate,
  [AE §6.2](research/AE-strategy-benchmarks.md#62-saqr-techs-exposure-measured-and-opinion)).
- **Recommendation.** Publish `brand/SLOTS.md`: Wasl (product), TWLM (model), CGS narrowed (research). Agents may open
  pull requests only in repositories listed active. Add door type and a 14-day cooling rule to the decision log; re-open
  growth plan rows 22 to 24 (audience widening, Nour live, Sadim public beta) under it.
- **Cost of waiting.** Every week adds unreviewed code to products with no users.

### Decision 2. Sadim

- **Question.** Park Sadim, or freeze it at builds and security rebases?
- **Evidence.** Beta 1 is public with Mozilla's name and art in the binaries (Reported, PR #54); 2 of 11 release runs
  succeeded; the Linux job takes 3 h 52 min of a 6 h limit; the installer is unsigned; 18 downloads (Verified,
  [B2 §4](research/B2-nour-sshield-sadim-icons.md#4-sadim-firefox-esr-fork)). Comparable forks are maintained by 3 to 8
  engineers ([AE §2.4](research/AE-strategy-benchmarks.md#24-sadim-firefox-esr-fork-browser)).
- **Recommendation.** Merge PR #54 either way. Then **park**: take b1 off the download page, keep the repositories and
  the patch set, and say so on the products page. Freeze only if the founder will ship ESR 153.10 by 2027-01-08 and
  every two weeks after it. Remove "public beta" from the products page in both cases.
- **Cost of waiting.** A public browser that misses a security release puts its users at risk under the company's name.

### Decision 3. Founder facts

- **Question.** How old is the founder, and who are `iiGreenFOXYT`, `KarimSaqr` and `KarimYossry`?
- **Evidence.** Majority in Egypt is 21; under 21, incorporating or managing a company alone needs a guardian or court
  permission **[LAWYER]** ([05 §5.3](05-legal-incorporation.md#53-entity)). Commits carry three human identities while
  the brief says one human commits (Verified, [AE §1.1](research/AE-strategy-benchmarks.md#11-repositories-and-activity-verified-measured-2026-12-13)).
- **Recommendation.** State both in the decision log. If all three identities are the founder, merge them to one
  signing identity and one email. If anyone else wrote code, that person signs the IP assignment too.

### Decision 4. Entity

- **Question.** One Person Company now (growth plan decision 4), or an LLC with at least two partners
  (`BUSINESS_FEASIBILITY_2026-12.md`, 2026-12-11)?
- **Evidence.** An OPC needs EGP 1,000 fully paid, limits liability, and can hold licences, IP, a tax card and a Paymob
  account; it cannot have employee shareholders (Reported, [D §3](research/D-legal.md#3-entity-recommendation-and-trade-offs)).
  The data protection licence, payments, startup programmes and the IP assignment all wait on an entity
  ([05 §5.2](05-legal-incorporation.md#52-checklist-before-registration-and-launch)).
- **Recommendation.** OPC in January 2027, converted when a co-founder joins, and before promising equity to hire 1.
  If the founder is under 21, take the lawyer's advice on the guardian route first. **[LAWYER] [ACCOUNTANT]**
- **Cost of waiting.** Each month without an entity is a month of unlicensed processing of personal data.

### Decision 5. Operator wording

- **Question.** What do the public texts name as the operator until the company exists?
- **Evidence.** Wasl's Terms, the website footer and JSON-LD, and `LICENSE` and `NOTICE` files name "Saqr Tech for
  Software and Technology Development, a company based in Cairo", which does not exist (Verified,
  [D §1](research/D-legal.md#1-summary)).
- **Recommendation.** "Saqr Tech, operated by [founder's full name], Cairo, Egypt" everywhere, until registration.
  Growth plan decision 15 already allows a named founder; decision 18 (no mention of the entity until final) is met by
  saying nothing about a company form. **[LAWYER]**

### Decision 6. Payments

- **Question.** When do Wasl payments switch on?
- **Evidence.** Paymob checkout is built and switched off (`payments:false`); selling now makes the founder the seller
  under Terms that name a company that does not exist (Verified and Opinion,
  [05 §5.1](05-legal-incorporation.md#51-position-today)). Cost per message at list price is 2.3 times the plan's
  figure ([C §2](research/C-economics.md#2-the-companys-economic-assumptions-checked)).
- **Recommendation.** Keep payments off until the company, its tax card and a merchant account in its name exist, and
  the cost per message is recomputed at the central bank rate. First income comes from B2B contracts by bank transfer
  ([09 §9.4](09-roadmap.md#94-revenue-sequence)).

### Decision 7. Domain and email

- **Question.** Buy a domain, and move company mail off `saqrcorp@gmail.com`?
- **Evidence.** Four products send mail through one Gmail app password, which is also every contact address; Gmail
  allows 500 messages a day and offers no processing agreement (Verified,
  [B1 §3.9](research/B1-wasl-engineering.md#39-waitlist-hub-over-gmail-smtp), [D §2](research/D-legal.md#2-pre-registration-checklist-ranked-by-risk)). Six
  surfaces sit on three `workers.dev` accounts with no owned domain
  ([07 §7.4](07-brand-communications.md#74-consistency-across-the-ecosystem)). `saqrtech.com` belongs to Al Saqr
  Technologies LLC in the UAE ([D §7](research/D-legal.md#7-trademark-clearance-the-five-names)).
- **Recommendation.** One domain that does not imitate `saqrtech.com`, with product subdomains and role addresses
  (`hello@`, `security@`, `privacy@`). Send through Cloudflare Email Service or Resend, which Wasl already supports.
  This needs an exception to the zero-budget rule; the price was not checked (Estimate).

### Decision 8. Nour

- **Question.** Consumer search engine, or Wasl's search backend?
- **Evidence.** English queries return Arabic results (`python tutorial`: 10 of 10 from ar.wikipedia.org); quality is
  graded by one AI judge on 90 queries; four news feeds' terms forbid the use (Verified,
  [B2 §7](research/B2-nour-sshield-sadim-icons.md#7-top-10-problems-ranked-by-severity)). Consumer search companies
  failed on distribution, not on the index ([03](03-benchmarking.md)).
- **Recommendation.** Narrow Nour to Wasl's Arabic news and Wikipedia search API. Drop or ask permission for the four
  flagged feeds. No consumer launch, no sponsored results.

### Decision 9. SShield

- **Question.** Keep SShield as a separate product?
- **Evidence.** Its signing step fails (`tools/sign.mjs:100`) and `server.json` points at a host that answers 404; its
  free terms put conditions on GPL and CC BY-SA lists (Verified,
  [B2 §3](research/B2-nour-sshield-sadim-icons.md#3-sshield-content-blocker)). The name has three spellings and reads
  as a typo ([07 §7.3](07-brand-communications.md#73-findings-that-a-reader-checks-first)).
- **Recommendation.** It follows Sadim. If Sadim is parked, publish the lists and the code as Saqr block lists and stop
  the hosted service. If Sadim is frozen, call it Sadim's blocker publicly and fix signing.

### Decision 10. Zaki

- **Question.** Continue the 500M alpha and a from-scratch v1?
- **Evidence.** The trainer restarts every data stream on each resume, so the remaining 620 T4-hours of the alpha are
  very likely wasted; `best` is chosen by training loss; v1 needs about 2,600 T4-hours against 520 to 1,040 a year
  available (Estimate, [B3 §0](research/B3-research-programs.md#0-summary-of-findings),
  [B3 §7](research/B3-research-programs.md#7-own-base-models-from-scratch-or-fine-tune-open-weights)).
- **Recommendation.** Stop the alpha. Run the v0.1 held-out measurement (a few hours). Park ZakiPipeline until Stage B;
  build the product model then by continued pretraining of an Apache-2.0 base, published as "adapted from". This
  matches growth plan decision 2.

### Decision 11. CGS

- **Question.** Keep CGS as the research slot, and at what size?
- **Evidence.** The CGS-specific modules tested so far showed no measurable function; only the Mamba backbone passed;
  the governance is the best in the company (Verified,
  [B3 §0](research/B3-research-programs.md#0-summary-of-findings)). The economics research says park it until Wasl
  earns ([C §11](research/C-economics.md#11-projects-that-consume-resources-without-a-path-to-revenue)); the strategy
  research keeps it as the research slot ([AE §4.3](research/AE-strategy-benchmarks.md#43-applying-it-to-saqr-tech-opinion)).
- **Recommendation.** Keep the slot, narrowed to the test-time memory question at 39M or below against backbone-only and
  Gated DeltaNet baselines. Drop self-vector and Fitra from the architecture unless a pre-registered task shows effect.
  Publish the result, negative or not. Correct the site's "says when unsure" and calibration wording now.

### Decision 12. D-MoE

- **Question.** Run the D-MoE experiments?
- **Evidence.** The mechanism is already published at scale; the budget controller fails its own pre-registered rule;
  no product role; about 530 T4-hours (Verified and Estimate,
  [B3 §10](research/B3-research-programs.md#10-recommendations-opinion)).
- **Recommendation.** Pause. Keep the repository read-only. If anything runs, make it the inference-only Arabic and
  English routing analysis on an existing open MoE.

### Decision 13. Model training data and compute

- **Question.** What happens to training data and weights with terms problems?
- **Evidence.** 9,421 of TWLM's 26,235 SFT rows and its Arabic eval come from `HeshamHaroon/Arabic_Function_Calling`,
  which its card says is GPT-4o generated; OpenAI's terms forbid output used to build competing models, and the
  company's own rule D2 bans teachers from other companies. The Zaki alpha (547 hours), TWLM v1 and CGS v5 were trained
  on Kaggle, whose terms allow internal, personal, non-commercial use (Verified,
  [B3 §0](research/B3-research-programs.md#0-summary-of-findings)). Four repositories record TRC as accepted; it was
  never granted ([B3 §6](research/B3-research-programs.md#6-compute-reality-across-the-portfolio-estimate)).
- **Recommendation.** Replace the GPT-4o-derived rows with Saqr-written or permissively licensed Arabic data before the
  TWLM release, or get a written legal reading first. Keep Kaggle-trained weights internal. Correct the TRC record in
  every repository and keep one compute ledger. **[LAWYER]**

## 10.3 What the founder gets back

If decisions 1, 2, 8, 9, 10 and 12 go as recommended, active work falls from 14 repositories to Wasl, TWLM with its
Playground, CGS narrowed and Saqr Icons in maintenance. The largest tier-1 surface (a browser fork with signing, Tor and
a VPN handler) leaves the review queue. What remains fits the 90 days in [09 §9.3](09-roadmap.md#93-the-first-90-days).
(Opinion)
