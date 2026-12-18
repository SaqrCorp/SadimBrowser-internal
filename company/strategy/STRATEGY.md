# Saqr Tech strategy

Written on 18 December 2026 for Karim, in his voice, from the user's side, in answer to his message that evening.
"We" is Saqr Tech. Where a decision is Karim's, the text names him.

How the sources work:

- "(R1 L37)" is line 37 of a research note in [`research/`](research/): R1 AI assistants, R2 search and browsers, R3
  what people say, R4 Egyptian law and funding, R5 case studies, R6 getting noticed, R7 market numbers.
- "[feas]" is a key in [`../papers/sources.json`](../papers/sources.json).
- "Revenue L68" and the other short names are lines in the papers and audits below.
- Live numbers (accounts, messages, downloads, spend) were read on 18 December 2026 from Wasl's database, GitHub and
  Blacksmith.
- A number with no source is our own arithmetic.
- UNVERIFIED stays wherever a note marks it.

| Short name | File |
| --- | --- |
| Revenue | [`company/papers/revenue-strategy.en.html`](../papers/revenue-strategy.en.html) |
| Feasibility | [`company/papers/feasibility-study.en.html`](../papers/feasibility-study.en.html) |
| Keep-running | [`company/papers/keep-running.en.html`](../papers/keep-running.en.html) |
| Co-founder brief | [`company/papers/cofounder-brief.en.html`](../papers/cofounder-brief.en.html) |
| Investor memo | [`company/papers/investor-memo.en.html`](../papers/investor-memo.en.html) |
| Gates | [`md-archive/Wasl/docs/research/BUSINESS_FEASIBILITY_2026-12.md`](../../md-archive/Wasl/docs/research/BUSINESS_FEASIBILITY_2026-12.md) |
| Founder brief | [`md-archive/saqrcorp.github.io/brand/audit/2026-12/10-founder-decision-brief.md`](../../md-archive/saqrcorp.github.io/brand/audit/2026-12/10-founder-decision-brief.md) |
| Legal audit | [`md-archive/saqrcorp.github.io/brand/audit/2026-12/05-legal-incorporation.md`](../../md-archive/saqrcorp.github.io/brand/audit/2026-12/05-legal-incorporation.md) |

## 1. The aim

People in the Middle East and North Africa should have a third choice beside the American and Chinese companies:
products made here and credited to here, kept because they do the job. That takes decades.

What happened to others who tried:

- Zoho started in India in 1996, never raised outside equity, and has more than 150 million users on its own data
  centres. Its Arattai messenger rose to 7.5 million downloads when ministers praised it, then left India's top 100
  within weeks (R5 L72).
- Seznam held about 53% of Czech search in 2000. It holds 14.08% today, against Google's 78.87% (R5 L47-48).
- Xiaomi named 100 testers and shipped every Friday (R5 L16-17). About 87% of MIUI users came with the phones
  (R5 L20). We copy the ritual and skip the economics.
- Sakhr sold more than two million Arabic computers (R5 L82). It faded after war took its hardware and the platform
  owner shipped Arabic itself (R5 L85).

What we take from them:

- Arabic alone is no moat (R5 L270). Own the account, the default search and the assistant (R5 L86).
- A surge fades when the product is behind (R5 L271). The boycott lifted local sodas for about two years (R3 L242).
- So each product has to match the big ones at its one job, and all of them sit inside one account.

## 2. Where we stand

Read on 18 December 2026.

| Product | People |
| --- | --- |
| Wasl | 6 accounts, none new in about 9 days. 2 people sent 47 messages in the last 7 days, admins included. No account came through a `?ref=` link |
| Sadim | 69 package downloads of three public betas (b1 on 13 Dec: 35, b2 on 15 Dec: 23, b3 on 18 Dec: 11), plus 21 update files |
| Nour | Searches a day not read: Nour's Cloudflare account is out of reach from here |
| SShield | 0 on the waitlist |
| Community | 1 member, 0 topics |

Wasl, day by day:

| | 6 Dec | 7 Dec | 8 Dec | 9 Dec | 10 Dec | 12 Dec | 15 Dec | 16 Dec | 18 Dec |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| People | 2 | 3 | 2 | 1 | 1 | 2 | 1 | 1 | 1 |
| Messages | 102 | 45 | 97 | 66 | 12 | 5 | 6 | 2 | 34 |

Someone used Wasl on 9 of the last 13 days, never more than 3 people in a day. From 9 to 18 December, 77 answers
finished, 6 went unanswered, 2 were stopped and 1 ended another way. In total: 48 chats, 261 messages, 1 share and 1
Planner item. Feedback, subscriptions, Plus waitlist, contact messages and API keys: 0 each.

Sadim's downloads count files, and our own tests download too. Downloads are not people.

Sadim against Brave on one machine (SadimBrowser `docs/PERFORMANCE.md` §2, build d2236a1, 11 December):

| Measure | Sadim | Brave |
| --- | --- | --- |
| Cold start | 636 ms | 302 ms |
| Warm start | about 500 ms | about 128 ms |
| Speedometer | 22.5 | 27.4 |
| Page load | 4,807 ms | 3,468 ms |
| New tab drawn | 229 ms | 120 ms |

Sadim is slower on every one. It is ahead on two counts: its new tab draws fewer elements and a smaller picture.

Nour against a web engine on 300 everyday queries (NourSearch `eval/web-compare/README.md`, 18 December, commit
e49f401, judged by one agent):

- A good top 3 for 139 of 300: Arabic 96 of 200, English 43 of 100.
- Queries with nothing useful fell from 52 to 24.
- Levantine and Maghrebi queries: 3 of 35.
- Navigational queries: 32 of 42, against the web engine's 36.
- Arabic nDCG@10 is 0.474 against Google's 0.539 on 37 queries, graded by one agent (Gates L316). English is 0.226
  against 0.529 (Investor memo L69).

Money since 3 December:

| | Spent | Detail |
| --- | --- | --- |
| [code]smith agents | $3,359.91 | 768 sessions, 25,482 agent minutes, 31.9B tokens. Tokens $3,288.48, sandboxes $71.43. opus $3,237.36 (96%), sonnet $48.71 |
| CI runners | $181.05 | 7,282 jobs. Failed jobs $15.08, cancelled $8.95. 8 vCPU Ubuntu 24.04 $75.95, macOS $19.28 |
| Proof | $0 | |

- Last 7 days: agents $3,249.73 over 614 sessions, runners $75.64.
- Last 24 hours: agents $2,578.60 over 70 sessions.
- The products themselves cost nothing to serve (Keep-running L23).

What that money means:

- Agents alone average about $211 a day since 3 December, about $6,340 a month. Plus nets about $3.49 a month per
  payer (Revenue L68), so that month needs about 1,817 payers. If 1 to 3% of users pay (R5 L264), that is about
  60,000 to 180,000 weekly users.
- At the last 24 hours' rate, a month costs about $77,000: about 22,000 payers.
- One day of agent spend, $2,578.60, is about EGP 139,000 at the central bank's 54.08 pounds to the dollar (R7 L29).
  That is about three times the cost of the first registered year, EGP 45,000 [feas].
- Wasl has 2 weekly users.

Registration gates. They are proposals, and Karim sets the final numbers (Gates L376).

| Gate | What it asks | 18 December |
| --- | --- | --- |
| A1 | 60 or more weekly active accounts, four weeks in a row, admins left out (Gates L382) | 2, admins included |
| A2 | Day 7 retention 12% or more and day 30 8% or more, on cohorts of 30 or more (Gates L383) | No cohort of 30 |
| A3 | A Plus waitlist of 50 or more, at least 5% of weekly actives, and a survey (Gates L384) | 0, no survey |
| A4 | Letters of intent from 10 or more signers, each naming a price payable after registration, together EGP 120,000 or more a year (Gates L385) | 0 |
| A5 | A 7-day average of 500 searches a day from people, for four weeks, and Arabic nDCG@10 within 0.05 of Google's, graded by two people (Gates L386) | Searches not read. 0.474 against 0.539, one agent |
| A6 | A dev then beta release live 30 days, 300 installer downloads, 100 running installs (estimated), Mozilla's releases followed within two days, no open security finding above Medium (Gates L387) | Beta live since 13 Dec, 69 downloads, installs not counted |
| A7 | Every month ends with real model cost at $0, no free limit past 70% for more than 3 days on kimo or Nour's account, build minutes inside the free allowance, and shadow cost per active account under USD 0.47 (Gates L388) | Broken: $181.05 on runners |
| A8 | A partner who will hold shares, with full legal capacity and signed terms (Gates L389) | No partner |
| A9 | A written strategy with a first-year budget read by an accountant, form, capacity and terms read by a lawyer, and two formation quotes (Gates L390) | This strategy exists. The budget, the readings and the quotes do not |
| A10 | 10 written requests to pay that could not be taken (Gates L391) | 0 |

The rule: register when A4, A8 and A9 are met, A7 has held every month, and two of these are met: A1 with A2, A5,
A6 (Gates L393-394).

A7 broke on runners alone, before a cent of agent spend, so the rule can't be met as written. Karim writes a real
monthly number into A7. If 11 June 2027 passes with no gate met, we rewrite this strategy (Revenue L104).

## 3. The legal name

- In public we stay "Saqr Tech" («صقر تك») until we register.
- A name with "Corporation" in it won't work as written. An Egyptian LLC is formed under Law 159 (R4 L42, L44). The
  Arabic name is required by Law 115 of 1958, amended by Law 102 of 1976, Art. 3 (R4 L46). An English "Corporation"
  on an LLC suggests a different kind of company (R4 L51). "Corporation" next to "LLC" names two forms, and banks
  read that as an error (R4 L38). California bans "corporation" in an LLC's name (R4 L28); Delaware says nothing
  (R4 L35).
- What we register: «صقر للتكنولوجيا ش.ذ.م.م», with "Saqr Technologies LLC" beside it (R4 L51). The abbreviation
  ش.ذ.م.م is UNVERIFIED (R4 L45), and the lawyer confirms it.
- Before filing: the non-confusion certificate, EGP 107 (R4 L48, L50). Nobody has searched a register yet. The marks
  go in classes 9 and 42 (R4 L61-62).
- Names close to ours: Al Saqr Technologies LLC, registered in the UAE in 2024 (R4 L55); QCRI's SAQR (R4 L57); an
  Egyptian security firm, UNVERIFIED (R4 L58).
- "Wasl" collides with Dubai's wasl group, and the legal audit suggests "Wasl by Saqr" (Legal audit L118). Wasl
  already shows "Wasl, by Saqr Tech" under its sign-in logo (Wasl `brand.endorsed`).
- When: after the gates. No money comes in before registration [regfirst]. An LLC costs EGP 8,000 to 15,000 and
  takes 7 to 14 days (R4 L102). Budget EGP 10,000 to 20,000 and a few weeks (R4 L106).
- Form: an LLC with two or more partners, once A8 is met. Each partner needs full legal capacity, which starts at 21
  (Civil Code Art. 44; Legal audit L35, L75).
- What we avoid: a sole proprietorship, which keeps Karim personally liable as he is today while unregistered
  (Feasibility L126); a one-person company, which needs a EGP 50,000 capital deposit (R4 L106); Paymob on a national
  ID, which puts the income in Karim's name (R4 L219).

## 4. Why people would use us

Honest reasons to pick a Saqr Tech product, from the user's side:

- The price is in pounds and needs no dollar card. The pound fell 13.76% in a year, and an entry home internet package
  costs LE 150 (R3 L230).
- It is light on data while 100 GB caps are the norm (R3 L231).
- The AI stays off until you ask, and one switch removes it (R3 L232). Firefox's community forced an AI kill switch
  within ten weeks (R2 L293).
- Egyptian Arabic works. Big models are "reluctant to generate" dialect (R1 L157).
- How we make money is written down. The tech crowd forgave Kagi for charging and turned on Honey and Brave (2020)
  for hiding theirs (R3 L234).

Honest reasons people will pass:

- ChatGPT and Gemini cost nothing to start. Google gives AI Plus for 12 months to Egyptian university students aged
  18 and over who register by 31 December 2026 (R1 L37). Karnak and BelMasry are state tools at no cost (R3 L239).
- Saqr Tech is one person and not registered, and 55% of Egyptian AI users already worry about sharing personal data
  (R3 L240).
- A local company sits inside Egyptian law: blocking orders, a licence for sensitive data, compelled cooperation.
  Some people trust a foreign service more for that reason (R3 L241).
- "Local" alone fades (R3 L242).
- App stores and Google can remove an app or an extension (R3 L243).

ChatGPT Free carries ads in Egypt, so a paid tier needs a reason the giants can't copy (R1 L256). Trust is the open
flank (R1 L257). A promise counts when code enforces it, so each one here names its file:

| Promise | Where the code keeps it |
| --- | --- |
| A Wasl conversation reaches the training export only when its owner ticks "Share this conversation" on a rating, and the box starts unticked every time | Wasl `apps/web/src/features/chat/FeedbackPopover.tsx` L3, L33; `server/src/routes/feedback.ts` L76-78; `server/src/insights/samples.ts` L96, L116; `server/src/insights/exports.ts` L12-13, L67 |
| A parent sees counts, never a chat or a title | Wasl `packages/core/src/family.ts` |
| You can export and delete everything | Wasl `apps/web/src/features/account/` |
| Nour logs no query or address and asks for no account | NourSearch `AGENTS.md`, Invariants |
| Sadim's assistant never sees a page you did not attach | SadimBrowser `extensions/wasl/`, `AGENTS.md` Invariants |
| Sadim's sponsored shortcut sends nothing about the reader, and it is off | SadimBrowser `sponsored/`, `docs/MONETIZATION.md` |

Two of Wasl's switches start on: "Improve Wasl with my feedback" and "Share anonymous usage data" (Wasl
`apps/web/src/i18n/en.ts` L1726-1730, `server/src/insights/consent.ts`). Whether they start on is Karim's call.

Wasl has sponsored cards in its code (Spotlight, `apps/web/src/i18n/en.ts` L2816) and 0 campaigns, so no ads run
today. Promising "no ads" is Karim's call too.

## 5. Each product

Digital Aman and Formatix are Karim's personal projects. They are outside Saqr Tech and outside this strategy
(saqrcorp.github.io `.agents/memory/personal-projects.md`).

### Wasl

- For: people who ask and write in Arabic, Egyptian Arabic above all, and in English. Students and small businesses
  next.
- What it does: chat with web search and sources, files, the Planner, voice, kids accounts, export and delete.
- Who pays: Plus at EGP 199 a month, EGP 189.34 net, about $3.49. 29 to 65 payers cover the first registered year
  (Revenue L68). People here already pay EGP 79 (Spotify) to 250 (ChatGPT Go) a month (R7 L468), and ChatGPT Plus is
  EGP 999.99 on the App Store (R7 L31). Small businesses: 10 signers worth EGP 120,000 a year (Feasibility L155). Wasl
  is a go, and a no-go without a letter of intent by June 2027 (Feasibility L144).
- Needs:
  - A data protection licence. We have none, Law 151 is in force, and the grace period ended on 31 October 2026
    (Legal audit L20).
  - A backup that works. It has never succeeded (runs 50155561347, 50152453578 and 49818151471 failed). The fix,
    Wasl #294, merged on 18 December and has not run since.
  - Model capacity: 60 weekly actives come near the 170 messages a day we can serve at no cost (Gates L400).
- Brings people: short recordings of real tasks on YouTube and TikTok, which most Egyptian internet users watch every
  month (R6 L206).
- Plain truth: Wasl can't win on price against free with ads (R1 L42). Nobody has judged Egyptian generation head to
  head with human judges (R1 L161), so we can't claim to be best at it. ChatGPT and Gemini each have over a billion
  Play installs, HUMAIN over 100,000 and Karnak over 10,000 (R1 L165). Selling Wasl on "local" or "Palestine-safe"
  alone fails (R3 L250). Today 2 people use it in a week.

### Nour

- For: people who search in Arabic and want AI only when they ask.
- What it does: Arabic and English results from Wikipedia, news and a links index; a results page that works without
  script; Ask Wasl on request; no account.
- Who pays: nobody yet. Later, search deals (R5 L265) or a search API. Brave charges $5 per 1,000 calls (R2 L300).
- Needs: the usage watcher and two human judges (Gates L416). Levantine and Maghrebi queries get a good top 3 in 3
  of 35.
- Brings people: Sadim's default search, and a Show HN once the watcher runs (Gates L416).
- Plain truth: Google holds 96 to 97% in Egypt and the Gulf, Bing 1.6 to 2.4% (R2 L289). Publishers are losing clicks
  (R2 L296). Brave needed ten years, outside funding and its own index to get where it is (R2 L300). Nour's clear
  edge is Arabic results and AI that waits to be asked (R3 L248). Kagi has 77,524 members (R3 L248).

### Sadim

- For: desktop users who want ads blocked and AI off until they ask.
- What it does: a Firefox ESR browser with SShield built in, Nour as its search, an importer for Arc, a Tor window, a
  handler for the user's own VPN, two tab layouts.
- Who pays: nobody yet. The sponsored shortcut is built and off. Search deals later (R5 L265).
- Needs: Mozilla's security releases followed within two days, starting with ESR 153.10 by 8 January 2027 (Founder
  brief L50). Upkeep is the largest risk (R2 L292).
- Brings people: Arc stops on 22 December 2026 (R2 L152), and our Arc importer brings spaces and pinned tabs across,
  on Windows. Chrome turned off MV2 everywhere on 24 July 2025 (R2 L172), so blocking built into the browser matters
  (R2 L294). The code is open, so an open-source launch fits (R6 L213).
- Plain truth: desktop is a third of traffic, and Firefox has 7.3% and Brave 3.0% of Egyptian desktops (R2 L291).
  Android is 56.06%, Windows 29.33% and iOS 10.82% (R2 L115). Sadim is slower than Brave on every speed measure we
  ran. People drop browsers over crypto, affiliate tricks and undisclosed sponsorship (R3 L249). Atlassian paid $610M
  for Arc's maker, and Arc still closes (R2 L292).

### SShield

- For: everyone who browses, through Sadim at the start.
- What it does: blocks ads, trackers and dangerous sites, and finds new dangerous sites with its own crawler. The
  signed lists update every six hours.
- Who pays: the hosted terms are a draft and nothing is on sale. The waitlist has 0.
- Needs: the cutover of publishing from SadimBrowser, a count of false blocks, and a legal read of the draft terms.
- Brings people: scam protection is the strongest local point (R2 L295). Among people who lost money to scams, the
  average loss in Saudi Arabia is $2,511, second highest after Austria, and $156 in Egypt (R2 L189). 30% of internet
  users block ads in Egypt, 28% in Saudi Arabia and 24% in the UAE (R2 L178).
- Plain truth: SShield never bypasses a paywall (R2 L294).

### Community

- It stays a help centre (R2 L297). It has 1 member and 0 topics.

### Saqr Icons and TWLM Playground

- Tools for developers. The Playground runs models on your own computer, and people wary of AI say they are fine with
  it used locally and safely (R3 L73). We measure both by downloads.

### Research and Actopoth

- Research covers Sidra and CGS, Zaki and TWLM. The last report was on Sidra and CGS, 1 May 2026. We applied to TPU
  Research Cloud on 24 May 2026 and have no reply (CGS-Research `AGENTS.md`). Zaki may be open weight; Sidra and CGS
  never. TWLM ships when it beats Needle 2's 52.0% exact on BFCL core (twlm-model-dev `AGENTS.md`).
- Actopoth: the job runner for our model work may start now. The rest waits for Wasl's 20 weekly users (Actopoth
  `AGENTS.md`).

## 6. One ecosystem

One account across the products. Community signs members in with their Wasl account. Nour has the optional Saqr ID
sign-in built. Wasl signs Sadim in with Connect Sadim (Wasl `packages/core/src/connect.ts`). The front door is
saqrcorp.tech.

Each product has one job and one number:

| Product | Its job | Its number | 18 December |
| --- | --- | --- | --- |
| Wasl | Answer well in Egyptian Arabic and English | Weekly people | 2 |
| Nour | Arabic results, with AI on request | Searches a day, and how many keep it as default | Not read |
| Sadim | A desktop browser that blocks ads and keeps AI off | Running installs | Not counted |
| SShield | Block scams and ads without breaking sites | False blocks and installs | Not counted |
| Community | Answer questions about our products | Questions answered | 0 |
| Research | Publish results | A result a quarter | Last on 1 May 2026 |
| Icons and Playground | Help developers | Downloads | Not read |

Spend sets the pace for all of it. Karim sets a weekly cap per product. $100 a week is about $433 a month, about 124
Plus payers. What brings spend down:

- One repository per session. Each repository opened adds its AGENTS.md to every turn, and Wasl's alone is over
  400,000 characters (433,362).
- sonnet for routine work.
- Fewer sub-sessions at once.
- A weekly cap per product.
- Each decision settled once, before agents build it.

## 7. Brand and mascot

- Each product keeps its own name and mark, with Saqr Tech behind it: "Wasl by Saqr".
- Wasl has a character with poses and states (`WaslMark`, `WaslWorker`), and Actopoth has an octopus with 19 states
  (R6 L245).
- Films wait until the product works. A mascot amplifies mistakes (R5 L267), and no mascot has rescued a weak
  product (R5 L228).

Film rules:

- The real product, one real task, recorded from the product itself.
- The character reacts. It never promises.
- Arabic and English are written separately, each in its own words.
- No prices we don't charge, no "free", no hype words.

How we write:

- Short sentences, one idea each.
- Say what the product does for the person, with a number when we have one.
- Name a limit before the person reaches it.
- No hype words and no dashes.
- Read it aloud. If it sounds like an advert or a machine, cut it.

## 8. Marketing at $0

In this order:

1. Search. In Egypt, search sends 79.2% of referrals, social 20.75% and AI chatbots 0.05% (R1 L167). Help pages and
   product pages that answer real questions come before anything else.
2. YouTube and TikTok. Most Egyptian internet users watch each one every month (R6 L206). We have no accounts
   (saqrcorp.github.io `AGENTS.md`), so Karim creates them.
3. Creators. Send a build to people like UTD Saudi and Arabhardware, and pay nothing. Creators who promoted Honey and
   Opera GX were criticised for it (R3 L251).
4. Press. Wamda takes 800 to 1,000 words at editor@wamda.com (R6 L253). Egyptian Streets covered Memphis Linux on 13
   December 2026 (R6 L258). Instabug's path is in R6 §3.2 (L269).
5. Hacker News. An open-source launch fits Sadim and SShield (R6 L213). Nour's Show HN waits for its usage watcher
   (Gates L416). The median Show HN gets 2 points (R6 L154), and the advice there is plain: "Don't post
   quickly-generated one-offs; anybody can do that now." (R6 L140)

Rules for every channel:

- A different `?ref=` code per channel, so we see what worked without tracking anyone (R6 L200).
- Every post carries numbers and something the reader can do the same day (R6 L238).
- No paid ads, no money before registration, no referral rewards, no hype, no outside equity in 2027 (Revenue L127-130).

Open for Karim: whether our posts name the products we compete with. The research weighs naming them (R6 L230). Our
product pages name no other company's product today (NourSearch, Community and TWLM Playground rules).

## 9. Our edges and theirs

What the big companies do:

- ChatGPT's ads reached a $1 billion annual run rate in under 200 days. Self-serve ads opened in the Middle East and
  North Africa on 31 August 2026, and they may use context from the rest of a person's ChatGPT use (R1 L48).
- Anthropic says "Claude will remain ad-free" (R1 L53). It trains on consumer chats unless the person opts out
  (R1 L80).
- ChatGPT Plus costs EGP 999.99 a month on Egypt's App Store, and Go EGP 249.99 (R7 L31).
- Chrome turned off MV2 extensions everywhere (R2 L172).
- Arc closes on 22 December (R2 L152).

What we have:

- One person decides, so a fix can ship the same day.
- Prices in pounds.
- Privacy rules kept in code (section 4).
- Blocking built into the browser, which Chrome's end of MV2 leaves alone (R2 L294).
- Wasl reads which Arabic each message is written in and answers in the same one (Wasl
  `packages/core/src/dialect.ts`, `packages/core/src/router/varietyLines.ts`). Big models are "reluctant to generate"
  dialect (R1 L157), and nobody has tested Egyptian generation head to head with human judges (R1 L161).

Where we are weak:

- Karim's review time is about 237 hours a month short for Wasl alone (Founder brief L35).
- Karim is personally liable while we are unregistered (Feasibility L126).
- The numbers in section 2.
- Arabic alone is no moat (R5 L270).

## 10. Getting known

- The launches that made noise paid for it with money or an audience they already had. Outsiders now test a new
  product within days. The ones that lasted had a giant's distribution or kept shipping (R6 L128-130).
- One strength at a time, each with its number.
- Each post shows where we lose beside where we win: Sadim against Brave, Nour on Levantine queries.
- Xiaomi's ritual from section 1: we name our testers and ship on a fixed day.

## 11. Trends we can meet

What people argue about now (R2 L237-282):

- Doctorow's book "Enshittification" came out in October 2025 (R2 L239).
- Automated traffic was 53% of web traffic in 2025 (R2 L244).
- "Slop" was Merriam-Webster's word of 2025, and Cambridge chose "human" for 2026 (R2 L248-249).
- The European Parliament's default search moved to Qwant (R2 L255).
- Stop Killing Games, age checks and the small web (R2 L257-273).
- Linux runs 5.51% of Egyptian desktops (R2 L278), and Windows 11 removed the ways to set up a local account
  (R2 L282).

That vocabulary is Western. It fits "human-made, no slop, you control the AI", and no evidence shows Egyptian or Gulf
users choose products for those reasons (R2 L299). We test it before we build a brand on it.

Mutahar:

- His subscribers have held at 3.81 million to 3.82 million since August 2025, and his videos had 121.4 million views
  from December 2025 to November 2026 (R3 L30).
- On MV2 he said "You still have a choice to jump ship" (R3 L72). On Firefox: "recent changes should have you
  switching" (R3 L82). Sadim is built on Firefox, so it has to show what it changed.
- He calls AI browsers slow and careless with passwords (R3 L79), and he is fine with AI run locally and safely
  (R3 L73).
- When Sadim's speed gap with Brave is closed, we send him a build. We pay nothing, and we fix what he finds in public.

The boycott:

- Americana's net profit fell about 40% in 2024 (R3 L188).
- The lift for local brands faded after about two years (R3 L242).
- Wasl competes on Egyptian Arabic, low data use and plain privacy terms (R3 L250).

## 12. Who comes when

1. Karim's circle and students. The exam window runs 2 to 21 January 2027 (Gates L414). Students who register with
   Google by 31 December get AI Plus for 12 months (R1 L37), so price won't win them; Egyptian Arabic and study packs
   might (Gates L414). Measure: A1 with A2.
2. Small businesses. A one-page offer for an unpaid pilot and a letter of intent, which [code]smith drafts and Karim
   signs and sends (Gates L415). Ten signers worth EGP 120,000 a year (Feasibility L155). Measure: A4.
3. Egypt. 99.0 million internet users, 82.2% of the population (R7 L24). 63.73% of page views come from phones
   (R7 L26), so Wasl and Nour lead here and Sadim serves the desktop.
4. The Gulf. Generative AI use among working-age people is 73.3% in the UAE and 31.4% in Saudi Arabia, against 15.5%
   in Egypt (R7 L34). GCC in-app revenue grew 41% from Q1 2024 to Q1 2026 (R7 L384). Saudi Arabia has 35.0 million
   internet users and the UAE 11.5 million (R7 L25). The average Saudi scam loss is the second highest in its survey,
   after Austria (R2 L189), and that is SShield's case.
5. The rest of the Arab world, once Levantine and Maghrebi queries work in Nour. Today 3 of 35 do.
6. Developers: Saqr Icons, the Playground, a Nour API key for Arabic AI builders (Gates L415), and the open code of
   Sadim and SShield. Arabic is 0.7% of websites (R7 L28).

## 13. Money

Without investment:

- Plus: EGP 199 a month, about $3.49 net (Revenue L68).
- Letters of intent from small businesses (Feasibility L155).
- Services, after registration. Services paid for Mailchimp and 37signals (R5 L268).
- NLnet gives EUR 5,000 to 50,000. Individuals may apply, results must be under an OSI licence, and the next deadline
  is 3 January 2027 (R4 L292). Sadim and SShield fit (R4 L295). A grant to Karim is money before registration
  [regfirst], so Karim decides.
- TIEC's Start IT gives EGP 480,000 without equity and USD 10,000 of AWS credits (R4 L280). Its requirements are not
  checked.
- Cloudflare for Startups gives USD 10,000 to a company incorporated within ten years, with a live website and a public
  social media presence (R4 L303). We have neither the company nor the accounts.
- Search deals fund DuckDuckGo, Brave and Vivaldi (R5 L265).
- Community money: Proton raised over $550,000 from more than 10,000 people (R5 L155). Community money comes before
  investors (R5 L266), and for us after registration.

What it costs: about EGP 45,000 for the first registered year [feas]. One engineer at the median is EGP 27,000 net a
month, EGP 324,000 a year (R4 L339).

With investment:

- No outside equity in 2027 (Revenue L130).
- Solo-led startups were 30% of US startups founded in 2024 and got 14.7% of the cash raised in priced equity rounds
  (R4 L273).
- The order: grants, then a partner, then money for distribution. The companies that came through bought
  distribution or had a giant's (R6 L130).
- Zoho never raised outside equity (R5 L72). Exits ended Souq and Maktoob as local brands (R5 L263).
- Until revenue exists, the spending cap is the plan.

## 14. Regional features

Karim's rule, 18 December 2026:

- Regional features are on and shown for people in the Middle East and North Africa. The products stay global.
- Arabic copy may mention them. Copy in other languages never mentions Arabic or regional features.
- A saved choice always wins.
- This replaces Sadim's `.agents/memory/international-defaults.md` and Wasl's `.agents/memory/no-occasions.md`.

How each product tells where someone is:

- Sadim reads the region set in the operating system.
- Nour turns the Hijri date on for readers Cloudflare places in its `MENA` list (NourSearch
  `worker/src/home/regional.ts`).
- Wasl can read the request's country, as its sponsored cards do (`requestCountry`, Wasl `server/src/routes/info.ts`).

Which countries: Karim's decision, 18 December 2026. The list is the Arab League, Iran and Turkey, without Israel, and
the same in all three products. A visitor elsewhere can still pick the Region setting by hand.

The list, drafted for Karim to correct:

- Hijri date
- Prayer times and qibla
- Ramadan and other occasions
- Arabic-Indic digits in Arabic
- Help with Franco-Arabic
- Regional news
- Local football and markets
- Local currency
- Regional shortcuts

Status, 18 December: pull requests for Karim to review in Sadim (SadimBrowser #133, with SadimBrowser-internal #86),
Nour (NourSearch #207) and Wasl (Wasl #298).

## 15. AI-made content

Karim's rule, 18 December 2026:

- Label AI-made results and sources.
- A switch hides them, and it starts off.
- They rank lower. Nothing is removed.
- We never guess from the text.

Kagi's SlopStop does much the same: labels, a lower rank, a setting to hide AI images and videos that starts off, and
no removal (R2 L47-51).

How we tell, as Nour builds it (NourSearch #209):

- The page's own declaration that it is AI-made.
- A short list of hosts, each with its evidence.
- C2PA and the IPTC values read from images we find (R1 L240-241): `trainedAlgorithmicMedia` is AI-made, and
  `compositeWithTrainedAlgorithmicMedia` and `compositeSynthetic` are partly AI-made (IPTC Digital Source Type,
  cv.iptc.org, read 18 December 2026). Every image Wasl makes will carry them (R1 L260); that part is a plan.
- Reader reports, reviewed by a person before a label goes on, are a plan. Kagi reviews reports with its own signals
  (R2 L48).

The laylavish uBlockOrigin-HUGE-AI-Blocklist is CC0 (R2 L58), but its entries carry no evidence, so Nour leaves it out
(NourSearch #209).

Why it matters:

- 53% of Americans are not confident they can spot AI content (R6 L342, UNVERIFIED).
- Bots created 31.5% of Arabic Wikipedia's articles, about 260,000 by JarBot alone (R7 L284), and 42.72% of Egyptian
  Arabic Wikipedia was translated from English templates with no human review (R7 L285-286). Nour never labels
  Wikipedia results (NourSearch #209), so the label leaves those articles alone.

Status, 18 December: Nour's is in NourSearch #209 for Karim to review. Wasl's is still being built.

## 16. Risks, dates and this week

| Date | What |
| --- | --- |
| 22 Dec 2026 | Arc stops working (R2 L152) |
| 31 Dec 2026 | Students' last day to register for Google's AI Plus (R1 L37) |
| 1 Jan 2027 | The private-sector minimum wage rises to EGP 8,500 (R7 L30) |
| 2 to 21 Jan 2027 | Exam window (Gates L414) |
| 3 Jan 2027 | NLnet deadline (R4 L292) |
| 8 Jan 2027 | Sadim on ESR 153.10 (Founder brief L50) |
| 11 Jun 2027 | We rewrite this strategy if no gate is met (Revenue L104) |

Risks:

- Spend. One day of agents cost about three times the first registered year (section 2).
- The Wasl backup has never succeeded.
- We process personal data with no data protection licence (Legal audit L20), and Wasl offers kids accounts (Wasl
  `packages/core/src/family.ts`).
- One suspension of saqrcorp@gmail.com stops sign-in codes and every waitlist (Legal audit L167).
- Wasl's and Nour's CI and deploys all run on Blacksmith, with no fallback (Keep-running L35-37).
- Karim is the one reviewer (Founder brief L35).
- One decision was reversed five times in a week (Co-founder brief L97), and agents are paid again for each reversal.
- Karim is personally liable while we are unregistered (Feasibility L126), and the accounts are his personal
  contracts (Legal audit L94).

This week, for Karim:

1. Set a weekly cap per product, and write the total into A7.
2. Run Wasl's `backup.yml` by hand once.
3. Correct the regional list in section 14.
4. Decide whether Wasl promises no ads.
5. Decide whether "Improve Wasl with my feedback" starts on.
6. Create the YouTube and TikTok accounts and send the addresses.
7. Decide on NLnet before 3 January.
