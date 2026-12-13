# How each product's competitors grew

**Status:** research, v0.1, 2026-12-13. Nothing in this file is decided. It feeds a later synthesis with the other files in `brand/marketing/`.
**Scope:** for each Saqr Tech product, how its main competitors got their first users, which channel worked, the launch moments, the referral and distribution mechanics, the defaults and partnerships, the numbers over time, growth in MENA (planned or not), and what failed. Then MENA-born companies that grew region-wide, and the patterns a company with a $0 marketing budget can and cannot use.
**Products covered:** Wasl (AI assistant), Nour (search engine), Sadim (Firefox-based browser, public beta 153.9.0.1b1), SShield (open-source blocker with signed lists), Saqr Icons (2,055 CC BY 4.0 outline icons).
**Audience assumption:** MENA-wide and international, not Egypt only (owner, 2026-12-13). `GROWTH_PLAN.md` §10.1 still names Egyptian students and early-career professionals as Wasl's first audience; this file does not change that decision.
**Internal only.** It names other companies freely. Public copy still follows `SAQR_TECH.md` §6 and `SAQR_AGENT_INSTRUCTIONS.md` §1.5 (in SaqrCorp/Wasl): no competitor names, no first or national claims, no claim without a shipped artifact.

## How to read this file

- **Method.** Eight research tracks ran in parallel on 2026-12-13, one per topic (sections 1 to 8). Every cited page was opened that day; a page that did not load is either replaced by one that did or the claim is marked UNVERIFIED. Several numbers were re-checked by hand after the tracks finished (the lucide-react npm count, the Zen repository's stars and creation date, uBlock Origin's Firefox daily users, Kagi's stats page, the Anghami 20-F link): all matched.
- **Citations.** Inline, as `(source: URL, read 2026-12-13)`.
- **Labels.** **verified** = primary source (company blog or press release, SEC filing or prospectus, court record, founder's own post or talk, official docs or stats page, store listing or public API, paper with DOI or arXiv). **reported** = secondary source (news, Wikipedia, analysts such as Similarweb, Sensor Tower, Appfigures). **UNVERIFIED** = not confirmed by a page opened on 2026-12-13.
- **Facts and analysis are separate.** Each competitor has a **What happened** block (facts, labelled) and an **Analysis** block. Every analysis line starts with "Analysis:" or "(analysis)" and is interpretation, not fact. Sections 9 to 11 are analysis built on sections 1 to 8.
- **Numbers.** Each carries its date and unit. StatCounter measures page views on sites with its tracker, Similarweb estimates traffic, and store counters are live, unaudited figures: read them as indicators.
- **Dates in the future of the cited events** (for example Anthropic's S-1 amendment of November 2026, StatCounter for November 2026) are what the pages showed on 2026-12-13.

## Contents

0. The twelve findings that matter most for Saqr Tech
1. Wasl: global AI assistants (ChatGPT, Claude, Gemini, Perplexity, Meta AI)
2. Wasl: challengers and MENA AI (DeepSeek, Le Chat, Jais, Humain, Falcon), and Arabic usage data
3. Nour: search engines (Google, DuckDuckGo, Brave Search, Kagi, Ecosia, Qwant, Startpage, Yandex, Naver, Seznam, Arabic engines)
4. Sadim: browsers (Firefox, Chrome, Opera, Brave, Arc, Vivaldi, Zen, Edge, UC, Samsung Internet, Firefox forks)
5. SShield: blockers and filters (uBlock Origin, Adblock Plus, AdBlock, AdGuard, Pi-hole, NextDNS, CrowdSec, Cloudflare, family filters, MENA)
6. Saqr Icons: icon sets (Feather, Lucide, Font Awesome, Heroicons, Phosphor, Material, Tabler, Remix, Iconoir, Bootstrap Icons, Iconify, MENA)
7. MENA-born consumer products (Careem, Anghami, Talabat, Noon, Souq, Fawry)
8. MENA startups and messaging platforms (Instabug, Swvl, Tabby, Tamara, Snapchat, Telegram, WhatsApp, Salla, Foodics), with DataReportal reach
9. Patterns across all groups (analysis)
10. Mechanics a $0 company can use (analysis)
11. Mechanics a $0 company cannot use (analysis)
12. Corrections to the brief, conflicts and gaps

---

## 0. The twelve findings that matter most for Saqr Tech

Each line is a fact with its label and source, then the analysis in brackets. Details and the rest of the evidence are in the sections named.

1. **Defaults hold share, not quality.** Google paid distribution partners $26.3 billion in 2021, about $20 billion of it to Apple in 2022, and over 65% of searches on Apple devices go through the Safari default (verified, US v. Google opinion, https://storage.courtlistener.com/recap/gov.uscourts.dcd.223205/gov.uscourts.dcd.223205.1033.0.pdf, read 2026-12-13). [Analysis: Saqr Tech cannot buy a default. The free equivalent is its own family: Nour inside Wasl and Sadim, SShield inside Sadim. §3, §4.]
2. **Being the default inside someone else's toolkit beat every launch.** shadcn/ui picks Lucide by default; lucide-react went from 108,840 weekly npm downloads (June 2023) to 151,349,796 (week to 2026-12-12), while Feather's 844-point Hacker News launch in 2017 did not stop it stalling (verified, https://raw.githubusercontent.com/shadcn-ui/ui/main/packages/shadcn/src/commands/init.ts and https://api.npmjs.org/downloads/point/last-week/lucide-react, read 2026-12-13). [Analysis: Saqr Icons uses Lucide's names, so a drop-in package and listings in Iconify and react-icons are its reachable defaults. §6.]
3. **Arabic speakers move fast to a free, capable assistant, and state branding did not win them.** In January 2025 Algeria, then Egypt, were DeepSeek's top Google Play download sources, ahead of the US (reported, https://appfigures.com/resources/insights/20250124?f=2, read 2026-12-13); Humain Chat shows 100K+ Play installs and Jais Chat 5K+ (verified, https://play.google.com/store/apps/details?id=ai.humain.chat&hl=en, read 2026-12-13). [Analysis: free, no card, and a reason to switch matter more than a regional label. §2.]
4. **Arabic support is table stakes, and ChatGPT already owns the habit.** Bard handled 16+ Arabic dialects, right-to-left layout and mixed-language input in July 2023 (verified, https://blog.google/intl/en-mena/product-updates/explore-get-answers/bard-arabic-launch/, read 2026-12-13); in November 2026 chatgpt.com is a top-7 website in the UAE (3), Morocco (4), Egypt (5) and Saudi Arabia (7) (reported, https://www.similarweb.com/top-websites/egypt/, read 2026-12-13). [Analysis: Wasl's claim has to be narrow and shown with dated examples, not "supports Arabic". §1, §2.]
5. **The room to grow is in Egypt and North Africa, not the Gulf.** Share of working-age people using AI in Q2 2026: UAE 73.3%, Saudi Arabia 31.4%, Egypt 15.5%, Algeria 13.8%, Morocco 12.0% (verified, https://www.microsoft.com/en-us/research/wp-content/uploads/2026/09/Microsoft-AI-Diffusion-Report-2026-Q2.pdf, read 2026-12-13). [Analysis: the Gulf is saturated and served by state deals; lower-income Arabic markets need a free path. §2.]
6. **Platform rules can erase reach overnight.** WhatsApp barred general-purpose AI assistants other than Meta AI from 15 January 2026, ending ChatGPT's and Perplexity's WhatsApp bots (reported, https://techcrunch.com/2025/10/18/whatssapp-changes-its-terms-to-bar-general-purpose-chatbots-from-its-platform/, read 2026-12-13); uBlock Origin had 36,000,000 Chrome users in June 2024 and has no Chrome listing after Manifest V2 removal on 31 August 2026 (verified, https://developer.chrome.com/docs/extensions/develop/migrate/mv2-deprecation-timeline, read 2026-12-13). [Analysis: own the channels (site, apps, email, RSS); SShield should be MV3-first and apply for Firefox Recommended. §1, §5.]
7. **First users came from the founders' own posts in builder communities.** DuckDuckGo launched to Hacker News and Reddit, tested a $20 Reddit ad and ran one $7,000 billboard built for press, reaching about 160,000 queries a day in January 2011 (reported, https://www.wired.com/2011/01/duckduckgo-google-privacy/, read 2026-12-13); Instabug's founders posted Show HN in 2013 and again in 2016 and answered comments themselves (verified, https://hn.algolia.com/api/v1/items/11016438, read 2026-12-13). [Analysis: the most direct $0 channel for Saqr Icons, SShield, Sadim and Nour. §3, §8.]
8. **Regional tech-press launch offers worked at almost no cost.** Careem gave Wamda readers AED 30 of credit in 2013 (reported, https://www.wamda.com/2013/02/careem-the-uber-of-the-middle-east-launches-mobile-app, read 2026-12-13); Anghami launched invite-only with the code "wamdalovesanghami" for the first 100 readers and gave extra free listening for shared playlists (reported, https://www.wamda.com/2012/11/lebanons-anghami-launches-the-first-music-streaming-platform-for-the-middle-east-promocode-included, read 2026-12-13). [Analysis: copyable with free allowance instead of cash. §7.]
9. **Shareable output is the cheapest growth an assistant gets.** Sam Altman posted "we added one million users in the last hour" after the image launch on 31 March 2025 (verified, https://api.fxtwitter.com/sama/status/1906771292390666325, read 2026-12-13); Perplexity's first users searched their own social handles and shared the answers in Discord (reported, https://economictimes.indiatimes.com/world/business/perplexitys-ai-got-some-answers-wrong-but-it-helped-aravind-srinivas-find-his-first-users/articleshow/135328781.cms, read 2026-12-13). [Analysis: Wasl and Nour need one Arabic output people want to post, built on real, checked answers. §1.]
10. **A browser fork grew at $0 by being the obvious home for users another product left, in public on GitHub.** Zen, a Firefox fork whose founder writes "I don't have a marketing team", led GitHub's Octoverse 2025 list of fastest-growing projects by contributors (verified, https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/, read 2026-12-13), and The Verge called it "the Arc replacement" on 25 October 2026 (reported, https://www.theverge.com/tech/1018275/zen-browser-arc-replacement, read 2026-12-13). [Analysis: Sadim needs a named gap and an audience to welcome; this works only if the source is public. §4.]
11. **For blockers, defaults and trust decide, and MENA demand is large with no Arabic-first leader.** Only 6% of ad-filtering users switch off Acceptable Ads; in 2025, 30% of users in Egypt, 28% in Saudi Arabia and 24% in the UAE blocked ads (verified, https://eyeo.com/wp-content/uploads/2026/05/eyeo_2026-ad-blocking-report.pdf, read 2026-12-13); Kahf Guard, a faith-based filter, has 1M+ Google Play downloads (verified, https://play.google.com/store/apps/details?id=com.kahf.dns&hl=en_US, read 2026-12-13). [Analysis: signed lists that are never sold, plus a family mode, fit a $0 founder. §5.]
12. **A local fix wins only while the problem lasts.** Opera held 66.81% of Egypt's mobile browsing in April 2011 on data compression and has 0.47% in November 2026 (verified, https://gs.statcounter.com/browser-market-share/mobile/egypt, read 2026-12-13); the Arabic search engines that matched Google only on language (Ayna, Onkosh, Araby, Yamli) closed, were sold or stalled, while Naver kept 36.39% of Korea by owning Korean content Google could not reach (reported, https://www.asianometry.com/p/how-naver-beat-google-search-in-south, read 2026-12-13). [Analysis: each product needs a lasting local reason, ideally content or quality nobody else has. §3, §4.]

---

## 1. Wasl: global AI assistants

Scope: ChatGPT, Claude, Google Gemini (formerly Bard), Perplexity, plus Meta AI, added because its distribution through WhatsApp and Instagram matters most in MENA. Every source below was opened on 2026-12-13. Labels: **verified** (primary source), **reported** (secondary source), **UNVERIFIED** (no source found or source does not support the claim). Microsoft Copilot and Grok were left out: the only user numbers found for them were on statistics aggregator sites, not primary sources.

### ChatGPT (OpenAI)

**What happened**

- **First users and launch.** **verified**: OpenAI released ChatGPT on 30 November 2022 as a free "research preview" and asked users to report bad outputs through the interface, with a feedback contest paying up to $500 in API credits (source: https://openai.com/index/chatgpt/, read 2026-12-13). **verified**: Sam Altman posted on 5 December 2022: "ChatGPT launched on wednesday. today it crossed 1 million users!" (source: https://api.fxtwitter.com/sama/status/1599668808285028353, read 2026-12-13).
- **Fastest to 100 million.** **reported**: a UBS note, using Similarweb data, estimated 100 million monthly active users in January 2023, about two months after launch, and about 13 million daily unique visitors that month; UBS put TikTok at 9 months and Instagram at about 2.5 years to the same mark. The same day OpenAI announced ChatGPT Plus at $20 per month, partly because demand was turning users away at peak times (source: https://arstechnica.com/information-technology/2023/02/chatgpt-sets-record-for-fastest-growing-user-base-in-history-report-says/, read 2026-12-13).
- **Numbers over time (weekly active users, consumer plans).** **verified**: more than 100 million logged-in weekly users after one year, almost 350 million after two years, more than 700 million by end of July 2025 (about 10% of the world's adult population), sending 18 billion messages a week (source: https://cdn.openai.com/pdf/a253471f-8260-40c6-a2cc-aa93fe9f142e/economic-research-chatgpt-usage-paper.pdf, read 2026-12-13). **reported**: 800 million weekly users, said by Altman at DevDay on 6 October 2025 (source: https://techcrunch.com/2025/10/06/sam-altman-says-chatgpt-has-hit-800m-weekly-active-users/, read 2026-12-13); 900 million weekly users and 50 million paying subscribers on 27 February 2026 (source: https://techcrunch.com/2026/02/27/chatgpt-reaches-900m-weekly-active-users/, read 2026-12-13); 1 billion in July 2026 and 1.2 billion on 29 September 2026 (source: https://www.theverge.com/ai-artificial-intelligence/1002265/chatgpt-now-has-1-2-billion-weekly-users-openai-says, read 2026-12-13).
- **Revenue.** **verified**: annualized revenue run rate of $2 billion in 2023, $6 billion in 2024 and more than $20 billion in 2025, per OpenAI's CFO (source: https://openai.com/index/a-business-that-scales-with-the-value-of-intelligence/, read 2026-12-13).
- **Launch moments.** **verified**: after the image generation launch, Altman posted on 31 March 2025: "we added one million users in the last hour" (source: https://api.fxtwitter.com/sama/status/1906771292390666325, read 2026-12-13).
- **What people use it for.** **verified**: in the NBER working paper (No. 34255, 15 September 2025), 49% of messages are "Asking", 40% "Doing", 11% "Expressing"; about 70% of consumer use is non-work; nearly half of adult messages come from users under 26; by May 2025 adoption growth in the lowest-income countries was over 4 times that of the highest-income countries (source: https://openai.com/index/how-people-are-using-chatgpt/, read 2026-12-13).
- **Pricing as distribution.** **reported**: ChatGPT Go launched in India on 19 August 2025 at ₹399 per month (about $4.60), with UPI payment; Appfigures counted over 29 million Indian downloads in 90 days but only $3.6 million in revenue from India; Altman called India OpenAI's second biggest market (source: https://techcrunch.com/2025/08/18/openai-launches-a-sub-5-chatgpt-plan-in-india/, read 2026-12-13). **verified**: Go then reached 170 more countries and went global on 16 January 2026 at $8 per month in the US, with local prices elsewhere, and OpenAI announced ad tests in the free and Go tiers (source: https://openai.com/index/introducing-chatgpt-go/, read 2026-12-13).
- **Students.** **reported**: ChatGPT Plus was made free for college students in the US and Canada until end of May 2025, described by OpenAI as "an experimental consumer program", shortly after Anthropic's Claude for Education (source: https://www.engadget.com/ai/openais-20-chatgpt-plus-is-now-free-for-college-students-until-the-end-of-may-120037778.html, read 2026-12-13).
- **MENA.** **verified**: Stargate UAE (22 May 2025) is the first OpenAI for Countries partnership: a 1 GW cluster in Abu Dhabi with 200 MW expected live in 2026, and "the UAE will become the first country in the world to enable ChatGPT nationwide" (source: https://openai.com/index/introducing-stargate-uae/, read 2026-12-13). **UNVERIFIED**: the widely shared claim that every UAE resident gets ChatGPT Plus free. Khaleej Times found that reports cited no direct source and that OpenAI's statement does not say this (source: https://www.khaleejtimes.com/business/tech/free-chatgpt-plus-for-all-uae-residents-what-you-need-to-know, read 2026-12-13). **reported**: OpenAI's MENA policy lead said on 4 November 2026 that nearly 80% of UAE residents aged 18 to 34 use ChatGPT weekly (source: https://gulfnews.com/uae/abu-dhabi/80-of-young-adults-use-chatgpt-weekly-openai-executive-says-1.500734485, read 2026-12-13). **reported**: on 18 November 2026 OpenAI appointed Aleph to sell ChatGPT ads in Saudi Arabia, the UAE and 8 other Middle East and Africa markets (source: https://www.arabnews.com/media/openai-taps-aleph-to-sell-chatgpt-ads-in-saudi-arabia-uae-other-markets-3012764, read 2026-12-13).
- **What failed or hit limits.** **verified**: OpenAI's own launch post warned that ChatGPT "sometimes writes plausible-sounding but incorrect or nonsensical answers" (source: https://openai.com/index/chatgpt/, read 2026-12-13). **reported**: ChatGPT's WhatsApp bot (launched December 2024) stopped working on 15 January 2026 when Meta barred general-purpose assistants from the WhatsApp Business API (source: https://techcrunch.com/2025/10/18/whatssapp-changes-its-terms-to-bar-general-purpose-chatbots-from-its-platform/, read 2026-12-13).

**Analysis** (interpretation, not fact)

- Analysis: the launch channel was the product itself: free, no waitlist, and outputs people wanted to screenshot. A $0 company can copy this part: a free tier with no sign-up wall for the first answer, and answers that look good when shared.
- Analysis: ChatGPT's two biggest spikes (December 2022, March 2025) came from capability people could show to friends, not from ads. Wasl's equivalent would be one Arabic-specific "show-off" ability, demonstrated in short clips.
- Analysis: OpenAI had to build a cheap local tier because India gave it users without revenue. Wasl's planned EGP 199 Plus price is the same logic; the lesson is to price in local currency and local payment methods from day one.
- Analysis: OpenAI's MENA growth rests on government deals and data centres a one-founder company cannot replicate. Wasl cannot compete on "available nationwide"; it can compete on Arabic quality and trust.

### Claude (Anthropic)

**What happened**

- **First users and launch.** **verified**: Claude launched in March 2023 (source: https://www.anthropic.com/news/anthropic-raises-series-f-at-usd183b-post-money-valuation, read 2026-12-13). **verified**: the consumer site claude.ai opened as a public beta on 11 July 2023 with Claude 2, only in the US and UK, eight months after ChatGPT; Anthropic was already serving "thousands of businesses" through the API, naming Jasper and Sourcegraph (source: https://www.anthropic.com/news/claude-2, read 2026-12-13).
- **Channel that worked: API, developers and cloud marketplaces.** **verified**: run-rate revenue grew from about $1 billion at the start of 2025 to over $5 billion in August 2025; 300,000+ business customers; Claude Code passed $500 million run-rate after its May 2025 launch (source: https://www.anthropic.com/news/anthropic-raises-series-f-at-usd183b-post-money-valuation, read 2026-12-13).
- **Numbers over time (S-1).** **verified**: revenue of $41 million (2023), $386 million (2024), $4,585 million (2025) and $33,242 million for the nine months to 30 September 2026; $16,956 million in Q3 2026 alone. Consumption (API) revenue was 75% of the total in 2024, 83% in 2025 and 79% in the first nine months of 2026; subscription revenue (Pro, Max, Ultra and similar) was 25%, 17% and 21% (source: https://www.sec.gov/Archives/edgar/data/2130357/000162828026074338/anthropicpbc-sx1ax3.htm, read 2026-12-13). **reported**: cloud marketplaces (AWS, Google Cloud, Azure) carried about 11% of revenue in 2023, 32% in 2024, 47% in 2025 and 44% in 2026 to date; sales, marketing and partnerships expense rose to $5,529 million in the nine months, mainly fees to channel partners (source: https://theaiinsider.tech/2026/11/26/anthropics-s-1-dissected-part-3-business-performance-so-far/, read 2026-12-13).
- **Usage by country.** **verified**: the Anthropic Economic Index (15 September 2025, 1 million Claude.ai conversations from 4 to 11 August 2025) found the US at 21.6% of usage, India 7.2%, Brazil 3.7%. Per working-age person, Israel leads (index 7), then Singapore (4.57); India is 0.27. A 1% rise in GDP per capita goes with a 0.7% rise in usage per capita. Coding is 36% of all use. The report text names no Arab country (source: https://www.anthropic.com/research/anthropic-economic-index-september-2025-report, read 2026-12-13).
- **Arabic.** **verified**: Anthropic's docs list Arabic Global-MMLU scores of 96.6% to 99.6% of each model's English score (source: https://docs.claude.com/en/docs/build-with-claude/multilingual-support, read 2026-12-13).
- **What failed or lagged.** **verified**: the S-1 records a $1,500 million charge in 2025 for the Bartz copyright settlement, and states that in September 2026 Anthropic began merging Claude Cowork into Claude.ai (source: https://www.sec.gov/Archives/edgar/data/2130357/000162828026074338/anthropicpbc-sx1ax3.htm, read 2026-12-13).

**Analysis** (interpretation, not fact)

- Analysis: Claude's consumer app started late and narrow (two countries), and subscriptions stayed under a quarter of revenue. The company won through developers, not consumers. A consumer chat app is the hardest way to grow.
- Analysis: Claude's per-capita usage tracks income and tech workforces. Wealthy Gulf markets with many developers are a reachable early audience for a coding-capable bilingual assistant; low-income Arabic markets need a cheaper or free path.
- Analysis: Wasl cannot copy cloud marketplace distribution, but it can copy the developer wedge at small scale: a public API or integration that developers in MENA talk about.

### Google Gemini (from Bard)

**What happened**

- **First users.** **verified**: Google announced Bard on 6 February 2023, opening it to "trusted testers" first (source: https://blog.google/technology/ai/bard-google-ai-search-updates/, read 2026-12-13).
- **Launch moment that failed.** **reported**: in Google's own demo, Bard said the James Webb telescope took the first picture of a planet outside our solar system, which was wrong; Alphabet shares fell 7.7% on 8 February 2023, about $100 billion of market value (source: https://www.cnn.com/2023/02/08/tech/google-ai-bard-demo-error, read 2026-12-13).
- **Arabic support.** **verified**: Bard launched in English in March 2023 and, on 13 July 2023, in over 40 languages including Arabic; Google said it understood over 16 Arabic dialects including Egyptian and Saudi, answered in Modern Standard Arabic, had a right-to-left interface and handled mixed Arabic and other languages (source: https://blog.google/intl/en-mena/product-updates/explore-get-answers/bard-arabic-launch/, read 2026-12-13).
- **Second failure.** **verified**: on 23 February 2024 Google paused Gemini's image generation of people after inaccurate and offensive images; Prabhakar Raghavan wrote that the feature "missed the mark" (source: https://blog.google/products/gemini/gemini-image-generation-issue/, read 2026-12-13).
- **Numbers over time.** **verified**: the Gemini app had over 650 million monthly active users in Q3 2025 (source: https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q3-2025/, read 2026-12-13) and 950 million in Q2 2026, with daily users tripling in a year; AI Mode in Search passed 1 billion monthly users after its global expansion in October 2025 (source: https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q2-2026/, read 2026-12-13).
- **Defaults and promotions.** **verified**: the same Q2 2026 remarks report Gemini inside YouTube ("Ask YouTube", 140 million users in June 2026) (source: https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q2-2026/, read 2026-12-13). **verified**: on 19 August 2026 Google offered eligible college students worldwide one year of a Google AI plan free (source: https://blog.google/innovation-and-ai/products/gemini-app/student-offer-google-ai/, read 2026-12-13). **reported**: Google earlier gave Indian students a free year of AI Pro (source: https://techcrunch.com/2025/08/18/openai-launches-a-sub-5-chatgpt-plan-in-india/, read 2026-12-13).

**Analysis** (interpretation, not fact)

- Analysis: Google recovered from two public failures because it owns Search, YouTube and Android. Distribution forgave a weak product start. A $0 company has no such buffer: one viral wrong answer in Arabic could define Wasl.
- Analysis: Google set the Arabic bar in July 2023 (dialects, RTL, code-switching). "Supports Arabic" is not a differentiator for Wasl; specific, provable Arabic quality is.
- Analysis: free student years from Google and OpenAI raise the price of attention among students. Wasl should not try to outspend them; it can target student communities with a free tier that needs no card.

### Perplexity

**What happened**

- **First users.** **verified**: Aravind Srinivas marked the launch anniversary on 7 December 2026 as "four years ago" (source: https://api.fxtwitter.com/AravSrinivas/status/2130103906990800934, read 2026-12-13). **reported**: launch was 7 December 2022; the team began with Twitter search, early users typed in their own social handles and shared the (sometimes wrong) answers in Discord communities and forums, and usage grew fast after a conversational version with suggested follow-up questions about a week after New Year 2023 (source: https://economictimes.indiatimes.com/world/business/perplexitys-ai-got-some-answers-wrong-but-it-helped-aravind-srinivas-find-his-first-users/articleshow/135328781.cms, read 2026-12-13).
- **Numbers over time.** **reported**: 3,000 queries on its first day in 2022, 30 million a day and 780 million in May 2025, growing over 20% a month, per Srinivas (source: https://techcrunch.com/2025/06/05/perplexity-received-780-million-queries-last-month-ceo-says/, read 2026-12-13).
- **Telco and partner bundles (all verified, partner press releases).** SoftBank: from 19 June 2024, a free year of Perplexity Pro for SoftBank, Y!mobile and LINEMO customers (source: https://www.softbank.jp/en/corp/news/press/sbkk/2024/20240617_01/, read 2026-12-13). Deutsche Telekom: 12 months of Pro free through Magenta Moments since May 2024, and Perplexity inside the MeinMagenta app as "Magenta AI" from 19 November 2024 (source: https://www.telekom.com/en/media/media-information/archive/perplexity-now-in-the-meinmagenta-app-1083480, read 2026-12-13). Motorola: pre-installed on new devices from 24 April 2025 (source: https://www.perplexity.ai/hub/blog/announcing-our-global-partnership-with-motorola, read 2026-12-13). Airtel: 12 months of Pro, worth INR 17,000, free to all 360 million customers from 17 July 2025 (source: https://www.airtel.in/press-release/07-2025/airtel-partners-with-perplexity-powers-every-single-of-its-360mn-customers-with-perplexity-pro/, read 2026-12-13). PayPal and Venmo: a free 12-month Pro trial worth $200 plus early Comet browser access, 3 September 2025 (source: https://newsroom.paypal-corp.com/2025-09-03-Skip-the-Waitlist-PayPal-and-Venmo-Users-Offered-Early-Access-to-Perplexitys-New-Comet-Browser-with-Free-Perplexity-Pro-Subscription, read 2026-12-13). Samsung: Perplexity powers its own assistant and Bixby on the Galaxy S26, with OS-level access, 26 February 2026 (source: https://www.perplexity.ai/hub/blog/perplexity-apis-deliver-powerful-ai-to-the-world-s-largest-android-device-maker, read 2026-12-13).
- **What failed.** **reported**: Dow Jones and the New York Post sued Perplexity on 21 October 2024 for "massive amount of illegal copying"; the New York Times had sent a cease and desist earlier that month (source: https://www.cnbc.com/2024/10/21/murdoch-firms-dow-jones-and-new-york-post-sue-perplexity-ai.html, read 2026-12-13). **reported**: Perplexity's WhatsApp bot was also shut out on 15 January 2026 (source: https://techcrunch.com/2025/10/18/whatssapp-changes-its-terms-to-bar-general-purpose-chatbots-from-its-platform/, read 2026-12-13).

**Analysis** (interpretation, not fact)

- Analysis: Perplexity's first users cost nothing: a curiosity hook (search yourself), shareable results, and follow-up questions that kept people clicking. This is the most copyable story in this group for Wasl.
- Analysis: the bundles worked because Perplexity paid for the Pro usage it gave away. A $0 company cannot fund millions of free Pro seats, but a MENA telco, bank or university might carry a small pilot if Wasl brings the Arabic angle they lack.
- Analysis: the publisher lawsuits show the risk of answer engines built on others' content. If Wasl adds web search, it should link sources clearly and avoid reproducing articles.

### Meta AI (added: the MENA distribution leader)

**What happened**

- **reported**: Meta launched Meta AI in MENA on 2 February 2025 with Arabic support, rolling out gradually across Facebook, Instagram and WhatsApp in Saudi Arabia, the UAE, Egypt, Jordan and Iraq (source: https://www.arabnews.com/node/2588703/media, read 2026-12-13). **reported**: Meta then said Meta AI was in 42 countries and 13 languages with about 700 million users (source: https://techcrunch.com/2025/02/24/meta-ai-arrives-in-the-middle-east-and-africa-with-support-for-arabic/, read 2026-12-13).
- **reported**: Zuckerberg said Meta AI had 1 billion monthly active users across Meta's apps on 28 May 2025 (source: https://www.cnbc.com/2025/05/28/zuckerberg-meta-ai-one-billion-monthly-users.html, read 2026-12-13).
- **reported**: from 15 January 2026 WhatsApp's Business API terms bar general-purpose AI assistants, leaving Meta AI as the only assistant on WhatsApp; EU, Italian and Brazilian regulators opened antitrust probes (source: https://techcrunch.com/2025/10/18/whatssapp-changes-its-terms-to-bar-general-purpose-chatbots-from-its-platform/, read 2026-12-13).

**Analysis** (interpretation, not fact)

- Analysis: in MENA, where WhatsApp is the default messaging app, Meta reached Arabic speakers without them installing anything. Wasl cannot be a WhatsApp bot, so its links, web app and desktop app must be easy to share inside WhatsApp chats instead.

### Patterns in this group (analysis)

- Analysis: every leader grew first through a free tier, then monetized with a cheaper local plan or bundles. Free entry is the price of being tried; Wasl's free open beta fits this.
- Analysis: the cheapest growth in this group came from shareable outputs (ChatGPT screenshots, Ghibli images, Perplexity "search yourself"). Wasl's $0 plan should centre on one Arabic output people want to post.
- Analysis: big players' moats are defaults (Search, Android, WhatsApp, Galaxy, telco bundles) that a one-founder company cannot buy. Wasl should go where defaults do not reach: Arabic-first communities, educators, and developers.
- Analysis: Arabic support by large players already exists (Bard 2023, Meta AI 2025, Claude's Arabic benchmark scores). Wasl's claim must be narrow and provable, such as correct Arabic layout, dialect handling or Arabic files, with dated evidence.
- Analysis: public mistakes (Bard demo, Gemini images) cost giants money but not users. For a small brand, one viral error is far more damaging, so Wasl's launch demos must use real, checked answers.
- Analysis: platform risk is real: OpenAI and Perplexity lost WhatsApp overnight. Wasl should own its channels (site, app, email list) rather than depend on one platform.

---

## 2. Wasl: challengers and MENA AI

Research date: 2026-12-13. Labels: **verified** = primary source (company post, official docs, paper, store listing); **reported** = secondary (news, analysts, Similarweb, Appfigures, Sensor Tower); **UNVERIFIED** = not confirmed by a page opened in this session.

### DeepSeek (China)

**What happened**

- **verified**: DeepSeek released its mobile app on 15 Jan 2025: free, "no ads, no in-app purchases", login by email, Google or Apple ID, web search and Deep-Think mode (source: https://api-docs.deepseek.com/news/news250115, read 2026-12-13).
- **verified**: DeepSeek-R1 was released on 20 Jan 2025 with code and weights under the MIT license, explicit permission to distill and commercialize, six small distilled models, and API pricing of $0.55 per million input tokens (cache miss) and $2.19 per million output tokens (source: https://api-docs.deepseek.com/news/news250120, read 2026-12-13).
- **verified**: The technical report was posted to arXiv on 22 Jan 2025 (arXiv:2501.12948) and later published in Nature, volume 645, pages 633 to 638 (2025) (source: https://arxiv.org/abs/2501.12948, read 2026-12-13).
- **reported**: By about 23 Jan 2025 the app had passed 1 million downloads. On Google Play, Algeria was the top source of downloads, then Egypt, then the US; both Algeria and Egypt were also in the App Store top 10 countries. On iPhone, China gave 35% and the US 15% (about 99,000) (source: https://appfigures.com/resources/insights/20250124?f=2, read 2026-12-13).
- **reported**: DeepSeek reached No. 1 free app on the US App Store on 26 Jan 2025 (from No. 31 a few days earlier) and was No. 1 in 51 other countries; downloads went from 1 million on Friday 24 Jan to 2.6 million by Monday 27 Jan. Sensor Tower put China at 23% of downloads, the US at 15% and Egypt third at 6%. DeepSeek limited new registrations outside China on 27 Jan after "large-scale malicious attacks" (source: https://techcrunch.com/2025/01/27/deepseek-displaces-chatgpt-as-the-app-stores-top-app/, read 2026-12-13).
- **reported**: On 27 Jan 2025 Nvidia fell 17% to $118.58, losing close to $600 billion of market value, the largest one-day loss for a US company (source: https://www.cnbc.com/2025/01/27/nvidia-sheds-almost-600-billion-in-market-cap-biggest-drop-ever.html, read 2026-12-13).
- **reported**: Sensor Tower counted 16 million downloads in the first 18 days, against 9 million for ChatGPT's first 18 days; Appfigures said the app was No. 1 in 140 markets and India gave 15.6% of downloads (source: https://economictimes.indiatimes.com/tech/technology/deepseek-app-holds-top-global-spot-in-downloads-led-by-india/articleshow/117835222.cms, read 2026-12-13).
- **verified**: On 29 Jan 2025 Wiz disclosed a public, unauthenticated DeepSeek database with over 1 million log lines including chat history and API keys; DeepSeek closed it after disclosure (source: https://www.wiz.io/blog/wiz-research-uncovers-exposed-deepseek-database-leak, read 2026-12-13).
- **reported**: By 6 Feb 2025 Italy's Garante had ordered a limit on processing Italian users' data (30 Jan), and Australia, South Korea's industry ministry and Taiwan had blocked DeepSeek on government devices; NASA blocked it on 31 Jan (source: https://www.aljazeera.com/news/2025/2/6/which-countries-have-banned-deepseek-and-why, read 2026-12-13).
- **reported**: Similarweb daily web visits: 88,200 on 9 Nov 2024, 1 million on 29 Dec 2024, peak 49 million on 28 Jan 2025, then 29.2 million on 31 Jan 2025 (source: https://finance.yahoo.com/news/deepseek-losing-momentum-data-analytics-183200421.html, read 2026-12-13).
- **reported**: In August 2025 DeepSeek had 319.2 million web visits (down 8.91% month on month, and down about 50% since February 2025) and 49.49 million app MAU, against ChatGPT's 5.846 billion visits and 388 million app MAU (source: https://aisearch.similarweb.com/blog/most-used-ai/, read 2026-12-13). Caution: the same blog contains product claims that look wrong, so use only its traffic numbers.
- **verified**: Microsoft's H2 2025 report says DeepSeek's MIT license and fully free chatbot removed cost barriers, with strongest adoption in China, Russia, Iran, Cuba and Belarus and growing use in Africa through promotion and partnerships with firms such as Huawei (source: https://blogs.microsoft.com/on-the-issues/2026/01/08/global-ai-adoption-in-2025/, read 2026-12-13).
- **reported**: In November 2026 deepseek.com is not in the visible top 50 websites of Egypt, Saudi Arabia, the UAE or Morocco (source: https://www.similarweb.com/top-websites/egypt/, read 2026-12-13; https://www.similarweb.com/top-websites/saudi-arabia/, read 2026-12-13).

**Analysis**

- Analysis: The launch moment was a paper plus free weights plus a free app, and the app went viral only after the model story reached the news. A one-founder company cannot recreate the model story, but it can copy the shape: publish something checkable (a report, a benchmark, a demo) on the same day the product is usable.
- Analysis: Algeria and Egypt were early top download sources. Arabic-speaking users in lower-income markets move fast to a free, capable assistant with no card. This is the clearest demand signal for a free Arabic/English assistant like Wasl.
- Analysis: The drop from 49 million to 29 million daily visits in three days shows that curiosity is not retention. Wasl should measure return users, not launch spikes.
- Analysis: The bans and the Wiz leak show trust can cap growth. Plain privacy terms and data handling are a real selling point for Wasl, not decoration.

### Mistral Le Chat (France)

**What happened**

- **verified**: On 16 Jan 2025 Mistral announced a multi-year AFP deal giving Le Chat AFP wires: 2,300 stories a day in six languages including Arabic (source: https://mistral.ai/news/mistral-afp/, read 2026-12-13).
- **verified**: On 6 Feb 2025 Mistral launched the new Le Chat on iOS and Android with Flash Answers (up to about 1,000 words per second), most features free, and Pro at $14.99 a month (source: https://mistral.ai/news/all-new-le-chat, read 2026-12-13).
- **verified**: From 10 Feb 2025 Free (Iliad) gave its mobile subscribers 12 months of Le Chat Pro at no charge, then €17.99 a month incl. VAT, activated in the subscriber area (source: https://www.iliad.fr/en/actualites/article/free-france-s-first-telco-to-include-a-premium-ai-assistant-in-its-mobile-plans-le-chat-pro-developed-by-mistral-ai, read 2026-12-13). The page says "15.5 current mobile subscribers"; the unit (million) is missing on the page.
- **verified**: On 11 Feb 2025 Orange agreed to offer Le Chat as an option on its Mobile Pro (business) plans in France, billed by Orange (source: https://newsroom.orange.com/orange-and-mistral-ai-join-forces-to-accelerate-artificial-intelligence-development-in-europe/?lang=eng, read 2026-12-13).
- **reported**: President Macron said in a TV interview before the Paris AI Action Summit: "Go and download Le Chat, which is made by Mistral, rather than ChatGPT". Mistral told Le Parisien it passed 1 million downloads about two weeks after launch (TechCrunch, 19 Feb 2025) and reached No. 1 free on the French App Store (source: https://techcrunch.com/2025/02/19/mistrals-le-chat-tops-1m-downloads-in-just-14-days/, read 2026-12-13).
- **verified**: On 17 Feb 2025 Mistral released Mistral Saba, a 24B model for Arabic and South Asian languages, available by API and for local deployment, which it says is "gaining traction among our customer base in the Middle East" (source: https://mistral.ai/news/mistral-saba, read 2026-12-13).
- **reported**: On 20 May 2025 G42 and Mistral announced a partnership on AI platforms and infrastructure for the Middle East, Europe and the Global South, including promoting each other's services; Mistral will also work with MBZUAI (source: https://www.thenationalnews.com/business/2025/05/20/abu-dhabis-g42-and-frances-mistral-ai-team-up-for-ai-infrastructure-development/, read 2026-12-13). The G42 release itself returned HTTP 403.
- **UNVERIFIED**: Le Chat monthly active users after 2025. No Mistral figure was found in pages opened.

**Analysis**

- Analysis: Le Chat grew on borrowed distribution: a head of state, a telco bundle and a news partner, all in one week. None is available at $0, but the same logic applies at small scale: partner with an Arabic publisher, university or telco program that already owns an audience.
- Analysis: Mistral sells Arabic to businesses (Saba, G42), not to Arabic consumers. That leaves the Arabic consumer chat space to ChatGPT, Gemini and Meta AI, not to Mistral.
- Analysis: "1 million downloads in 14 days" was a company claim to a newspaper with no active-user figure. Wasl should publish numbers with their definition, or not at all.

### MENA: Jais, Humain Chat, Falcon and others

**What happened**

- **reported**: Core42 (G42) launched Jais Chat on iPhone on 13 May 2024, built on Jais 30B (1.63 trillion training tokens, 475 billion of them Arabic) (source: https://www.thenationalnews.com/future/technology/2024/05/13/uae-chatbot-jais-chat/, read 2026-12-13).
- **reported**: On 9 Sep 2024 Inception added Jais 70B, K2-Diamond-Chat and Arabic speech to Jais Chat, free on iOS, Android and the web (source: https://www.khaleejtimes.com/business/tech/inception-launches-next-version-of-the-jais-chat-app, read 2026-12-13).
- **verified**: On 9 Dec 2025 Inception, Cerebras and MBZUAI released Jais 2, a 70B open-weight Arabic model on Hugging Face, with Jais Chat at jaischat.ai (source: https://www.prnewswire.com/ae/news-releases/inception-cerebras-and-mbzuai-release-jais-2--the-next-generation-of-the-worlds-leading-arabic-open-weight-llm-302636745.html, read 2026-12-13).
- **verified**: The Google Play listing of Jais Chat (developer MBZUAI, updated 21 Oct 2026, "Jais 3 is here") shows 5K+ downloads (source: https://play.google.com/store/apps/details?id=ai.arabicgpt&hl=en, read 2026-12-13). UNVERIFIED: download counts of any earlier Jais Chat listing.
- **reported**: Humain (wholly owned by Saudi Arabia's PIF) launched Humain Chat on 25 Aug 2025 on iOS, Android and web, powered by ALLaM 34B, available in Saudi Arabia first with other Arabic countries "soon" (source: https://www.arabnews.com/node/2613023/saudi-arabia, read 2026-12-13). The Saudi Press Agency page (https://www.spa.gov.sa/en/N2385004) loaded only its title.
- **verified**: The Humain Chat Google Play listing (updated 15 Nov 2026) shows 100K+ downloads, 3.5 stars from 1.78K reviews (source: https://play.google.com/store/apps/details?id=ai.humain.chat&hl=en, read 2026-12-13).
- **verified**: TII released Falcon Arabic (7B, built on Falcon 3) on 21 May 2025 under an Apache 2.0 based license; TII says Falcon models have over 55 million downloads and that it prioritizes foundation models over consumer use cases (source: https://www.tii.ae/news/middle-easts-leading-ai-powerhouse-tii-launches-two-new-ai-models-falcon-arabic-first-arabic, read 2026-12-13).
- **reported**: On 24 Feb 2025 Meta AI launched in Algeria, Egypt, Iraq, Jordan, Libya, Morocco, Saudi Arabia, Tunisia, the UAE and Yemen with Arabic support, reachable by tagging @meta in WhatsApp, Instagram and Messenger; Meta cited about 700 million users across its apps (source: https://techcrunch.com/2025/02/24/meta-ai-arrives-in-the-middle-east-and-africa-with-support-for-arabic/, read 2026-12-13).
- **reported**: Careem launched AskCareem, an AI agent in beta for Careem Plus members in Dubai and Amman, focused on Arabic and English (source: https://mena.entrepreneur.com/business-news/careem-launches-ai-agent-askcareem-in-dubai-and-amman, read 2026-12-13, article dated 11 Dec 2026). UNVERIFIED: noon's assistant (search snippets only).
- **reported**: None of humain.ai, jais or meta.ai is in the visible top 50 websites of Egypt, Saudi Arabia, the UAE or Morocco in November 2026 (Similarweb pages listed below).

**Analysis**

- Analysis: State-backed Arabic models have not won consumers. Humain Chat (100K+ Play installs) and Jais Chat (5K+ on its current listing) are tiny next to DeepSeek's 16 million in 18 days. The models are strong; the products lacked a launch moment, a reason to switch, and (for Humain) wide availability.
- Analysis: "Arabic-first" alone is not a reason to switch, because ChatGPT, Gemini and Meta AI already answer in Arabic. Wasl needs a felt difference: correct right-to-left layout, dialect handling, file privacy, or speed, shown in short clips.
- Analysis: Jais 2 and Falcon Arabic are open weights. A $0 founder can use or test them, and an honest public comparison in Arabic is content the big labs will not make.

### Arabic usage of assistants: what the data says

**What happened**

- **reported**: Similarweb, November 2026, rank among all websites by country: chatgpt.com is No. 3 in the UAE, No. 4 in Morocco, No. 5 in Egypt and No. 7 in Saudi Arabia. gemini.google.com is No. 8 (Morocco), 12 (UAE), 14 (Egypt, Saudi Arabia); claude.ai is No. 13 (UAE, Morocco), 18 (Saudi Arabia), 25 (Egypt) (source: https://www.similarweb.com/top-websites/egypt/, https://www.similarweb.com/top-websites/saudi-arabia/, https://www.similarweb.com/top-websites/united-arab-emirates/, https://www.similarweb.com/top-websites/morocco/, all read 2026-12-13). UNVERIFIED: chatgpt.com traffic share from these countries (not on free pages opened).
- **reported**: In August 2025 the top countries for chatgpt.com traffic were the US 15.09%, India 9.31%, Brazil 5.31%, UK 4.30%, Indonesia 3.72%; no Arab country was named (source: https://aisearch.similarweb.com/blog/most-used-ai/, read 2026-12-13).
- **verified**: Microsoft (share of working-age people using generative AI, from Microsoft telemetry): UAE No. 1 at 64.0% in H2 2025 (59.4% in H1); Global North 24.7% against Global South 14.1% (source: https://blogs.microsoft.com/on-the-issues/2026/01/08/global-ai-adoption-in-2025/, read 2026-12-13). H2 2025 values from the report PDF: Qatar 38.3%, Jordan 27.0%, Saudi Arabia 26.2%, Lebanon 25.7%, Oman 24.2%, Kuwait 19.1%, Egypt 13.4%, Tunisia 12.7%, Algeria 12.0%, Iraq 11.2%, Morocco 10.9% (source: https://www.microsoft.com/en-us/research/wp-content/uploads/2026/01/Microsoft-AI-Diffusion-Report-2025-H2.pdf, read 2026-12-13).
- **verified**: Microsoft Q2 2026: UAE 73.3% (No. 1), Qatar 43.5% (No. 10), Saudi Arabia 31.4% (No. 25, up from No. 30, the largest rank rise), Jordan 31.2% (No. 28), Egypt 15.5%, Algeria 13.8%, Morocco 12.0% (source: https://www.microsoft.com/en-us/research/wp-content/uploads/2026/09/Microsoft-AI-Diffusion-Report-2026-Q2.pdf, read 2026-12-13).
- **verified**: OpenAI's NBER paper (15 Sep 2025, 1.5 million conversations, about 700 million weekly users) found adoption growth in the lowest-income countries over 4 times that of the highest-income countries by May 2025; about 70% of use is non-work (source: https://openai.com/index/how-people-are-using-chatgpt/, read 2026-12-13). The NBER page returned HTTP 403.
- **verified**: Anthropic's September 2025 Economic Index (1 million Claude.ai conversations, 4 to 11 Aug 2025) ranks Israel first per capita (index 7.0); the report text names no Arab country (source: https://www.anthropic.com/research/anthropic-economic-index-september-2025-report, read 2026-12-13).
- **verified**: Stargate UAE (22 May 2025): a 1GW cluster in Abu Dhabi, 200MW expected in 2026, and the UAE to be "the first country in the world to enable ChatGPT nationwide" (source: https://openai.com/index/introducing-stargate-uae/, read 2026-12-13). **reported**: free ChatGPT Plus for all residents was only under negotiation on 27 May 2025, with no deal and no OpenAI comment (source: https://www.thenationalnews.com/future/technology/2025/05/27/chatgpt-plus-uae-openai-deal/, read 2026-12-13). Benzinga's fact check returned HTTP 403.

**Analysis**

- Analysis: In every Arab market checked, ChatGPT is a top 7 website and the only challengers in the top 50 are Gemini and Claude. Arabic users already use assistants daily; they just use the American ones.
- Analysis: The adoption gap is the opening. Egypt (15.5%), Algeria (13.8%) and Morocco (12.0%) still have low adoption, and Algeria and Egypt are exactly where DeepSeek's free app spread first. The Gulf is saturated and served by state deals.

### Patterns in this group (analysis)

- Analysis: Free and no-signup beat national branding. DeepSeek (free, MIT weights, no ads) took Arab downloads in days; Humain and Jais, with state backing and Arabic positioning, did not.
- Analysis: Every big jump came from a moment someone else amplified: the Nvidia selloff for DeepSeek, Macron and Free for Le Chat. A $0 founder needs a checkable claim that journalists, Arabic tech creators or universities want to repeat.
- Analysis: Defaults win long term. Meta AI sits inside WhatsApp, Gemini inside Android, ChatGPT is already the habit. Wasl cannot win the default; it can win a narrow job done clearly better in Arabic.
- Analysis: Spikes fade fast (DeepSeek lost about 40% of daily visits within three days of its peak), and trust problems (bans, the leak) fade them faster. Retention and privacy are the moat a small product can actually build.
- Analysis: Business partnerships (Mistral with G42, Orange) do not reach Arabic consumers. For Wasl, consumer reach in Egypt and North Africa matters more than Gulf deals.

---

## 3. Nour: search engines

Labels: **verified** = primary source (filing, court record, company or founder page, official stats page, academic paper). **reported** = secondary source (press, Wikipedia). **UNVERIFIED** = not confirmed by a page opened in this session. Every number has its date. StatCounter figures measure page views on sites that run its tracker, so read them as indicators, not census counts.

### Google

**What happened**
- **verified**: Brin and Page's 1998 paper presented Google as a Stanford prototype with "at least 24 million pages", publicly available at google.stanford.edu. It noted AltaVista "claimed it handled roughly 20 million queries per day" in November 1997 (source: https://snap.stanford.edu/class/cs224w-readings/Brin98Anatomy.pdf, read 2026-12-13).
- **verified**: Google's 2004 S-1 says: "Our user base has grown primarily by word-of-mouth", and early marketing "focused on feeding this word-of-mouth momentum and used public relations efforts to accelerate it". It also says Google "promoted the distribution of the Google Toolbar". Net revenue: $220 thousand (1999), $19.1 million (2000), $86.4 million (2001), $347.8 million (2002), $961.9 million (2003) (source: https://www.sec.gov/Archives/edgar/data/1288776/000119312504073639/ds1.htm, read 2026-12-13).
- **verified**: On 26 June 2000 Yahoo made Google its "default search results provider", beside Yahoo's directory, which reached "more than 145 million individuals each month" (source: http://googlepress.blogspot.com/2000/06/yahoo-selects-google-as-its-default.html, read 2026-12-13).
- **verified**: A Google press release announced a multi-year deal under which Google would power search on AOL, CompuServe, AOL.COM and Netscape, reaching "AOL's more than 34 million members" plus paid listings (source: https://web.archive.org/web/20120330125632/http:/www.google.com/press/pressrel/aol.html, read 2026-12-13). The archived page shows no date. **reported**: CNET (7 October 2003) says the agreement was "first signed in April 2002" and was then extended (source: https://www.cnet.com/tech/tech-industry/aol-expands-google-search-pact/, read 2026-12-13).
- **verified** (US v. Google, Memorandum Opinion, 5 August 2024): Chrome and Android launched in 2008 with Google as default. In 2021 Google paid $26.3 billion in revenue share to distribution partners. "In 2022, Google's revenue share payment to Apple was an estimated $20 billion." Over 65% of searches on Apple devices go through the Safari default, and 80% of Android queries go through a Google-default access point. Google's own 2020 model projected losing 60% to 80% of its iOS queries if replaced as default. Google's payments make up 80% of Mozilla's operating budget. Firefox defaulted to Yahoo from 2014 to 2017 (source: https://storage.courtlistener.com/recap/gov.uscourts.dcd.223205/gov.uscourts.dcd.223205.1033.0.pdf, read 2026-12-13).
- **verified**: Google's MENA blog says Google first showed results in Arabic in 2004, and launched its first local Arabic domains in Egypt, the UAE and Saudi Arabia in 2007 (source: https://blog.google/intl/ar-mena/company-news/inside-google/google-milestones-arabic-25years/, read 2026-12-13). **reported**: by July 2008 Google had launched Arabic Google News (2006) and Arabic Blogger (January 2008) (source: https://www.thenationalnews.com/business/maktoob-fighting-off-web-giants-1.230884, read 2026-12-13).
- **verified**: StatCounter search share, November 2026: Egypt Google 97.38%, Bing 1.56%; Saudi Arabia Google 96.32%, Bing 2.22%, Yandex 1.05%; UAE Google 96.26%, Bing 2.35%; Morocco Google 97.31%; Jordan Google 97.31%; Iraq Google 99.73%; Asia Google 93.96%; worldwide Google 91.08%, Bing 4.68% (source: https://gs.statcounter.com/search-engine-market-share/all/egypt, read 2026-12-13; same path with /saudi-arabia, /united-arab-emirates, /morocco, /jordan, /iraq, /asia, /worldwide, all read 2026-12-13). StatCounter has no single "MENA" region; these country pages stand in for it.

**Analysis**
- Analysis: Google's first users came free from a university demo and a better product; paid distribution (Yahoo 2000, AOL 2002, then Apple, Mozilla, Android) came after the product was clearly better. Nour can copy the first stage, not the second.
- Analysis: The court record shows defaults, not quality, hold today's share. A $0 engine cannot buy a default. It can only win "second search" moments where users already doubt the default.
- Analysis: Google's Arabic results date from 2004 and local domains from 2007, so "Google is weak in Arabic" is not a safe pitch. Nour must show a specific Arabic gap with live examples.

### DuckDuckGo

**What happened**
- **reported**: Founded by Gabriel Weinberg in 2008, self-funded until October 2011; results syndicated mainly from other providers (source: https://en.wikipedia.org/wiki/DuckDuckGo, read 2026-12-13). **verified**: the court found DDG "does not produce its own search results or search advertisements. It syndicates both from Microsoft" (source: courtlistener opinion above, read 2026-12-13).
- **reported** (founder in a podcast): Weinberg first relied on SEO because it worked at his last company, then re-ran his "Bullseye" process six or seven times, moving through content marketing, social ads, PR and business development as each channel plateaued (source: https://saasclub.io/podcast/gabriel-weinberg-duckduckgo-2/, read 2026-12-13).
- **reported** (founder interview transcript): "we've grown via word of mouth"; the billboard "was about putting a line in the sand about this privacy issue and then using that to get leverage to get national press"; a sponsored Reddit promotion pointed at r/duckduckgo; a hand-made "Don't Bubble Us" page also produced a traffic spike (source: https://mixergy.com/interviews/weinberg-duckduckgo-interview/, read 2026-12-13).
- **reported**: the January 2011 San Francisco billboard ("Google tracks you. We don't.") cost $7,000 for four weeks. Traffic had doubled after Hacker News and StumbleUpon attention, to about 160,000 queries a day (source: https://www.wired.com/2011/01/duckduckgo-google-privacy/, read 2026-12-13).
- **reported**: a 29 March 2010 Hacker News post linking gabrielweinberg.com reported a $20 Reddit ad: 19,303 unique views, 199 unique clicks (source: https://news.ycombinator.com/item?id=1226616, read 2026-12-13).
- **reported**: daily direct searches went from 1.8 million (May 2013 average) to 3 million (17 June 2013), after the Snowden/PRISM leaks; 4 million by September 2013; 102.2 million on 11 January 2021. Apple added DDG as a Safari option at WWDC on 2 June 2014; Firefox added it in November 2014; Tor Browser made it default in May 2016 (source: https://en.wikipedia.org/wiki/DuckDuckGo, read 2026-12-13).
- **verified**: DDG's traffic page (archived 18 November 2022): 131.2 billion all-time searches, daily record 111.7 million, November 2022 daily average 96.9 million (source: https://web.archive.org/web/20221118045948/http:/duckduckgo.com/traffic, read 2026-12-13). The live https://duckduckgo.com/traffic now shows the home page only (read 2026-12-13), so later daily counts are UNVERIFIED.
- **reported**: in Google's first EU Android choice-screen auction (1 March to 30 June 2020), DDG won a slot in all 31 markets; Bing only in the UK; Ecosia boycotted (source: https://techcrunch.com/2020/01/10/duckduckgo-still-critical-of-googles-eu-android-choice-screen-auction-after-wining-a-universal-slot/, read 2026-12-13).
- **reported**: in May 2022 its browser let Microsoft trackers run because of "our Microsoft search syndication agreement"; DDG began blocking them in August 2022. During a 2024 Bing API outage DDG stopped showing results (source: https://en.wikipedia.org/wiki/DuckDuckGo, read 2026-12-13).
- **verified** (founder post, 13 December 2025): "The plurality of our search traffic now comes from our own browsers"; about 13% of US adults self-report as current users; about 44% of searches come from the US; no other country is in double digits; profitable for about 14 years (source: https://gabrielweinberg.com/p/some-surprising-things-about-duckduckgo, read 2026-12-13). StatCounter November 2026: DDG 0.11% in Egypt, 0.10% in Saudi Arabia, 0.15% in UAE (StatCounter pages above).

**Analysis**
- Analysis: The channels that worked cost little: launch posts to Hacker News and Reddit, a $20 Reddit test, one stunt ($7,000) designed to earn press, and pages that explained an issue. All of these are open to Nour at $0 or near it, in Arabic and English communities.
- Analysis: A clear single position (privacy) turned news events (Snowden 2013) into growth. Nour needs one equally simple promise it can prove, and should be ready when a related news event happens.
- Analysis: Dependence on one results supplier created both a reputation problem (2022) and an outage (2024). Nour should say plainly where its results come from and plan for supplier failure.
- Analysis: DDG's long-run growth came from being listed in browsers (Safari, Firefox, Tor) and then from its own browser. Asking browser makers for a listing costs nothing, though success is unlikely early.

### Brave Search

**What happened**
- **verified**: on 3 March 2021 Brave acquired Tailcat, built by the former Cliqz team, as "the foundation of Brave Search"; Brave then had over 25 million monthly users, up from 11 million (source: https://brave.com/blog/brave-search/, read 2026-12-13).
- **reported**: October 2021, Brave Search became the default in the Brave browser in the US, Canada, UK, France and Germany; June 2022 it left beta after 2.5 billion queries; May 2023 it launched a Search API; August 2023 it built its own image and video index (source: https://en.wikipedia.org/wiki/Brave_Search, read 2026-12-13).
- **verified**: organic queries rose from 656 million (January 2024) to 1.19 billion (December 2024) a month (source: https://brave.com/blog/2025-search-ads-update/, dated 26 February 2025, read 2026-12-13). On 1 October 2025: 100 million browser MAU, about 2.5 million net new users a month over two years (source: https://brave.com/blog/100m-mau/, read 2026-12-13).
- **verified**: Brave's About page (read 2026-12-13): 120+ million MAU, 51 million DAU, Brave Search 80+ million queries a day, 2.4+ billion a month; AI answers on about a quarter of daily queries (about 20 million a day) (source: https://brave.com/about/, read 2026-12-13). The API page offers "up to $20 in free calls every month" and states Microsoft retired the Bing Search APIs (source: https://brave.com/search/api/, read 2026-12-13).

**Analysis**
- Analysis: Brave Search grew because a browser with tens of millions of users switched its default. The lesson is distribution through an owned surface. Saqr Tech's owned surfaces are Wasl and its own sites, and Nour already sits inside Wasl, which is the nearest equivalent.
- Analysis: Brave turned its index into an API business for AI developers. A later Arabic-strong API could be a niche product, but only once Nour's index is its own.

### Kagi

**What happened**
- **verified**: public beta 2022; on 1 September 2022 Kagi served about 2,600 paid customers and about 70,000 queries a day; "77% of users elect to pay within the first week"; Orion had about 1,800 active users (source: https://blog.kagi.com/status-update-first-three-months, read 2026-12-13).
- **verified**: kagi.com/stats on 13 December 2026: 77,328 members, 10,334 families, 402 teams, 883,000 queries in the past day, 3,195 Orion+ members; 75,995 members on 29 November 2026 (source: https://kagi.com/stats, read 2026-12-13).
- **verified**: Orion for macOS reached 1.0 on 25 November 2025 (source: https://blog.kagi.com/orion, read 2026-12-13); Orion's site says "Trusted by 4 million users" (source: https://orionbrowser.com/, read 2026-12-13).
- **reported**: plans from $5 a month (300 searches) to $10 unlimited (source: https://en.wikipedia.org/wiki/Kagi_(search_engine), read 2026-12-13).

**Analysis**
- Analysis: Kagi shows a small, paying, loyal base can sustain a search engine, and a public stats page is itself marketing. Nour could publish an honest live counter at no cost.
- Analysis: Paid search suits rich, English-speaking power users. In MENA price-sensitive markets a paid tier is unlikely to drive growth; it fits later, beside Wasl Plus.

### Ecosia

**What happened**
- **verified** (Ecosia FAQ PDF, undated v1.0): founded 2009 in Berlin; "20 million monthly active users"; 100% of profits to climate action; "more than 215 million trees"; results and ads from Google and Bing; steward-owned with majority shares held by the Purpose Foundation; about 50 searches fund one tree (source: https://companies.ecosia.org/hubfs/143969174/External%20assets%20for%20companies/Ecosia-Search-Engine-InfoDoc-FAQ.pdf?hsLang=en, read 2026-12-13).
- **reported**: added as a Chrome option in 47 markets (12 March 2020), Safari option (14 December 2020), Brave partner (28 January 2021); passed 100 million trees by July 2020; steward ownership from October 2018; 0.29% of European searches in January 2023 (source: https://en.wikipedia.org/wiki/Ecosia, read 2026-12-13). B Corp status: UNVERIFIED.
- **verified**: on 8 November 2024 Ecosia and Qwant announced European Search Perspective (EUSP), owned 50/50, after both "historically relied on Microsoft's Bing" (source: https://betterweb.qwant.com/en/2024/11/08/ecosia-and-qwant-join-forces-to-develop-european-search-index/, read 2026-12-13). French users began getting part of their results from the EUSP index (post dated 07/08/2025), aiming at 30% of French queries by year end (source: https://blog.ecosia.org/launching-our-european-search-index/, read 2026-12-13).

**Analysis**
- Analysis: Ecosia sold a feeling (every search plants a tree) that users can repeat in one sentence. That shareable reason is free. Nour needs its own one-sentence reason rooted in its audience.
- Analysis: Ecosia's tree promise needs ad revenue. Nour should not promise an outcome it cannot fund at $0.

### Qwant and Startpage

**What happened**
- **reported**: Qwant launched in beta in February 2013; Axel Springer took 20% in June 2014; the European Investment Bank lent €25 million (2016); the state-owned CDC holds 20% after a 2017 round; by early 2019 it relied on Bing; losses €23.5 million (2019) and €13 million (2020) on €7.5 million sales (2020); the French government made it default on its computers in 2020 (source: https://en.wikipedia.org/wiki/Qwant, read 2026-12-13).
- **reported**: Startpage (Netherlands) shows Google and Bing results privately; majority-owned by System1 since October 2019; Mozilla added it as a Firefox option in five European countries in August 2026 (source: https://en.wikipedia.org/wiki/Startpage, read 2026-12-13).

**Analysis**
- Analysis: State money and a sovereignty story did not fix Qwant's dependence on Bing or its losses. Money and policy support are not a substitute for an own index and loyal users.

### Yandex, Naver, Seznam, Baidu: local engines

**What happened**
- **verified**: StatCounter, November 2026: Russia Yandex 69.58%, Google 29.04%; South Korea Google 54.69%, Naver 36.39%; Czech Republic Google 78.87%, Seznam 14.08%; China Baidu 48.92% (source: https://gs.statcounter.com/search-engine-market-share/all/russian-federation, /south-korea, /czech-republic, /china, all read 2026-12-13).
- **reported**: Yandex search handles Russian morphology, searching all word forms (source: https://en.wikipedia.org/wiki/Yandex_Search, read 2026-12-13). In September 2015 Russia's FAS found Google broke competition law by requiring Google search as Android default and blocking rivals' preinstallation; Yandex then had about 60% search share while Android was 86% of smartphones sold (source: https://techcrunch.com/2015/09/14/russia-says-google-has-violated-competition-rules-with-android-yandex-stock-jumps/, read 2026-12-13). A Moscow court rejected Google's appeal in March 2016 (source: https://techcrunch.com/2016/03/14/google-loses-android-antitrust-appeal-in-russia/, read 2026-12-13).
- **reported**: Naver was founded 2 June 1999; Knowledge iN (October 2002) let users answer each other's questions for points, three years before Yahoo Answers (source: https://en.wikipedia.org/wiki/Naver, read 2026-12-13). Many Korean sites blocked Google's crawler, so portals built their own Korean-language content; Knowledge iN helped Naver pass Yahoo in 2003 and Daum in 2004 (source: https://www.asianometry.com/p/how-naver-beat-google-search-in-south, read 2026-12-13).
- **reported**: Seznam, founded 1996 with 50,000 koruna of founder savings, lost search lead to Google in the early 2010s and shifted to Czech-language services (maps, news, classifieds) (source: https://en.wikipedia.org/wiki/Seznam.cz, read 2026-12-13).

**Analysis**
- Analysis: Local engines won where they owned content Google could not reach (Naver) or handled the language better, then held on through portals and, in Russia, a legal fight over defaults. Language skill alone kept Seznam alive but not leading.
- Analysis: The Naver lesson fits Nour best: user-made Arabic answers create content that only Nour has. Wasl's answers could seed that, if quality and rights allow.

### MENA engines

**What happened**
- **reported**: Ayna, founded 1997, called itself "the first and most successful Arabic search engine" in April 2007 (source: https://www.arabnews.com/archive/297306, read 2026-12-13). Today ayna.com is an unrelated US drone-software site (source: https://www.ayna.com/, read 2026-12-13).
- **reported**: Maktoob (Amman, 1999) began as Arabic-capable webmail; Yahoo bought it in 2009; Yahoo Maktoob shut on 31 January 2023 (source: https://en.wikipedia.org/wiki/Maktoob, read 2026-12-13). Price is reported as $164 million there but "$85 million" by TechCrunch sources; the deal joined "Yahoo's 20 million users from the Arab world with Maktoob's 16 million" and excluded Araby (search), Souq and CashU (source: https://techcrunch.com/2009/08/25/confirmed-yahoo-acquires-arab-internet-portal-maktoob/, read 2026-12-13). araby.com returned an empty page (read 2026-12-13).
- **verified** (company press page): Yamli, founded 2007, launched Arabic search on 15 December 2008 that expands queries to transliterated (Arabizi) spellings, funded by ex-Googlers (source: https://www.yamli.com/pr/, read 2026-12-13). yamli.com still loads a search page that shows "There was an error loading Yamli" (source: https://www.yamli.com/, read 2026-12-13).
- **reported**: Onkosh (Orascom) launched September 2007 and closed 11 August 2010 (source: https://en.wikipedia.org/wiki/Onkosh, read 2026-12-13).

**Analysis**
- Analysis: Every Arabic engine opened here either closed, was sold, or stalled. None owned distribution once Google localised (2004 to 2007). Yamli's lasting asset was a tool (the transliteration keyboard), not the search page.
- Analysis: Arabizi and dialect handling stayed a real gap for these engines; Nour can test it cheaply with side-by-side public examples.

### Patterns in this group (analysis)
- Analysis: First users came from founder communities and a free demo (Stanford, Hacker News, Reddit), not ads. Nour can do this now in Arabic and English tech communities.
- Analysis: Growth at scale came from defaults and owned surfaces (Yahoo, AOL, Apple, Android, Brave browser, DDG browser). Nour's only owned surface is Wasl; making Nour the visible engine inside Wasl is the closest free equivalent.
- Analysis: One clear, repeatable promise (privacy, trees) beat feature lists. Stunts worked only when built to earn press.
- Analysis: Relying on one results supplier (Bing) hurt DDG, Qwant and Ecosia; owned indexes came late and cost money.
- Analysis: Local winners owned local content or the law on defaults. Arabic engines that only matched Google on language were overtaken once Google localised.

---

## 4. Sadim: browsers

Scope: Firefox, Chrome, Opera, Brave, Arc, Vivaldi, Zen, Edge, UC Browser and Samsung Internet, and smaller Firefox forks. Every source below was opened on 2026-12-13. Labels: **verified** (primary source), **reported** (secondary source), **UNVERIFIED** (not confirmed in this session).

Note on StatCounter: share figures are "all platforms" unless marked "mobile", from each page's monthly CSV export (Jan 2009 to Nov 2026). StatCounter has no "MENA" region, so Egypt, Saudi Arabia and the UAE stand in for it. It measures page views, not users.

### Firefox (2004)

**What happened**
- **verified**: Firefox 1.0 launched on 9 Nov 2004 for Windows, Mac OS X and Linux. The Preview Release one month earlier had over 8 million downloads. Mozilla credited "hundreds of community volunteers" (source: https://blog.mozilla.org/press/2004/11/mozilla-foundation-releases-the-highly-anticipated-mozilla-firefox-1-0-web-browser/, read 2026-12-13).
- **verified**: The New York Times ad ran on 16 Dec 2004. It was a **two-page** ad, not one page. Spread Firefox, the volunteer advocacy site, coordinated it. The site had over 50,000 registered members, and a volunteer designer, Christopher Messina, led the ad's design. By then Firefox had over 11 million downloads (source: https://blog.mozilla.org/press/2004/12/mozilla-foundation-places-two-page-advocacy-ad-in-the-new-york-times/, read 2026-12-13).
- **reported**: The first page printed the names of the 10,000 donors. A separate German campaign raised more than USD 93,000 for a full-page ad in a German national paper (source: https://www.cnet.com/tech/services-and-software/new-york-times-runs-firefox-ad/, read 2026-12-13).
- **reported**: Spread Firefox gave "referrer points" for "Get Firefox" buttons and listed the top 250 referrers. A Firefox 3 download day set a Guinness world record of over 8 million downloads. Mozilla closed the site in May 2011 (source: https://en.wikipedia.org/wiki/Firefox, read 2026-12-13).
- **verified**: Firefox passed 100 million downloads on 19 Oct 2005, before its first birthday (source: https://blog.mozilla.org/press/2005/10/firefox-surpasses-100-million-downloads/, read 2026-12-13).
- **verified**: The audited accounts for 2005 show search royalties of USD 50,516,268 out of USD 52,906,602 total revenue (about 95%). Contributions were USD 493,867. Marketing cost USD 768,701 (source: https://static.mozilla.com/foundation/documents/mf-2005-audited-financial-statement.pdf, read 2026-12-13).
- **verified**: Worldwide share peaked at 31.82% in Nov 2009. It was 2.48% in Nov 2026 (source: https://gs.statcounter.com/browser-market-share/all, read 2026-12-13). In Egypt, Firefox peaked at 37.61% in Jan 2012 and is now 2.62% (Nov 2026). An Egypt reading of 52.01% in Jan 2022 drops to 1.11% by Apr 2022, which looks like a data artifact (source: https://gs.statcounter.com/browser-market-share/all/egypt, read 2026-12-13).

**Analysis**
- Analysis: Firefox's launch engine cost almost nothing per user. Volunteers, buttons with a referral score, a public download counter and one paid ad funded by named donors. A one-founder Firefox fork can copy all of these at small scale.
- Analysis: The money came from the default search deal, not from donations (USD 0.49 million against USD 50.5 million in 2005). Firefox then lost share to a rival that owned the search page, so community marketing alone is not a defence.

### Chrome (2008)

**What happened**
- **verified**: Google published the Chrome comic, "words by the Google Chrome team, comics adaptation by Scott McCloud", under a Creative Commons licence (source: https://www.google.com/googlebooks/chrome/, read 2026-12-13).
- **verified**: The comic went out a day early by mistake. Google posted it on 1 Sep 2008 and launched the Windows beta the next day "in more than 100 countries" (source: https://googleblog.blogspot.com/2008/09/fresh-take-on-browser.html, read 2026-12-13).
- **reported**: At launch Google put a Chrome link on the google.com homepage for a week, and also bought AdWords ads for Chrome (source: https://googlesystem.blogspot.com/2008/11/how-google-promotes-chrome.html, read 2026-12-13).
- **verified**: Avast agreed with Google in 2009 to offer new Avast users an option to install Chrome (source: https://blog.avast.com/2009/12/03/avast-and-google-chrome/, read 2026-12-13).
- **reported**: In 2011 Adobe Flash and Reader download pages had a Chrome checkbox ticked by default (source: https://www.osnews.com/story/25184/adobe-tricks-users-into-downloading-installing-google-chrome/, read 2026-12-13).
- **verified**: The "speed tests" films (potato gun, lightning, sound) were announced on 5 May 2010 (source: https://chrome.googleblog.com/2010/05/potato-gun-lightning-and-sonic-magic.html, read 2026-12-13).
- **verified**: Worldwide share went from 1.37% (Jan 2009) to 25.99% (Jan 2012). Chrome passed Internet Explorer in May 2012 (29.15% to 28.87%), passed 50% in Oct 2016, peaked at 73.17% in Oct 2025, and was 69.6% in Nov 2026 (source: https://gs.statcounter.com/browser-market-share/all, read 2026-12-13).

**Analysis**
- Analysis: A comic was the launch explainer. One clear story on a single page about why the browser exists can be made for USD 0. Sadim can do this.
- Analysis: Sadim cannot copy the rest: a homepage seen by billions, paid installer bundles and TV ads. Installer bundling also hurt trust ("opt-out" checkboxes), so it is not a model to copy even when cheap.

### Opera (Opera Mini, GX and Africa)

**What happened**
- **verified**: In Jan 2009 Opera Mini had 20 million unique users, compressed data by 90% on average, and Egypt's mobile web use grew 1,391% in 2008 (source: https://press.opera.com/2009/02/25/which-country-experienced-the-greatest-growth-in-mobile-web-usage-last-year/, read 2026-12-13).
- **verified**: Opera's monthly "State of the Mobile Web" report for Feb 2011 listed the top Opera Mini countries in the Middle East as Egypt, Iran, Saudi Arabia, Libya, Iraq, Jordan, Qatar, Syria, Oman and Israel. It analysed traffic during the Egyptian revolution (source: https://press.opera.com/2011/03/24/the-anatomy-of-an-internet-driven-revolution/, read 2026-12-13).
- **verified**: On mobile in Egypt, Opera had 66.81% share in Apr 2011, 38.48% in Jan 2012, 8.97% in Jan 2016 and 0.47% in Nov 2026 (source: https://gs.statcounter.com/browser-market-share/mobile/egypt, read 2026-12-13). In Saudi Arabia mobile, Opera peaked at 15.73% (Aug 2009) and is 1.42% now (source: https://gs.statcounter.com/browser-market-share/mobile/saudi-arabia, read 2026-12-13).
- **verified**: Opera on all platforms peaked at 74.11% in Nigeria (Oct 2013) and 40.94% in Africa (Oct 2015). In Nov 2026 it was 13.95% in Nigeria and 4.25% in Africa (source: https://gs.statcounter.com/browser-market-share/all/nigeria, read 2026-12-13; https://gs.statcounter.com/browser-market-share/all/africa, read 2026-12-13).
- **verified**: The F-1 filing (29 Jun 2018) reports 321.7 million average MAU in Q1 2018: 264.3 million mobile (82.3 million on feature phones) and 57.4 million PC. Google was 43.2% of 2017 operating revenue and Yandex 12.9% (source: https://www.sec.gov/Archives/edgar/data/1737450/000114420418036749/tv496863-f1.htm, read 2026-12-13).
- **verified**: In Aug 2019 Opera said nearly 120 million people in Africa used its products and that in Nigeria and Kenya Opera was used by "every second mobile internet user" (source: https://blogs.opera.com/mobile/2019/08/opera-is-leading-the-digital-revolution-in-africa/, read 2026-12-13). A "Shake and Win" data giveaway made Opera Mini the number one downloaded app in Nigeria and Kenya in Dec 2022 (source: https://blogs.opera.com/africa/2022/12/opera-mini-becomes-1-downloaded-app-in-nigeria-and-kenya/, read 2026-12-13).
- **verified**: Opera GX opened early access at E3 on 11 Jun 2019, with Twitch integration and CPU and RAM limits (source: https://press.opera.com/2019/06/11/opera-opens-early-access-to-the-worlds-first-gaming-browser-opera-gx/, read 2026-12-13). It passed 25 million MAU on 21 Sep 2023 (source: https://www.prnewswire.com/news-releases/opera-gx-the-browser-for-gamers-surpasses-25-million-monthly-active-users-301934726.html, read 2026-12-13). In Q4 2025 Opera had 284 million average MAU. GX had 34 million, and the "Western" markets had 60 million (source: https://www.prnewswire.com/news-releases/opera-reports-fourth-quarter-and-full-year-2025-results-ahead-of-expectations-announces-300-million-share-repurchase-program-302698238.html, read 2026-12-13).

**Analysis**
- Analysis: Opera's MENA share grew without a MENA plan, from a product that fixed a local cost problem (slow, expensive data on Nokia phones). When smartphones and cheaper data arrived, the share disappeared.
- Analysis: Opera turned its usage data into a monthly report the press quoted, and GX shows a named niche works. Sadim could publish a small opt-in data note and pick one niche, without Opera's event budget.

### Brave

**What happened**
- **reported**: Brave launched in Jan 2016 as a browser that blocks ads by default (source: https://www.businessinsider.com/former-mozilla-ceo-brendan-eich-launches-ad-blocking-web-browser-brave-2016-1, read 2026-12-13).
- **reported**: The BAT token sale on 31 May 2017 raised about USD 35 million (156,250 ETH) in under 30 seconds (source: https://techcrunch.com/2017/06/01/brave-ico-35-million-30-seconds-brendan-eich/, read 2026-12-13).
- **verified**: On 15 Feb 2018 Brave launched a creator referral program paying about USD 5 in BAT per referred user who used the browser across 30 days (source: https://brave.com/blog/referral-program/, read 2026-12-13). On 8 Oct 2020 Brave closed it to new creators: planned at USD 1 million, it had paid out more than USD 12 million in BAT (source: https://brave.com/refer/, read 2026-12-13).
- **verified**: MAU went from 11.6 million to 25.4 million during 2020 (source: https://brave.com/blog/25m-mau/, read 2026-12-13), 24 million on 31 Dec 2020 to over 50 million by end of 2021 (source: https://brave.com/blog/2021-recap/, read 2026-12-13), and 101 million MAU and 42 million DAU on 30 Sep 2025, after about 2.5 million net new users a month for two years (source: https://brave.com/blog/100m-mau/, read 2026-12-13).
- **reported**: In Jun 2020 Brave autocompleted "binance.us" to an affiliate link. Brendan Eich called it a mistake (source: https://www.theverge.com/2020/6/8/21283769/brave-browser-affiliate-links-crypto-privacy-ceo-apology, read 2026-12-13).
- **verified**: Brave's share in Nov 2026 was 1.04% in Egypt, 0.42% in Saudi Arabia and 0.16% in the UAE (source: https://gs.statcounter.com/browser-market-share/all/egypt, read 2026-12-13).

**Analysis**
- Analysis: Paying creators per active install was Brave's strongest channel. The cost was over USD 12 million. Sadim cannot pay cash, but it could thank referrers in non-cash ways, such as credits in the release notes or a public list of top referrers, as Spread Firefox did.
- Analysis: The affiliate incident shows that one hidden monetisation choice can undo a privacy brand overnight. Egypt is Brave's strongest market of the three, so a privacy pitch can land there with no local campaign.

### Arc (The Browser Company)

**What happened**
- **reported**: Arc used a waitlist and invites, then dropped the waitlist when it reached 1.0 on 25 Jul 2023 (source: https://9to5mac.com/2023/07/25/arc-browser-no-waitlist/, read 2026-12-13).
- **verified**: CEO Josh Miller wrote on 26 May 2025 that Arc had "consistent, organic growth since basically Day One", but was "too different, with too many new things to learn". He called this a "novelty tax". He also wrote that "we are not actively developing the core product experience like we used to", and the company moved to Dia (source: https://browsercompany.substack.com/p/letter-to-arc-members-2025, read 2026-12-13).
- **reported**: Atlassian agreed on 4 Sep 2025 to buy The Browser Company for USD 610 million (source: https://techcrunch.com/2025/09/04/atlassian-to-buy-arc-developer-the-browser-company-for-610m/, read 2026-12-13).

**Analysis**
- Analysis: A waitlist creates demand at no cost, but Arc's own letter says retention, not sign-ups, decided its future. A familiar Firefox base lowers Sadim's novelty tax. New features should be optional.

### Vivaldi

**What happened**
- **reported**: Vivaldi started as a community site replacing My Opera, which Opera closed in Mar 2014 (source: https://en.wikipedia.org/wiki/Vivaldi_(web_browser), read 2026-12-13).
- **reported**: Former Opera CEO Jon von Tetzchner released the first preview on 27 Jan 2015, aimed at power users (source: https://techcrunch.com/2015/01/27/vivaldi-the-four-browsers/, read 2026-12-13).
- **verified**: More than 400,000 downloads in the first week (source: https://jon.vivaldi.net/more-than-400-000-downloads-and-it-s-still-counting/, read 2026-12-13).
- **reported**: 4.0 million active users claimed as of Mar 2026 (source: https://en.wikipedia.org/wiki/Vivaldi_(web_browser), read 2026-12-13).

**Analysis**
- Analysis: Vivaldi built its community before its browser and started with an abandoned audience (old Opera users). Sadim can do the same: find an audience that a big browser left behind.

### Zen Browser (closest analog to Sadim)

**What happened**
- **verified**: The zen-browser/desktop repository was created on 28 Mar 2024. It describes Zen as "a firefox-based browser" under MPL 2.0 and had 46,307 stars and 2,092 forks on 13 Dec 2026 (source: https://github.com/zen-browser/desktop, read 2026-12-13).
- **reported**: First release 11 Jul 2024 (source: https://en.wikipedia.org/wiki/Zen_Browser, read 2026-12-13).
- **verified**: The founder writes: "I'm not a corporation. I don't have a marketing team" (source: https://cheff.dev/, read 2026-12-13).
- **verified**: GitHub's Octoverse 2025 report says "zen-browser/desktop leads the pack" of fastest-growing projects by contributors (source: https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/, read 2026-12-13).
- **reported**: On 25 Oct 2026 The Verge called Zen "the Arc replacement" as Arc winds down (source: https://www.theverge.com/tech/1018275/zen-browser-arc-replacement, read 2026-12-13).
- **UNVERIFIED**: Growth through r/zen_browser and r/browsers posts. Reddit pages did not load in this session.

**Analysis**
- Analysis: Zen grew by being the obvious home for users another product was leaving (Arc), on a Firefox base, in public on GitHub, where contributors became promoters. A $0 founder can repeat this pattern only if the source is public.

### Microsoft Edge

**What happened**
- **verified**: The Chromium-based Edge left preview on 15 Jan 2020 (source: https://blogs.windows.com/windowsexperience/2020/01/15/new-year-new-browser-the-new-microsoft-edge-is-out-of-preview-and-now-available-for-download/, read 2026-12-13).
- **reported**: On 25 Oct 2023 Edge showed "There's no need to download a new web browser" and a poll to users downloading Chrome (source: https://www.theverge.com/23930960/microsoft-edge-google-chrome-poll-why-try-another-browser, read 2026-12-13).
- **verified**: Under the EU Digital Markets Act, from Edge 137 (29 May 2025) Edge in the EEA does not ask to be default unless opened directly (source: https://blogs.windows.com/windows-insider/2025/06/02/updates-to-windows-for-the-digital-markets-act/, read 2026-12-13).
- **verified**: Worldwide share 5.02% in Nov 2026. In MENA: 3.47% Egypt, 3.07% Saudi Arabia, 2.55% UAE (source: https://gs.statcounter.com/browser-market-share/all, read 2026-12-13).

**Analysis**
- Analysis: Even the Windows default gives Edge only about 5% worldwide, so people do install browsers by choice. Sadim's download and first-run steps should make that choice easy.

### UC Browser and Samsung Internet

**What happened**
- **verified**: UC Browser peaked at 46.18% in India (Nov 2016) and 50.56% in Indonesia (May 2016). In MENA it peaked at 30.2% in the UAE (Jul 2015) and 20.22% in Saudi Arabia (Sep 2017), and is now 2.54% and 2.21% (Nov 2026) (source: https://gs.statcounter.com/browser-market-share/all/india, read 2026-12-13; https://gs.statcounter.com/browser-market-share/all/united-arab-emirates, read 2026-12-13).
- **reported**: India banned UC Browser and 58 other apps on 29 Jun 2020 (source: https://www.zdnet.com/article/india-bans-59-chinese-apps-including-tiktok-uc-browser-weibo-and-wechat/, read 2026-12-13). Its India share was already down to 15.72% in Jan 2020, then fell to 5.15% in Jan 2021 (StatCounter India, above).
- **verified**: Samsung Internet peaked worldwide at 3.75% (Jul 2019) and is 2.01% now (source: https://gs.statcounter.com/browser-market-share/all, read 2026-12-13). **UNVERIFIED**: that its share comes from being preinstalled on Samsung phones.

**Analysis**
- Analysis: UC was already in steep decline before the ban, as Chrome on Android grew. Share that comes from a device era or a policy window can vanish quickly.

### Other Firefox forks

**What happened**
- **verified**: LibreWolf is "a custom and independent version of Firefox" focused on privacy, with telemetry removed (source: https://librewolf.net/, read 2026-12-13).
- **verified**: Pale Moon runs on its own Goanna engine and sells "total freedom in customization" (source: https://www.palemoon.org/, read 2026-12-13).
- **verified**: Floorp's repository was created on 12 Dec 2021 and had 8,534 stars on 13 Dec 2026 (source: https://github.com/Floorp-Projects/Floorp, read 2026-12-13).
- **reported**: Waterfox started on 27 Mar 2011 to offer 64-bit Windows builds. System1 bought it in Dec 2019, and it became independent again in Jul 2023 (source: https://en.wikipedia.org/wiki/Waterfox, read 2026-12-13).
- **UNVERIFIED**: User counts for these forks. None of them publish MAU figures.

**Analysis**
- Analysis: Each fork found users by solving one gap that Firefox left open: 64-bit builds (Waterfox), hardened privacy (LibreWolf), old-style extensions (Pale Moon), customisation (Floorp). Sadim needs a single gap of this kind to name.

### MENA snapshot (Nov 2026, StatCounter, all platforms)

- **verified**: Egypt: Chrome 80.5%, Safari 8.74%, Edge 3.47%, Firefox 2.62%, Samsung Internet 2.3%, Brave 1.04%, Opera 0.58% (source: https://gs.statcounter.com/browser-market-share/all/egypt, read 2026-12-13).
- **verified**: Saudi Arabia: Chrome 61.17%, Safari 25.63%, Edge 3.07%, UC Browser 2.21%, Samsung Internet 1.74%, Firefox 1.48% (source: https://gs.statcounter.com/browser-market-share/all/saudi-arabia, read 2026-12-13).
- **verified**: UAE: Chrome 77.57%, Safari 11.46%, Edge 2.55%, UC Browser 2.54%, Opera 1.92%, Firefox 1.56% (source: https://gs.statcounter.com/browser-market-share/all/united-arab-emirates, read 2026-12-13).

### Patterns in this group (analysis)

- Analysis: Distribution beat product every time it was tested. Chrome (homepage, bundles), Edge (Windows default) and Opera Mini (preinstalls and data savings) grew through distribution. Community-led browsers (Firefox 2004, Vivaldi, Zen) grew more slowly but cost almost nothing.
- Analysis: The $0 playbook that worked: a public community hub, referral credit you can see (Spread Firefox points, Brave's referral program), a one-page story (the Chrome comic), a public repository that attracts contributors (Zen), and being the obvious next home for an abandoned audience (Vivaldi with My Opera, Zen with Arc).
- Analysis: Search default revenue funds browsers. Mozilla in 2005 (about 95% of revenue) and Opera in 2017 (Google 43.2%) both depended on it. Sadim should plan for a disclosed search default from day one and avoid anything like Brave's 2020 affiliate autocomplete.
- Analysis: MENA rewarded browsers that solved local cost problems (Opera Mini on Egyptian mobile, 66.81% in Apr 2011) and dropped them when the problem went away. Today MENA is about 61% to 81% Chrome, and Firefox has 1.5% to 2.6%. Sadim needs a lasting local reason to switch, such as Arabic and RTL quality or privacy, not only a feature.

---

## 5. SShield: blockers, DNS filters and safe-browsing services

Research only, read 2026-12-13. Labels: **verified** (primary source: project README or wiki, company blog, store listing, founder's own post, official docs), **reported** (secondary source), **UNVERIFIED** (not confirmed by a page opened in this session). Numbers carry their date and unit. Store counts read today are live counters, not audited figures.

### uBlock Origin (uBO)

**What happened**
- **reported** Raymond Hill released uBlock on 23 June 2014 for Chrome and Opera, forked from his HTTP Switchboard; on 3 April 2015 he handed uBlock to another developer and continued his own fork as uBlock Origin from 6 April 2015 (source: https://en.wikipedia.org/wiki/UBlock_Origin, read 2026-12-13).
- **reported** A Sourcepoint and comScore survey found 833% growth from November 2014 to August 2015, which it attributed to users wanting a blocker outside Adblock Plus's "acceptable ads" program. Mozilla made it "Pick of the Month" in May 2016, and Debian 9 and Ubuntu 16.04 packaged it in January 2016 (source: https://en.wikipedia.org/wiki/UBlock_Origin, read 2026-12-13).
- **verified** The README says "Free. Open-source. For users by users. No donations sought", tells supporters to thank filter list maintainers instead, and sends support to the /r/uBlockOrigin subreddit (source: https://github.com/gorhill/uBlock, read 2026-12-13). Hill's reason: no donations means no costs, no expectations, and freedom to stop (source: https://github.com/gorhill/uBlock/wiki/Why-don't-you-accept-donations%3F, read 2026-12-13).
- **verified** It ships with EasyList, EasyPrivacy, Peter Lowe's list, the Online Malicious URL Blocklist and uBO's own lists, so malware and phishing blocking is on by default (source: https://github.com/gorhill/uBlock, read 2026-12-13).
- **verified** Chrome Web Store listing: 36,000,000 users on 1 June 2024 (source: http://web.archive.org/web/20240601213632/https://chromewebstore.google.com/detail/ublock-origin/cjpalhdlnbpafiamejdnhcphjbkeiagm, read 2026-12-13). The same listing shows no extension today.
- **verified** Google's timeline: Manifest V2 phase-out began 3 June 2024; MV2 extensions were disabled with a re-enable option on 31 March 2025 and disabled everywhere on 24 July 2025; all remaining MV2 extensions were removed from the Chrome Web Store on 31 August 2026 (source: https://developer.chrome.com/docs/extensions/develop/migrate/mv2-deprecation-timeline, read 2026-12-13). The uBO README quotes Microsoft: Edge starts moving consumers off MV2 in August 2026 and aims to finish by the end of 2026 (source: https://github.com/gorhill/uBlock, read 2026-12-13).
- **verified** uBlock Origin Lite, the MV3 version: 23M users on the Chrome Web Store, 13 December 2026 (source: https://chromewebstore.google.com/detail/ublock-origin-lite/ddkjiahejlhfcafbddmgiahcphecmpfh, read 2026-12-13). **reported** It runs fixed rulesets, takes no custom lists, and its cosmetic filtering tested about 20% less effective in a 2025 study (source: https://en.wikipedia.org/wiki/UBlock_Origin, read 2026-12-13).
- **verified** Firefox: 12,004,005 average daily users, listed since 25 April 2015, marked "recommended" on desktop and Android, 13 December 2026 (source: https://addons.mozilla.org/api/v5/addons/addon/ublock-origin/, read 2026-12-13). Recommended extensions get badges and rank higher in AMO search (source: https://blog.mozilla.org/addons/2019/04/08/recommended-extensions-program-coming-soon/, read 2026-12-13). The wiki explains why uBO works best on Firefox, such as CNAME uncloaking (source: https://github.com/gorhill/uBlock/wiki/uBlock-Origin-works-best-on-Firefox, read 2026-12-13).
- **verified** GitHub: 70,197 stars on 13 December 2026 (source: https://api.github.com/repos/gorhill/uBlock, read 2026-12-13).
- **reported** What failed nearby: in October 2020 the maintainer of Nano Adblocker and Nano Defender (forks of uBO, about 300,000 installs) sold them, and the new owners pushed code that uploaded browsing data and liked Instagram posts. Hill found and exposed it (source: https://arstechnica.com/information-technology/2020/10/popular-chromium-ad-blockers-caught-stealing-user-data-and-accessing-accounts/, read 2026-12-13).

**Analysis**
- Analysis: uBO grew on trust and speed, with no marketing budget: one maintainer, Reddit for support, free lists from the community. SShield can copy this model at $0.
- Analysis: Hill lost the largest Chrome audience to a platform rule, not to a rival. Any blocker that ships only on Chrome carries this risk. SShield should be MV3-native from the start and apply to be a Firefox Recommended extension.
- Analysis: "No donations, no sale" protects trust. The Nano sale shows what one sale can do. A public pledge never to sell the extension is free and believable.

### Adblock Plus (ABP), eyeo and EasyList

**What happened**
- **reported** Wladimir Palant rewrote Adblock Plus as version 0.6 in January 2006. It came to Chrome in December 2010 through the purchase of AdThwart, and Palant, Till Faida and Tim Schumacher founded Eyeo GmbH in 2011 (source: https://en.wikipedia.org/wiki/Adblock_Plus, read 2026-12-13).
- **reported** EasyList, started by Rick Petnel, had over 12 million subscribers in August 2011; ABP on Firefox had about 14 million users in December 2017 (source: https://en.wikipedia.org/wiki/Adblock_Plus, read 2026-12-13).
- **reported** On 5 December 2011 Palant announced Acceptable Ads, enabled by default from version 2.0, which set off backlash on Reddit and other sites (source: https://en.wikipedia.org/wiki/Adblock_Plus, read 2026-12-13). **verified** ABP says large platforms pay a licence fee and an independent committee governs the criteria (source: https://adblockplus.org/en/about, read 2026-12-13). **reported** On 9 February 2016 eyeo said the fee "normally represents 30 percent of the additional revenue", and Google, Amazon, Microsoft and Taboola were named as payers (source: https://www.zdnet.com/article/adblock-plus-seeks-online-pact-to-let-acceptable-ads-through-filters/, read 2026-12-13).
- **verified** eyeo's 2026 report says only 6% of ad-filtering users opt out of Acceptable Ads (source: https://eyeo.com/wp-content/uploads/2026/05/eyeo_2026-ad-blocking-report.pdf, read 2026-12-13). The program says more than 400 million ad-blocking users are "open to seeing Acceptable Ads" (source: https://acceptableads.com/about/, read 2026-12-13).
- **reported** German courts: the Hamburg court rejected publishers' suits in April 2015, and on 19 April 2018 the Federal Court of Justice (BGH) dismissed Axel Springer's competition claim (source: https://www.dw.com/en/top-german-court-permits-use-of-online-ad-blockers-dismissing-axel-springer-claim/a-43459392, read 2026-12-13). On 31 July 2025 the BGH sent Springer's separate copyright claim back to the Hamburg court (source: https://www.heise.de/en/news/Copyright-Springer-vs-Adblock-Plus-enters-another-round-10505898.html, read 2026-12-13; https://www.theregister.com/2025/08/15/german_court_ruling_ad_blocking/, read 2026-12-13).
- **verified** On 13 December 2026: 40M users on the Chrome Web Store, with the listing claiming "over 500 million downloads" (source: https://chromewebstore.google.com/detail/adblock-plus-free-ad-bloc/cfhdojbkjhnklbpkdaibdccddilifddb, read 2026-12-13), and 3,043,690 average daily users on Firefox (source: https://addons.mozilla.org/api/v5/addons/addon/adblock-plus/, read 2026-12-13).

**Analysis**
- Analysis: ABP's growth came from being first, from the shared EasyList, and from Firefox. Its money came from defaults: a 6% opt-out rate means whatever ships switched on decides what most users get.
- Analysis: Paid allow-listing broke trust and gave uBO its opening. A $0 blocker should never sell exceptions to its lists. The legal cost in Germany also shows how much a blocker with a revenue model attracts.

### AdBlock (Michael Gundlach)

**What happened**
- **reported** Gundlach released AdBlock on 8 December 2009, the day Chrome added extension support. He crowdfunded a Times Square billboard on Crowdtilt in August 2013. AdBlock was sold to an anonymous buyer in 2015 and joined Acceptable Ads on 2 October 2015; eyeo bought AdBlock, Inc in April 2021 (source: https://en.wikipedia.org/wiki/AdBlock, read 2026-12-13).
- **verified** On his pay-what-you-want model, Gundlach wrote: "Because I want to do this for everybody whether or not they can afford it. Because people who don't pay can still help out by spreading the word to their friends" (source: https://helpcenter.getadblock.com/adblock-help-center/why-don-t-you-just-require-payment, read 2026-12-13).
- **verified** The site claims "Over 60 million users" and Acceptable Ads participation "since 2015" (source: https://getadblock.com/en/, read 2026-12-13). The Chrome listing shows 64M users on 13 December 2026 (source: https://chromewebstore.google.com/detail/adblock-%E2%80%94-block-ads-acros/gighmmpiobklfepjocnamgkkbiglidom, read 2026-12-13).

**Analysis**
- Analysis: Being on day one of a new store, plus pay-what-you-want with users treated as promoters, worked for a single founder. SShield can ask for a share or a translation instead of money. The 2015 sale is the warning: the new owner changed the defaults.

### AdGuard

**What happened**
- **reported** Founded in Moscow in 2009, later moved its headquarters to Cyprus. Its Android app was removed from Google Play in late 2014 and is distributed from its own site. AdGuard DNS was tested from 2016 and launched in 2018 (source: https://en.wikipedia.org/wiki/AdGuard, read 2026-12-13).
- **verified** AdGuard says it is based in Limassol, is funded by its users and not by advertisers, and has "160+ million worldwide users across all products" (source: https://adguard.com/en/about-us.html, read 2026-12-13). AdGuard DNS claims "more than 120M users" and runs seasonal discounts on paid plans, including a lifetime licence (source: https://adguard-dns.io/en/welcome.html, read 2026-12-13).
- **verified** Its filters are GPL-3.0 and are made for "AdGuard and other ad-blocking software, such as uBlock Origin" (source: https://github.com/adguardteam/adguardfilters, read 2026-12-13). The open-source AdGuard Home has 39,274 GitHub stars (source: https://api.github.com/repos/AdguardTeam/AdGuardHome, read 2026-12-13). The Chrome extension has 17M users, 13 December 2026 (source: https://chromewebstore.google.com/detail/adguard-adblocker/bgnkhhnnamicmpeenaelnjfhikgbkllg, read 2026-12-13).

**Analysis**
- Analysis: AdGuard combines open filters (reach and goodwill) with closed paid apps (revenue). It survived the Google Play removal by distributing itself. SShield can use the same split later; today its open, signed lists are what it can give away.

### Pi-hole

**What happened**
- **reported** Jacob Salmela created Pi-hole in 2014 as an open-source alternative to the AdTrap device, and it was trademarked by Pi-Hole, LLC in 2017 (source: https://en.wikipedia.org/wiki/Pi-hole, read 2026-12-13).
- **verified** Repository created 8 June 2014, 62,711 stars on 13 December 2026 (source: https://api.github.com/repos/pi-hole/pi-hole, read 2026-12-13). The README says "Pi-hole is free but powered by your support" (source: https://github.com/pi-hole/pi-hole, read 2026-12-13). Donations come through GitHub Sponsors and Patreon, plus affiliate links, and Reddit is linked as a community channel (source: https://pi-hole.net/donate/, read 2026-12-13).
- **UNVERIFIED** The size of r/pihole and how much Raspberry Pi media drove adoption (Reddit refused requests from the sandbox).

**Analysis**
- Analysis: Pi-hole turned blocking into a weekend hardware project people photograph and share. A browser extension has no such object, but a "my network" stats card would give SShield users something to share.

### NextDNS

**What happened**
- **verified** Founded in May 2019 in Delaware by Romain Cointepas and Olivier Poitrey, both from Dailymotion (source: https://help.nextdns.io/t/y4hmv0n/who-is-behind-nextdns, read 2026-12-13).
- **verified** It joined Firefox's Trusted Recursive Resolver program on 17 December 2019 (source: https://blog.mozilla.org/en/mozilla/firefox-announces-new-partner-in-delivering-private-and-secure-dns-services-to-users/, read 2026-12-13).
- **verified** The free plan gives 300,000 queries a month; Pro removes the cap (the page showed PLN 8.99 a month from the sandbox's location) (source: https://nextdns.io/pricing, read 2026-12-13).
- **verified** Android 9 (Android P) added a system "Private DNS" setting that takes a provider hostname (source: https://android-developers.googleblog.com/2018/04/dns-over-tls-support-in-android-p.html, read 2026-12-13). That lets a user set up NextDNS with no app.
- **UNVERIFIED** That Reddit word of mouth was NextDNS's main channel. Reddit was unreachable.

**Analysis**
- Analysis: A generous free tier, an OS setting that needs no app store approval, and a browser partnership did the marketing. SShield could also publish its lists in a DNS-ready format.

### CrowdSec

**What happened**
- **verified** Started in 2020. At its €14M Series A (6 October 2022) it reported over 120,000 installations in 175 countries and 16 million attack signals a day (source: https://www.crowdsec.net/blog/crowdsec-announces-series-a-funding, read 2026-12-13).
- **verified** Today it claims more than 300,000 active Security Engines in 190 countries sharing more than 60 million signals a day (source: https://www.crowdsec.net/, read 2026-12-13). The MIT-licensed engine has 16,065 GitHub stars (source: https://api.github.com/repos/crowdsecurity/crowdsec, read 2026-12-13). The README describes the trade: report attacks, receive the community blocklist (source: https://github.com/crowdsecurity/crowdsec, read 2026-12-13).

**Analysis**
- Analysis: Give a signal, get the list. Every install makes the product better, which is a network effect that needs no ad spend. SShield's report-a-mistake form is the start of the same loop; opt-in, privacy-safe reports of dangerous sites could become a regional (Arabic-language) phishing feed.

### Cloudflare: free plan, 1.1.1.1, 1.1.1.1 for Families, WARP, Project Galileo

**What happened**
- **verified** Cloudflare has given its CDN away free since it launched on 27 September 2010 (source: https://blog.cloudflare.com/founders-letter/, read 2026-12-13). On 10 January 2016 Matthew Prince gave five reasons for the free plan: attack data, free users who "take CloudFlare to work", hiring, QA at scale, and bandwidth scale (source: https://api.stackexchange.com/2.3/answers/88685?site=webmasters&filter=withbody, read 2026-12-13; answer at https://webmasters.stackexchange.com/questions/88659/how-can-cloudflare-offer-a-free-cdn-with-unlimited-bandwidth/88685, which returned 403).
- **verified** Project Galileo (since 2014) protects 2,900+ at-risk sites for free, chosen through partner organizations (source: https://www.cloudflare.com/galileo/, read 2026-12-13).
- **verified** 1.1.1.1 launched 1 April 2018. Cloudflare promised never to write querying IPs to disk, to wipe logs within 24 hours, and to have KPMG audit this. It named DNS censorship as a motive, citing Turkey in March 2014, where people spray-painted 8.8.8.8 on walls (source: https://blog.cloudflare.com/announcing-1111/, read 2026-12-13).
- **verified** The 1.1.1.1 app launched 11 November 2018 with an internal hope of 10,000 users and reached "millions". WARP was announced on 1 April 2019 with a "claim your place in line" waitlist (source: https://blog.cloudflare.com/1111-warp-better-vpn/, read 2026-12-13). By 25 September 2019 about two million people were on the waitlist. Each got 10 GB of WARP+, and referrals gave 1 GB to both sides with no limit (source: https://blog.cloudflare.com/announcing-warp-plus, read 2026-12-13).
- **verified** 1.1.1.1 for Families launched 1 April 2020: 1.1.1.2 blocks malware, and 1.1.1.3 blocks malware and adult content. At the time 1.1.1.1 handled more than 200 billion requests a day (source: https://blog.cloudflare.com/introducing-1-1-1-1-for-families/, read 2026-12-13).

**Analysis**
- Analysis: A memorable address, a fixed launch date, a privacy promise checked by an auditor, and a two-sided referral reward. SShield cannot afford an audit, but the same promise is free to keep: lists checked on the device, Ed25519 signatures, a public manifest.
- Analysis: Families showed that parents want a one-setting filter. That demand is strong in MENA (see below).

### Family and dangerous-site filters: OpenDNS FamilyShield, CleanBrowsing, Google Safe Browsing

**What happened**
- **reported** OpenDNS (founded November 2005 by David Ulevitch) launched FamilyShield in June 2010 at 208.67.222.123. It was ad-supported until June 2014, and Cisco bought it on 27 August 2015 for US$635 million (source: https://en.wikipedia.org/wiki/OpenDNS, read 2026-12-13).
- **verified** CleanBrowsing offers free Family, Adult and Security filters "for parents, not organizations", with paid plans for schools and businesses (source: https://cleanbrowsing.org/filters/, read 2026-12-13). **UNVERIFIED** Start date of February 2017.
- **verified** Google launched Safe Browsing in 2007. It protected more than 2 billion devices in May 2016 and more than 3 billion on 11 September 2017. Chrome, Firefox and Safari users are "protected by default", and iOS 10 Safari adopted its update technology in September 2016 (source: https://blog.google/innovation-and-ai/technology/safety-security/safe-browsing-protecting-more-3-billion-devices-worldwide-automatically/, read 2026-12-13). **reported** It began as a Firefox extension, a third-party API followed in 2007, and Chrome integrated it in 2008 (source: https://en.wikipedia.org/wiki/Google_Safe_Browsing, read 2026-12-13).

**Analysis**
- Analysis: Safe Browsing won by being an API that other browsers built in, not by being installed. The free tier for families with paid plans for organizations (CleanBrowsing) is the model SShield could copy later.

### MENA: ad-blocking adoption and halal or family filters

**What happened**
- **verified** PageFair: 615 million devices blocked ads in December 2016 (source: https://blockthrough.com/blog/adblockreport/, read 2026-12-13). **reported** Its country table (December 2016) gives overall adblock penetration of 21% in Saudi Arabia (mostly mobile), 14% in the UAE, 7% in Turkey, 6% in Qatar, 5% in Egypt and Algeria, 4% in Bahrain, and 2% in Oman and Tunisia, with "M.E. & Africa" at 2%. US desktop users said they most often learned about adblock "from a friend, colleague, or family member" (source: https://mizbala.com/_uploads/images/2017/02/PageFair-2017-Adblock-Report.pdf, third-party copy of the PageFair report, read 2026-12-13).
- **verified** eyeo's 2026 report (Blockthrough bait-URL data, 2025): Egypt 30%, Saudi Arabia 28%, UAE 24%, Morocco 17%, Turkey 32%. It counts more than one billion ad-blocking users, 30% of internet users, with growth led by mobile users in low- and middle-income countries (source: https://eyeo.com/wp-content/uploads/2026/05/eyeo_2026-ad-blocking-report.pdf, read 2026-12-13). The two reports use different methods, so the change from 2016 is a direction, not an exact rate.
- **UNVERIFIED** GWI country figures: the 2019 GWI report page is gated (source: https://www.gwi.com/reports/global-ad-blocking-behavior, read 2026-12-13).
- **verified** Kahf Guard ("made by Muslims") blocks pornography, apps and reels, and has 1M+ Google Play downloads while claiming 5 million+ people (source: https://play.google.com/store/apps/details?id=com.kahf.dns&hl=en_US, read 2026-12-13). It offers a 7-day trial and free use to anyone who cannot afford it (source: https://kahfguard.com/, read 2026-12-13).
- **verified** Safe Surfer (New Zealand, launched 2016) says it filters hundreds of thousands of devices in more than 120 countries (source: https://safesurfer.io/about/, read 2026-12-13).
- **verified** In a Kaspersky survey (12 December 2021), 47% of UAE parents said they use parental control apps (source: https://me-en.kaspersky.com/about/press-releases/freedom-and-responsibility-47-of-parents-in-the-united-arab-emirates, read 2026-12-13). **reported** Sensor Tower estimates Qustodio as a top-5 UAE parenting app by revenue in Q3 2025, with weekly downloads peaking at 205 (source: https://sensortower.com/blog/2025-q3-unified-top-5-parenting-revenue-ae-60770e78241bc16eb81e8fcf, read 2026-12-13). **UNVERIFIED** Qustodio usage elsewhere in the Gulf, and the MuslimSurfer app (its page did not load).

**Analysis**
- Analysis: Roughly a quarter to a third of users in Egypt, Saudi Arabia and the UAE already block ads, mostly on mobile, and none of the leaders above is Arabic-first. The open gap is an Arabic-first, faith-respectful filter for families and dangerous sites. Kahf Guard shows the demand, and "free if you cannot pay" shows the tone.

### Patterns in this group (analysis)

- Analysis: **Defaults beat ads.** Safe Browsing (3 billion devices, on by default in three browsers) and Acceptable Ads (6% opt-out) grew through other companies' defaults. SShield's cheapest growth path is getting its signed lists used by other tools, browsers and routers.
- Analysis: **Platform rules decide who survives.** uBO went from 36M Chrome users (June 2024) to no Chrome listing (2026). Ship MV3 first, apply for Firefox Recommended, and keep a DNS or list format that works outside any store.
- Analysis: **Trust is the brand, and selling it ends growth.** uBO's no-donations stance grew while ABP's paid allow-list and the Nano and AdBlock sales cost trust. Signed, open, never-sold lists are a credible promise for a $0 founder.
- Analysis: **Word of mouth needs a mechanism.** Friends and family were the top discovery channel in 2016 (PageFair). WARP's two-sided referral, CrowdSec's give-to-get list and Gundlach's "spread the word" all turned users into the channel. SShield could ask users to share or report instead of pay.
- Analysis: **Launch on a fixed, memorable date.** Cloudflare used 1 April three years running. SShield could tie Arabic launches to a date that matters in the region (for example, the start of Ramadan) with a family-filter feature.
- Analysis: **What a one-founder blocker cannot take:** audited privacy reports, court fights in Germany, paid allow-list revenue, and a global DNS network. The gap it can take is regional: Arabic-first lists, MENA phishing coverage, and a family mode.

---

## 6. Saqr Icons: icon sets

All numbers were read on 2026-12-13. "npm/week" means npm downloads for the week 2026-12-06 to 2026-12-12 unless another week is given. Snapshot weeks are 1 to 7 June of each year. Labels: **verified** (primary source or API), **reported** (secondary), **UNVERIFIED** (could not open a source). Product Hunt, Figma Community and the Kickstarter project pages returned errors (403 or blocked) from this session, so claims that depend on them are marked UNVERIFIED.

### Feather (Cole Bemis)

**What happened**
- **verified**: The repo was created 2014-05-28, is MIT licensed, has 26,046 stars and 287 icons; the last release is v4.29.2 (2024-05-01) and the one before that v4.29.1 (2023-08-20) (source: https://api.github.com/repos/feathericons/feather and https://api.github.com/repos/feathericons/feather/releases, read 2026-12-13).
- **verified**: The launch moment was Hacker News: "Feather: Open-source icons" on 2017-08-24, 844 points, 140 comments (source: https://hn.algolia.com/api/v1/search?query=feather%20icons&tags=story, read 2026-12-13). A Product Hunt launch is UNVERIFIED (page blocked).
- **verified**: Why it stalled, in the maintainer's words (2020-04-21): "between school and work, I don't have a lot of free time to review the overwhelming number of pull requests." The thread was opened because the oldest open PR dated from July 2017 (source: https://github.com/feathericons/feather/issues/893, read via https://api.github.com/repos/feathericons/feather/issues/893/comments, 2026-12-13). A 2021 issue asks if it is still maintained; the reply points to Lucide (source: https://github.com/feathericons/feather/issues/1111, read 2026-12-13).
- **verified**: Stars: 20,128 (2021-05-28), 22,941 (2022-12-22), 25,125 (2024-12-31) (sources: http://web.archive.org/web/20210528035031/https://github.com/feathericons/feather, http://web.archive.org/web/20221222171636/https://github.com/feathericons/feather, http://web.archive.org/web/20241231101138/https://github.com/feathericons/feather, read 2026-12-13).
- **verified**: npm/week: feather-icons 45,783 (June 2021) to 310,735 now; react-feather 604,480 now (source: https://api.npmjs.org/downloads/point/2021-06-01:2021-06-07/feather-icons and https://api.npmjs.org/downloads/point/last-week/feather-icons, read 2026-12-13).

**Analysis**
- Analysis: Feather proves one person can launch an icon set with one good Hacker News day. It also proves one person cannot keep up with requests: a 287 icon set got so many PRs the founder stopped reviewing.
- Analysis: Usage keeps rising without maintenance because it is embedded in old projects. Stars are a lagging, vanity signal.

### Lucide (community fork of Feather)

**What happened**
- **verified**: The fork began in Feather issue #893: on 2020-06-14 a contributor announced a "Feather + Community" fork; Eric Fennis (now "Creator & Maintainer of @lucide-icons") moved his PRs there (source: https://api.github.com/repos/feathericons/feather/issues/893/comments and https://api.github.com/users/ericfennis, read 2026-12-13). The repo was created 2020-06-08; PR #4 "Add react package" is dated 2020-06-13 (source: https://api.github.com/search/issues?q=repo:lucide-icons/lucide+feather&sort=created&order=asc, read 2026-12-13).
- **verified**: License is ISC, and the license page keeps Cole Bemis's MIT notice for a listed set of icons derived from Feather (source: https://lucide.dev/license, read 2026-12-13). Official packages cover Vanilla, React, React Native, Vue, Svelte, Preact, Solid, Angular, Astro, Hono and Static (source: https://lucide.dev/guide/, read 2026-12-13).
- **verified**: shadcn/ui (repo created 2023-01-04, 130,520 stars) sets `iconLibrary` to "lucide" by default in `shadcn init` (source: https://api.github.com/repos/shadcn-ui/ui and https://raw.githubusercontent.com/shadcn-ui/ui/main/packages/shadcn/src/commands/init.ts line 982, read 2026-12-13). Its registry now offers five libraries: Lucide, Tabler, Hugeicons, Phosphor, Remix Icon (source: https://raw.githubusercontent.com/shadcn-ui/ui/main/packages/registry/src/icons/libraries.ts, read 2026-12-13).
- **verified**: lucide-react npm/week: 332 (June 2021), 10,985 (June 2022), 108,840 (June 2023), 416,861 (Dec 2023), 1,011,563 (June 2024), 2,460,049 (Dec 2024), 7,809,947 (June 2025), 16,239,188 (Dec 2025), 82,647,169 (June 2026), 151,349,796 now (source: https://api.npmjs.org/downloads/point/2023-06-01:2023-06-07/lucide-react and the same URL for each week, read 2026-12-13).
- **verified**: Stars: 136 (2021-05-15), 3,531 (2023-02-04), 12,187 (2025-01-12), 26,459 now, just above Feather (sources: http://web.archive.org/web/20210515051957/https://github.com/lucide-icons/lucide, http://web.archive.org/web/20230204160944/https://github.com/lucide-icons/lucide, http://web.archive.org/web/20250112120516/https://github.com/lucide-icons/lucide, https://api.github.com/repos/lucide-icons/lucide, read 2026-12-13).
- **verified**: Version 1 (HN post 2026-04-06) removed all brand icons "in response to increasing legal pressures", added `llms.txt`, and states "over 30 million downloads per week" (source: https://lucide.dev/guide/version-1, read 2026-12-13).

**Analysis**
- Analysis: Lucide won on mechanics, not launch: framework packages and tree shaking, then the shadcn default. Growth went from about 0.1M to over 1M a week in the year after shadcn appeared, then compounded as AI code tools reproduced shadcn stacks (the AI link is my inference, not sourced).
- Analysis: Saqr Icons shares Lucide's names, so it can be a drop-in replacement. That is the one wedge a $0 set has: same API, different look, one import change.
- Analysis: Lucide dropped brand icons for legal reasons. Saqr Icons should not add brand logos.

### Font Awesome (Dave Gandy, Fonticons)

**What happened**
- **verified**: Version 3.0's README calls it "the iconic font designed for use with Twitter Bootstrap", by Dave Gandy; icons were CC BY 3.0 and "Attribution is no longer required" (source: https://raw.githubusercontent.com/FortAwesome/Font-Awesome/v3.0.0/README.md, read 2026-12-13). Repo created 2012-02-17, 77,077 stars (source: https://api.github.com/repos/FortAwesome/Font-Awesome, read 2026-12-13).
- **verified**: Font Awesome Free icons are CC BY 4.0 today, the same license as Saqr Icons (source: https://raw.githubusercontent.com/FortAwesome/Font-Awesome/7.x/LICENSE.txt, read 2026-12-13).
- **verified**: The Font Awesome 5 Kickstarter closed 2016-12-01 (not 2017) with $1,076,960.14 from 35,550 backers (source: https://www.kickstarter.com/projects/232193852/font-awesome-5/stats.json, read 2026-12-13). FA5 shipped in December 2017 (HN post 2017-12-07) (source: https://hn.algolia.com/api/v1/search?query=font%20awesome%205&tags=story, read 2026-12-13).
- **reported**: "Kickstarter's Most Funded Software Project" is Font Awesome's own article title (HN, 2016-11-30, 315 points); the article did not load (same source as above).
- **verified**: Web Awesome's Kickstarter closed 2024-04-25 with $786,282 from 7,283 backers (source: https://www.kickstarter.com/projects/fontawesome/web-awesome/stats.json, read 2026-12-13).
- **verified**: Paid tiers: Starter $4/month, Solo $8, Team $16 (billed annually); Free plan has 10k kit pageviews (source: https://fontawesome.com/plans, read 2026-12-13).
- **verified**: jsDelivr, last 30 days: @fortawesome/fontawesome-free 919,586,254 hits, font-awesome 400,430,843 hits (source: https://data.jsdelivr.com/v1/stats/packages/npm/@fortawesome/fontawesome-free?period=month, read 2026-12-13). Font Awesome's own CDN totals: UNVERIFIED.

**Analysis**
- Analysis: Bootstrap pairing gave Font Awesome its first users; the free tier then funded a paid tier and two crowdfunds. A $0 founder can copy the open core idea later, not the Kickstarter scale.

### Heroicons (Tailwind Labs)

**What happened**
- **verified**: MIT, copyright Tailwind Labs; "by the makers of Tailwind CSS" with first-party React and Vue packages (source: https://raw.githubusercontent.com/tailwindlabs/heroicons/master/README.md, read 2026-12-13). Steve Schoger as designer: UNVERIFIED.
- **verified**: The 16px micro set (v2.1, 2023-12-18) was drawn because Tailwind's Catalyst UI kit needed it (source: https://tailwindcss.com/blog/heroicons-micro, read 2026-12-13).
- **verified**: @heroicons/react npm/week 53,107 (June 2021), 937,116 (June 2024), 6,525,709 now; 23,943 stars (source: https://api.npmjs.org/downloads/point/last-week/@heroicons/react and https://api.github.com/repos/tailwindlabs/heroicons, read 2026-12-13). No HN launch above 2 points was found (source: https://hn.algolia.com/api/v1/search?query=heroicons&tags=story, read 2026-12-13).

**Analysis**
- Analysis: Heroicons never needed a launch; the Tailwind audience and paid kits carried it. Not available to Saqr.

### Phosphor

**What happened**
- **verified**: MIT, copyright 2020; six weights (Thin, Light, Regular, Bold, Fill, Duotone); packages for web, React, Vue, Flutter and a Figma plugin (source: https://raw.githubusercontent.com/phosphor-icons/homepage/master/README.md, read 2026-12-13). Tobias Fried lists "Phosphor Icons 2020" (source: https://tobiasfried.com and https://api.github.com/users/rektdeckard, read 2026-12-13). Helena Zhang as co-creator: UNVERIFIED.
- **verified**: @phosphor-icons/react npm/week 25,448 (June 2023), 384,728 (June 2025), 8,931,682 now (source: https://api.npmjs.org/downloads/point/last-week/@phosphor-icons/react, read 2026-12-13). Largest HN post: 40 points, 2024-07-02 (source: https://hn.algolia.com/api/v1/search?query=phosphor%20icons&tags=story, read 2026-12-13).
- **verified**: The UAE Design System (TDRA) selected Phosphor: "Phosphor Icons has been selected for the design system", and its components use it (source: https://designsystem.gov.ae/guidelines/iconography, read 2026-12-13).

**Analysis**
- Analysis: Weights were the differentiator. A government default in MENA went to a set with no MENA origin.

### Material Icons and Material Symbols (Google)

**What happened**
- **verified**: Apache 2.0; served by Google Fonts; Vector Drawable format for Android Studio (source: https://developers.google.com/fonts/docs/material_symbols, read 2026-12-13). Repo 54,491 stars (source: https://api.github.com/repos/google/material-design-icons, read 2026-12-13).
- **verified**: @mui/icons-material (MUI's packaging) 11,355,782 npm/week; material-symbols 845,109 (source: https://api.npmjs.org/downloads/point/last-week/@mui/icons-material, read 2026-12-13).

### Tabler Icons (Paweł Kuna)

**What happened**
- **verified**: 6,952 MIT icons (5,579 outline, 1,373 filled); funded by GitHub Sponsors and PayPal (source: https://raw.githubusercontent.com/tabler/tabler-icons/main/README.md, read 2026-12-13).
- **verified**: HN launch 2022-04-22, 167 points. In May 2022 a release inserted a "Download more icon variants" line into every SVG; a user filed issue #245, which reached HN as "Sneaking Ads into OSS" (source: https://api.github.com/repos/tabler/tabler-icons/issues/245 and https://hn.algolia.com/api/v1/search?query=tabler%20icons&tags=story, read 2026-12-13).
- **verified**: @tabler/icons npm/week 4,865 (June 2021), 683,454 (June 2025), 6,827,769 now (source: https://api.npmjs.org/downloads/point/2021-06-01:2021-06-07/@tabler%2Ficons, read 2026-12-13).

**Analysis**
- Analysis: Volume (nearly 7,000 icons) plus shadcn listing works; promotion inside the product backfires.

### Remix Icon, Iconoir, Bootstrap Icons

**What happened**
- **verified**: Remix Icon replaced Apache 2.0 with "Remix Icon License v1.0" (commit 2026-01-25), which forbids using the icons "to create, distribute, or sell a competing icon library" (source: https://raw.githubusercontent.com/Remix-Design/RemixIcon/master/License, read 2026-12-13).
- **verified**: Iconoir: MIT, 1,383 icons; HN 2022-01-09, 327 points (source: https://raw.githubusercontent.com/iconoir-icons/iconoir/main/README.md and https://hn.algolia.com/api/v1/search?query=iconoir&tags=story, read 2026-12-13).
- **verified**: Bootstrap Icons v1.0.0 (2020-08-28): 1,120 icons, up from just over 200 in the first alpha, MIT, with a Figma file (source: https://blog.getbootstrap.com/2020/08/28/bootstrap-icons-stable/, read 2026-12-13). jsDelivr: 5,192,454,470 hits in 30 days, rank 9 (source: https://data.jsdelivr.com/v1/stats/packages/npm/bootstrap-icons?period=month, read 2026-12-13).

### Iconify and react-icons (aggregators)

**What happened**
- **verified**: Iconify API lists 289 sets and 593,213 icons; it lists Font Awesome under CC-BY-4.0, so CC BY 4.0 sets are accepted (source: https://api.iconify.design/collections, read 2026-12-13). It ships a Figma plugin and React, Vue, Svelte and Tailwind integrations (source: https://iconify.design/docs/, read 2026-12-13). HN 2026-01-18: 575 points.
- **verified**: react-icons (12,396,850 npm/week) bundles Feather, Lucide and two CC BY 4.0 sets, Font Awesome and IcoMoon Free (source: https://raw.githubusercontent.com/react-icons/react-icons/master/README.md, read 2026-12-13).
- Figma Community install counts: UNVERIFIED (pages blocked).

### MENA

**What happened**
- **verified**: Saudi Platforms Code ships an official icon package, @platformscode/icons 0.0.11, "UNLICENSED", 1,425 npm/week (source: https://registry.npmjs.org/@platformscode/icons and https://api.npmjs.org/downloads/point/last-week/@platformscode/icons, read 2026-12-13).
- **verified** (my own comparison of the package files): 4,340 of its 4,380 icon names match Hugeicons names on Iconify; the 40 others are local, such as falcon, makkah, medina, kingdom-tower, riyal-circular, dallah, saudi-shemagh, zakat-bag-open (source: tarball from https://registry.npmjs.org/@platformscode/icons and https://api.iconify.design/collection?prefix=hugeicons, read 2026-12-13). Analysis: it looks built on Hugeicons, not confirmed by DGA. design.dga.gov.sa did not load: UNVERIFIED.
- **verified**: No Arabic or Islamic icon set on GitHub has traction: top "islamic icons" repo has 14 stars (source: https://api.github.com/search/repositories?q=islamic+icons&sort=stars, read 2026-12-13). Saqr Icons' repo: 0 stars, created 2026-12-01; no npm package found (source: https://api.github.com/repos/SaqrCorp/icons.saqrtech.github.io, read 2026-12-13).

**Analysis**
- Analysis: The UAE picked Phosphor and Saudi Arabia added 40 local icons to Hugeicons. Demand for local symbols is real and unmet in open sets.

### Numbers as read today (2026-12-13)

| Set | GitHub stars | Main npm package | npm/week (2026-12-06 to 12) |
|---|---|---|---|
| Lucide | 26,459 | lucide-react | 151,349,796 |
| Feather | 26,046 | react-feather / feather-icons | 604,480 / 310,735 |
| Font Awesome | 77,077 | @fortawesome/fontawesome-svg-core | 4,343,927 |
| Heroicons | 23,943 | @heroicons/react | 6,525,709 |
| Phosphor | 7,939 | @phosphor-icons/react | 8,931,682 |
| Material | 54,491 | @mui/icons-material | 11,355,782 |
| Tabler | 23,022 | @tabler/icons | 6,827,769 |
| Remix Icon | 8,483 | remixicon | 224,656 |
| Iconoir | 4,738 | iconoir-react | 261,059 |
| Bootstrap Icons | 8,199 | bootstrap-icons | 1,144,125 |
| Iconify | 6,449 | @iconify/react | 1,678,877 |

### Patterns in this group (analysis)

- Analysis: Defaults beat launches. Lucide's HN posts never passed 6 points; shadcn's default made it the largest set by far. Feather's 844 point launch did not save it.
- Analysis: Stars mislead. Lucide and Feather have about the same stars; Lucide has about 250 times Feather's React downloads.
- Analysis: Solo maintenance fails at the review step. Saqr needs a written scope and a "no" policy from day one.
- Analysis: License is distribution. CC BY 4.0 is accepted by Iconify and react-icons, but attribution friction is higher than MIT or ISC. Remix's new license rules it out as a base.
- Analysis: For $0, the reachable channels are Iconify listing, a react-icons PR, a lucide-compatible npm package, and MENA local icons nobody else ships.

---

## 7. MENA-born consumer products that grew region-wide

Labels: **verified** = primary source (SEC filing, IPO prospectus or company presentation, company press release, founder's own talk). **reported** = secondary source (Wamda, TechCrunch, Reuters, CNBC, regional press). **UNVERIFIED** = not confirmed by a page opened in this session. All pages read 2026-12-13.

### Careem

**What happened**
- **verified** Careem launched in 2012 as a web-based ride service for corporate customers, began in Dubai with 20 drivers ("Captains"), and a year later launched a mobile app and served Doha and Riyadh. It soft-launched during Ramadan; the name means "generous" (source: https://blog.careem.com/posts/when-technology-meets-purpose, read 2026-12-13).
- **reported** February 2013: Careem worked with "close to 30" licensed limousine companies (350 to 400 drivers) in Dubai and Abu Dhabi, minimum fare AED 40 on demand. Early adopters besides corporate clients were women and people in outlying areas. Online receipts were pitched "for corporate travel". Wamda readers got AED 30 (about $8) of free credit on sign-up (source: https://www.wamda.com/2013/02/careem-the-uber-of-the-middle-east-launches-mobile-app, read 2026-12-13).
- **verified** Mudassir Sheikha (co-founder) said customers "didn't have credit cards", so Careem had to "work with cash in efficient ways", and it built its own locations database because maps were unreliable. Early hires took one third to half of market pay (source: https://www.hbs.edu/news/podcasts/deep-purpose/how-mudassir-sheikhas-rideshare-company-careem-became-a-unicorn-in-the-middle-east, read 2026-12-13).
- **reported** June 2016: 27 cities; drivers called "captains" and trained; cash accepted where bank accounts are rare; ride tracking and sharing to win women riders; child-seat fleet (source: https://www.cnbc.com/2016/06/21/careem-a-middle-east-uber-rival-calls-its-drivers-captains-heres-why.html, read 2026-12-13).
- **reported** September 2016: 32 cities, 90,000+ drivers, 4 million+ registered users, "yet to make a profit". Cairo, Karachi and Riyadh were among its largest markets; demand in Riyadh was strong among women because women could not drive. Investors included Saudi Al Tayyar and STC Ventures (source: https://www.yahoo.com/news/ride-hailing-company-careem-says-154415312.html, read 2026-12-13).
- **reported** 26 March 2019: Uber agreed to buy Careem for $3.1 billion ($1.4 billion cash, $1.7 billion convertible notes). Careem then operated in 120 cities in 15 countries and had raised about $772 million (source: https://techcrunch.com/2019/03/26/uber-is-paying-3-1bn-to-pick-up-middle-east-rival-careem/, read 2026-12-13).
- **verified** Uber announced the close on 3 January 2020; Careem kept its brand; Pakistan, Qatar and Morocco still awaited approval. Sheikha called it "the region's everyday super app" (source: https://www.uber.com/sa/en/newsroom/uber-careem-close-sa/, read 2026-12-13).
- **verified** 10 April 2023: e& invested $400 million for a majority stake in the Careem Super App spinout; ride-hailing stayed with Uber (source: https://www.eand.com/en/news/eand-careem-super-app.html, read 2026-12-13). **reported** The stake was 50.03% (source: https://techcrunch.com/2023/04/10/uber-sells-400m-stake-in-careem-super-app-business/, read 2026-12-13).
- **verified** February 2024: 80+ cities, 10 countries, 2 million+ Captains, about 50 million registered users (source: https://blog.careem.com/posts/when-technology-meets-purpose, read 2026-12-13).
- What failed: no profit as of 2016 (above); full-year losses are UNVERIFIED in this session.

**Analysis**
- Analysis: the first wedge was a narrow, paying segment (corporate travel) where receipts and reliability mattered more than price. A $0 software company can copy this: sell first to small offices that need invoices and Arabic support.
- Analysis: the AED 30 Wamda credit shows that a tech-press reader offer can seed a launch. Saqr Tech can run the same mechanic with free allowance instead of cash.
- Analysis: the captain fleet, cash handling and city operations needed hundreds of millions of dollars; none of that transfers to a software founder.

### Anghami

**What happened**
- **reported** 5 November 2012: Anghami launched on iPhone in Lebanon, invite-only. The first 100 Wamda readers with the code "wamdalovesanghami" skipped the wait; users earned extra free play time by making and sharing playlists. Licences from Mazzika, Melody, Warner, Sony and EMI were signed from the start, with telco discounts planned (source: https://www.wamda.com/2012/11/lebanons-anghami-launches-the-first-music-streaming-platform-for-the-middle-east-promocode-included, read 2026-12-13).
- **verified** The SPAC prospectus (2021): "given the region's low credit card penetration", Anghami "prioritized Telco partnerships". Direct carrier billing paid 51.7% of 2020 subscription revenue; telcos took about 30% on average. A revenue share with Mobily (a shareholder) dated 11 March 2014 gives Mobily 35% to 70%; du pays per activated Premium customer (source: https://www.sec.gov/Archives/edgar/data/1871983/000121390021066051/f424b31221_anghami.htm, read 2026-12-13).
- **verified** Same filing: as of 31 December 2020, 70 million+ registered users, 1.4 million paid subscribers, 18.3 million active users, about 57 million songs. Revenue was $30.5 million in 2020 and $31.2 million in 2019; losses $5.7 million (2020) and $6.9 million (2019). Monthly subscriber churn fell from 7.7% (January 2019) to 5.9% (December 2020). Seasonal campaigns (Eid, White Friday, Saudi National Day) gave new subscribers trials of usually three months. Rotana ended its licence in 2019 and sued.
- **reported** 4 February 2022: Anghami listed on Nasdaq via a SPAC, with a $30 million PIPE from SHUAA and $10 million from the sponsor (source: https://www.wamda.com/2022/02/anghami-officially-lists-nasdaq, read 2026-12-13).
- **verified** October 2023: Nasdaq deficiency notice (public float below $15 million) and a delisting determination (listed securities below $50 million) (source: https://www.sec.gov/Archives/edgar/data/1871983/000101376223004243/ea186822ex99-1_anghami.htm and https://www.sec.gov/Archives/edgar/data/1871983/000121390023081538/ea187467ex99-1_anghami.htm, read 2026-12-13).
- **verified** 2 April 2024: OSN Group bought 55.45% at $3.69 per share, which was 1.9 times the 28 March 2024 close; the combined company had 120 million+ registered users and about 2.5 million paid subscribers (source: https://www.prnewswire.com/news-releases/anghami-and-osn-successfully-complete-milestone-transaction-creating-an-entertainment-powerhouse-302105229.html, read 2026-12-13).
- **verified** FY2025 20-F (signed 30 April 2026): 130 million+ registered users and 3.5 million subscribers across Anghami and OSN+ (31 December 2025); 45 telco partners in 16 countries; carrier billing plus B2B down to 35% of subscription revenue. Revenue $99.3 million (2025), $78.1 million (2024), $41.4 million (2023). Losses $89.6 million (2025), $63.6 million (2024), $15.7 million (2023). One-for-ten reverse split on 1 August 2025; auditor flagged "substantial doubt" on going concern; OSN Streaming owned 67.01% after a December 2025 note conversion (source: https://www.sec.gov/Archives/edgar/data/1871983/000121390026050335/ea0287764-20f_anghami.htm, read 2026-12-13).

**Analysis**
- Analysis: carrier billing solved payment, and telcos also acted as the sales force. A one-founder company cannot sign 45 telcos, but it can apply for operator or aggregator billing in one market later, once a paid tier exists.
- Analysis: the 2012 launch used invite scarcity, a press code and earned free usage for sharing. All three cost nothing and fit Saqr Tech's free products.
- Analysis: licensed content made Anghami legal and regional, but royalties keep gross margins thin and one label (Rotana) could pull out. Software with no licensed content avoids that trap.

### Talabat

**What happened**
- **verified** Talabat launched in Kuwait in 2004; expanded to UAE, Bahrain and Oman (2012), Qatar (2013); was acquired by Delivery Hero (2015); started its own delivery and entered Jordan and Egypt (2017); hit 100 million lifetime orders (2018), launched grocery (2019), rebranded Otlob in Egypt (2020), entered Iraq (2021), launched the talabat pro subscription (2022) and reached 1 million orders a day (2023). It offers cash on delivery; cash is "pronounced" in Egypt, Iraq and Jordan (source: https://ipo.emiratesnbd.com/-/media/ipo/files/talabat/talabat-holding-plc-prospectus-e.pdf, read 2026-12-13).
- **reported** Early 2007: about 200 orders a day, 30+ restaurants, a team of five. Owner Abdulaziz Al Loughani grew it with SEO, Google AdWords and a newsletter, then gamified prizes worth $100,000+ (including an Audi A4). By 2009 it was cash-flow positive. By February 2015: 8 million+ orders and 400,000+ registered users (source: https://www.wamda.com/2015/02/war-story-behind-rocket-internet-acquisition-kuwait-talabat, read 2026-12-13).
- **reported** 11 February 2015: Rocket Internet bought Talabat for EUR 150 million ($170 million); it covered six GCC countries and 1,300+ restaurants (source: https://www.wamda.com/2015/02/rocket-internet-acquires-kuwaits-talabat-for-170m-largest-mena-tech-acquisition-since-maktoob, read 2026-12-13). The brief's "Rocket Internet 2014" date does not match these sources.
- **verified** 2023 GMV about $6.1 billion; GMV CAGR about 51% from 2015 to 2023; 6 million+ monthly active customers, 64,000 partners and 115,000 riders as of July 2024 (source: https://argaamplus.s3.amazonaws.com/e0934ae8-351e-44c5-8d5c-7cc1e06243b1.pdf, read 2026-12-13).
- **verified** 10 December 2024: Talabat listed on the Dubai Financial Market, raising about AED 7.5 billion ($2.0 billion). GMV was $5.4 billion in the first nine months of 2024 (up 21%) (source: https://www.eqs-news.com/news/corporate/delivery-hero-bringt-talabat-in-groesstem-technologie-ipo-2024-an-die-boerse/efcd8b18-88b0-45d4-be4e-9b0909cf0d4a, read 2026-12-13).

**Analysis**
- Analysis: Talabat's first decade was search plus email plus gamified rewards, not paid brand campaigns. A $0 founder can copy SEO and a newsletter directly.
- Analysis: it went from one country to six over about eight years before outside capital, so slow single-market depth came first.
- Analysis: riders, cash collection and dark stores came only after acquisition. They are not a model for software.

### Noon

**What happened**
- **reported** 13 November 2016: Mohamed Alabbar and Saudi Arabia's PIF announced Noon with a $1 billion initial investment, PIF taking 50%, a January launch in Saudi Arabia and the UAE, a claimed 20 million products and a Riyadh head office (source: https://www.arabnews.com/node/1010216/business-economy, read 2026-12-13).
- **reported** The UAE site went live "following a number of delayed launches" (source: https://gulfnews.com/technology/nooncom-finally-launches-in-the-uae-1.2098764, read 2026-12-13; the page shows only a 2018 update date, so the exact go-live date is UNVERIFIED). Saudi operations started 12 December 2017 (source: https://www.thenationalnews.com/business/alabbar-s-noon-com-launches-operations-in-saudi-arabia-1.683903, read 2026-12-13). Egypt followed in February 2019, with cash on delivery (source: https://www.dailynewsegypt.com/2019/11/09/noon-launches-yellow-friday-discounts-in-egypt/, read 2026-12-13).
- **reported** April 2023: Noon cut about 10% of roughly 3,400 staff; in 2021 Alabbar had said investors including PIF would inject $2 billion (source: https://gulfnews.com/business/retail/amazons-middle-east-rival-noon-cuts-10-of-jobs-to-pare-costs-1.95205177, read 2026-12-13).
- **reported** September 2025: $2.7 billion raised since launch, valuation near $10 billion, about 40,000 delivery drivers, estimated $5 to 6 billion GMV in 2024, "not yet highly profitable", and a planned dual listing that Alabbar said needs profitability first (source: https://www.khaleejtimes.com/uae/noon-ipo-dual-listing-saudi-plans, read 2026-12-13).

**Analysis**
- Analysis: Noon is the opposite of a $0 path: capital and a famous founder bought attention, yet launch dates still slipped. Saqr Tech should not announce dates it cannot control.
- Analysis: the parts that transfer are "Arabic-first" positioning and local payment habits (cash on delivery), not the spending.

### Souq.com

**What happened**
- **reported** Souq was founded in 2005 as an auction site linked to the Maktoob portal and switched to online retail in 2011. Ronaldo Mouchawar said the hard work was "payments, last mile, cash-on-delivery, the addressing problem" (source: https://www.thenationalnews.com/business/technology/souq-ceo-says-amazon-tie-up-has-brought-innovation-to-the-region-1.847580, read 2026-12-13).
- **verified** 28 March 2017: Amazon agreed to acquire Souq, which then listed 8.4 million+ products, had 45 million+ visits a month, operated in Saudi Arabia, the UAE and Egypt, and offered cash on delivery and free returns (source: https://press.aboutamazon.com/news-releases/news-release-details/amazon-acquire-souqcom/, read 2026-12-13).
- **reported** 3 July 2017: deal completed; Amazon paid $580 million in cash "according to filings", below earlier talks at more than $1 billion (source: https://techcrunch.com/2017/07/03/amazon-souq-com-completed/, read 2026-12-13). Amazon's own filing was not opened, so the figure stays reported.
- **verified** 1 May 2019: Souq became Amazon.ae, with cash on delivery and Arabic added to Amazon for the first time (source: https://press.aboutamazon.com/2019/5/souq-becomes-amazon-ae-in-the-uae, read 2026-12-13).

**Analysis**
- Analysis: Souq began inside a portal with existing traffic (Maktoob), which is a distribution lesson: launch inside an audience you already have. For Saqr Tech, that means cross-linking the products into each other.
- Analysis: the local brand disappeared after the sale. Local fit can be bought and absorbed by a global player, so the durable asset is the user relationship.

### Fawry

**What happened**
- **verified** Founded in 2008; serves "the banked and unbanked" through bill payments and top-ups. FY2024: revenue EGP 5,510.6 million (up 68.4%), net profit EGP 1,606.7 million, 53.1 million active network customers, 372,400 POS terminals, 1,930 million transactions, 17.34 million myFawry app downloads (source: https://www.fawry.com/wp-content/uploads/2025/11/Earnings-Release-4Q2024-English.pdf, read 2026-12-13).
- **reported** August 2019 EGX IPO: retail tranche 30 times oversubscribed, institutional 15.9 times at EGP 6.46 a share, 36% of capital worth up to EGP 1.6 billion ($97 million) (source: https://www.dailynewsegypt.com/2019/08/05/ipo-of-fawry-30x-oversubscribed-in-egx/, read 2026-12-13).

**Analysis**
- Analysis: Fawry reached unbanked users through physical shops, not ads. A software company can borrow the idea by meeting users where they already pay (for example Fawry or wallet payment options for a future paid tier), not by building a network.

### Patterns in this group (analysis)

- Analysis: **payments were the product.** Careem (cash), Anghami (carrier billing, 51.7% of 2020 subscription revenue), Talabat, Noon and Souq (cash on delivery) and Fawry all won by fitting how people already pay. Saqr Tech's paid tier should launch with a local method, not cards only.
- Analysis: **launch codes in regional tech press worked at near zero cost.** Careem (AED 30 Wamda credit, 2013) and Anghami ("wamdalovesanghami", invite-only, 2012) both used Wamda readers as first users. That is copyable today with free allowance.
- Analysis: **one market first, then neighbours.** Careem went Dubai to Doha and Riyadh in about a year; Talabat spent 2004 to 2012 in Kuwait before expanding. A one-founder company should win Egypt or one Gulf market before claiming "MENA".
- Analysis: **partners did the distribution.** Telcos for Anghami, a portal for Souq, retail shops for Fawry. Saqr Tech's realistic partners are universities, developer communities and its own product family.
- Analysis: **what failed was capital intensity.** Anghami lost $89.6 million in 2025 with going-concern doubt; Noon raised $2.7 billion and was still not highly profitable in 2025; Careem was unprofitable in 2016. Software at $0 avoids fleets and royalties, so its risk is obscurity, not burn.
- Analysis: **exits often erased the local brand** (Souq to Amazon.ae; Anghami under OSN). Keeping a direct user list (email, RSS) protects the asset.

---

## 8. MENA startups and the messaging platforms

Labels: **verified** = primary source (SEC filing, company release or blog, founder's own post or Hacker News comment, Durov's channel). **reported** = secondary source. **UNVERIFIED** = not confirmed by a page opened in this session. Every source below was opened on 2026-12-13.

### Instabug (now Luciq), Cairo

**What happened**
- **verified** First users came from Hacker News. Moataz Soliman posted "Show HN: Instabug, easy in-app feedback" on 2013-04-10 (15 points) (source: https://hn.algolia.com/api/v1/items/5526949, read 2026-12-13).
- **verified** The idea came from their own pain: in their last college semester, Omar Gabr and Soliman built a social app and sent it to friends for feedback before launch (Gabr, quoted from the book *Startup Arabia* on the company blog) (source: https://instabug.com/blog/instabug-untold-stories-ep-1-techcrunched/, read 2026-12-13).
- **verified** On 2016-02-01 Gabr returned to Hacker News with "Show HN: Instabug 3.0 (YC W16)" (49 points), linking back to the 2013 post. He answered questions himself and wrote that customers were "getting nearly 5x more feedback" (source: https://hn.algolia.com/api/v1/items/11016438, read 2026-12-13).
- **reported** In February 2016, TechCrunch counted 12,000 apps on over 100 million devices, 10 million bugs reported and over 35,000 bugs a day. The core feature was "shake to report", and the team was 17 engineers. The company had been founded in 2012, raised a $300K seed (from George Harik, Amr Awadallah and others) and was the second Egyptian company in YC (source: https://techcrunch.com/2016/02/02/instabug-the-yc-startup-out-of-cairo-is-out-of-beta-to-squash-mobile-bugs/, read 2026-12-13).
- **verified** 2022-05-17: a $46M Series B led by Insight Partners, with Accel. At that point 25,000+ mobile teams used it. In 2021 it reached 2.7 billion devices and processed 110 billion sessions. Named customers: DoorDash, Verizon, IHG, Porsche, Gojek (source: https://blog.instabug.com/instabug-raises-46m-series-b/, read 2026-12-13; it now redirects to luciq.ai).
- **verified** 2025-09-24: renamed Luciq.ai at DroidCon Berlin as "Agentic Mobile Observability". By then it had raised "more than $50 million", and its CEO was Jim Douglas (source: https://finance.yahoo.com/news/instabug-becomes-luciq-ai-pioneers-130600439.html, read 2026-12-13). YC lists it as Cairo, team size 250, with Gabr as President and Soliman as Founder/CEO (source: https://www.ycombinator.com/companies/instabug, read 2026-12-13).

**Analysis**
- (analysis) The channel that cost nothing worked: a founder's own Show HN, a second Show HN three years later, and replies in the comments. Saqr Tech can copy this for Saqr Icons, SShield and Nour.
- (analysis) The product put Instabug's name inside other apps, so every bug report advertised it to developers. An icon set with an attribution line or a browser extension can spread the same way.
- (analysis) What it could not copy: YC, Accel and a 250-person sales team turned word of mouth into enterprise revenue.

### Swvl, Cairo (2017)

**What happened**
- **verified** Swvl's first commuter services ran in Cairo in March 2017, then Alexandria the same year. Kenya followed in January 2019 and Pakistan in late 2019. By 2021-07-31 it was in "more than 60 cities across seven countries" (F-4/A, filed 2021-12-23) (source: https://www.sec.gov/Archives/edgar/data/1875609/000119312521366366/d191504df4a.htm, read 2026-12-13).
- **reported** Kandil, a former Careem city launcher, said the founders spent $30,000 of their own money, launched in May and took $500,000 from Careem in July 2017 (interview, 2017-07-22) (source: https://www.menabytes.com/mostafa-kandil-swvl-interview/, read 2026-12-13).
- **verified** Numbers from the F-4/A:
  - By 2021-09-30, more than 1.8 million users had booked more than 61 million rides.
  - Total bookings fell from 19.1 million (FY2019) to 16.8 million (FY2020) because of COVID.
  - Revenue was $12.4M (FY2019), $17.3M (FY2020) and $12.9M (H1 2021).
  - Loss was $35.3M (FY2019), $29.7M (FY2020) and $80.7M (H1 2021).
  - The SPAC deal with Queen's Gambit implied a $1.5 billion equity value.
  - Projected gross revenue was $47M (2021E) rising to $1,304M (2025E).
  - The filing says Swvl relies "in part on referrals from existing riders" to enter new areas (same source).
- **reported** Swvl listed in March 2022 at $10 a share and traded between $4 and $8. On 2022-05-30 it announced cuts of 32% of staff (it had over 1,330 employees) (source: https://techcrunch.com/2022/05/30/swvl-plans-to-lay-off-32-of-its-team-two-months-after-going-public/, read 2026-12-13).
- **verified** From the FY2024 20-F:
  - Swvl did a 1-for-25 reverse split on 2023-01-25 and moved to the Nasdaq Capital Market.
  - It "currently operate[s] in Egypt and Saudi Arabia" and opened a Riyadh regional HQ in October 2024.
  - FY2024 revenue was $17.21M, of which B2B was $12.98M and B2C $4.23M.
  - FY2024 loss was $10.3M. The FY2023 profit of $3.1M came "mainly" from creditor waivers.
  - Accumulated losses reached $339.9M (source: https://www.sec.gov/Archives/edgar/data/1875609/000110465925030732/swvl-20241231x20f.htm, read 2026-12-13).

**Analysis**
- (analysis) The early growth was local fit. Fixed-route minibuses served commuters who rarely took Careem, at a price below ride-hailing.
- (analysis) What failed: projections of 28 times revenue growth in four years, funded acquisitions in Europe and Latin America, then a collapse back to two countries. What remains is the B2B business (corporate and school transport).
- (analysis) The lesson for a $0 company: do not announce plans for many countries. Keep the offer that pays (Wasl Plus) small and in one market.

### Tabby (2019) and Tamara (2020), Saudi and UAE BNPL

**What happened**
- **reported** Hosam Arab, former CEO of Namshi, founded Tabby in late 2019, and it went live in early 2020. The local problem was cash: at Namshi, 80% of transactions were cash. By 2021-08-04 Tabby had 400,000+ active shoppers, about 3,000 app installs a day and 2,000+ brands, and had raised $50M at a $300M valuation (source: https://techcrunch.com/2021/08/04/dubai-based-buy-now-pay-later-platform-tabby-raises-50m-at-300m-valuation/, read 2026-12-13).
- **verified** 2025-02-12: Tabby raised a $160M Series E at a $3.3B valuation. At that point it had 15 million+ registered users, 40,000+ sellers (SHEIN, Amazon, IKEA, noon) and over $10B in annualized sales, in Saudi Arabia, the UAE and Kuwait (source: https://tabby.ai/en-KW/newsroom/series-e-funding, read 2026-12-13).
- **reported** Tabby moved its HQ from Dubai to Riyadh to list on the Saudi Exchange. Arab said its IPO plans "remain unchanged" (source: https://techcrunch.com/2025/02/11/tabby-lands-160m-at-a-3-3b-valuation-as-it-expands-beyond-bnpl/, read 2026-12-13). It hired HSBC, JPMorgan and Morgan Stanley for the IPO (source: https://www.financemiddleeast.com/news/tabby-eyes-2026-ipo-as-valuation-climbs-to-3-3-billion/, read 2026-12-13).
- **verified** 2026-06-29: Tabby received SAMA consumer and SME finance licences, after leaving the SAMA sandbox and getting a BNPL licence in 2025. It reported 25 million+ users and 65,000+ businesses (source: https://tabby.ai/en-KW/newsroom/finance-licences-ksa, read 2026-12-13).
- **verified** 2026-09-14: Tabby raised $233M at a $6.5B valuation. It says it has been "profitable since 2023" and reports $18B+ annualised volume, 25 million registered users and 70,000 partners. The release does not mention an IPO (source: https://tabby.ai/en-KW/newsroom/series-f, read 2026-12-13).
- **verified** Tamara was founded in late 2020 in Riyadh by Abdulmajeed Alsukhan, Turki Bin Zarah and Abdulmohsen Al Babtain. On 2023-12-18 it raised a $340M Series C (SNB Capital, Sanabil/PIF) and became the first Saudi fintech unicorn. At that point it had 10M+ users and 30,000+ merchants, and "over one-third" of users started shopping in Tamara's own app. The release cites SAMA's count of Saudi BNPL users: 76 thousand (2020), 3 million (2021) and 10 million (2022) (source: https://tamara.co/en-sa/blog-post/tamara-series-c, read 2026-12-13).
- **verified** 2025-09-15: Tamara secured an asset-backed facility of up to $2.4B (Goldman Sachs, Citi, Apollo) and reported 20M+ customers and 87,000+ merchants (source: https://tamara.co/en-sa/blog-post/tamara-secures-up-to-2-4-billion-dollar-facility, read 2026-12-13). On 2026-08-03 it got an A- rating and reported 25M+ customers and 130,000+ merchants (source: https://tamara.co/en-sa/blog-post/tamara-achieves-investment-grade-credit-rating, read 2026-12-13).

**Analysis**
- (analysis) Distribution came through merchants. Each checkout button showed the brand to every shopper of that store. Later the shopping app sent traffic back to merchants, so the network fed itself.
- (analysis) Local fit: interest-free plans (both companies stress Shariah compliance), regulator licences and Vision 2030 language.
- (analysis) What a $0 software company cannot take: both companies run on lending capital (billions in debt). What it can take: be present where buyers already decide, for example a "Search with Nour" or "Ask Wasl" entry point inside partner sites, and speak the regulator's language in Saudi Arabia.

### Snapchat in Saudi Arabia and the Gulf

**What happened**
- **reported** (Snap press release text) On 2022-03-07, Snap said its "monthly addressable reach" in Saudi Arabia had reached 20 million, covering 90% of 13 to 34 year-olds. It said the product's core is "visual communication with one's closest friends and family". During Ramadan 2021, Saudi users viewed AR Lenses over 90 billion times. Snap also said more people in KSA watch Discover daily than any of the top ten TV channels (source: https://www.tradearabia.com/News/260894/Saudi-Arabia%E2%80%99s-Snapchat-community-hits-20m-milestone, read 2026-12-13).
- **reported** In November 2024, Snap opened a Saudi office and the "Majlis Snap" creator hub in Diriyah's JAX District, with Evan Spiegel attending, as part of a partnership with the Ministry of Culture. It reported 25 million monthly users who open the app about 50 times a day (source: https://www.arabnews.com/node/2580293/media, read 2026-12-13; https://english.aawsat.com/business/5177884-snapchat-strategy-backs-saudi-arabia%E2%80%99s-digital-economy-tech-transformation, read 2026-12-13). The Saudi Press Agency headline gives "26 Million Users" (body did not load) (source: https://www.spa.gov.sa/N2448478, read 2026-12-13).
- **verified** (NU-Q survey) In 2017, 64% of internet users in Qatar used Snapchat, and 93% used WhatsApp (source: https://www.mideastmedia.org/survey/2017/chapter/focus-on-qatar/, read 2026-12-13).

**Analysis**
- (analysis) Snapchat fits a private, family-centred culture: messages to close circles, content that disappears, and Ramadan as the peak season. Saqr Tech's films should be vertical, sound-off and timed for Ramadan, and Snapchat should rank first in Saudi Arabia, not Facebook.

### Telegram, WhatsApp and blocked calls

**What happened**
- **verified** Durov, 2017-04-18: "In countries like Saudi Arabia, Telegram traffic is throttled"; Oman blocks it; Iran had "some 40 million active users" and Telegram voice calls were blocked there (source: https://t.me/s/durov?before=60, post 49, read 2026-12-13).
- **verified** On 2017-10-29 Durov wrote that BBC Persian's Telegram channel had "almost a million followers" in Iran, where the BBC site is blocked (post 66, same page). On 2017-12-31 he wrote that Iran began blocking Telegram after he refused to close protester channels (post 69) (source: https://t.me/s/durov?before=71, read 2026-12-13).
- **verified** On 2021-01-12, 8% of 25 million new users in 72 hours came from MENA (source: https://t.me/durov/147, read 2026-12-13). On 2025-03-19 Telegram passed 1 billion monthly users. On 2026-04-04 Durov claimed "50M members of the Digital Resistance in Iran" use it via VPNs. On 2026-11-18 he posted "Iraq blocked Telegram (2nd time this year)" (source: https://t.me/s/durov, read 2026-12-13).
- **UNVERIFIED** No Durov post giving Telegram user numbers for Egypt or the Gulf was found.
- **reported** WhatsApp leads among Arab youth: 82% use it daily, and 98% do in Saudi Arabia, where Snapchat is second at 84% (Arab Youth Survey, 2022-09-22) (source: https://www.arabnews.com/node/2167336/media, read 2026-12-13).
- **reported** UAE: WhatsApp calls are blocked because only licensed operators may provide VoIP (TRA quote, 2017-06-22) (source: https://www.thenationalnews.com/uae/uae-residents-welcome-unblocked-whatsapp-voice-calls-1.92973, read 2026-12-13). As of early 2026 calls were still blocked, and residents use licensed apps such as BOTIM (source: https://timesofindia.indiatimes.com/world/middle-east/can-you-use-whatsapp-web-voice-and-video-calls-in-the-uae-after-recent-updates/articleshow/128382101.cms, read 2026-12-13). The TDRA FAQ did not load: **UNVERIFIED** at primary level.

**Analysis**
- (analysis) Blocks change which apps people use. Users move to VPNs, licensed local apps or channels. A privacy-first blocker (SShield) and an AI assistant both need to keep working on restricted networks.
- (analysis) WhatsApp and Telegram channels cost nothing to run. Arabic-language channels can be a primary distribution medium, not an afterthought.

### Salla and Foodics (Saudi software that scaled)

**What happened**
- **reported** Salla was founded in 2016 in Makkah by Nawaf Hariri and Salman Butt. In March 2024 it raised a $130M pre-IPO round (Investcorp, Sanabil, STV). At that point it had 80,000+ active merchants and $7B in sales since 2020 (source: https://www.wamda.com/2024/03/saudi-arabia-salla-raises-130-million-pre-ipo-investment, read 2026-12-13). Investcorp's page (undated) now says 100,000+ merchants and $10B+ in sales (source: https://www.investcorp.com/portfolio/salla/, read 2026-12-13).
- **verified** Foodics was founded in 2014. On 2022-04-20 it raised a $170M Series C (Prosus, Sanabil), had processed 5 billion+ orders and had bought POSRocket (source: https://www.foodics.com/press/saas-series-c-funding/, read 2026-12-13). Its website lists support lines in Saudi Arabia, the UAE, Egypt, Kuwait and Jordan, and its menu lists reseller and customer referral programs (same page).
- **reported** H1 2025: 33,500+ active branches (up 23%), $6B GMV and international revenue up 56% (source: https://www.menabytes.com/foodics-h1-numbers/, read 2026-12-13).

**Analysis**
- (analysis) Both started in Saudi Arabia with Arabic-first tools for small businesses, then added payments. Foodics grows through referral and reseller programs, which a one-founder company can copy at $0 (for example, credit for referrals).

### Where MENA users are (DataReportal numbers)

DataReportal "Digital 2026" figures: platform ad reach in late 2025 (October 2025); internet users at the end of 2025. Units are millions. TikTok counts users aged 18 and above only. **verified** as published by DataReportal (sources: https://datareportal.com/reports/digital-2026-egypt, https://datareportal.com/reports/digital-2026-saudi-arabia, https://datareportal.com/reports/digital-2026-united-arab-emirates, all read 2026-12-13).

| Platform (millions) | Egypt | Saudi Arabia | UAE |
|---|---|---|---|
| Internet users | 98.2 | 34.4 | 11.3 |
| Facebook | 51.6 | 17.7 | 9.70 |
| YouTube | 49.3 | 27.5 | 8.37 |
| TikTok (18+) | 48.8 | 38.6 | 12.5 |
| Messenger | 37.0 | 11.1 | 5.65 |
| Instagram | 21.7 | 18.2 | 8.05 |
| Snapchat | 20.6 | 25.3 | 5.13 |
| LinkedIn | 15.0 | 12.0 | 10.0 |
| X | 4.64 | 15.0 | 2.85 |

WhatsApp and Telegram are not in DataReportal's ad-reach data, because neither sells ads there in the same way. For WhatsApp, use the Arab Youth Survey figure above. TikTok's Saudi and UAE figures exceed the adult population (DataReportal flags them with an asterisk).

### Patterns in this group (analysis)

- (analysis) **Founder-led launch in public developer forums works at $0.** Instabug's two Show HN posts and the founders' comment replies are the closest model for Saqr Icons, SShield and Nour.
- (analysis) **The product carries the brand.** Instabug's SDK inside apps and the BNPL buttons at checkout showed the brand at the moment of use. Saqr Tech's equivalents are attribution on icons, a "Search with Nour" link and the shared footers between products.
- (analysis) **Pick the platform per country.** Egypt is Facebook, YouTube and TikTok. Saudi Arabia is TikTok, YouTube and Snapchat (with X much bigger than in Egypt). The UAE is TikTok, LinkedIn and Facebook. WhatsApp is everywhere but works through sharing, not ads.
- (analysis) **Blocks and privacy shape what people use.** Throttling, VoIP rules and Telegram bans pushed people to VPNs, channels and licensed apps. That is a real need for SShield and a reason to keep Wasl usable on restricted networks.
- (analysis) **What failed: scale before fit.** Swvl's seven countries and $1.5B SPAC fell back to two countries. Tabby and Tamara grew market by market under licences. A one-founder company should win one city, one language and one community first.


---

## 9. Patterns across all groups (analysis)

Everything in sections 9 to 11 is analysis, built on the labelled facts in sections 1 to 8. The evidence column names the case and the section where its sources are.

| # | Pattern | Evidence (case, number, date; section) | Usable at $0? | Fits |
|---|---|---|---|---|
| 1 | **Defaults and owned surfaces hold share at scale** | Google's $26.3B partner payments (2021) and the Safari default (over 65% of Apple-device searches) §3; Brave Search grew when the Brave browser switched its default §3; Safe Browsing on 3B devices by being built into three browsers (2017) §5; 6% Acceptable Ads opt-out §5; Edge has about 5% worldwide even as the Windows default (Nov 2026) §4 | Buying one: no. Cross-defaults inside the Saqr family: yes | Nour, SShield, Sadim |
| 2 | **Being the default inside another team's toolkit** | shadcn/ui to Lucide (108,840 to 151.3M weekly downloads, 2023 to 2026) §6; Bootstrap to Font Awesome §6; Tailwind to Heroicons §6; Firefox's resolver program to NextDNS (2019) §5; Firefox, Safari and Chrome to Safe Browsing §5 | Yes, by asking and by pull request; acceptance is not guaranteed | Saqr Icons, SShield, Nour |
| 3 | **Founder posts in builder communities** | Google as a Stanford demo (1998) §3; DuckDuckGo on Hacker News and Reddit (2010 to 2011) §3; Feather 844 HN points (2017) §6; Instabug Show HN (2013, 2016) §8 | Yes | All, first Saqr Icons, SShield, Sadim |
| 4 | **Regional tech-press launch codes and invites** | Careem AED 30 for Wamda readers (2013), Anghami invite code (2012) §7; Arc waitlist and invites (to 2023) §4; WARP waitlist with two-sided referral (2019) §5 | Yes, with free allowance or early access, not cash | Wasl, Nour, Sadim |
| 5 | **Shareable output or a curiosity hook** | ChatGPT 1M users in an hour after image generation (Mar 2025) §1; Perplexity "search yourself" shared in Discord (2022 to 2023) §1; Pi-hole as a photographed weekend project §5 | Yes | Wasl, Nour |
| 6 | **One simple promise people repeat** | DuckDuckGo "Google tracks you. We don't." (2011) §3; Ecosia's trees §3; 1.1.1.1's audited no-logs promise (2018) §5; uBlock Origin's "no donations" (2015 onward) §5 | Yes, if it is provable today | All |
| 7 | **Ready when news happens** | DuckDuckGo after Snowden (1.8M to 3M daily searches, May to June 2013) §3; DeepSeek with the Nvidia sell-off (Jan 2025) §2; Zen as Arc wound down (2025 to 2026) §4; uBlock Origin during the Acceptable Ads backlash (2014 to 2015) §5 | Partly: the event is not controllable, readiness is | Sadim, SShield, Nour |
| 8 | **Public numbers as marketing** | DuckDuckGo's traffic page §3; Kagi's live stats page §3; Opera's monthly "State of the Mobile Web" quoted by press (2009 to 2011) §4; Firefox's download counter (2004 to 2005) §4 | Yes, if the numbers are honest and defined | Nour, Wasl, Sadim |
| 9 | **Visible referral credit** | Spread Firefox referrer points and top-250 list (2004 onward) §4; Brave paid over $12M in BAT for referrals (2018 to 2020) §4; WARP+ 1 GB to both sides §5; Foodics referral programs §8; Swvl relied "in part on referrals" §8 | Non-cash credit: yes. Cash per install: no | Sadim, Wasl, SShield |
| 10 | **Volunteer and give-to-get communities** | Spread Firefox, 50,000+ members and a donor-funded two-page NYT ad (2004) §4; EasyList, 12M+ subscribers (2011) §5; CrowdSec, report attacks to get the blocklist (300,000+ engines, 2026) §5; Lucide as a community fork (2020) §6 | Yes, but it needs review time and written scope | SShield, Saqr Icons, Sadim |
| 11 | **Welcome an abandoned audience** | Vivaldi from My Opera (2014 to 2015) §4; Zen from Arc §4; uBlock Origin from Adblock Plus §5; Lucide from Feather §6 | Yes, when it happens | Sadim, SShield, Saqr Icons |
| 12 | **Fit how people pay and connect** | Opera Mini data savings §4; Careem cash §7; Anghami carrier billing, 51.7% of 2020 subscription revenue §7; Talabat, Souq and Noon cash on delivery §7; Fawry's shops §7; ChatGPT Go at local prices with UPI in India (2025) §1 | Yes for a software payment method | Wasl Plus |
| 13 | **One market deep, then neighbours** | Talabat in Kuwait 2004 to 2012 before expanding §7; Careem Dubai to Doha and Riyadh in about a year §7; Tabby and Tamara market by market under licences §8 | Yes | All |
| 14 | **Pick the platform per country** | Saudi Arabia: TikTok 38.6M, YouTube 27.5M, Snapchat 25.3M, Facebook 17.7M; Egypt: Facebook 51.6M first (late 2025) §8; WhatsApp 98% daily use among Saudi youth (2022) §8 | Yes | All |
| 15 | **Telco, bank and device bundles** | Perplexity with SoftBank, Deutsche Telekom, Airtel, PayPal, Motorola, Samsung (2024 to 2026) §1; Le Chat with Free (2025) §2; Anghami with 45 telcos §7 | Not at scale. A small pilot with one partner, later | Wasl |
| 16 | **Heads of state and national programmes** | Macron for Le Chat (2025) §2; Stargate UAE (2025) §1; Qwant as French government default (2020) §3; Humain and Jais §2 | No | None |
| 17 | **Capital-heavy expansion** | Noon $2.7B raised, not highly profitable (2025) §7; Swvl from seven countries to two, $339.9M accumulated losses (2024) §8; Anghami $89.6M loss and going-concern doubt (2025) §7 | No, and mostly a failure pattern | None |

### Failures worth remembering

| Failure | Case and section | Lesson (analysis) |
|---|---|---|
| A public wrong answer at launch | Bard demo, Alphabet down 7.7% on 8 Feb 2023 §1 | A giant survives it; a small brand may not. Demos use real, checked answers. |
| A hidden money choice | Brave's affiliate autocomplete (2020) §4; Adblock Plus paid allow-listing §5; Tabler's ad line in every SVG (2022) §6 | One hidden choice undoes a trust brand. Say how each product earns, in plain words. |
| Selling the project | Nano Adblocker sale and malicious update (2020) §5; AdBlock sale and new defaults (2015) §5 | A public "never sold" pledge is free and believable. |
| One results supplier | DuckDuckGo's Microsoft tracker exception (2022) and Bing outage (2024); Qwant on Bing §3 | Say where results come from and plan for the supplier failing. |
| Novelty tax | Arc: "too different, with too many new things to learn" (2025) §4 | New ideas stay optional on a familiar base. |
| Solo review bottleneck | Feather: "I don't have a lot of free time to review the overwhelming number of pull requests" (2020) §6 | Written scope and a "no" policy from day one. |
| Spike without retention | DeepSeek daily visits 49M to 29.2M in three days (Jan 2025) §2 | Measure return users, not launch spikes. |
| Data and trust | DeepSeek database exposure and government bans (2025) §2 | Plain data handling is a selling point. |
| Scale before fit | Swvl's $1.3B 2025 revenue projection against $17.2M actual (2024) §8 | Do not announce many countries. |

---

## 10. Mechanics a $0 company can use (analysis)

Each row is a mechanic one founder with no budget can run this year. "Proof rule" means the public form must point at a shipped, dated artifact (`SAQR_TECH.md` §5). None of these is decided.

| Mechanic | What it would look like for Saqr Tech | Products | Precedent (section) | Cost and risk |
|---|---|---|---|---|
| Cross-defaults inside the family | Nour as the visible search inside Wasl and the default in Sadim; SShield inside Sadim; the shared product footers already link the family | Nour, SShield, Sadim | Brave Search in Brave, DuckDuckGo's own browser §3 | Free. Each default must be disclosed and changeable. |
| Founder launch posts | One Show HN and one Arabic developer-community post per product, with the founder answering every comment; a second post at a real milestone | Saqr Icons, SShield, Sadim, Nour | DuckDuckGo, Instabug, Feather §3, §6, §8 | Time. A weak day is likely; retry at the next milestone. |
| Drop-in package and aggregator listings | A Lucide-compatible npm package; Iconify listing; react-icons pull request | Saqr Icons | Lucide, Iconify, react-icons §6 | Free. CC BY 4.0 attribution adds friction compared with MIT or ISC. |
| Ask to be a listed option | Submit SShield lists in DNS-ready and uBlock-compatible formats; apply for Firefox Recommended; ask Firefox forks and routers to list Nour or the lists | SShield, Nour | AdGuard filters used by uBlock Origin, NextDNS in Firefox, DuckDuckGo in Safari §3, §5 | Free. Low odds early. |
| Launch offers through regional tech press | An invite or extra free allowance for readers of one regional tech outlet at a launch | Wasl, Nour, Sadim | Careem, Anghami §7 | Serving cost of the extra allowance. |
| One shareable output | One Arabic ability people want to post (a file read in the browser, a checked answer with sources), shown in short vertical clips | Wasl, Nour | ChatGPT, Perplexity §1 | Time. Must be real and dated (`MARKETING_PLAN.md` §5.4). |
| One promise per product | One provable line each (for example signed lists never sold; files read on the device) | All | DuckDuckGo, Ecosia, 1.1.1.1, uBlock Origin §3, §5 | Free. Breaking it later costs more than not making it. |
| A public numbers page | Live, defined counters (queries a day, list updates, downloads) | Nour, SShield, Sadim | Kagi, DuckDuckGo, Firefox §3, §4 | Free. Only measured numbers, with dates (`GROWTH_PLAN.md` §10.6). |
| Non-cash referral credit | Contributors and referrers credited in release notes or a public list; extra allowance for both sides of a Wasl referral | Sadim, Wasl, SShield | Spread Firefox, WARP+ §4, §5 | Small serving cost. No engagement tricks (principle 3). |
| Give-to-get reporting | Opt-in reports of dangerous Arabic-language sites improve the lists everyone gets | SShield | CrowdSec §5 | Free. Privacy design and abuse review needed. |
| Build in public | Public repositories where possible (SShield and Saqr Icons are public today); contributor guides in English and Arabic | SShield, Saqr Icons, Sadim | Zen, Lucide §4, §6 | Free. Needs review time. |
| Readiness for news moments | A short written note and demo ready for when a big product changes course (an extension ban, a browser wind-down, a privacy scandal) | Sadim, SShield, Nour | DuckDuckGo 2013, Zen 2025, uBlock Origin 2015 §3, §4, §5 | Free. Must not exploit tragedy or name competitors publicly. |
| Owned channels | Email list, RSS (the site already has news RSS), WhatsApp and Telegram channels, which cost nothing to run | All | Talabat newsletter §7; platform risk §1 | Free. |
| Country-specific platforms | Snapchat and TikTok first in Saudi Arabia; Facebook and YouTube in Egypt; LinkedIn and TikTok in the UAE | All | DataReportal §8 | Time. |
| Local content nobody else has | Arabic and dialect examples, local icons (the Saudi package's 40 local icons show demand), Arabic dangerous-site coverage | Nour, Saqr Icons, SShield | Naver, Saudi Platforms Code §3, §6 | Time. |
| Local payment from day one | Wasl Plus in local currency through a local provider (Paymob is the chosen path, `GROWTH_PLAN.md` §13) | Wasl | Anghami, Careem, ChatGPT Go §1, §7 | Fees only. |
| Ramadan and regional dates | Launches and film releases timed to regional seasons | All | Careem's Ramadan soft launch §7; Snapchat in Ramadan §8 | Free. |

## 11. Mechanics a $0 company cannot use (analysis)

| Mechanic | Who used it (section) | Why not | Nearest substitute |
|---|---|---|---|
| Paying for default placement | Google with Apple, Mozilla, Android partners §3; Chrome installer bundles §4 | Billions of dollars; bundling also hurt trust | Cross-defaults inside the family (§10) |
| A homepage seen by billions | Chrome on google.com (2008) §4; Gemini in Search, Android, YouTube §1 | No such surface | The Saqr site's Ask Wasl panel and product footers |
| Platform ownership | Meta AI in WhatsApp; Edge in Windows; Safari's choice list §1, §3, §4 | Not owned | Shareable links into WhatsApp; easy install |
| Telco, bank and device bundles at scale | Perplexity, Le Chat, Anghami §1, §2, §7 | Someone pays for every free seat | One small pilot later, if a partner pays its own cost |
| Paying per install | Brave's referral program, over $12M (2018 to 2020) §4 | Cash | Non-cash credit (§10) |
| Free paid tiers for millions of students | Google's free year, ChatGPT Plus for students §1 | Serving cost | A free tier that needs no card |
| Heads of state and state deals | Macron, Stargate UAE, Humain, Jais, Qwant §1, §2, §3 | Not available, and a national frame breaks `SAQR_TECH.md` §6 | None |
| Big-budget film and print ads | Chrome speed tests (2010), the NYT ad (donor-funded) §4 | Money | Motion-graphic films on owned channels (`brand/films/`); a crowd-funded ad only if a community asks for it |
| Audits and court fights | 1.1.1.1's KPMG audit; Adblock Plus in German courts §5 | Money | Signed, public manifests and open code |
| Paid allow-listing or affiliate revenue | Adblock Plus, Brave §4, §5 | Breaks trust and the principles | None |
| Capital-heavy regional expansion | Noon, Swvl, Careem §7, §8 | Money, and the failure record | One market first |
| Licensed content | Anghami's music licences, Perplexity's publisher disputes §1, §7 | Royalties and legal risk | Link sources; avoid reproducing articles |

---

## 12. Corrections to the brief, conflicts and gaps

**Corrections to the brief** (each verified in its section):
- The Firefox New York Times ad of 16 December 2004 was two pages, not one (§4).
- The Font Awesome 5 Kickstarter closed on 1 December 2016, not in 2017, with $1,076,960 from 35,550 backers; "most funded software Kickstarter" is Font Awesome's own article title (§6).
- Rocket Internet bought Talabat in February 2015, not 2014 (§7).
- Free ChatGPT Plus for every UAE resident is UNVERIFIED: OpenAI's Stargate UAE post says only "enable ChatGPT nationwide" (§1, §2).

**Conflicts between sources:**
- Meta AI's MENA launch: Arab News is cited for 2 February 2025 (§1) and TechCrunch for 24 February 2025 (§2). The rollout was gradual; re-check before using a date.
- Maktoob's sale price: $164 million (Wikipedia) against "$85 million" (TechCrunch's sources) (§3).
- StatCounter shows Firefox at 52.01% in Egypt in January 2022, falling to 1.11% by April: probably a data artifact (§4).
- The Saudi Platforms Code icon package matches Hugeicons in 4,340 of 4,380 names: that comparison is this research's own, not confirmed by the Digital Government Authority (§6).

**Gaps (UNVERIFIED or not found):**
- Reddit refused requests from the research sandbox: subreddit sizes and "grew through Reddit" claims for Zen, Pi-hole and NextDNS are UNVERIFIED.
- Product Hunt, Figma Community and Kickstarter project pages were blocked; launch and install counts that depend on them are UNVERIFIED.
- No primary source for Telegram user numbers in Egypt or the Gulf; no current DuckDuckGo daily totals after November 2022; no Le Chat active-user figure; no country share of chatgpt.com traffic for Arab countries on free pages; no user counts for Firefox forks other than GitHub stars.
- Copilot and Grok were left out: only aggregator numbers were found.
- Careem's full-year losses and Anghami's SPAC reference price were not found on an opened page.
- Ecosia's B Corp status, CleanBrowsing's start date, Phosphor's and Heroicons' designers: UNVERIFIED.

**To re-check before any decision rests on them:** the Microsoft adoption percentages (they move each quarter), StatCounter and Similarweb ranks (monthly), store install counts (live), and anything above marked reported where a primary source may exist.
