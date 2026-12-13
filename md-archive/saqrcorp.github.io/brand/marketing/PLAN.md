# Marketing plan: synthesis for the owner's decision

**Status:** draft v0.1, 2026-12-13. Internal, not served by the site. **Nothing in this file is decided.** It brings the three research files together so the owner can choose; every choice is a question in §4.
**Sources:** `COMPETITORS.md` (COMP), `CAMPAIGNS.md` (CAMP) and `THEORY.md` (THEORY), all read 2026-12-13. A citation such as "COMP §0.1" means item 1 of section 0 in that file; "THEORY §6.2" means subsection 6.2.
**Labels:** each fact keeps the label its source file gave it: **verified** (primary source opened), **reported** (secondary source), **UNVERIFIED** (not confirmed), **analysis** (ours). Labels are not upgraded here.
**Order of authority:** `SAQR_TECH.md` wins on voice and claims, then `GROWTH_PLAN.md` §13 (founder decisions), then `MARKETING_PLAN.md` §12. Where this file and those disagree, those win until the owner decides otherwise.
**Scope:** MENA-wide and international, Arabic first, measured against category leaders (owner, 2026-12-13; SaqrCorp/Wasl `SAQR_AGENT_INSTRUCTIONS.md` §1.6). `GROWTH_PLAN.md` §13 row 22 records the change from the Egypt-first audience of decision 5.

**Constraints every option below keeps** (already decided):

- Zero budget: no paid ads, influencer deals, follow giveaways or cold mass messaging (`GROWTH_PLAN.md` §10.3).
- No people in any ad: graphic and motion graphic only (`MARKETING_PLAN.md` §12 row 8).
- Modern Standard Arabic in every Arabic film and social post (`MARKETING_PLAN.md` §12 row 4).
- Principle 3: no streaks, endless feeds or engagement tricks.
- No marketing use of a user's chat without explicit consent (`GROWTH_PLAN.md` §10.7).
- The site runs no analytics (`MARKETING_PLAN.md` §10.2).
- Founder visibility: a short factual founder note on About, technical posts signed by name; no personal story in primary copy (decision 15).
- Voice: presence voice, proof rule, no first or only, no nationality lead, no definition by what Saqr is not, no competitor named in public copy (`SAQR_TECH.md` §5, §6). This file is internal, so it names companies.

**Products in scope:** Wasl (assistant, free open beta, 3 guest messages a day, searches with Nour), Nour (search, live), SShield (blocker, MPL-2.0, signed lists, public repo), Saqr Icons (2,055 CC BY 4.0 icons with Lucide names, live, no npm package yet), Sadim (Firefox-based browser, public beta 153.9.0.1b1, not on the site yet). Research (CGS, Sidra) publishes papers only, never weights.

---

## 1. Where the three files agree

Each row is a point at least two files reach on their own evidence. Strength is the weakest label among the facts that carry it.

| # | Agreement | Evidence | Strength |
|---|---|---|---|
| 1.1 | **Defaults and distribution beat persuasion.** Being where the choice is made holds share regardless of quality. | Google paid partners $26.3B in 2021, about $20B to Apple in 2022, over 65% of Apple-device searches go through the Safari default: COMP §0.1, §9 row 1 (verified). Defaults are the strongest nudge in the meta-analysis, d = 0.68: THEORY §6.2 (verified). CAMP C1 row 6 rates it "strong". | Strong |
| 1.2 | **The small form of a default is the family.** Four live products can send users to each other at no cost: Nour inside Wasl (already), Nour and SShield inside Sadim, the shared footers. | CAMP C2 item 1 (analysis); COMP §10 row 1 (analysis). Being the default inside someone else's toolkit: lucide-react went from 108,840 weekly downloads (Jun 2023) to 151,349,796 (week to 2026-12-12) as shadcn's default: COMP §0.2, §6 (verified). | Strong precedent, untested for Saqr |
| 1.3 | **Sharing built into the product, with both sides gaining, is the strongest growth mechanism on record.** | Dropbox referral: signups up 60% for good, 35% of daily signups: CAMP §0.2, B3 (verified, founder slides). Referrals had about 20 times the effect of events and 30 times media, and lasted 21 days against 5: Trusov et al. 2009, CAMP §0.3, B6 (verified). CAMP C1 row 2 calls it the strongest in the file. ChatGPT's image launch, 1M users in an hour (2025-03-31): COMP §0.9 (verified). Trialability and observability: THEORY §3.3 (verified). | Strong |
| 1.4 | **The first users of products like these came from founders posting in builder communities, then answering every comment.** | DuckDuckGo on Hacker News and Reddit: COMP §0.7 (reported). Instabug's Show HN, 15 points in 2013 and 49 in 2016; Feather, 844 points: COMP §0.7, §9 row 3 (verified). Visible GitHub activity reads as "alive" to developers: THEORY §7.6 (verified). | Medium to strong |
| 1.5 | **A written method, a dated changelog and an invite list can carry a product with no marketing spend.** | Linear: 10,000+ paying customers with "effectively zero marketing spend": CAMP §0.1, A4 (verified, CEO's own claim). It admitted about 10 people a week from about 10,000 emails: CAMP A4 (reported). Arc used a waitlist until 1.0: COMP §4 (reported). Counterpoint: ChatGPT launched with no waitlist and outputs people screenshot: COMP §1 (analysis). | Medium (unaudited claims) |
| 1.6 | **Ramadan is a release date, not an ad slot.** A useful feature published about a week before the month beats a film during it. | 35 to 40% of annual MENA ad spend falls in Ramadan (reported, Ipsos); 71% feel overwhelmed by ads, 92% are receptive, peak 8 PM to 2 AM, 38% of engagement after Taraweeh and 24% before suhoor: CAMP §0.6, B4; THEORY §8.4 (verified Google Think page, no method published). Google's Ramadan features: CAMP §0.5, A1 (verified). Coca-Cola "Sunset", $0 media, 48M views (entrant claim); McDonald's KSA sand clock, no people, +34.8% (entrant claim): CAMP B4. CAMP C2 item 2. | Medium (platform and entrant figures) |
| 1.7 | **Arabic is under-served by the category leaders, and free use beats state branding.** | Claude supports 11 languages, none Arabic (verified); Notion added Arabic only on 2026-01-26 (verified); Apple Intelligence at WWDC26 has no Arabic (verified): CAMP §0.8, A5. DeepSeek's top Play download sources in Jan 2025 were Algeria then Egypt (reported); Humain Chat 100K+ and Jais Chat 5K+ Play installs (verified): COMP §0.3. | Strong for the gap |
| 1.8 | **Adoption is uneven across the region, so "MENA" is many markets.** | AI use, Q2 2026: UAE 73.3%, Saudi Arabia 31.4%, Egypt 15.5%, Algeria 13.8%, Morocco 12.0%: COMP §0.5 (verified, Microsoft; moves each quarter). ChatGPT is a top-7 site in UAE (3), Morocco (4), Egypt (5), Saudi Arabia (7): COMP §0.4 (reported, Similarweb). Hofstede individualism Egypt 13 against Saudi Arabia 48: THEORY §8.1 (verified). | Strong |
| 1.9 | **Owned channels outlast rented ones.** | WhatsApp barred third-party assistants from 2026-01-15: COMP §0.6 (reported). uBlock Origin lost its Chrome listing after MV2 removal on 2026-08-31: COMP §0.6 (verified). COMP §10 lists email, RSS and WhatsApp and Telegram channels as free owned channels (analysis). | Medium |
| 1.10 | **A lasting local reason holds users; a temporary one does not.** | Opera in Egypt, 66.81% of mobile in Apr 2011 to 0.47% in Nov 2026: COMP §0.12 (verified). Arabic search engines closed: COMP §0.12 (reported). Ad-blocking: Egypt 30%, Saudi Arabia 28%, UAE 24%; Kahf Guard 1M+ installs: COMP §0.11 (verified). | Strong |
| 1.11 | **Keep few ideas and few assets for years.** | CAMP C1 rows 7 and 9 (strong as a pattern); the Gap, Tropicana and Jaguar reversals: CAMP B5 (reported). Double jeopardy, the best replicated pattern in marketing: THEORY §2.1 (verified). | Strong |
| 1.12 | **Never show technology replacing the person.** | Google "Dear Sydney", Apple "Crush!", Microsoft Tay, Coca-Cola's AI holiday ad: CAMP B5 (reported and verified per case). Consistent with the no-people rule and principle 3. | Strong as a pattern |
| 1.13 | **Persuasion research is weaker than its fame.** Plan on mechanisms that replicate. | 36% of psychology findings replicated; prospect theory 94%: THEORY §6.1, §6.3 (verified). Nudges: 1.4 points at scale against 8.7 in papers: THEORY §6.2 (verified). The towel social-proof result failed in Germany; door-in-the-face held: THEORY §5.3 (verified). | Strong |
| 1.14 | **Trust in the region is high for institutions and wary of big tech.** | Edelman 2025: UAE 72, Saudi Arabia 71, global average 56; 92% of young Arabs say big tech has "too much power": THEORY §8.5 (verified). An endorser that is not yet known lends little: THEORY §2.4 (verified). | Medium |

**What the files say on language** (THEORY §8.3, CAMP A5): 71% of young Arabs prefer Arabic media, 67% find Arabic content outdated, 77% call English essential (reported, Arab Youth Pulse 2025). No study shows Modern Standard Arabic persuades better or worse than dialect (UNVERIFIED). Egyptian ads use colloquial at home and Modern Standard Arabic for pan-Arab audiences; Alexa launched with two registers (verified). French reach: Tunisia 52%, Lebanon 38%, Morocco 36%, Algeria 33%, Egypt and UAE 3% (verified).

### 1.15 Where people are: platform reach

Ad reach in millions, October 2025 (COMP §8, DataReportal Digital 2026, verified). Ad reach is the audience a platform says its ads can reach; it is not active use, and Saudi and UAE TikTok figures exceed the adult population (DataReportal's own asterisk).

| Country | Facebook | YouTube | TikTok | Instagram | Snapchat | LinkedIn | X | Messenger |
|---|---|---|---|---|---|---|---|---|
| Egypt | **51.6** | 49.3 | 48.8 | 21.7 | 20.6 | 15.0 | 4.64 | 37.0 |
| Saudi Arabia | 17.7 | 27.5 | **38.6** | 18.2 | 25.3 | 12.0 | 15.0 | not in file |
| UAE | 9.70 | 8.37 | **12.5** | 8.05 | 5.13 | 10.0 | 2.85 | not in file |

**From the owner's brief, not in the three files:** Morocco (Facebook 22.8M, TikTok 16.7M, Instagram 15.1M); Snapchat reaching 89% of Saudi adults; X at 57% in Saudi Arabia. The brief's Egypt, Saudi and UAE figures match the files where both exist, but the brief leaves out Egypt's largest platform, Facebook (51.6M). Re-check Morocco before any choice rests on it.

**WhatsApp:** daily use by 82% of Arab youth and 98% in Saudi Arabia (reported, Arab Youth Survey 2022), and closed to third-party assistants since 2026-01-15 (reported). It works as a channel for posts and links, not as a home for Wasl.

**COMP §8 note (analysis):** Snapchat should rank first in Saudi Arabia. Its own table shows TikTok larger there (38.6M against 25.3M); the ranking rests on culture and Ramadan use, not on reach (analysis, ours). Both are large; neither number measures use.

---

## 2. Where the evidence and the rules pull apart

Each row gives both sides and what each side costs. None is resolved here; §4 turns the ones that need an answer into questions.

| # | Conflict | Side one and its cost | Side two and its cost |
|---|---|---|---|
| 2.1 | **Audience: Egypt first or MENA-wide and international** | Decision 5 (2026-12-09): Egyptian students and early-career professionals. Cheapest to reach in person, one register, one payment market. Cost: caps reach and leaves the Gulf, where AI use is highest (1.8), to others. | Owner, 2026-12-13: MENA-wide and international. Cost: many markets with different platforms, registers and seasons (1.8, 1.15); online only, so slower trust; a beachhead is still needed for word of mouth (THEORY §3.2, §11.3). Recorded in `GROWTH_PLAN.md` §13 row 22. |
| 2.2 | **Waitlist: none until payments open, or a waitlist now** | Decision 16 and `AGENTS.md` §7.23: no price, plan on sale or waitlist on the site until payments open. Protects the proof rule (nothing promised that does not exist). Cost: no list to tell when Plus opens; it already sat uneasily with decision 10 and §10.5 step 4, which plan a Plus waitlist in Feb to Mar 2027. | Owner's 2026-12-13 request for a waitlist (`GROWTH_PLAN.md` §13 row 23). Linear and Arc built demand this way (1.5). Cost: a list implies a product and a date; a queue position or "invite to skip" would break principle 3; ChatGPT shows no waitlist can work too. Decided 2026-12-13: one waitlist per product's paid features (§4 Q6). |
| 2.3 | **Arabic register: Modern Standard Arabic only, or dialect where the evidence supports it** | Row 4: Modern Standard Arabic in every film and post. One voice across 20 markets, no dialect politics. Cost: may read as formal or "outdated" to the 67% (THEORY §8.3). | Egyptian ads use colloquial at home; Alexa shipped two registers (THEORY §8.3, CAMP A5, verified). Cost: a register per market multiplies writing and native review; no study shows dialect persuades better (UNVERIFIED). |
| 2.4 | **No people in ads, or people where they persuade** | Row 8: graphic and motion graphic only. Keeps the product as the ad (CAMP C1 row 1), avoids 1.12, costs no casting. Cost: gives up the identifiable-person effect and the founder-on-camera formats that carry many small accounts. | Many campaigns in the files run on people: Samsung Gulf's Ramadan scenes (CAMP A1, reported), Dove and Old Spice (CAMP B2), and founder posts brought first users (1.4). Decision 15 already allows signed technical posts, which are not ads. Cost: casting and consent; a founder face ties the brand to one person (2.10). |
| 2.5 | **The Avis frame: compatible or excluded** | CAMP B1 and C1: compatible as "point at the gap, never at the rival", a limit stated with a promise checkable weekly. Avis went from a $3.2M loss to $1.2M profit, and share moved 61/29 to 49/36 between 1963 and 1966 (reported, Slate). | THEORY §4.3, §10.2: excluded as a frame, because "No. 2" defines by rank and by what the company is not. Only Bernbach's honesty about limits fits. Cost of following CAMP loosely: copy drifts into comparison. Cost of following THEORY strictly: loses a proven tone of candour. The two agree on "limits as plain facts". |
| 2.6 | **Referral reward or principle 3** | Two-sided referral is the strongest mechanism (1.3). Cost: a capacity reward can become "invite to unlock", an engagement trick, and resembles the barred giveaways. | Principle 3 and §10.3's no-giveaway rule. Cost: gives up the strongest mechanism. Wasl has no paid tier yet, so capacity is the only reward available. CAMP C2 leaves this open. |
| 2.7 | **Reach everyone or start narrow** | Sharp: reach all category buyers (THEORY §2.1). Cost: spread thin with one founder's time. | Moore and Godin: a beachhead (THEORY §3.2, §4.4). Cost: a niche held too long caps growth. THEORY §10.2 says they fit in sequence. |
| 2.8 | **Fame and emotion or the proof rule** | Binet and Field: fame is the most efficient (THEORY §2.2, from a self-selected award databank). Cost: stunts and hype are what usually create fame. | Proof rule. Cost: slower. THEORY §10.2: the fair fame vehicles are true things worth discussing (an evaluation, an open dataset, a free tool). |
| 2.9 | **Press wants a "first" or a national angle** | Earned coverage is the free reach (COMP §0.8, §7). Cost: pitches without a "first" get less pickup. | Voice: no first, no nationality lead. Cost: fewer stories. Offer a reader code or a dataset instead of an angle (COMP §10). |
| 2.10 | **Founder-led or company-led** | Founder posts brought the first users (1.4). Cost: one-person dependence; NVIDIA's keynote brand rested on Jensen Huang, who resigned on 2026-11-12 (CAMP A2, verified). | Company voice only (option not taken in decision 15). Cost: weaker reach in communities that answer people, not logos. |
| 2.11 | **Ramadan: crowded or open** | Peak attention after Taraweeh and before suhoor (1.6). | 71% feel overwhelmed; the largest spenders buy the month. Cost of being there with ads: noise. Cost of sitting out: missing the yearly ritual (CAMP C1 row 4). |
| 2.12 | **"By Saqr Tech" or the product alone** | Endorsed brand ("Wasl, by Saqr Tech", item 5 of "What Saqr Tech will do" at the top of `GROWTH_PLAN.md`). Cost: the endorser lends little until known (THEORY §2.4). | Product names alone in first screens. Cost: no carry-over between products. THEORY §11.9 Q4 leaves it open. |
| 2.13 | **A daily ritual or principle 3** | Wordle's daily grid is "highly compatible" (CAMP B3, reported). Cost: a daily habit slides toward a streak. | Principle 3. A daily post or puzzle with no streak, no count and no reminder stays inside it. |
| 2.14 | **Platform risk or where reach is** | Reach is on TikTok, Facebook, Snapchat, YouTube (1.15). Cost: rented, rules change (1.9). | Owned channels: RSS, email, WhatsApp and Telegram channels, the site. Cost: small audiences at first. |
| 2.15 | **Measurement or privacy** | No analytics on the site; principle 2. Cost: no funnel data; Morocco missing from the data; Reddit and Product Hunt figures UNVERIFIED (COMP §12). | Aggregate server counts, platform-native numbers and opt-in surveys (THEORY §11.7). Cost: coarse, and platform numbers are the platform's. |
| 2.16 | **EN and AR on the same day, or per-country timing** | `MARKETING_PLAN.md` §12 row 9 (open): same day. One release, one story. | Ramadan and peak hours differ by city (CAMP C2). Cost of same day: some cities post at a dead hour. Scheduling posts by city keeps one release date. |
| 2.17 | **Source-of-truth drift** | `SAQR_TECH.md` §4 still lists Nour and Sadim as parked. | Nour is live; Sadim is in public beta. Cost of leaving it: every agent reads a parked list as current. Fixing it is a founder edit to the source-of-truth file (§4 Q12). |

---

## 3. Options

Six options. They combine; none excludes another except where noted. Founder hours are estimates (analysis), counted on top of product work. "Signals" are what to count, aggregate only.

### Option 1: Family defaults and proof-led developer launches

**What it is.** Make the products send users to each other (Nour in Wasl, Nour and SShield in Sadim, footers), and launch the open tools to developers with one founder post each, backed by a public record: dated changelogs, signed-list verification, a numbers page.
**Founder hours:** 4 to 6 a week (analysis).
**Platforms and accounts:** GitHub (existing org), Hacker News (founder's own account), one Arabic developer community, X and LinkedIn under one Saqr Tech account each; the founder signs technical posts (decision 15). npm and Iconify for Saqr Icons; Firefox add-ons for SShield.
**Languages:** English on HN and GitHub; Arabic and English on X, LinkedIn and the changelog; contributor guides in both.
**First 90 days:** weeks 1 to 4, Saqr Icons npm package and Iconify listing, then Show HN; weeks 5 to 8, SShield Show HN with the signed-list verification path, Firefox Recommended application; weeks 9 to 12, Sadim beta page on the site with Nour and SShield as disclosed, changeable defaults (after the Mozilla trademark check).
**Signals:** npm weekly downloads, GitHub stars and contributors, HN points and comments answered, SShield list downloads, Nour queries arriving from Sadim and Wasl.
**Risks:** a weak launch day (retry at the next milestone); CC BY attribution friction against MIT or ISC sets (COMP §10); dull to non-developers (THEORY §11.1).
**Supported by:** 1.1, 1.2, 1.4, 1.11; THEORY options A and B (§11.1, §11.2).
**Undercut by:** reaches developers, not the people who would use Wasl daily; Mozilla rules on defaults UNVERIFIED (CAMP C2).

### Option 2: Wasl shareable-output loop

**What it is.** Give Wasl one output people choose to share: a public answer page that shows its sources, created only when the user presses share, with nothing private leaving the device. Short vertical clips show real, dated answers (`MARKETING_PLAN.md` §5.4).
**Founder hours:** 3 to 5 a week once built (analysis); the build is product work.
**Platforms and accounts:** one Saqr Tech account each on TikTok, Instagram and YouTube (one vertical cut posted three times); Snapchat added for Saudi Arabia if the owner wants it; a WhatsApp channel for links.
**Languages:** Modern Standard Arabic and English clips, released the same day.
**First 90 days:** weeks 1 to 4, design the share page and consent copy; weeks 5 to 8, ship it and publish Film A (decided first film); weeks 9 to 12, one clip a week from shared answers that users consented to feature.
**Signals:** share pages created per 100 answers, visits to share pages, guest sessions started from them, guest-to-account conversion (`GROWTH_PLAN.md` §10.6).
**Risks:** a shared wrong answer travels too; three guest messages may be too few to judge (THEORY §11.4); share prompts creeping into tricks.
**Supported by:** 1.3, 1.7; THEORY option D (§11.4); CAMP C1 rows 1 and 2.
**Undercut by:** serving cost; consent design must be right first (§10.7); WhatsApp is closed to assistants (1.9).

### Option 3: Ramadan in-product release cycle

**What it is.** Treat Ramadan as a yearly release date: ship a useful feature about a week before the month (examples from CAMP C2: Wasl answering iftar and prayer times accurately, a Nour iftar card, a Saqr Icons Ramadan set), announce it plainly, post after iftar and before suhoor, scheduled by city.
**Founder hours:** 2 to 3 a week most of the year, 8 to 10 a week in the six weeks before Ramadan (analysis).
**Platforms and accounts:** the existing Saqr Tech accounts; Snapchat and TikTok matter most in Saudi Arabia, Facebook and YouTube in Egypt (COMP §10, analysis).
**Languages:** Modern Standard Arabic first, English the same day.
**First 90 days:** Ramadan 2027 falls about February 2027 (CAMP C2: UNVERIFIED, set by moon sighting), so the first 90 days are the whole first cycle: pick the feature by early January, ship a week before the month, publish a short motion-graphic explainer, report what was used after Eid.
**Signals:** feature use during the month against the month before, Nour queries for the feature, posts saved and shared, returning users after Eid.
**Risks:** crowded month (2.11); a timing error on prayer times is a trust failure; the date is not fixed until sighting.
**Supported by:** 1.6, 1.11; CAMP C1 row 4; THEORY option F (§11.6).
**Undercut by:** platform figures have no published method (THEORY §8.4); entrant claims only for business effect.

### Option 4: Founder-led build-in-public account

**What it is.** The founder posts what he builds, under his own name, on X and LinkedIn: changelogs, evaluations, what broke and how it was fixed. The company accounts repost. This stays within decision 15 (technical posts signed by name); no personal story, no face in ads.
**Founder hours:** 5 to 7 a week (analysis).
**Platforms and accounts:** founder's personal X and LinkedIn; Saqr Tech company pages repost; GitHub.
**Languages:** English and Arabic posts; Arabic in Modern Standard Arabic (row 4 covers social posts).
**First 90 days:** two posts a week, one a dated changelog, one a technical note; answer every reply; a monthly write-up already planned in `GROWTH_PLAN.md` §10.3.
**Signals:** followers who are builders, replies, links clicked to product pages (platform numbers), inbound press and contributor messages.
**Risks:** one-person dependence (2.10); a dropped cadence is read as decline (THEORY §11.9 Q5); voice slipping into personal story.
**Supported by:** 1.4, 1.5; THEORY §7.6.
**Undercut by:** THEORY §2.4 (an unknown endorser lends little); 2.10.

### Option 5: Honest-limits promise (the part of Avis both files accept)

**What it is.** One plain, checkable promise per product, with its limit stated beside it, kept for years: "Three messages as a guest. No account needed." (`GROWTH_PLAN.md` §10.2); signed lists published every 6 hours; files read on the device. No rank, no comparison, no "not". A public page shows each promise with the date it was last checked.
**Founder hours:** 1 to 2 a week after a first week of drafting (analysis).
**Platforms and accounts:** the site, product pages, store listings, the end card of every film.
**Languages:** both, written natively in each.
**First 90 days:** draft one line per product in both languages for the owner; publish the promises page; check each weekly and date it.
**Signals:** promise kept every week (yes or no, public), store-listing conversion where the store reports it, mentions of the promise in replies.
**Risks:** a promise broken later costs more than none (COMP §10); copy drifting into comparison, which THEORY excludes (2.5).
**Supported by:** CAMP B1, C1 row 3 (moderate); THEORY §4.3 (honesty lesson only), §10.3 (honest signals).
**Undercut by:** THEORY §10.2 excludes the "No. 2" framing; Avis figures are reported, not filed.

### Option 6: Regional press and community launch tour

**What it is.** One launch per product through one regional tech outlet or community at a time, with a reader offer the rules allow (early access to Sadim, extra Wasl allowance for a fixed period), plus contributor paths for SShield lists and Sadim's Arabic strings on Mozilla's volunteer model.
**Founder hours:** 3 to 5 a week, peaking in launch weeks (analysis).
**Platforms and accounts:** the outlet's own channels; Friends of Figma Cairo and Dubai for Saqr Icons (CAMP C2); Mozilla Arabic localizers for Sadim; LinkedIn for the press note.
**Languages:** the outlet's language; Arabic notes in Modern Standard Arabic.
**First 90 days:** list outlets and communities by country; one launch in month 2 (Sadim beta or Nour), one in month 3; open contributor guides in both languages.
**Signals:** redemptions of the reader offer, contributors who stay past a first pull request, coverage that carries no "first" angle.
**Risks:** press wanting a "first" (2.9); the extra allowance has a serving cost; communities punish promotion.
**Supported by:** COMP §0.8, §7 (Careem's AED 30 for Wamda readers, Anghami's code, reported); CAMP §0.10, A3 (Spread Firefox, verified); CAMP C1 row 5.
**Undercut by:** earned coverage is outside Saqr's control (THEORY §11.6); press codes are reported, not verified.

### Comparison

| Option | Founder hours a week | Evidence strength | Main platforms | Time to effect | Main risk |
|---|---|---|---|---|---|
| 1 Family defaults and developer launches | 4 to 6 | Strong | GitHub, HN, X, LinkedIn | Slow to medium | Developers only |
| 2 Wasl shareable output | 3 to 5 plus build | Strong | TikTok, Instagram, YouTube | Medium | Wrong answers travel; consent |
| 3 Ramadan release cycle | 2 to 3, peak 8 to 10 | Medium | Snapchat, TikTok, Facebook, YouTube | Yearly | Crowding; date |
| 4 Founder build in public | 5 to 7 | Medium | X, LinkedIn | Medium | One-person dependence |
| 5 Honest-limits promise | 1 to 2 | Moderate | Site, stores, film end cards | Slow | Broken promise; comparison drift |
| 6 Press and community tour | 3 to 5 | Medium | Outlets, communities | Uneven | "First" angle; control |

---

## 4. Decisions for the owner

Decided 2026-12-13: the owner accepted every recommendation below (Q6 was already decided). They are recorded in `brand/GROWTH_PLAN.md` §13 row 24.

Each question is closed. The recommendation is analysis; the owner may take any option. Nothing changes until he answers.

1. **Which options lead the first 90 days?** (a) 1 and 2; (b) 1 and 3; (c) 2 and 3; (d) 4 alone; (e) another pair. **Recommendation: (a) 1 and 2, with 5 running underneath and 3 as the February release**, because they rest on the strongest evidence (1.1 to 1.3) and fit inside about 8 to 11 hours a week.
2. **Which first audience and job, now that the scope is MENA-wide?** (a) people who read and write across Arabic and English for study or work, region-wide; (b) Arabic-speaking developers; (c) privacy-minded users of blockers and browsers; (d) keep Egyptian students as the first group inside the wider scope. **Recommendation: (a)**, because it is Wasl's daily job and the gap in 1.7 is widest there.
3. **Arabic register in marketing.** (a) Modern Standard Arabic everywhere, as row 4 says; (b) Modern Standard Arabic in films and posts, dialect allowed only when replying to someone who wrote in dialect; (c) a register per market. **Recommendation: (b)**, because no study favours either register (UNVERIFIED) and replies are conversation, not marketing.
4. **Account structure.** (a) one Saqr Tech account per platform, products as series; (b) one account per product; (c) Saqr Tech plus a Wasl account. **Recommendation: (a)**, until a product can sustain its own weekly cadence.
5. **Platforms for the first 90 days.** (a) GitHub, HN, X, LinkedIn, plus TikTok, Instagram and YouTube for one vertical cut; (b) add Snapchat for Saudi Arabia now; (c) developer platforms only. **Recommendation: (a), with a WhatsApp channel as the owned channel**; add Snapchat when a Saudi-timed release exists.
6. **The waitlist.** Decided by the owner on 2026-12-13: a waitlist for each product's paid features, on that product's own site (SShield, Sadim, Nour) and the Wasl site and app for Wasl Plus, with one confirm email, one email when the feature opens, and a link to leave in each. Wasl sends every email from saqrcorp@gmail.com and lists every waitlist in one admin page. Plain copy, no price until payments open, no queue position and no "invite to skip". Not open for a decision.
7. **Referral.** (a) none; (b) credit only (names in release notes and a contributors list); (c) two-sided extra Wasl capacity once Plus exists. **Recommendation: (b) now; decide (c) when Plus exists.**
8. **Founder visibility.** (a) keep decision 15 as written; (b) decision 15 plus a regular signed account on X and LinkedIn (option 4); (c) founder on camera in posts, still never in ads. **Recommendation: (b)**, because it stays inside decision 15 and 1.4 is where first users came from.
9. **The Avis frame.** (a) excluded entirely (THEORY); (b) limits stated as plain facts with a checkable promise, never a rank or a comparison (where CAMP and THEORY agree). **Recommendation: (b).**
10. **Ramadan 2027.** (a) in-product release a week before, no film during the month; (b) release plus a film during the month; (c) sit it out. **Recommendation: (a).**
11. **Same-day EN and AR release (`MARKETING_PLAN.md` §12 row 9).** (a) same day everywhere, posts scheduled by city; (b) per-country release days. **Recommendation: (a).**
12. **Update `SAQR_TECH.md` §4 to list Nour as live and Sadim in public beta?** (a) yes, now; (b) wait until Sadim is on the site. **Recommendation: (a)**, because the file is the source of truth and is wrong today.
13. **Measurement (overlaps `MARKETING_PLAN.md` §12 row 7).** (a) keep no site analytics; count aggregate server numbers, platform numbers and opt-in surveys (THEORY §11.7); (b) add aggregate, cookie-free site analytics. **Recommendation: (a).**

---

## 5. Two-week checklist valid under any option

None of these chooses an option. Each is reversible and costs no money.

- [ ] Reserve the Saqr Tech name (and Wasl where free) on TikTok, Instagram, YouTube, X, LinkedIn, Snapchat, Telegram and WhatsApp channels. Reserving is not posting.
- [ ] Re-check the numbers that move: Microsoft adoption percentages, StatCounter and Similarweb ranks, store installs (COMP §12). Find a sourced Morocco row to replace the brief's figures.
- [ ] Check the Ramadan 2027 date and Mozilla's trademark and partner rules for setting Nour as Sadim's default (both UNVERIFIED, CAMP C2).
- [ ] Draft one promise line per product in English and in Modern Standard Arabic for the owner (needed by options 1, 2 and 5; useful as store and end-card copy under all).
- [ ] Define each public count (name, method, date, aggregate only) so any later post or numbers page uses the same definitions (`GROWTH_PLAN.md` §10.6).
- [ ] Draft the consent text a user would see before any shared answer could be featured (`GROWTH_PLAN.md` §10.7).
- [ ] Bring store listings, GitHub repository descriptions and product footers in step in both languages.
- [ ] Capture the first real, dated Wasl answer for Film A on the live service (`MARKETING_PLAN.md` §5.4; Film A is already decided).
- [ ] Run each draft line through THEORY §9.6's seven-question ethics test and §10.3's two evidence questions.
- [ ] Write the owner's answers to §4 into `GROWTH_PLAN.md` §13 as dated rows once he gives them.
