# Saqr Tech business plan and feasibility study, December 2026

Study date: 2026-12-11. Revised the same day around registration, at the owner's request: the plan now runs in two
stages, before and after Saqr Tech registers as a company with partners. Updated 2026-12-12: section 2 and 8.3 for
Sadim's first beta build and SShield's live crawler, and new sections 15.11 (each product, its status, its two best
ways to earn and whether it is ready for the website) and 15.12 (users and visits). Private. Not for the website, not for the
public Sadim repository. Competitor names appear only here.

Method. Every number has a source and the date it was read (2026-12-11 unless a row says otherwise). Labels:
VERIFIED (the page or file was opened and read), SNIPPET (seen only in a search result or a summary), UNVERIFIED
(reported by a secondary source or an assumption). A number labelled "proposal" or "assumption" is mine, not a fact. I
am not a lawyer or an accountant. Items for them are marked LAWYER or ACCOUNTANT and collected in section 16.

What the revision removed. Every individual, sole proprietorship, sole trader and one-person company option is out of
this plan: the entity table, the comparison, the recommendation, the income paths that pay the founder as a person
(data and evaluation gigs, freelance platforms, pilots paid to a personal account, GitHub Sponsors, Polar, Payoneer,
the ITIDA freelancer card, grants paid to a person) and the payment rails that only an individual would use. Before
registration Saqr Tech takes no money. It collects proof.

## 1. Executive summary

- **Two stages.** Stage A (section 9): before registration. Nothing is sold, no money is taken, everything runs on free
  tiers at $0, and the work is aimed at measured proof gates. Stage B (section 11): after registration. Payments,
  paid plans, sponsored cards, contracts and invoices turn on, in a fixed order.
- **Register as a company with partners, when the gates are met.** The form is a limited liability company (LLC)
  under Companies Law 159/1981: at least two partners, at most fifty, no statutory minimum capital, an auditor
  required (section 10, read in GAFI's own translation of the law). A joint stock company (three founders, EGP 250,000
  issued capital) waits until an investor joins. Planning cost: EGP 30,000 to 45,000 for the first year plus the
  capital (assumption from firms' estimates, section 10).
- **The gates** (section 9.2): Wasl weekly actives and retention, written letters of intent worth EGP 120,000 a year
  from at least 10 signers, Nour searches a day with a second human judge, a Sadim beta with installs, $0 held every
  month, a named partner with signed terms, and a lawyer's and an accountant's reading. Register when the commitments,
  the partner and the paperwork are in place, $0 has held, and two of the three usage gates are met.
- **Wasl first.** It is the only product with accounts and the measurement already built (`/admin/growth`,
  `/admin/waitlist`). Baseline on 2026-12-11: 8 accounts, 7 active in the last 7 days, 355 messages in 7 days, 0 Plus
  waitlist sign-ups (Wasl's D1, counted with the owner's admin accounts included). Free capacity is about 170 messages
  a day (`docs/GROWTH_STUDY.md` section 5), so the usage gates are sized to it.
- **Sadim is closer to a first public build than this plan said.** Google Safe Browsing is no longer the blocker: the
  release gate passes on a live, signed SShield dangerous list. What stands between Sadim and a dev release is two
  owner steps that cost $0 (section 3.2). The website is live; the dangerous-site crawler is built.
- **Nour is live** since 2026-12-11. Its Stage A work is measurement (a usage watcher on its own account), human
  judges, and recording v0.1 as shipped.
- **Decisions only the founder can take:** the gate numbers in section 9.2; who the partners are; whether short casual
  Egyptian Arabic clips are allowed given the Modern Standard Arabic and no-people ad rules (section 12).

## 2. What we have / ما لدينا

**بالعربي أولاً**

1. **وصل (Wasl)**: يعمل كنسخة تجريبية على الإنترنت (wasl.sqr.workers.dev). فيه حسابات وشات للزوار (3 رسائل يوميا) وواجهة API متوافقة مع OpenAI ومفاتيح. الخطط المدفوعة وبوابة Paymob جاهزة في الكود لكنها مقفولة. في 2026-12-11 كان فيه 8 حسابات و49 محادثة، ومنها 7 حسابات استُخدمت في آخر 7 أيام (مع حسابات المالك). الحالة: يعمل (تجريبي).
2. **سديم (Sadim)**: متصفح مبني على Firefox ESR 153.9.0. أول نسخة تجريبية (beta 153.9.0.1b1) لويندوز ولينكس معًا تُبنى الآن في CI كمسودة، وتنتظر أن ينشرها المالك. موقعه يعمل (sadimbrowser.sqr.workers.dev)، وصفحة التنزيل تنتظر النشر. قائمة SShield الموقّعة تعمل، فشرط الإصدار متحقق. الحالة: تجريبي (قبل النشر).
3. **SShield (حاجب المحتوى)**: يعمل. خادم القوائم sadim-shield منشور، وقوائمه موقّعة وتُنشر كل يوم (آخر نشر 2026-12-12). الحالة: يعمل.
4. **زاحف المواقع الخطرة**: يعمل على Cloudflare منذ 2026-12-12 (sadim-shield-crawler)، ويغذّيه كل بضع ساعات عمل على GitHub يقرأ سجلات الشهادات (CT) وقائمة Phishing.Database. حتى الآن 4 تشغيلات و8 زيارات ولا موقع مؤكد بعد. الحالة: يعمل (بداية).
5. **نور (Nour)**: محرك بحث يعمل منذ 2026-12-11 (search.nourengine.workers.dev). 200,000 مقالة من ويكيبيديا العربية و37 مصدر أخبار. ويكيبيديا الإنجليزية والإعلانات وAsk Wasl مبنية ومقفولة. فهرس الويب من Common Crawl خطة فقط. الحالة: يعمل (أولي).
6. **موقع صقر تك**: يعمل (saqrtech.sqr.workers.dev)، بالعربية والإنجليزية. الحالة: يعمل.
7. **TWLM v2**: كود تدريب لنموذج صغير (حوالي 50 مليون معامل) لاستدعاء الأدوات. لم يتدرب ولم يُنشر شيء. الحالة: قيد البناء.
8. **TWLM Playground**: تطبيق سطح مكتب لتشغيل النماذج، فيه وصل مدمج. إصدارات تجريبية (dev) منذ 2026-12-10. الحالة: تجريبي.
9. **Zaki**: خطة وملفات فقط (ZakiPipeline). لا يوجد كود للخط الإنتاجي. Zaki-Chat وActopoth لم أفحصهما بعمق (Actopoth تخطيط فقط). الحالة: خطة فقط.
10. **Sidra وCGS**: خطة بحث. نموذج v6.0 صغير جدا على CPU نجح في 3 فحوص وفشل في الباقي. لا بيانات ولا نموذج مدرب. لا تُنشر الأوزان أبدا. الحالة: بحث.
11. **D-MoE**: خطة بحث وأدوات E0 (28 اختبار CPU). لم يُشغَّل على GPU بعد. الحالة: بحث.
12. **أيقونات Saqr Icons**: 2,055 أيقونة، مستودع عام، ترخيص CC BY 4.0. الحالة: يعمل.

**In English**

1. **Wasl**: live beta (wasl.sqr.workers.dev). Accounts, guest chat (3 messages a day), an OpenAI-compatible API with keys. Paid plans and Paymob are built and off. On 2026-12-11: 8 accounts, 49 chats, 7 accounts active in the last 7 days (the owner's accounts included). Status: works (beta).
2. **Sadim**: Firefox ESR 153.9.0 fork. The first beta (153.9.0.1b1), Windows and Linux together, is building in CI as a draft for the owner to publish (2026-12-12; the Linux build failure was fixed in SadimBrowser #27). The website is live (sadimbrowser.sqr.workers.dev); its download page waits for the release. The release gate passes on SShield's live signed list. Status: beta (not yet published).
3. **SShield** (content blocker): live. The list server `sadim-shield` is deployed and its signed lists are published daily (last on 2026-12-12). Status: works.
4. **Dangerous-site crawler**: live on Cloudflare since 2026-12-12 (`sadim-shield-crawler`), fed every few hours by a GitHub job that reads Certificate Transparency logs and Phishing.Database. So far 4 runs, 8 visits, no confirmed site (its public `/status`). SadimBrowser #28 makes the feed adaptive and the Worker run every 2 hours. Status: works (early).
5. **Nour**: live search engine since 2026-12-11 (search.nourengine.workers.dev). 200,000 Arabic Wikipedia articles and 37 news feeds. English Wikipedia, ads and Ask Wasl are built and off. A Common Crawl web index is a plan. Status: works (early).
6. **Saqr Tech website**: live (saqrtech.sqr.workers.dev), Arabic and English. Status: works.
7. **TWLM v2**: training code for a 50M-parameter tool-calling model. Nothing trained or published. Status: being built.
8. **TWLM Playground**: desktop app to run models with Wasl docked inside. Dev pre-releases since 2026-12-10. Status: beta.
9. **Zaki**: plan and documents only (ZakiPipeline). No pipeline code. Zaki-Chat and Actopoth not inspected in depth (Actopoth is planning only). Status: plan only.
10. **Sidra and CGS**: research plan. A tiny v6.0 CPU model passed three checks and failed the rest. No data pipeline, no trained model. Weights are never released. Status: research.
11. **D-MoE**: research plan and E0 tools (28 CPU tests). Not yet run on a GPU. Status: research.
12. **Saqr Icons**: 2,055 icons, public repository, CC BY 4.0. Status: works.

Sources: repository files and live checks, 2026-12-11 (VERIFIED); items 2 to 4 rechecked 2026-12-12 (release run, the
SShield manifest at sadim-shield.sqr.workers.dev, the crawler's `/status`). Wasl's counts were read from its D1 database
(`wasl` on the `kimo` account) on 2026-12-11 with aggregate queries only; they include admin accounts, which
`/admin/growth` leaves out. Nour's health answer (`/api/v1/health`, read 2026-12-11 23:16 UTC) reports 200,000
articles and 37 feeds.

## 3. Audit, 2026-12-11: Sadim, Nour and Wasl against their repositories

Read: `SaqrCorp/SadimBrowser` `main` at `ca8891b` (the public repository; the private `SadimBrowser-internal` was not
available to this revision), `SaqrCorp/NourSearch` `origin/main` at `c840d0b`, `SaqrCorp/Wasl` `main` at `4adf35d5`,
and the live addresses with `curl` on 2026-12-11 at 23:16 UTC. Paths below are in the named repository.

### 3.1 What this plan had wrong or out of date

| The plan said | The repositories and live checks show | Source |
| --- | --- | --- |
| Sadim: no public release until it has its own Google Safe Browsing key and agreement | The release gate (`scripts/check-protection.mjs`, first job of `release.yml`) passes on either a live SShield dangerous list (signed by a pinned key, issued in the last 7 days, not empty) or Safe Browsing built in. Safe Browsing is optional, on top | Sadim `docs/SECURITY.md` section 6 and finding H1; `docs/RELEASING-UPDATES.md`, "Dangerous-site protection (required)" |
| A release needs three keys, one of them Safe Browsing | Two keys the owner makes himself: the MAR update keys and the SShield signing key | Sadim `docs/RELEASING-UPDATES.md` sections 3 and 4; `docs/SHIELD.md` section 11 |
| The dangerous-site crawler does not exist | Built in `shield/crawler/` and as the Worker `sadim-shield-crawler` in `shield/crawler-worker/` (pull request #9). Not run against the real internet; it signs and ships nothing by itself | Sadim `docs/SHIELD-DETECTION.md`, status of 2026-12-11; `git log` |
| `sadimbrowser.sqr.workers.dev` returns 404 | Live: `/en/` and `/update-log/` answer 200. `/download/` answers 404 (no release). Sadim's own README still says the site is not deployed | `curl`, 2026-12-11; Sadim `README.md` |
| Nour hits the Workers Free wall at about 3,500 API calls a day | That figure assumed 1,000 D1 rows per search. Measured locally on 2026-12-11: mean 42, p95 198 rows. At 70% of D1's 5 million rows a day that is about 17,700 searches a day at p95; the 100,000 Worker requests a day (70,000 at the warning line) likely bind first. Estimate: not yet measured on Cloudflare | Nour `AGENTS.md` section 7 ("D1 rows read per search"); Nour `docs/RESEARCH.md` (D1 limits); Nour `docs/BUSINESS.md` still uses 1,000 |
| Nour's evaluation has one judge | The one judge is [code]smith, an agent. No person has graded a page. The v0.1 scope asks for 200 Arabic and 100 English queries graded by two people; the 2026-12-11 run has 37 and 53 | Nour `eval/results/2026-12-11-world-notes.md`, `eval/README.md`, `docs/ROADMAP.md` v0.1 |
| Wasl has about 6 accounts and 24 chats (2026-12-08) | 8 accounts, 49 chats, 7 active in 7 days, 355 messages in 7 days, 0 waitlist sign-ups | Wasl D1, 2026-12-11 |
| Likely first entity: a one-person company; sole proprietorship listed | Removed on the owner's instruction. An LLC with partners (section 10) | Owner, 2026-12-11 |
| Phase 1 income from gigs, pilots paid to the founder, sponsorship of the founder, grants | Removed: these are individual paths. Stage A takes no money (section 9) | Owner, 2026-12-11 |
| (`docs/FEASIBILITY_STUDY.md`) payments through Paymob, then register "when needed" | Registration comes first; Paymob opens in the company's name in Stage B. Corrected in that file too | This change |

### 3.2 Sadim: what can be done now, at $0, without a company

Items 1 to 3 are the path to the first public dev build. Each is an owner step that the repository already scripts.

1. **Publish SShield's list.** Make the signing key, create the `shield` environment with the key and a Cloudflare
   token, add `CLOUDFLARE_ACCOUNT_ID`, pin the public key in `PINNED_KEYS`, set `SHIELD_PUBLISH_ENABLED`, run "Publish
   SShield bundle" (Sadim `docs/SHIELD.md` section 11, item 1, "about 15 minutes"). Today the list server is not
   deployed: `https://sadim-shield.sqr.workers.dev/manifest.json`, the address in `settings/prefs.js`, answered
   Cloudflare error 1042 on 2026-12-11. It runs on Workers Free on the `kimo` account, which Wasl and the website share
   (100,000 requests a day, Sadim `docs/DEPLOYMENT.md`).
2. **Make the update keys.** Run `scripts/setup-release.sh` (or `scripts/make-mar-keys.sh`) offline, commit the two
   public certificates, create the `release` environment with a required reviewer on `main`, then set
   `SADIM_RELEASE_ENV_PROTECTED` (Sadim `docs/RELEASING-UPDATES.md` sections 3 and 4). Until then `release.yml`
   refuses to sign.
3. **Run Release on `main`, channel `dev`**, then `beta` (Sadim `docs/RELEASING.md` sections 3 and 4). This is the
   first public build. It has no Windows code signature, so Windows will warn on install (effect on installs
   UNVERIFIED).
4. **Run the crawler** on the real internet: deploy `sadim-shield-crawler` (owner steps in
   `shield/crawler-worker/README.md`). It keeps itself to 8 of the 10 free browser minutes a day. The owner reads its
   evidence before anything is signed (`docs/SHIELD-DETECTION.md`).
5. **Windows SShield:** compile it and run `smoke.py` there (Sadim `docs/SHIELD.md` section 11, item 7; Windows is
   UNVERIFIED today).
6. **Fix the doc drift in Sadim:** `docs/RELEASING.md`, "Before the first public release", still says no release
   without a Safe Browsing key, against `docs/SECURITY.md` H1; `docs/SHIELD.md`'s status line still names a branch and
   pull request #31; `README.md` says the website is not deployed.
7. **Ask SignPath Foundation** about free Windows code signing. No company is needed, but its terms (signpath.org/terms,
   VERIFIED 2026-12-11) say the project "must already be released in the form that should be signed", "may not
   contain any proprietary ... component", and the team must maintain "all source code files and build scripts" it
   signs. Sadim is built from Mozilla's source and bundles a Wasl add-on, and Wasl is proprietary. Eligibility is
   UNVERIFIED: ask before counting on it, and ship the Wasl add-on under MPL-2.0 or keep it out of the signed package.
8. **Count the build minutes.** A Windows build bills 176 to 288 Blacksmith minutes and a Linux build 248 to 560 (Sadim
   `docs/ENGINEERING.md`, measured 2026-12-10). With an ESR point release every two weeks (Sadim `docs/RELEASING.md`),
   releases alone are about 850 to 1,700 billed minutes a month. Check that against the organisation's free
   allowance before the first release (UNVERIFIED here; Nour's roadmap plans with 3,000 minutes a month).
9. **Settle the list licences that need only a question:** Peter Lowe's list, OpenPhish and Disconnect (Sadim
   `docs/SHIELD.md` section 11, items 4 and 5): ask permission or leave them out.
10. **Build in public and Pontoon Arabic reviews** (section 12).

Blocked by registration for Sadim: a Google Safe Browsing commercial agreement or Web Risk (optional, on top), an
Apple Developer organisation account for macOS, trademark filings, startup credits. A lawyer's reading of the
GPL-3.0 and CC BY-SA lists bundled beside MPL-2.0 code (Sadim `docs/SHIELD.md` section 11, item 3) costs money; it
belongs with the lawyer's questions in section 16.

### 3.3 Nour: what can be done now, at $0, without a company

1. **Record v0.1 as shipped.** Nour's `AGENTS.md` section 1 still says "nothing is deployed" while its section 2 says
   the search Worker is live since 2026-12-11, and `docs/ROADMAP.md` keeps every milestone a proposal ("Move a
   milestone to done only with a dated deploy"). Record the dated deploy and the v0.1 demo; the roadmap then allows a
   website listing with its status label (decided 2026-12-09).
2. **A usage watcher on Nour's own account.** Wasl's `/admin` watches `kimo` only, and Nour has no watcher for
   Workers, D1 or Queues (Nour `AGENTS.md` section 7). Without one, gate A5 cannot be measured. Cloudflare's GraphQL
   Analytics (`workersInvocationsAdaptive` by `scriptName`) gives requests per day.
3. **Settle the first-deploy unknowns on the live Worker:** whether `ASSETS` reads count toward the 50 subrequests
   (S-10, which becomes P0 if they do), the first request's CPU (S-11), D1 rows per search on Cloudflare, and whether
   the 153 MB of static assets is accepted (Nour `docs/AUDIT-2026-12.md` sections 5 and 10; `AGENTS.md` section 7).
4. **Human judges.** Two people, blind to rank and to each other (Nour `eval/README.md`). The Wikimedia Egypt judging
   session (section 12) is the free way to get them.
5. **Rebuild the shards** with the current builder (`wiki-build.yml` by hand), so how-to answers and "See also" work:
   `wiki-ar-20261206` lacks the extras `h` and `l` (Nour `AGENTS.md` section 7). Update the builder's dump paths
   before Wikimedia replaces its legacy dumps in January 2027.
6. **Correct `docs/BUSINESS.md`** with the measured D1 rows (section 3.1).
7. **Owner decisions that cost nothing:** the licence (not chosen); a README (missing, section 15.3); the news feeds
   not cleared for business use (of 37: 11 forbid it, 10 UNVERIFIED, Nour `docs/research/business/news-terms.md`); MET
   Norway's terms; a letter to Wikimedia about media request rates; `WASL_API_KEY` for Ask Wasl (an owner's Wasl
   account is enough, Nour `AGENTS.md` section 7).
8. **English:** ship English Wikipedia whole or not at all: the 20,000-article sample lowers English nDCG@10 from
   0.226 to 0.025 (Nour `AGENTS.md` section 7). It lives in R2, which has a card on file since 2026-12-10, so the R2
   guards (stop at 90%) are what keep it at $0.
9. **A free API with a key and a limit** for AI builders, to learn who uses it and to collect letters of intent at the
   planned price (USD 2 per 1,000 calls, Nour `docs/BUSINESS.md`). No sale.

Blocked by registration for Nour: API sales, sponsored results (which also wait for a real campaign), a custom domain
bought in the company's name, Workers Paid. A lawyer's review of snippet storage and the feed list is a launch
criterion (Nour `docs/ROADMAP.md`, "Public launch criteria").

### 3.4 Wasl, briefly

- Clear the owner questions in `docs/SERVING_TERMS.md` section 7 that need only a decision: 4 (Orpheus voice), 6
  (no notebook endpoint in `commercialModels`), 7 (MET Norway), 8 (Nominatim), 9 (GDACS), 10 (Twelve Data unset), 11
  (football keys), 12 (Google Calendar verification and Notion), 13 (Groq and `/api/v1`). Payments stay off until they
  are closed, registration or not.
- Publish the public Arabic evaluation (`evals/public/`, 30 cases), losses included.
- Run the student wedge inside free capacity: about 170 messages a day, 15 to 20 students
  (`docs/GROWTH_STUDY.md` section 5). Last 7 days: 355 messages, about 51 a day.
- Offer the Plus waitlist on purpose (0 sign-ups so far) and ask each person what they would pay and why.
- The legal pages stay closed (`legal: false` on `/api/info`, read 2026-12-11) until a lawyer has read them.

### 3.5 Blocked by registration, all products

| Item | Why it waits | Product |
| --- | --- | --- |
| Taking money for Wasl Plus through Paymob | A merchant account and a bank account in the company's name; the bank needs the commercial register and the tax card (section 10) | Wasl |
| Spotlight sponsored cards, Nour sponsored results | Invoices to sponsors, and e-invoices need a tax card | Wasl, Nour |
| Paid pilots, Wasl Enterprise, Nour API sales | Contracts and invoices with Saqr Tech as the party | Wasl, Nour |
| Startup credits (Cloudflare, AWS, Google, Microsoft) | Each asks for a for-profit company | All |
| Grants that fund organisations | Paid to the company, not to a person | All |
| Google Safe Browsing agreement or Web Risk | A commercial agreement or a billed Google Cloud account | Sadim |
| Apple Developer organisation account, trademarks | In the company's name | Sadim, all |

## 4. Market and users

| Fact | Number | Source, date read, label |
| --- | --- | --- |
| Egypt population | 119 million | datareportal.com/reports/digital-2026-egypt, 2026-12-11, VERIFIED |
| Internet users, end 2025 | 98.2 million (82.7%) | same, VERIFIED |
| Active mobile internet subscriptions, Q1 2026 | 94.43 million | cairoscene.com, 2026-12-11, SNIPPET |
| Smartphone ownership, internet users 16+ | 96.5% | NAOS via secondary report, UNVERIFIED |
| Arabic share of websites | about 0.7% | w3techs.com/technologies/details/cl-ar-, VERIFIED |
| Arabic share of web data | about 0.5% | arxiv.org/abs/2603.16397, SNIPPET |
| Browsers in Egypt, Nov 2026 | Chrome 80.56%, Safari 8.71%, Edge 3.45%, Firefox 2.64% (7.26% on desktop), Brave 1.04% (3.00% desktop) | StatCounter, VERIFIED |
| Operating systems | Android 56.06%, Windows 29.33%, iOS 10.82% | StatCounter, VERIFIED |
| Search engines | Google 97.38%, Bing 1.56%, Yandex 0.71%, DuckDuckGo 0.11% | StatCounter, VERIFIED |
| Egyptians who know AI apps | 65% | IDSC survey July 2026, middleeastainews.com, SNIPPET |
| Most used AI apps | ChatGPT 26.3%, Gemini 10.9% | same |
| Why people use AI | work 51.7%, personal 38.3%, study 32.3% | same |
| Worry about data sharing | 55% | same |
| Working-age generative AI use, Q1 2026 | 14.8% | Microsoft via technotime.net, SNIPPET |

What this means:

- Sadim's reachable base is Windows (29%) plus non-Chrome desktop users (about 10%). That is a small starting pool.
- Nour starts below 3% of search. It wins only as a default or as Wasl's backend, not by asking people to switch.
- Wasl's market is real and mostly unserved on price, privacy and sourcing. 55% worry about data sharing, which fits
  a "your files stay with you" message.
- Do not use StatCounter's "AI chatbot share" (Gemini 67.74%). It measures referrals, not usage.

## 5. What users complain about

From my own count of App Store reviews (Egypt and Saudi storefronts, read 2026-12-11) and public posts:

- ChatGPT and Gemini: reviewers complain mostly about free limits, price and wrong answers. Arabic quality and
  right-to-left are almost absent from reviews. Read this as: the pain is limits and price, not Arabic quality.
- Claude on iPhone has no Arabic interface (own check).
- ChatGPT has open right-to-left and mixed-text bugs (community.openai.com topics 1377816, 1412192, 1412051, posts
  dated 2026-03-25 and 2026-11-02, VERIFIED).
- Al Jazeera Arabic (2026-11-30): ChatGPT does not always imitate local speech naturally (SNIPPET).
- Brave: Arabic reviewers complain about ads that are not blocked (own count).
- "No Arabic-first search engine" is a long-standing complaint (no counted data, UNVERIFIED).

Rule from this: do not claim better Egyptian Arabic than anyone until we publish our own evaluation, including losses.
Dialect benchmarks are immature (restofworld.org/2026/gulf-labs-arabic-ai-chatbots/, SNIPPET).

## 6. Trends

- ChatGPT Atlas browser sunset announced 2026-07-09 (techcrunch, SNIPPET). Edge Copilot Mode retired 2026-05-13
  (SNIPPET). AI browsers hold about 1 to 3% (SNIPPET). Lesson: a browser with a chat sidebar is not enough reason to
  switch.
- AI summaries cut clicks: 8% click-through with a summary against 15% without (Pew, 2025-07-22, SNIPPET). Sources and
  citations matter more, which suits Nour and Wasl.
- Brave reached 133.72 million monthly users in November 2026 (piunikaweb.com, 2026-12-05, SNIPPET). Kagi has 77,235
  members (kagi.com/stats, VERIFIED). Privacy and paid search have a real, small market.
- Chrome removed Manifest V2 extensions, which hurt blockers (uBlock Origin had 40 million or more Chrome users,
  SNIPPET). A built-in blocker (SShield) has a reason to exist.
- Zen Browser has 46,100 GitHub stars (SNIPPET): a solo-led Firefox fork can get attention with community work.
- Egypt's National AI Strategy 2025 to 2030 and state Arabic models (Karnak in February 2026 with a chat pilot on 23
  August 2026, BelMasry pilot on 19 August 2026, aic.gov.eg/news/44/) show government interest and also new
  competitors. Others: Fanar, Falcon-H1 Arabic, Jais 3, ALLaM (SNIPPET).
- Prices in Egypt (aipriceatlas.com/en/regions/eg, 2026-12-10, SNIPPET): ChatGPT Go about EGP 220 to 250 a month;
  Google AI Plus EGP 279.99; ChatGPT Plus, Claude Pro and Perplexity Pro about EGP 999.99. Google AI Plus is free for
  12 months for Egyptian university students 18+ who register by 2026-12-31 (egyptianstreets.com/2026/10/14/,
  SNIPPET).

## 7. Competitors, with numbers and time to revenue

| Competitor | Money facts | Time to first revenue | Source, label |
| --- | --- | --- | --- |
| Brave | Revenue USD 20M in 2022, USD 100M annualised in March 2025, 101M monthly users Sept 2025. Premium Search USD 3, VPN USD 9.99, Leo USD 14.99 | Ads launched 2019-04-24, about 3 years after the browser; search ads left beta 2024-05-30 | sacra.com/c/brave/, SNIPPET |
| Mozilla | Royalties USD 498.2M in 2024, about 86% from one customer | Decades | Mozilla report, SNIPPET |
| Opera | 2025 revenue USD 614.8M | Decades | Opera filing, SNIPPET |
| Vivaldi | About 3.1M users, about 60 staff. Search deals first, donations insignificant | Years | vivaldi.com/blog/vivaldi-business-model/, SNIPPET |
| Orion (Kagi) | 6 developers, 1M+ downloads, 2,480 paid supporters (about 0.25%). Supporter tier USD 5 a month, USD 50 a year, USD 150 lifetime | Months, paired with Kagi search | blog.kagi.com/orion, SNIPPET |
| Kagi search | USD 1M a year after about 5 years, then 75,000+ members, 77,235 now | About 5 years to USD 1M | kagi.com/stats, VERIFIED |
| Waterfox | Search partnerships, a private search subscription, donations. The closest model to Sadim plus Nour | Years | project pages, SNIPPET |
| Zen, Floorp | Donations, no amounts published | n/a | SNIPPET |
| Ecosia | About 0.5 euro cent a search | n/a | UNVERIFIED |
| Arc | Sold to Atlassian for USD 610M | n/a | SNIPPET |
| Neeva | Shut down May 2023. The problem was distribution | n/a | techcrunch.com/2023/05/21, SNIPPET |
| Search APIs | Brave Search API USD 5 per 1,000 calls. Mojeek GBP 2 to 3 per 1,000. Serper about USD 0.30 to 1.00. Bing Search API retired 2025-08-11. Exa USD 100M annualised Sept 2026. Tavily sold to Nebius for USD 275M in Feb 2026 | Months to years | mojeek.com/services/search/web-search-api/ and others, mixed |
| Small AI chat apps | TypingMind solo, USD 50K a month in Jan 2024. Jenni AI about USD 2,000 a month for 3 years. Msty lifetime USD 349. LibreChat acquired by ClickHouse 2025-11-04. OpenRouter fee 5.5% | Months to years, mostly with an existing audience | SNIPPET |
| Ads | Perplexity dropped ads in 2026. OpenAI tests ads in the US, UK, Mexico, Brazil, Japan and South Korea, not Egypt. EthicalAds needs 50,000 page views a month and pays about USD 2.50 per 1,000, less outside the US and Europe | n/a | SNIPPET |

Lessons:

- Nobody makes meaningful money from a new browser in under about 3 years. Plan for Sadim as a long investment.
- Kagi and Orion show a paid supporter share near 0.25% to 3% of users. At 1,000 weekly Wasl users, expect 3 to 30
  payers, not hundreds.
- No Arabic consumer chat app has published revenue. Regional Arabic AI is state-funded. This is open space and also a
  warning that the paying market is unproven.
- No published number says how many users make a search deal pay. Do not plan on it.

## 8. Per-product feasibility and go or no-go

### 8.1 Wasl: GO, first

For: live beta; accounts, API keys, sourcing through Nour, files stay on the device; a clear first audience
(Egyptian students in exam season); measurement built (`/admin/growth`, `/admin/waitlist`); no company needed for
Stage A.

Against: Google AI Plus is free to students until 2026-12-31 registration, so price is not our edge; free limits
(Groq about 200,000 tokens a day per model, about 170 messages a day in total, and Groq bars multiple accounts for
one product); Kaggle and Colab terms bar serving a public product from notebooks; legal pages still in review
(`legal: false`); PDPL work (section 9.1); `docs/SERVING_TERMS.md` section 7 still open.

Economics in `docs/BUSINESS_PLAN.md` stay as the plan for after registration (section 11, step 7).

Go conditions: keep the free tier under its limits, publish the evaluation, run the student wedge in January, reach
gates A1 to A4 (section 9.2).

### 8.2 Nour: GO, as Wasl's backend and a showcase

For: live since 2026-12-11; every Wasl web search goes through it; Arabic evaluation shows a gap that is small enough
to close (Arabic nDCG@10 0.474 against Google 0.539, 37 queries; English 0.226), though graded by one agent judge.

Against: no usage watcher on its account, so its traffic is unknown; only the openly licensed feeds may be resold (of
37 feeds, 11 forbid business use and 10 are UNVERIFIED); the web index is a plan; the evaluation needs two human
judges. Its free limits are wider than this plan first said (section 3.1).

Go conditions: the watcher, the human judges, the evaluation and the free API published; sell nothing before
registration. `docs/BUSINESS.md` in the Nour repository proposes USD 2 per 1,000 calls with 2,000 free a month, and
about 70,000 searches a week for a USD 500 a month sponsor. Both wait for Stage B.

### 8.3 Sadim (with SShield): GO for a dev and beta release at $0; a stable release later

Update, 2026-12-12. Items 1 and 3 of the list below are done: SShield's signing key exists, the list server is
deployed and publishes a signed list daily, and the crawler runs on Cloudflare. The first beta build (Windows and
Linux) is a draft release waiting for the owner to publish it. What is left:

1. ~~SShield's signing key and list server.~~ Done 2026-12-12.
2. The owner publishes the beta draft and merges its `release/channels.json` into `updates/channels.json`, so the
   updater offers it.
3. ~~The crawler has never run.~~ Running since 2026-12-12; no confirmed site yet.
4. No Windows code signature (SignPath, section 3.2) and no macOS build.

The website is live; the download page fills when the draft is published.

Go condition for a stable release: both keys, a signed end-to-end build, a Windows installer test, SShield checked on
Windows, and gate A6 (section 9.2). Windows code signing through SignPath depends on its eligibility (section 3.2).

### 8.4 The rest, in foundation mode

TWLM, TWLM Playground, Zaki, Actopoth, Sidra and CGS, D-MoE: no revenue path inside a year. They stay funded by
attention only. TWLM and D-MoE might attract grants later, in the company's name (section 11, step 10).

## 9. Stage A: before registration

### 9.1 Rules for Stage A

- **No money is taken and nothing is sold.** No invoices, no subscriptions, no paid pilots, no payment rail used for
  Saqr Tech's products. Selling software or a subscription on a regular basis probably counts as commercial activity
  under Commercial Code Law 17/1999, Articles 5 and 10, which needs a commercial register entry (UNVERIFIED, LAWYER).
  Commitments are collected instead: letters of intent that name a price payable only after registration.
- **$0 spend.** Free tiers only. The one cost the founder may choose to bring forward is the lawyer and the accountant
  near the end of Stage A; their fees count as registration cost (section 10).
- **Law that already applies.** The Personal Data Protection Law 151/2020 executive regulations were published
  2025-11-01 with a one-year compliance period (UNVERIFIED end date), including a licence for cross-border transfer
  (Wasl sends prompts to foreign model providers) and guardian consent under 15. Cybercrime Law 175/2018 asks service
  providers to keep logs for 180 days. LAWYER: is Wasl a "service provider"?

What replaces each paid line in Stage A:

| Planned | Waits because | In Stage A |
| --- | --- | --- |
| Wasl Plus at EGP 199 through Paymob | Paymob and a bank account in the company's name | Plus waitlist (built, sends nothing). Ask each sign-up what they would pay and why |
| Wasl Enterprise and API keys sold | Contracts and invoices | Free keys for testers; letters of intent at a named price |
| Paid pilots with small businesses | Same | Unpaid pilots that end with a letter of intent naming the price for after registration (LAWYER: confirm an unpaid pilot is not a sale) |
| Spotlight sponsored cards | Invoices to sponsors | Off. Letters of intent from sponsors for a first campaign |
| Nour sponsored results and API sales | Same | Off. Free API with a key and a limit; letters of intent |
| Sadim sponsored shortcut | Same, and Sadim has no release | Off |

### 9.2 Proof gates

These are my proposals; the founder sets the final numbers. "Today" is 2026-12-11. Benchmarks behind them: retention
medians day 1 25%, day 7 8%, day 30 4% (strong is 30% to 40%, 10% to 15%, 5% to 8%); the "very disappointed" test
passes at 40% (Sean Ellis); free-to-paid median 3% to 5%. All SNIPPET.

| # | Gate | Target | How it is measured | Today |
| --- | --- | --- | --- | --- |
| A1 | Wasl weekly active accounts | 60 or more, four weeks in a row | `/admin/growth`, weekly actives (admins left out) | 7 (admins included) |
| A2 | Wasl retention | Day 7 at least 12% and day 30 at least 8%, on cohorts of at least 30 new accounts | `/admin/growth`, day-7 and day-30 cohorts | No cohort of 30 yet |
| A3 | Wanting to pay | Plus waitlist of 50 or more and at least 5% of weekly actives; "very disappointed" at 40% or more from at least 40 answers | `/admin/waitlist`; the survey (section 14) | 0 sign-ups; no survey |
| A4 | Written commitments | Letters of intent from at least 10 signers (businesses for pilots or Enterprise, sponsors for Spotlight or Nour, API users), each naming a price payable only after registration, together EGP 120,000 a year or more, no signer above half of it | Signed letters in one private folder and a table of signer, product, price and date, updated weekly | 0 |
| A5 | Nour in use and good enough | A 7-day average of 500 searches a day from people (Wasl's calls counted apart) for four weeks; Arabic nDCG@10 within 0.05 of Google's on the same judgment file, graded by two people | Cloudflare analytics for the `search` Worker on Nour's account, through the watcher in section 3.3; `node eval/src/cli.ts score` | Not measured; 0.474 against Google's 0.539, one agent judge |
| A6 | Sadim beta | A `dev` then `beta` release live for 30 days with 300 installer downloads and 100 running installs (estimated); Mozilla's releases followed within two days; no open security finding above Medium | GitHub's `download_count` on the release assets; running installs estimated as the daily downloads of the update file divided by 4, since each install checks every 6 hours (Sadim `docs/RELEASING-UPDATES.md` section 1; that GitHub counts these reads is UNVERIFIED); Sadim `docs/SECURITY.md` | No release |
| A7 | $0 held | Every month of Stage A ends with real model cost at $0, no free limit past 70% for more than 3 days in the month on `kimo` or Nour's account, build minutes inside the free allowance, and shadow cost per active account under Free's USD 0.47 per 30 days | Wasl `/admin`, Economics and Health; Nour's watcher; Blacksmith usage; `docs/BUSINESS_PLAN.md` for the ceiling | Not read in this revision |
| A8 | Partners | At least one partner besides the founder who will hold shares, every founder of full legal capacity, and signed terms: shares, roles, who manages, vesting, what happens if one leaves | The signed term sheet; the lawyer's check | No partner named |
| A9 | Paperwork | A written strategy with a first-year budget read by an accountant; the company form, the founders' capacity and the partner terms read by a lawyer; two quotes for formation | The documents | None |
| A10 | Payments refused | At least 10 written requests to pay that could not be taken | A kept list | 0 |

**Decision rule.** Register when A4, A8 and A9 are met, A7 has held every month, and at least two of these three are
met: A1 with A2, A5, A6. A3 and A10 show that people want a paid plan; they support the decision and do not block it.
Review on the first day of each month. If six months pass (2027-06-11) with no usage gate met, rewrite the strategy;
do not lower the gates quietly.

Why these numbers (my reasoning, not sources):

- A1 is sized to free capacity. At 2 to 3 messages a day each, 60 weekly actives come near the 170 messages a day
  that the free tiers carry (`docs/GROWTH_STUDY.md` section 5). Past that, growth needs paid capacity, which is a
  reason to register.
- A4 replaces the old revenue run-rate. EGP 120,000 a year is about three times the first year's planned company
  cost (section 10), so the first contracts pay for registering.
- A5's 500 a day is far under Nour's free limits (section 3.1) and enough to show people use it outside Wasl.
- A6 is small on purpose: Sadim's reachable pool is Windows desktop users who leave Chrome (section 4).

### 9.3 The work to reach the gates

All at $0 and with no company. Details per product are in sections 3.2 to 3.4.

| Gate | Work |
| --- | --- |
| A1, A2, A3 | The student wedge in the exam window (2 to 21 January 2027) inside free capacity; study packs; the Plus waitlist offered on purpose; 15 Mom Test conversations; the survey; the public Arabic evaluation |
| A4, A10 | A one-page offer for an unpaid pilot; a letter of intent template ([code]smith drafts, the founder signs and sends); 10 small businesses and 5 possible sponsors asked; Nour's free API key offered to Arabic AI builders |
| A5 | Nour's usage watcher; two human judges (Wikimedia Egypt session); v0.1 recorded; Show HN once the watcher runs |
| A6 | SShield's key and list, the update keys, a `dev` release, then `beta`; the crawler run; Windows SShield; the SignPath question |
| A7 | Watch `/admin`, Health and Economics weekly (`docs/OPERATING_MANUAL.md`); never add Groq accounts to pass a limit (`docs/GROWTH_STUDY.md`) |
| A8 | Name the partner or partners; agree the term sheet |
| A9 | The strategy document and budget ([code]smith drafts); the lawyer's and accountant's questions in section 16 |

Funding that pays a person (NLnet, the OTF Internet Freedom Fund, Emergent Ventures, GitHub Sponsors and the like) is
left out of Stage A, because it would be the founder's individual income. The 2027-01-03 NLnet call is passed over.
Funders that pay organisations come back in Stage B (section 11, step 10). Non-cash help that needs no company stays:
SignPath (if Sadim qualifies), Wikimedia Egypt's judges, GitHub's and Cloudflare's free plans.

## 10. The registration decision

The company is registered with partners. One-person forms and partnerships whose general partners carry unlimited
personal liability are left out.

| Form | Founders | Capital | Liability and limits | When |
| --- | --- | --- | --- | --- |
| Limited liability company (LLC, شركة ذات مسؤولية محدودة) | At least 2 (Article 8) and at most 50 (Article 4) | Set by the partners in the articles of incorporation (Article 116); no statutory minimum (Legal500). One firm still says EGP 50,000 (lawyer-secretary.com): conflict, LAWYER | Each partner liable only for its share; no public subscription and no tradable shares (Article 4); an auditor and financial statements as for joint stock companies, deposited with the Commercial Register within 15 days (Article 128) | First, once the gates in section 9.2 are met |
| Joint stock company (شركة مساهمة) | At least 3 (Article 8), each of full legal capacity (Legal500) | Issued capital at least EGP 250,000 (Legal500); 10% paid at subscription, 25% within three months, the rest within five years (Article 32 as translated by GAFI) | Shares can be offered to investors | When an investor joins. Whether the LLC can convert and at what cost: LAWYER |

Law: Companies Law 159/1981 as amended, read in GAFI's English translation
(gafiadmin.gafi.gov.eg, `CompaniesLaw159_EN.pdf`, VERIFIED 2026-12-11). Minimum capital and founders' capacity:
legal500.com, "Egypt: Investing In" (VERIFIED 2026-12-11). Egyptian full legal capacity is reported at 21, or 18 with
court permission (SNIPPET): every founder's capacity is the lawyer's first question.

**Partners.** An LLC needs a second partner from day one, and the company is dissolved by law if the partners fall
below the minimum and nothing is fixed within six months (Article 8). So the partner is part of the proof (gate A8),
not a formality. A relative holding shares only on paper is a risk to the founder's control and to the partner
(LAWYER). The term sheet should say who holds what, who manages, how shares vest and what happens when someone leaves.

**Steps**, in order:

1. The lawyer confirms each founder's capacity, the form and the partner terms (gate A9).
2. Name: a non-confusion certificate through the Digital Egypt platform (GAFI's incorporation page, SNIPPET).
3. Articles of incorporation, with the signatures authenticated: 0.25% of the capital, at most EGP 1,000 (Law
   159/1981, GAFI's translation, VERIFIED).
4. File with GAFI. LLCs under Investment Law 72/2017 are incorporated online since September 2023: one card payment
   for every fee, documents delivered through the Investor Service Center or Egypt Post (gafi.gov.eg, "Electronic
   Incorporation Services", VERIFIED). GAFI's fee is one per mille of the LLC's paid-up capital, at least EGP 100 and
   at most EGP 1,000; an LLC does not submit the bank certificate of subscribed capital (Law 159/1981, GAFI's
   translation, VERIFIED). GAFI typically takes three weeks to a month (Legal500); one firm quotes 3 to 7 business
   days for a standard LLC (ig-bs.com).
5. Commercial register and tax card through GAFI's one-stop shop; tax registration costs nothing there (ig-bs.com).
6. Company bank account: needs the commercial register and the tax card; 2 to 4 weeks for the bank's checks
   (ig-bs.com).
7. Auditor appointed, books kept (Law 150/2026 requires accounting records; without books only a 10% flat cost
   deduction applies, SNIPPET), e-invoicing registration. A temporary tax card lasts 8 months and cannot issue
   e-invoices (SNIPPET).
8. Tax regime: corporate tax is 22.5%; the Law 6/2025 turnover regime (0.4% to 1.5% for businesses up to EGP 20
   million, Egyptian Tax Authority notice 2025-08-13, SNIPPET) is cheaper when the profit margin is above about 1.8%
   (at 0.4%) to 6.7% (at 1.5%). Example: 100 payers at EGP 199 is EGP 238,800 a year; tax is about EGP 955 under Law 6
   against about EGP 26,865 at 22.5% on a 50% margin. ACCOUNTANT: whether an LLC qualifies in its first year, and the
   rule that may bar leaving the regime for 5 years.
9. Optional: the startup label (startup.gov.eg; fast track 5 days through an incubator, standard 14 working days) and
   the Startup Charter (launched 2026-02-07, mped.gov.eg). The startup law draft was approved by the Cabinet on
   2026-02-17; its parliamentary status is unknown.

**Cost**

| Item | Amount | Source and label |
| --- | --- | --- |
| GAFI fee | One per mille of paid-up capital, EGP 100 to 1,000 | Law 159/1981, VERIFIED |
| Signature authentication | 0.25% of capital, at most EGP 1,000 | Law 159/1981, VERIFIED |
| Government fees as one firm lists them | GAFI EGP 2,000 to 5,000; Commercial Register 1,500 to 3,000; notarisation 800 to 2,500; tax registration 0 | ig-bs.com, VERIFIED as read (a firm's estimate). It also lists 0.9% stamp duty on capital, while Law 159/1981 exempts articles of incorporation from stamp duty: conflict, ACCOUNTANT |
| Formation, all in, one firm | LLC EGP 8,000 to 15,000 in 7 to 14 days; joint stock company EGP 25,000 to 50,000 | lawyer-secretary.com, VERIFIED as read (a firm's estimate) |
| Lawyers' syndicate | 1% of capital, capped at EGP 25,000, from EGP 20,000 of capital | SNIPPET |
| Yearly upkeep (tax filing, audit, register renewal, accounting) | EGP 5,000 to 15,000 | lawyer-secretary.com, VERIFIED as read |
| Planning assumption, first year | EGP 30,000 to 45,000 plus the paid-up capital, which stays the company's money | Mine |

Net per Plus payer is about EGP 190 a month, so the first year's cost is about 158 to 237 payer-months (my arithmetic,
assumption). Gate A4 is set so that letters of intent cover it before registering.

## 11. Stage B: after registration, in order

Each step needs the one before it.

1. **Registration day.** Commercial register and tax card. Use the registered name everywhere: the website's legal
   name ("Saqr Tech for Software and Technology Development" in its JSON-LD and MIT licence) is unconfirmed until then
   (website `AGENTS.md` section 7.16).
2. **Bank account** in the company's name.
3. **Accounts.** Auditor and accountant engaged, books, e-invoicing, the tax regime chosen. VAT registration from EGP
   500,000 of sales a year; until then prices carry no VAT (`docs/BUSINESS_PLAN.md`).
4. **Contracts.** The partners' agreement; Wasl's terms, privacy policy and acceptable use read by the lawyer, then
   `legal` switched on; templates for pilots, sponsorship and API use with Saqr Tech as the party; the PDPL licences
   the lawyer names (section 9.1).
5. **First revenue by bank transfer.** Turn the letters of intent into signed contracts and e-invoices. This does not
   wait for Paymob.
6. **Paymob** merchant account as the company, test mode, then live (`docs/LAUNCH_PAYMENTS.md`). Payments go on only
   after `docs/SERVING_TERMS.md` section 7 is closed.
7. **Wasl paid plans.** Plus at EGP 199 opens to the waitlist first; Enterprise and API keys. The economics in
   `docs/BUSINESS_PLAN.md` stand: Plus about 950 full-model messages per 30 days with a cap of 750 a day, Enterprise
   EGP 5,000, Paymob 2.75% plus EGP 3 plus 14% VAT on the fee, ceilings per 30 days Free USD 0.47, Plus USD 1.51,
   Enterprise USD 38.72.
8. **Spotlight sponsored cards**, invoiced by Saqr Tech (`docs/SELLING-SPOTLIGHT.md`).
9. **Nour.** API keys sold at the planned price, reselling only sources that allow it (Wikipedia under CC BY-SA 4.0,
   Wikidata, the openly licensed feeds); sponsored results once a real campaign exists; Workers Paid ($5 a month) only
   when a free limit binds (Nour `docs/BUSINESS.md`).
10. **Credits and funding in the company's name.** Cloudflare for Startups (USD 10,000 at tier 3: company under 10
    years, for-profit, live website, business email), AWS Activate Founders (USD 1,000, up to 5,000), Google for
    Startups (up to USD 2,000), Microsoft for Startups; Egyptian programmes (TIEC Start IT, Ministry of Youth "Be a
    Creative Entrepreneur" at about EGP 200,000 per startup, Flat6Labs, Egypt Ventures, AUC Venture Lab); funders that
    pay organisations (OTF, NLnet's later calls, the OTF FOSS Sustainability Fund once Sadim is an active tool). All
    SNIPPET; ask each before applying.
11. **Sadim.** Google Safe Browsing agreement or Web Risk (about USD 0.50 per 1,000 lookups through a vendor, SNIPPET)
    as an extra layer; an Apple organisation account if macOS ships; trademark filings for Wasl, Nour and Sadim (EGP
    6,000 to 10,200 per class, 18 to 24 months, SNIPPET).
12. **First part-time engineer** when revenue covers it (`docs/FEASIBILITY_STUDY.md`, phase 1).

## 12. Marketing, with books and cases

Books are paraphrased from summaries I did not read in full (UNVERIFIED as to the full text).

| Book | Idea we use |
| --- | --- |
| Traction | Spend half the time on getting users. Test 3 to 5 channels, not 19 |
| The Mom Test | Ask about past behaviour, not opinions. Look for commitments, not compliments. 15 conversations in 30 days |
| Crossing the Chasm | Pick one narrow beachhead. Wasl: Egyptian university students in exam season, one faculty. Sadim: Arabic-speaking Firefox and privacy users |
| Blue Ocean Strategy | Draw a strategy canvas against the free options. Eliminate, reduce, raise, create |
| Hooked | Use only the matrix as a filter. It conflicts with our no engagement tricks rule. Founder decides how far to go |
| Obviously Awesome | Position against the real alternative. For Wasl students it is free Google AI Plus. Lead with sourced answers, Egyptian Arabic, and nothing to sign up for to try |
| Contagious | Use the STEPPS list: make it public, give people a story to tell |
| StoryBrand | One clear sentence, the user is the hero |

Cases: Brave's referral and privacy push (20.5 million monthly users in November 2020 against 8.7 million a year
before, zdnet, SNIPPET); Zen Browser's solo developer active on Reddit and Discord; Arc's one-to-one onboarding; Linear's
hand-picked waitlist (2,000 sign-ups in month 1); Perplexity's campus ambassadors (50,000+ sign-ups, Business
Insider 2025-02); DuckDuckGo default deals with Linux Mint and Midori; Kagi's trial then paid; Obsidian's Discord
community.

Platform rules: Show HN needs something people can try with no sign-up. Lobsters is invite only and bars self-promotion
by new users for 70 days. Reddit rules differ by community. Product Hunt is low priority.

Partners: Privacy Guides needs Windows, macOS and Linux builds and engine updates within 0 to 1 days (Sadim cannot
qualify now). PrivacyTests.org (run the tests ourselves). Mozilla Pontoon Arabic team (about 61% translated, most
strings unreviewed). Wikimedia Egypt User Group (a judging session for Nour). GDG Cairo (DevFest Cairo is 2026-12-19,
too soon). SMEX and Access Now for threat-model critique. winget, Flathub and Scoop only after a signed Sadim build.

**Conflict for the founder.** The 2026-12-09 brand decision: Modern Standard Arabic only in Arabic films, no people in
any ad. Short casual Egyptian Arabic clips would be more natural for students. Decide whether casual short clips are an
exception.

**Ten moves, ranked:**

1. Publish the open Arabic evaluation page (Wasl's 30-case `evals/public`, Nour's spelling set of 101 cases and date
   set of 34 queries), including where we lose.
2. Fifteen Mom Test conversations.
3. Show HN for Nour.
4. Six short screen-capture videos.
5. Exam-season study packs for Wasl (January 2027).
6. Sadim build-in-public and Pontoon Arabic reviews.
7. Wikimedia Egypt judging session for Nour.
8. A free workshop at a student club.
9. A Sadim threat-model page.
10. Listings after a signed Sadim release (AlternativeTo for Nour and Wasl can go now).

## 13. Recommendation and the 90-day plan

**Push Wasl first, and make Sadim's first build.** Wasl is the only product people can try today with accounts and
measurement built in. Nour supports it. Sadim's dev release costs two owner steps and no money, and gate A6 needs it
running for 30 days, so it starts now.

90-day outline (2026-12-11 to 2027-03-11), all Stage A:

| Days | Goal | Key steps |
| --- | --- | --- |
| 1 to 30 | Measurement on, first commitments asked | The four weeks below |
| 31 to 60 | Student wedge and evidence | Study packs live in the exam window (2 to 21 January 2027). Survey for the 40% test. Sadim `beta`. Nour judging session |
| 61 to 90 | Decide | Gate review on 2027-02-01 and 2027-03-01 (section 9.2). Name the partner. Lawyer and accountant only if the gates are close |

**Month 1, week by week:**

| Week | Dates | Steps |
| --- | --- | --- |
| 1 | 2026-12-11 to 12-17 | SShield key and list published. Update keys made and the `release` environment protected. Nour's usage watcher. Letter of intent template and the one-page unpaid pilot offer. Start 5 of the 15 Mom Test chats. Close three `docs/SERVING_TERMS.md` questions |
| 2 | 2026-12-18 to 12-24 | Finish the 15 chats. Publish the evaluation page. Sadim `dev` release. Ask SignPath about a Firefox fork. Send the pilot offer to 10 small businesses and ask 5 possible sponsors for letters of intent |
| 3 | 2026-12-25 to 12-31 | First Wasl study pack (Arabic, sourced). Record Nour v0.1 and list it on the website. Ask Wikimedia Egypt for a judging session. Google's student offer closes 2026-12-31: say so honestly in copy |
| 4 | 2027-01-01 to 01-10 | First gate review (2027-01-01). Exam window opens 2 January. Student wedge on one faculty. Start the survey. Count waitlist sign-ups and letters |

**How the products feed each other:**

- Wasl calls Nour for every web search. Better Nour means better Wasl answers and a reason to publish a joint
  evaluation.
- Nour's "Open in Wasl" and Ask Wasl links send search users to Wasl.
- Sadim carries Wasl as its panel and Nour as its default search. It gains from both and gives them distribution
  later.
- The website shows all three and holds the reports.
- TWLM, Zaki and CGS are the long path to Saqr Tech's own models. They do not earn now. Each saves provider cost only
  when a model is trained and good enough.
- Saqr Icons and the shared brand rules keep every product looking the same.

## 14. Metrics and who does what

**Metrics (weekly):** weekly active Wasl accounts; day 1, day 7 and day 30 retention; messages per account; waitlist
sign-ups; "very disappointed" share; letters of intent (count, signers, total EGP a year); written requests to pay
that were refused; Nour searches a day (people and Wasl apart) against its free limits; Sadim installer downloads and
estimated running installs; Groq tokens a day against its limit; real and shadow cost per active account; build
minutes used.

**Founder versus agent:**

| Founder only | [code]smith can do |
| --- | --- |
| The gate numbers and the decisions in section 1 | Prepare the evaluation page and data |
| Choosing partners and agreeing their terms | Draft the term sheet questions, the strategy document and the budget |
| Pilot and sponsor conversations, the Mom Test chats, signing letters | Write the offer, the letter template, the notes template and the survey |
| Lawyer and accountant meetings | Draft the questions in section 16 and the tables |
| Making and holding keys and accounts (SShield, MAR, Cloudflare, GitHub environments) | Write the owner steps, wire the CI, keep the docs current |
| Final say on ads, tone and brand | Code, tests, deploys when asked; build study-pack content and source checks |

## 15. Handover readiness

Context. The founder works as the architect: he sets the vision, rules and foundations so hired engineers can take over
later. This section asks what an engineer needs on day one and whether the repository gives it. Checked in the
repositories on 2026-12-11 (VERIFIED by file presence and reading). "Present" means the file or answer exists and is
usable. "Partly" means it exists but is scattered or incomplete. "Missing" means not found. Account names only, never
values.

Common gaps across almost every product:

- **Account ownership table: missing everywhere.** Nour says "nothing in the repository names an account." Nobody can
  tell an engineer which person owns the Cloudflare, Hugging Face, Google Cloud, Apple and GitHub accounts.
- **Open decisions list:** best in CGS (its roadmap section 11.3 lists six items), partly in others (search the text for
  `[CONFIRM]`). No product has one short list for a new engineer.
- **Licence:** only Sadim (MPL-2.0), TWLM Playground (Apache-2.0) and the website (MIT) have one. Wasl is UNLICENSED
  (proprietary), the rest have none.

### 15.1 Wasl (the money lane)

| Item | Status |
| --- | --- |
| README and AGENTS.md map | Present. README has "Run it" and "Hosting". AGENTS.md is a long, accurate map |
| Run locally | Present (`npm run dev`, `npm run dev:server`, `server/.env.example`) |
| Test | Present (`npm run check`, CI on every pull request) |
| Deploy | Present (`docs/DEPLOYMENT.md`, `deploy.yml`, off until `DEPLOY_ENABLED`) |
| Open decisions list | Partly (AGENTS.md section 7, `docs/LAUNCH_PAYMENTS.md`, `docs/SERVING_TERMS.md` owner questions, no single list) |
| Known problems list | Present (AGENTS.md section 7, `docs/SECURITY.md`, `docs/legal/RISK_REGISTER.md`) |
| Secrets and accounts (names) | Present (`WASL_CONFIG`, `GROQ_API_KEY`, `CONNECTIONS_KEY`, `CLOUDFLARE_API_TOKEN` and more in `docs/DEPLOYMENT.md`) |
| Costs and free limits | Present (`docs/RELIABILITY.md` "Free plan limits", `docs/BUSINESS_PLAN.md`) |
| Who owns which account | Missing |
| Licence | Partly. `package.json` says UNLICENSED but there is no LICENSE file or notice |
| CODEOWNERS, CONTRIBUTING | Missing |

Readiness: **close.** Three missing items that matter most: (1) an account and owner table; (2) one short open-decisions
list for a new engineer (the legal texts are still in review); (3) CODEOWNERS, CONTRIBUTING and a proprietary notice.

### 15.2 Sadim, SShield and the dangerous-site crawler

Repositories: public `SaqrCorp/SadimBrowser` (MPL-2.0) and private `SaqrCorp/SadimBrowser-internal`. The checks below
are on the internal one, which holds the working docs; the rows marked "rechecked" were read again on the public
repository's `main` (`ca8891b`) on 2026-12-11.

| Item | Status |
| --- | --- |
| README and AGENTS.md map | Present (bilingual README, very detailed AGENTS.md) |
| Run locally | Partly. Builds run in CI only; `docs/ENGINEERING.md` gives the manual steps for a machine with about 40 GB free |
| Test | Present (many suites listed in AGENTS.md section 2, `unit-tests.yml`, `security.yml`) |
| Deploy | Partly, rechecked. Release and update flow documented (`docs/RELEASING.md`, `docs/RELEASING-UPDATES.md`), never run end to end. The website is deployed (`/en/` answers 200); the SShield list server is not |
| Open decisions list | Present, long (52 `[CONFIRM]` marks in AGENTS.md, `docs/ROADMAP.md`, owner steps in `docs/RELEASING.md`) |
| Known problems list | Present (`docs/AUDIT-2026-12.md`, `docs/SECURITY.md` finding H1) |
| Secrets and accounts (names) | Present (`SADIM_MAR_KEY_PRIMARY`, `SADIM_SAFEBROWSING_KEY`, `SADIM_RELEASE_ENV_PROTECTED`, `CLOUDFLARE_API_TOKEN`, `CRASH_READ_TOKEN`; `scripts/setup-release.sh`) |
| Costs and free limits | Present (build minutes and cost in AGENTS.md and `docs/ENGINEERING.md`, Worker free limits in `docs/DEPLOYMENT.md`) |
| Who owns which account | Missing (the owner steps say "the owner" without naming the account) |
| Licence | Present (MPL-2.0) |
| SShield docs | Present (`docs/SHIELD.md`). Lists and signing key pending |
| Crawler for dangerous sites | Present, rechecked: `shield/crawler/` and `shield/crawler-worker/`, design in `docs/SHIELD-DETECTION.md`. Never run against the real internet |

Readiness: **close for handover, two owner steps from a dev release.** Documentation is the best in the group. Three
missing items that matter most: (1) SShield's signing key and its published list, which the release gate needs; (2)
the update signing keys, the protected release environment and one signed end-to-end build; (3) a first real run of
the crawler. Google Safe Browsing is an optional layer for after registration (section 3.1).

### 15.3 Nour

| Item | Status |
| --- | --- |
| README and AGENTS.md map | AGENTS.md and CLAUDE.md present. **README missing** |
| Run locally | Present (`docs/DEVELOPMENT.md`) |
| Test | Present (`npm run check`, evaluation set in `eval/`) |
| Deploy | Present (`docs/DEPLOYMENT.md`, `deploy.yml`, `wiki-build.yml`, off until `DEPLOY_ENABLED`) |
| Open decisions list | Partly (27 `[CONFIRM]` marks in AGENTS.md, `docs/ROADMAP.md`, no single list) |
| Known problems list | Present (AGENTS.md section 7, `docs/AUDIT-2026-12.md`, `docs/SECURITY.md`) |
| Secrets and accounts (names) | Present (`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `WASL_API_KEY`, `QUERY_COUNT_KEY`, optional `D1_DATABASE_ID`) |
| Costs and free limits | Present (`docs/DEPLOYMENT.md` free limits and R2 guards, `docs/BUSINESS.md`) |
| Who owns which account | Missing ("nothing in the repository names an account"; it runs on its own account, workers.dev `nourengine`) |
| Licence | Missing (not chosen) |
| CODEOWNERS, CONTRIBUTING, SECURITY | Present |

Readiness: **close.** Three missing items that matter most: (1) a README; (2) a licence decision; (3) an account and
owner table. A fourth worth noting: the evaluation has one judge only, and needs a second.

### 15.4 Saqr Tech website

| Item | Status |
| --- | --- |
| README and AGENTS.md map | Present (README rewritten for open source, detailed AGENTS.md) |
| Run locally | Present (`pnpm dev`, Node 22.13 or newer) |
| Test | Present (`pnpm lint`, `pnpm check`, `pnpm build` in CI) |
| Deploy | Present (`docs/DEPLOYMENT.md`; Cloudflare Workers Builds on every push to `main`, not a workflow file) |
| Open decisions list | Present (AGENTS.md sections 7.6, 7.16, 7.17, 7.23: founder note, native Arabic read, custom domain) |
| Known problems list | Present (AGENTS.md section 7) |
| Secrets and accounts (names) | Present, and short: no secrets in the repository; the Cloudflare project `saqrtech` holds the Git link and `NODE_VERSION` |
| Costs and free limits | Partly (free Cloudflare Workers; no stated figure) |
| Who owns which account | Missing |
| Licence | Present (MIT, held by "Saqr Tech for Software and Technology Development"; the legal name is an open item, AGENTS.md 7.16) |
| CODEOWNERS, CONTRIBUTING, SECURITY, CLAUDE.md | Missing |

Readiness: **ready.** Three missing items that matter most: (1) CODEOWNERS and CONTRIBUTING; (2) an owner for the
Cloudflare project; (3) native Arabic review of the December 2026 rewrite.

### 15.5 TWLM (twlm-model-dev) and TWLM Playground

**TWLM v2 (model and training code)**

| Item | Status |
| --- | --- |
| README and AGENTS.md map | Present |
| Run locally | Present (`python train.py selftest`, smoke scripts, Kaggle notebooks) |
| Test | Present (`pytest`, `ruff`, CI) |
| Deploy | Partly. Release flow exists (`train.py release`, `kaggle/release.ipynb`), never run. Nothing is trained or published |
| Open decisions list | Partly (D1 to D8 in `docs/TWLM_V2_CONTEXT.md`, section 7 of AGENTS.md; no single list) |
| Known problems list | Present (AGENTS.md section 7, `docs/AUDIT.md`) |
| Secrets and accounts (names) | Present (`HF_TOKEN`, `GITHUB_TOKEN` on Kaggle) |
| Costs and free limits | Missing (GPU hours are not recorded) |
| Who owns which account | Missing (the Hugging Face organisation `SaqrCorp` and its repositories) |
| Licence | Missing. The model card defaults to Apache 2.0 and is marked `[CONFIRM]` |
| CODEOWNERS, CONTRIBUTING | Missing |

A conflict to settle (UNVERIFIED): the notebooks run on Kaggle, while the company rule of 2026-12-09 says company
training runs on Colab and never on Kaggle (personal, non-commercial terms). Zaki hit the same issue and moved.

Readiness: **close** for the code, **far** for a shipped model. Three missing items that matter most: (1) the licence
decision; (2) move the notebooks to Colab; (3) a costs record and an account owner for Hugging Face.

**TWLM Playground**

| Item | Status |
| --- | --- |
| README and AGENTS.md map | Present, plus CLAUDE.md |
| Run locally | Present (`npm run dev`, `npm run tauri:dev`) |
| Test | Present (TypeScript, React, Python and Rust suites, CI) |
| Deploy | Present (`docs/RELEASING.md`, `desktop-release.yml`, dev pre-releases since 2026-12-10) |
| Open decisions list | Partly (one `[CONFIRM]`: the performance budgets) |
| Known problems list | Partly (CHANGELOG and docs, no single list) |
| Secrets and accounts (names) | Present (`TAURI_SIGNING_PRIVATE_KEY` and password, `APPLE_CERTIFICATE`, `APPLE_ID`, `APPLE_TEAM_ID`, `WINDOWS_CERTIFICATE_BASE64`, `RELEASES_TOKEN`) |
| Costs and free limits | Partly (`docs/PERFORMANCE.md` for speed; no cost figure for signing certificates or runners) |
| Who owns which account | Missing (who holds the updater key, the Apple and Windows certificates) |
| Licence | Present (Apache-2.0) |
| CODEOWNERS, CONTRIBUTING, SECURITY | Present |

Readiness: **ready** as a repository. It has the best handover set. Three missing items that matter most: (1) a real
TWLM v2 model to load (none is trained); (2) who holds the signing keys and certificates, and whether they exist (the
workflow publishes unsigned when they do not); (3) a short known-problems list.

### 15.6 Zaki (ZakiPipeline, Zaki-Chat, Actopoth)

| Item | ZakiPipeline | Zaki-Chat | Actopoth |
| --- | --- | --- | --- |
| README | Missing | Missing | Missing |
| AGENTS.md map | Present | Missing (has a `.agents/memory` folder only) | Present |
| Run locally | Not applicable: plan and the alpha run record only, no pipeline code | Partly (pnpm workspace built on Replit, no instructions) | Not applicable: planning only |
| Test, CI | None | None | None |
| Deploy | Not applicable | Unknown | Not applicable |
| Open decisions | Present (D1 to D12 in `docs/ROADMAP.md`; D1 licence, D12 Colab move) | Missing | Present (decisions in memory files, `[CONFIRM]` desktop-only) |
| Known problems | Partly | Missing | Partly |
| Secrets (names) | Partly (Hugging Face repository `SaqrCorp/zaki-z1-1b-base`; token names not listed) | Missing | Not applicable |
| Costs and limits | Partly (compute plan in the roadmap: Colab, TRC after a $1 cap) | Missing | Partly |
| Account owners | Missing | Missing | Missing |
| Licence | Not chosen (Apache 2.0 recommended, D1) | Missing | Missing |

Readiness: **far.** Zaki-Chat was not inspected in depth (UNVERIFIED beyond file lists). Three missing items that matter
most: (1) pipeline code does not exist, only a plan and the alpha record; (2) the licence decision D1 and the alpha run
moving to Colab (D12) are open; (3) Zaki-Chat has no README, no AGENTS.md map and no CI, so an engineer cannot tell
what it is for. Actopoth should not start until Wasl has 20 weekly users (Wasl growth study).

### 15.7 CGS and Sidra

| Item | Status |
| --- | --- |
| README and AGENTS.md map | AGENTS.md and CLAUDE.md present. **README missing** |
| Run locally | Present (`uv sync`, `uv run pytest`, run commands in `docs/HARNESS.md` and `docs/V6.md`) |
| Test | Present (CPU tests, CI) |
| Deploy | Not applicable. Nothing is released. CPU runs go through the `CPU runs` workflow |
| Open decisions list | Present, the best in the group (six items in `docs/ROADMAP.md` section 11.3, plus decisions 23 to 29) |
| Known problems list | Present (AGENTS.md section 7, `docs/V6.md` section 3, `docs/lineage.md`) |
| Secrets and accounts (names) | Present (Colab secrets `GH_TOKEN`, `HF_TOKEN`, `HF_NAMESPACE`; `CGS_HARDWARE`) |
| Costs and free limits | Present ($0 plan, Colab free tier unpublished limits, TRC not available, $1 cap rule) |
| Who owns which account | Partly (private Hugging Face repositories under the owner or the organisation; no table) |
| Licence | Missing by design: private and never open weights. Say so in a LICENSE notice |
| CODEOWNERS | Present |

Readiness: **close.** Three missing items that matter most: (1) a README that points engineers to AGENTS.md and
`CGS_CONTEXT.md`; (2) the six open owner decisions; (3) a data pipeline and a trained model (none exist, so no result
can leave the repository).

### 15.8 D-MoE

| Item | Status |
| --- | --- |
| README and AGENTS.md map | AGENTS.md and CLAUDE.md present. **README missing** |
| Run locally | Present (`docs/E0.md`, pinned requirements, CPU checks) |
| Test | Present (28 CPU tests, `cpu-tests.yml`, `e0-cpu-checks.yml`) |
| Deploy | Not applicable. No weights are published |
| Open decisions list | Partly (O22 and O23 open in `docs/ROADMAP.md`, `[CONFIRM]` marks in AGENTS.md) |
| Known problems list | Present (AGENTS.md section 7; the D1 budget step found no value that passes, owner decision needed) |
| Secrets and accounts (names) | Present (`HF_TOKEN` in Colab secrets; private repositories `SaqrCorp/dmoe-e0-runs`, `SaqrCorp/dmoe-tokens`) |
| Costs and free limits | Partly (Colab hours are an assumption until the first T4 run; Hugging Face 100 GB private limit noted) |
| Who owns which account | Missing |
| Licence | Missing (not chosen) |
| CODEOWNERS | Present |

Readiness: **close.** Three missing items that matter most: (1) a README; (2) an owner decision on the D1 budget
multiplier (E1 cannot start without it); (3) the first T4 run, so the hour and memory estimates stop being guesses.

### 15.9 Summary table

| Product | Score | Biggest gap |
| --- | --- | --- |
| Wasl | Close | Account owner table, single decisions list, licence notice |
| Sadim, SShield | Close to hand over; beta draft built, one owner step from release (2026-12-12) | Publish the draft; Windows signing |
| Nour | Close | No README, no licence |
| Website | Ready | CODEOWNERS, account owner |
| TWLM v2 | Close (code), far (model) | Licence, Kaggle versus Colab |
| TWLM Playground | Ready | No model to load, key holders unknown |
| Zaki (three repositories) | Far | No pipeline code, Zaki-Chat has no map |
| CGS and Sidra | Close | README, six owner decisions |
| D-MoE | Close | README, D1 decision |

**One day of fixes the founder can hand to [code]smith** (no engineer needed): add a README to Nour, CGS and D-MoE; add a
proprietary notice to Wasl; add an `OWNERS.md` template listing each account by name (values never) for the founder to
fill; add CODEOWNERS and CONTRIBUTING where missing. This is low risk and gives every product the same day-one set.

### 15.10 Recommendation: the money lane

**Wasl is the money lane.** It gets one small step every week, from this study (the week plan in section 13). Why:

- It is the only product live with accounts and a real way to learn who pays.
- The student exam window (2 to 21 January 2027) is the one dated chance this quarter.
- Stage A's proof (letters of intent, the waitlist, usage) uses Wasl and Nour as the demo. No company is needed to
  collect it.
- Nour is already Wasl's search backend, so the small Nour work (the watcher, the judges, a README) is part of the
  same lane.
- Sadim has the longest time to money (Brave took about 3 years to first ad revenue), but its dev release costs only
  two owner steps and feeds gate A6, so it runs beside the lane, not in it.
- The research products (TWLM, Zaki, CGS, D-MoE) earn nothing in a year and need compute that is not funded.

Every other product stays in foundation mode: keep the docs current, add the missing day-one files (15.9), no new
features. Review the lane on the first day of each month against the gates in section 9.2.

### 15.11 Each product: status, the two best ways to earn, and the website (2026-12-12)

The plan's Stage A rule stands: before registration Saqr Tech takes no money, so every way below starts in Stage B.
"Company" says whether the way needs a registered company in practice (a contract, a merchant account or a payout to
the company). "No" means the provider accepts a project without one; the Stage A rule still keeps it off until the
owner decides. Ranked best first by how soon and how surely it pays. Sources: section 18, rows dated 2026-12-12.

| Product | Status, 2026-12-12 | Best way to earn | Second way | Company |
| --- | --- | --- | --- | --- |
| Wasl | Live beta | Plus at EGP 199 a month (already built, off), under ChatGPT Go's E£220 in Egypt | Arabic assistants and API access for small businesses, WhatsApp later | Yes, both (Paymob merchant account, contracts) |
| Sadim | Beta build, draft not published | A revenue deal for the default search engine (how small browsers live; it can fall away, as Bing's end of third-party contracts showed) | Donations through a fiscal host (Open Source Collective) | Yes, then No |
| SShield | Live (lists daily, crawler running) | Part of Sadim's deal: block ads except on the search partner's own result pages | A paid list or licence for other browsers and networks, later | Yes, both. A filtering program from the largest ad-filter company works with Chromium only, so it does not fit Sadim |
| Nour | Live, early | An Arabic search API at per-1,000 prices (other engines charge about $2 to $5 per 1,000) | Ads on its result pages from a search ad partner (apply; ads only beside results) | Yes, both |
| TWLM Playground | Dev pre-releases | Sponsors and donations | A Teams or Enterprise tier (single sign-on, model control) once teams use it | No, then Yes |
| TWLM v2 | Code only, not trained | Open weights under a licence that is free below a revenue line and paid above it | Fine-tuning small tool-calling models for businesses | No for the licence, Yes for paid licences and services |
| Saqr Icons | Live, 2,055 icons | Sponsor tiers (expect about EUR 2,500 a year, the size of the best-known open icon set) | A paid Pro pack | No, then Yes |
| Zaki | Plan only | Open weights later, same licence idea as TWLM | Grants and credits in the company's name | Mixed |
| Sidra and CGS, D-MoE | Research | Papers and reports; free TPUs through TPU Research Cloud now (no company) | Cloud credits: a start tier after identity checks, larger tiers and accelerator programmes after registration | No, then Yes. Sidra and CGS weights are never released |

What this changes in the plan: nothing in the order. Wasl stays the money lane (15.10). Sadim, SShield and Nour now
have a concrete Stage B path (the search deal and Nour's API), and both depend on Nour's quality and on Sadim having
users, so gates A5 and A6 (section 9.2) are the ones to watch. No search ad partner publishes a minimum traffic or a
revenue split (UNVERIFIED either way); ask when the company exists.

**Ready for the website?** The website (saqrcorp.github.io `main` at `24a5c61`) lists one product, Wasl, and two
research programmes, CGS (where Sidra is named) and TinyWorkLM. TWLM Playground and Zaki Alpha were removed on
2026-12-09. Its tone rule shows only what a visitor can use or read: no plans, roadmap, version labels or status badges.

| Product | On the website | Ready | What it needs first |
| --- | --- | --- | --- |
| Wasl | Yes, under Products, with a link | Yes | Nothing; keep the link current |
| CGS (Sidra) | Yes, under Research | Yes, as research | Keep it research only; no weights, no release |
| TinyWorkLM | Yes, under Research | Yes, as research | Say nothing is trained yet |
| Nour | No | Yes: live demo at search.nourengine.workers.dev | Draft page in website pull request #25; the founder's go |
| Saqr Icons | No | Yes: live, public, CC BY 4.0 | Draft page in website pull request #25; the founder's go |
| Sadim with SShield | No | After the beta draft is published | A page whose download link points at the published beta, and the founder's go |
| TWLM Playground | No (removed 2026-12-09) | Not shown | Nothing unless the founder brings it back |
| Zaki Alpha | No (removed 2026-12-09) | Not shown | Zaki is a plan with no pipeline code |

Website pull request #25 (SaqrCorp/saqrcorp.github.io) adds the Nour and Saqr Icons pages as a draft. Merging publishes
them, so the founder decides.

### 15.12 Users and visits, the 7 days to 2026-12-12

Read from Cloudflare's analytics for the `kimo` account (Workers invocations and static asset requests, aggregate
only) and Wasl's D1 database, 2026-12-12. These are requests, not people: one page view loads several files, and the
counts include the owner's own testing and Cloudflare's scheduled runs.

| Product | What was counted | 7 days |
| --- | --- | --- |
| Wasl | Accounts (owner's included) | 8, 7 of them new, 7 active |
| Wasl | Messages / chats / guest sessions / waitlist | 360 / 52 in total / 1 / 0 |
| Wasl | Worker requests (with its 1 and 5 minute scheduled runs) | 54,842 |
| Wasl | Static file requests (wasl.sqr) | 18,470 |
| Website | Static file requests (saqrtech.sqr; peaks on 12-09 and 12-10 from testing) | 3,444, plus 896 on preview hosts |
| Sadim | Static file requests (sadimbrowser.sqr) | 404 |
| SShield | List server file requests (sadim-shield.sqr) / crawler Worker requests | 269 / 13 |
| Nour | Redirect host (nour.sqr) / its files (assets.nour) | 280 / 254 |
| Saqr Icons | Static file requests (icons.sqr) | 110 |

Nour's search engine runs on its own Cloudflare account, which this session cannot read, so its searches are not
counted here (gate A5 still needs its watcher). Its health on 2026-12-12: 200,000 articles, 37 feeds, ok.

Fixed while reading: the old `nour` redirect Worker kept a Cron Trigger with no scheduled handler and threw about 120
errors a day. The trigger was removed on 2026-12-12, which also frees one of the account's five triggers.

**How to count real visits at $0.** Cloudflare Web Analytics is free and keeps no cookies. Its script on the website,
Sadim's site and the icons site would count page views and visitors. It is a new third party on each page, so the
privacy pages and the content security policies must say so first; prepare it in a pull request and turn it on only
with the founder's go. Wasl already counts its own users (`/admin/growth`, Analytics Engine), and Nour needs the
watcher on its own account.

## 16. Open questions for a lawyer and an accountant

These are for the end of Stage A (gate A9). Their answers decide the registration steps in section 10.

Lawyer:

1. Is each founder of full legal capacity (majority at 21, or 18 with court permission)?
2. Is there a minimum capital for an LLC in software and online services? GAFI's translation of the law sets none
   (Article 116); one firm still says EGP 50,000.
3. The partners' terms: control, vesting, a partner who leaves, and the risk of a partner who holds shares only on
   paper.
4. Before registration: is an unpaid pilot that ends with a letter of intent a sale? Does a letter of intent bind
   anyone?
5. When should the LLC become a joint stock company, and can it convert?
6. Is Wasl a "service provider" under Cybercrime Law 175/2018 (180-day logs)?
7. PDPL 151/2020: controller licence, cross-border transfer licence for prompts sent abroad, guardian consent under
   15. Is the compliance period over?
8. Wasl's terms, privacy policy and acceptable use (before `legal` is switched on); Nour's snippet storage and feed
   list (a Nour launch criterion); Sadim's bundling of GPL-3.0 and CC BY-SA lists beside MPL-2.0 code.

Accountant:

1. The cheapest compliant first year for an LLC: auditor, books, e-invoicing.
2. Law 6/2025 turnover regime: can an LLC choose it in its first year, and is there a five-year rule?
3. Stamp duty on capital: one firm lists 0.9%, while Law 159/1981 exempts articles of incorporation. Which applies?
4. VAT registration at EGP 500,000 of sales, and export VAT at 0%: what evidence is needed?
5. Temporary tax card for 8 months and e-invoicing.
6. Social insurance for partners who manage the company (Law 148/2019).
7. Tax on sponsorship, grants and foreign-currency receipts to the company; Article 70 withholding; foreign exchange
   rules.

## 17. Gaps in this study

- Zaki-Chat and Actopoth were checked by file list and the plan only.
- The private `SadimBrowser-internal` repository was not available to the 2026-12-11 revision; Sadim facts in sections
  3 and 8 come from the public repository. Section 15.2's table was made on the internal one.
- Nour's own Cloudflare account was not reachable from this session, so its live usage is unknown (gate A5).
- Wasl's counts include admin accounts; `/admin/growth` is the measure the gates use.
- Many figures are SNIPPET. Re-check anything before it goes into an application, a contract or a public page.
- The LLC minimum capital and the stamp duty on capital conflict between sources (section 10).
- Paymob's documents for a company account are still to be confirmed with Paymob (`docs/LAUNCH_PAYMENTS.md`).
- The gate numbers in section 9.2 are proposals; nothing here measured what number predicts a business that earns.

## 18. Sources

Date read for every row: 2026-12-11 unless the row says otherwise.

| Topic | Source | Label |
| --- | --- | --- |
| Egypt digital 2026 | https://datareportal.com/reports/digital-2026-egypt | VERIFIED |
| Mobile subscriptions Q1 2026 | https://cairoscene.com | SNIPPET |
| Arabic web share | https://w3techs.com/technologies/details/cl-ar- | VERIFIED |
| Arabic web data share | https://arxiv.org/abs/2603.16397 | SNIPPET |
| Browser, OS and search share, Egypt | https://gs.statcounter.com | VERIFIED |
| IDSC AI survey | https://middleeastainews.com/p/idsc-poll-94-of-egyptian-ai-users | SNIPPET |
| Microsoft AI diffusion | https://technotime.net/14080 | SNIPPET |
| Egypt AI prices (read 2026-12-10) | https://aipriceatlas.com/en/regions/eg | SNIPPET |
| Google AI Plus for students | https://egyptianstreets.com/2026/10/14/ | SNIPPET |
| BelMasry pilot | https://aic.gov.eg/news/44/ | SNIPPET |
| Gulf Arabic AI labs | https://restofworld.org/2026/gulf-labs-arabic-ai-chatbots/ | SNIPPET |
| ChatGPT RTL bugs | https://community.openai.com (topics 1377816, 1412192, 1412051) | VERIFIED |
| Atlas sunset | https://techcrunch.com (2026-07-09) | SNIPPET |
| Pew on AI summaries | https://pewresearch.org (2025-07-22) | SNIPPET |
| Brave users | https://piunikaweb.com (2026-12-05) | SNIPPET |
| Brave revenue | https://sacra.com/c/brave/ | SNIPPET |
| Vivaldi model | https://vivaldi.com/blog/vivaldi-business-model/ | SNIPPET |
| Orion | https://blog.kagi.com/orion | SNIPPET |
| Kagi stats | https://kagi.com/stats | VERIFIED |
| Neeva shutdown | https://techcrunch.com/2023/05/21 | SNIPPET |
| Mojeek API | https://mojeek.com/services/search/web-search-api/ | SNIPPET |
| Commercial Code 17/1999 | https://wipo.int/wipolex/en/text/492371 | SNIPPET |
| Law 6/2025 | https://eta.gov.eg/ar/news (2025-08-13) and https://ey.com/en_gl/technical/tax-alerts/egypt-introduces-tax-incentives-and-benefits-for-small-enterprises | SNIPPET |
| Companies Law 159/1981 as amended, GAFI's English translation (Articles 4, 8, 32, 116, 128; fees) | https://gafiadmin.gafi.gov.eg/style-library/ExtractedVirtualLibraries/4084/7866324e43054ac6af847bd23fb4a2f7/CompaniesLaw159_EN/CompaniesLaw159_EN.pdf | VERIFIED |
| GAFI electronic incorporation (LLCs online since September 2023, one card payment) | https://gafi.gov.eg/en/contenttemplate/ca1b9d8b-76d1-46dc-a677-eb4ba5ccaae3 | VERIFIED |
| GAFI incorporation services (non-confusion certificate) | https://www.gafi.gov.eg/English/eServices/Pages/DepartmentService.aspx?DSID=7 | SNIPPET |
| Company forms, minimum capital, founders' capacity, GAFI timing | https://www.legal500.com/guides/chapter/egypt-investing-in/ | VERIFIED |
| Formation steps, government fee estimates, bank account timing | https://ig-bs.com/how-to-register-company-egypt/ | VERIFIED (a firm's estimate) |
| Formation and upkeep cost estimates | https://lawyer-secretary.com/en/company-cost-egypt | VERIFIED (a firm's estimate) |
| LLC overview | https://eskander-gerges.com/en/how-to-register-a-company-in-egypt/ | SNIPPET |
| Startup Charter | https://mped.gov.eg/singlenews?id=6966 | SNIPPET |
| Startup label | https://startup.gov.eg/startupid-eng | SNIPPET |
| NLnet | https://nlnet.nl/propose/ | VERIFIED |
| OTF Internet Freedom Fund | https://opentech.fund/funds/internet-freedom-fund/ | SNIPPET |
| Egypt youth programme | https://waya.media | SNIPPET |
| SignPath Foundation conditions | https://signpath.org/terms | VERIFIED |
| Student campus case | https://businessinsider.com (2025-02) | SNIPPET |
| Brave growth case | https://zdnet.com | SNIPPET |
| Sadim: release gate, keys, SShield, crawler, build minutes, website | SaqrCorp/SadimBrowser `main` at `ca8891b`: `docs/SECURITY.md`, `docs/RELEASING.md`, `docs/RELEASING-UPDATES.md`, `docs/SHIELD.md`, `docs/SHIELD-DETECTION.md`, `docs/DEPLOYMENT.md`, `docs/ENGINEERING.md`, `README.md`, `settings/prefs.js`, `shield/crawler-worker/README.md` | VERIFIED |
| Nour: status, limits, evaluation, feeds, business plan | SaqrCorp/NourSearch `origin/main` at `c840d0b`: `AGENTS.md`, `docs/ROADMAP.md`, `docs/BUSINESS.md`, `docs/AUDIT-2026-12.md`, `docs/RESEARCH.md`, `eval/README.md`, `eval/results/2026-12-11-world-notes.md` | VERIFIED |
| Wasl, website, TWLM, Zaki, CGS, D-MoE repository files | SaqrCorp repositories at their `main` on 2026-12-11 | VERIFIED |
| Wasl counts (accounts, chats, 7-day actives and messages, waitlist) | Wasl's D1 database `wasl`, aggregate read-only query, 2026-12-11 | VERIFIED |
| Small browsers and search deals (read 2026-12-12) | https://www.waterfox.com/blog/15-years-of-forking/, https://www.waterfox.com/releases/6.6.13/, https://www.waterfox.com/blog/waterfox-partners-qwant/ | VERIFIED |
| Search ad partner terms (read 2026-12-12) | https://developer.yahoo.com/ypa/docs/faq/ | VERIFIED |
| Bing Search API retirement (read 2026-12-12) | https://learn.microsoft.com/en-us/lifecycle/announcements/bing-search-api-retirement | SNIPPET |
| Browser donations and incorporation (read 2026-12-12) | https://blog.floorp.app/en/notice/260913-operational-transparency/ | VERIFIED |
| Ad filtering for browsers, Chromium only (read 2026-12-12) | https://developers.eyeo.com/features | VERIFIED |
| Search API prices (read 2026-12-12) | https://api-dashboard.search.brave.com/documentation/pricing, https://www.mojeek.com/services/search/web-search-api/ | VERIFIED |
| AI chat prices in Egypt (read 2026-12-12) | https://www.zemith.com/en/learn/chatgpt-price-egypt | VERIFIED (third-party page) |
| Local-model desktop apps (read 2026-12-12) | https://lmstudio.ai/blog/free-for-work, https://msty.ai/pricing/ | VERIFIED |
| Small-model licences (read 2026-12-12) | https://www.liquid.ai/pricing | VERIFIED |
| Compute grants and credits (read 2026-12-12) | https://sites.research.google/trc/faq/, https://www.nvidia.com/en-us/startups/, https://learn.microsoft.com/en-us/startups/microsoft-for-startups/application, https://aws.amazon.com/startups/credits/, https://cloud.google.com/startup/benefits | VERIFIED |
| Icon set funding (read 2026-12-12) | https://opencollective.com/lucide-icons, https://opencollective.com/phosphoricons, https://fontawesome.com/plans | VERIFIED |
| Users and visits (read 2026-12-12) | Cloudflare GraphQL Analytics (`workersInvocationsAdaptive`, `workersAssetsRequestsAdaptiveGroups`) and Wasl's D1, aggregate read-only | VERIFIED |
| Live endpoints | https://wasl.sqr.workers.dev/api/info, https://search.nourengine.workers.dev/api/v1/health, https://saqrtech.sqr.workers.dev, https://sadimbrowser.sqr.workers.dev/en/ (200), `/download/` (404), https://sadim-shield.sqr.workers.dev/manifest.json (error 1042) | VERIFIED |
