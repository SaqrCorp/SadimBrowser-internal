# R2: Search engines, browsers, content blockers and online communities, 2025 to 2026

Desk research for Saqr Tech (owner Karim Saqr), written 2026-12-18. Research only: no code, no repository edits.

Each bullet is one fact, the date of the fact, and its source. "Opened" sources were fetched and read. "Seen in search" means the fact came from a search-result snippet and the page was not opened. "UNVERIFIED" marks anything I could not confirm at a primary or reliable source. My own analysis is kept apart in section 6.

## 0. Method and caveats

- StatCounter figures were read from the text of StatCounter's own pages on 2026-12-18. The latest full month is November 2026. StatCounter counts page views on sites that run its tracker; "search engine share" means referrals from search engines. It has no "Middle East" region: Egypt sits in Africa, the Gulf states in Asia. Shares under 1% are noisy.
- Stack Overflow counts come from the Stack Exchange API (`/2.3/questions?site=stackoverflow&filter=total` with month start and end), run 2026-12-18. Deleted questions are not counted, so past months read slightly lower than at the time.
- Wikipedia sizes come from each wiki's `siteinfo` statistics API; Firefox-fork installs from the Flathub stats API (`https://flathub.org/api/v2/stats/<app-id>`); both read 2026-12-18.
- Long PDFs (the US v. Google final judgment, the eyeo report, the GASA 2025 report, the Georgetown paper, the EU Commission reply, the CMA consultation, the DOJ appeal brief) were downloaded and searched as text.

## 1. Search

### 1.1 Market share (StatCounter, November 2026)

- Worldwide: Google 91.08%, Bing 4.68%, Yahoo 1.17%, Yandex 1.1%, DuckDuckGo 0.66%, Baidu 0.45% (https://gs.statcounter.com/search-engine-market-share). Opened.
- Egypt: Google 97.38%, Bing 1.56%, Yandex 0.71%, Yahoo 0.18%, DuckDuckGo 0.11%, Petal Search 0.04% (https://gs.statcounter.com/search-engine-market-share/all/egypt). Opened.
- Saudi Arabia: Google 96.32%, Bing 2.22%, Yandex 1.05%, Yahoo 0.2%, DuckDuckGo 0.1%, Petal 0.06% (https://gs.statcounter.com/search-engine-market-share/all/saudi-arabia). Opened.
- United Arab Emirates: Google 96.26%, Bing 2.35%, Yandex 0.93%, Yahoo 0.19%, DuckDuckGo 0.15% (https://gs.statcounter.com/search-engine-market-share/all/united-arab-emirates). Opened.
- Other Arab markets: Jordan Google 97.31%, Kuwait 96.09%, Qatar 96.16% (https://gs.statcounter.com/search-engine-market-share/all/jordan, https://gs.statcounter.com/search-engine-market-share/all/kuwait, https://gs.statcounter.com/search-engine-market-share/all/qatar). Opened.
- Nearest regions (no Middle East region exists): Africa Google 96.66%, Asia Google 93.96% (https://gs.statcounter.com/search-engine-market-share/all/africa, https://gs.statcounter.com/search-engine-market-share/all/asia). Opened.
- Europe for comparison: Google 88.28%, Bing 5.62%, Yandex 2.61%, DuckDuckGo 0.82%, Ecosia 0.5%. France: Ecosia 1.26%, Qwant 0.82%. Germany: DuckDuckGo 1.07%, Ecosia 0.93% (https://gs.statcounter.com/search-engine-market-share/all/europe, https://gs.statcounter.com/search-engine-market-share/all/france, https://gs.statcounter.com/search-engine-market-share/all/germany). Opened.
- South Korea by StatCounter: Google 54.69%, Naver 36.39% (https://gs.statcounter.com/search-engine-market-share/all/south-korea). Korea's local tracker gives Naver far more; see 4.5.
- Where website visits come from, November 2026: worldwide search 90.57%, social 9.37%, AI chatbots 0.06%; Egypt search 79.2%, social 20.75%, AI chatbots 0.05% (https://gs.statcounter.com/search-vs-social-vs-ai-chatbot-market-share, https://gs.statcounter.com/search-vs-social-vs-ai-chatbot-market-share/all/egypt). Opened. AI chat tools send almost no visitors to websites.
- StatCounter's "AI chatbot market share", November 2026: worldwide Gemini 60.38%, Perplexity 29.58%, ChatGPT 4.92%, Claude 4.68%; Egypt Gemini 67.74%, Perplexity 23.67%, Claude 4.67%, ChatGPT 3.46% (https://gs.statcounter.com/ai-chatbot-market-share, https://gs.statcounter.com/ai-chatbot-market-share/all/egypt). Opened, but the page does not state its method and ChatGPT's low figure suggests it counts only referrals that carry a referrer. Use with caution.

### 1.2 AI Overviews and AI Mode: effect on clicks

- Pew Research Center, 22 July 2025 (browsing data of 900 US adults, 68,879 Google searches, March 2025): with an AI summary on the page users clicked a normal result on 8% of visits, against 15% without one; they clicked a link inside the summary on 1% of visits; they ended the browsing session on 26% of pages with a summary against 16%; 18% of searches produced a summary; Wikipedia, YouTube and Reddit were the most cited sources (https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/). Opened.
- Chartbeat data in the Reuters Institute "Journalism, Media and Technology Trends and Predictions 2026" (published January 2026): Google search referrals to more than 2,500 publishers fell 33% globally in the year to November 2025 (US 38%); Google Discover fell 21%; 280 media leaders expect search traffic to fall 43% over three years; ChatGPT was 0.02% of referrals and Perplexity 0.002% (https://pressgazette.co.uk/media-audience-and-business-data/google-traffic-down-2025-trends-report-2026/). Opened.
- Wall Street Journal, as reported by CNBC on 22 July 2026: Google traffic from June 2025 to June 2026 fell 23% for Politico, about 25% for CNN and more than 85% for Business Insider (https://www.cnbc.com/2026/07/22/reddit-stock-google-ai-content-deal.html). Opened.
- Preregistered field experiment by the University of Pennsylvania and Northeastern University (1,100 US adults recruited March 2026, posted August 2026, "AI in Search Reduces Publisher Referrals Without Improving User Experience"): sending every search into AI Mode cut clicks to external sites by 18.8 percentage points; hiding AI features raised them by 8.8 points; AI Mode lowered trust and raised switching to other engines (https://www.techwyse.com/news/search-seo/google-ai-mode-reduces-publisher-clicks-study-2026, https://www.404media.at/en/insights/ai-search-clicks-studies). Summaries opened; the paper itself was blocked (SSRN 403), so UNVERIFIED at source.
- Google began AI Mode in Modern Standard Arabic on 8 October 2025, in a 38-language expansion (https://blog.google/intl/en-mena/product-updates/explore-get-answers/introducing-ai-mode-in-arabic/). Opened.

### 1.3 Complaints about Google result quality

- June 2023: Google's then head of search admitted users were "not quite happy"; users "append" "Reddit" to queries to find human answers; Google launched "Perspectives" in response (https://www.cnbc.com/2023/06/26/google-execs-hope-new-search-feature-will-help-amid-reddit-blackouts.html). Opened. Older figure (2023).
- 2 January 2026: a Guardian investigation found false and misleading health advice in AI Overviews (https://www.theguardian.com/technology/2026/jan/02/google-ai-overviews-risk-harm-misleading-health-information). Opened. Google then removed some health AI Overviews (11 January 2026, https://www.theguardian.com/technology/2026/jan/11/google-ai-overviews-health-guardian-investigation). Seen in search.
- November 2026: Fractl reported search volume across more than a million high-volume keywords fell 29% in the year to April 2026, while Google's CEO said query growth was the fastest in five years and Q3 2026 Search revenue was $63.35 billion (+12%) (reported in https://ppc.land/brave-search-queries-gain-56-in-a-year-to-2-7bn-a-month/). Opened as a secondary report; the underlying studies were not opened.

### 1.4 Kagi

- Paying members: 77,524 on Kagi's live stats page, read 18 December 2026 (https://kagi.com/stats). Opened. About 50,000 in June 2025 (https://en.wikipedia.org/wiki/Kagi). Seen in search.
- Prices: Starter $5 a month (300 searches), Professional $10 a month (unlimited), Ultimate $25 a month; a Family plan exists (https://kagi.com/pricing, https://help.kagi.com/kagi/plans/plan-types.html). Pricing page opened; plan-types page seen in search.
- SlopStop, launched 12 November 2025 (https://blog.kagi.com/slopstop, https://help.kagi.com/kagi/features/slopstop.html). Both opened. How it works:
  - any Kagi user can flag a page, image or video in results as AI slop; Kagi reviews each report with its own signals, typically within a week; several reports on one domain speed review;
  - a domain or channel that is mostly AI-generated ("typically more than 80% across its pages") is labelled AI slop and downranked in web results; subdomains are judged separately; a mixed domain gets page labels only;
  - images and videos confirmed as AI are labelled and downranked; a setting can hide them entirely (off by default);
  - downranking is not removal; a "not AI slop" report triggers re-review; users see the status of their reports in settings;
  - Kagi says it is building "the largest dataset of AI-slop domains" and pairs SlopStop with Small Web, which promotes human-written sites.
- Kagi Small Web, the list of personal sites it promotes, is open source under the MIT licence (https://github.com/kagisearch/smallweb). Opened.

### 1.5 DuckDuckGo

- 18 July 2025: new setting "Hide AI-Generated Images". DuckDuckGo said the filter "relies on manually curated open-source blocklists, including the 'nuclear' list, provided by uBlockOrigin and uBlacklist Huge AI Blocklist" (https://techcrunch.com/2025/07/18/duckduckgo-now-lets-you-hide-ai-generated-images-in-search-results/). Opened. Its help page says it relies on "publicly available lists ... like those provided by uBlockOrigin & uBlacklist Huge AI Blocklist, an open-source blocklist, manually curated by project contributors" (https://duckduckgo.com/duckduckgo-help-pages/results/how-to-filter-out-ai-images-in-duckduckgo-search-results). Opened.
- Both lists come from one project, laylavish/uBlockOrigin-HUGE-AI-Blocklist: a main list plus an optional "nuclear" list of sites that mix real and AI images (for example DeviantArt, ArtStation, stock photo sites), in uBlock Origin and uBlacklist formats. Licence shown on GitHub on 18 December 2026: CC0-1.0, a public-domain dedication (https://github.com/laylavish/uBlockOrigin-HUGE-AI-Blocklist). Opened. An older issue complained that no licence was declared (https://github.com/laylavish/uBlockOrigin-HUGE-AI-Blocklist/issues/65), so record the licence file's commit date before reuse.
- June 2025: DuckDuckGo built a free Scam Blocker into its browser (fake crypto exchanges, fraudulent shops, scareware), sending no tracking data to third parties (https://www.techradar.com/pro/security/forget-chrome-and-edge-this-challenger-browser-now-offers-greater-protection-from-online-scams). Opened.
- Share: 0.66% worldwide, 0.11% in Egypt (section 1.1).

### 1.6 Brave Search

- Index: "40 billion Web pages", with more than 100 million pages added or refreshed a day; Brave calls itself one of three Western indexes at scale and the only one sold through an independent API; Microsoft shut the Bing Search API in August 2025 (Brave blog, 24 February 2026, https://brave.com/blog/search-api-growth/). Opened.
- Queries: more than 1.6 billion a month and over 50 million a day at 30 September 2025; about 8% of daily queries came from other browsers, mostly Chrome (https://brave.com/blog/100m-mau/). Opened. 2.7 billion queries in October 2026, up 56% from 1.73 billion a year earlier, per Brave's press release of 10 November 2026 as reported by PPC Land (https://ppc.land/brave-search-queries-gain-56-in-a-year-to-2-7bn-a-month/). Report opened; the release itself not opened.
- API prices, read 18 December 2026: Search $5 per 1,000 requests at 50 requests a second; Answers $4 per 1,000 queries plus $5 per million input tokens and $5 per million output tokens; Autosuggest and Spellcheck $5 per 10,000 requests; every plan includes $5 of free credit a month, prepaid (https://api-dashboard.search.brave.com/documentation/pricing). Opened.
- July 2026: Chrome added Brave Search to its built-in search engine list (Chrome 151) (https://windowsreport.com/google-chrome-adds-brave-search-as-a-built-in-search-engine/, https://piunikaweb.com/2026/08/04/chrome-adds-brave-search-default-engine/). Seen in search.

### 1.7 European Search Perspective (Ecosia and Qwant)

- 8 November 2024: Ecosia and Qwant announced the joint venture European Search Perspective (EUSP) (https://betterweb.qwant.com/en/2024/11/08/ecosia-and-qwant-join-forces-to-develop-european-search-index/). Seen in search.
- 7 August 2025: Ecosia users in France began receiving part of their results from EUSP's own index, aiming at 30% of French queries by the end of 2025; the index is sold to others through the Staan API ("Search Trusted API Access Network"); EUSP is structured to take outside investment (https://blog.ecosia.org/launching-our-european-search-index/). Opened.
- 30 July 2026: EUSP launched a German index of about one billion pages (Ecosia CEO Wolfgang Oels), with its own ranking; Ecosia phases it in gradually; in March 2026 EUSP wrote to every EU head of government proposing national search indexes as public digital infrastructure; Google still has almost 90% of European search and about 95% on mobile (https://www.heise.de/en/news/Ecosia-and-Qwant-launch-German-web-index-11385019.html). Opened.
- June 2026: the European Parliament switched the default search engine on its devices from Google to Qwant (https://www.wired.com/story/all-the-ways-europe-is-ditching-american-technology/). Opened.

### 1.8 Perplexity

- May 2025: 780 million queries in the month, growing 20% month on month (CEO Aravind Srinivas, 5 June 2025) (https://techcrunch.com/2025/06/05/perplexity-received-780-million-queries-last-month-ceo-says/). Seen in search; widely repeated.
- 12 August 2025: unsolicited $34.5 billion cash offer for Chrome (https://www.reuters.com/business/media-telecom/ai-startup-perplexity-makes-bold-345-billion-bid-googles-chrome-browser-2025-08-12/). Seen in search.
- 2 October 2025: the Comet browser and agent made free to everyone (stated in Amazon's complaint, https://www.courthousenews.com/wp-content/uploads/2026/03/amazon-vs-perplexity-complaint.pdf). Seen in search.
- 22 October 2025: Reddit sued Perplexity and three scrapers (SerpApi, Oxylabs, AWMProxy) for taking Reddit content through Google results (https://www.reuters.com/world/reddit-sues-perplexity-scraping-data-train-ai-system-2025-10-22/). Seen in search.
- Amazon v. Perplexity: the district court granted Amazon a preliminary injunction against Comet's shopping agent on 9 March 2026; the Ninth Circuit vacated it on 4 August 2026, holding that when a user tasks the agent it is "the user who 'accessed'" Amazon under the CFAA; contract and other claims stay open, and more autonomous agents could still be liable (https://www.cooley.com/news/insight/2026/2026-08-06-ninth-circuit-rules-on-ai-agent-access-to-third-party-websites-under-cfaa). Opened.
- December 2026: Srinivas said a round valued Perplexity at $35 billion with Nvidia backing, revenue "up 4.5 times year-on-year", burn down 47% (https://www.siliconrepublic.com/start-ups/perplexity-hits-35bn-valuation-in-latest-round-says-ceo-ai). Opened. "More than 100 million monthly active users across products" (Financial Times, April 2026, as repeated by statistics sites): UNVERIFIED (paywall).

### 1.9 US v. Google: remedies and what they change

- 2 September 2025 remedies decision: no divestiture of Chrome or Android; Google may keep paying for default placement if the deal is not exclusive and lasts one year or less; exclusive contracts for Search, Chrome, Assistant and the Gemini app are banned; Google must share some index and user-interaction data with "Qualified Competitors" and syndicate results to them; a technical committee oversees; term six years; choice screens were not ordered (https://www.congress.gov/crs_external_products/LSB/HTML/LSB11362.html). Opened.
- Final judgment entered 5 December 2025 (Document 1462) (https://www.justice.gov/atr/media/1421546/dl?inline=). Opened. Key terms:
  - index data at marginal cost within 30 days of a competitor's certification: a DocID per document with duplicates marked, a DocID-to-URL map, first-seen and last-crawled times, spam score and more;
  - user-side data used for Google's GLUE and RankEmbed models, at marginal cost, at least twice;
  - a five-year syndication licence (organic results, query-correction features, Local, Maps, Images, Video and Knowledge Panel content) on financial terms no worse than other customers get, capped at 40% of the competitor's annual US queries in year one and tapering;
  - the default-deal rules apply to agreements "in the United States"; permitted deals must expire after one year and let the browser maker promote rival search and AI products;
  - "Qualified Competitor": meets data-security standards and accepts audits, shows "a plan to invest and compete" in general search or search text ads, "does not pose a risk to the national security of the United States", and re-certifies every year.
- Appeal: Google appealed (D.C. Circuit No. 26-5023) and the government cross-appealed; the DOJ brief filed 21 October 2026 is marked "ORAL ARGUMENT NOT YET SCHEDULED" (https://justice.gov/atr/media/1470911/dl?inline=). Opened.
- 4 December 2026: Brave sued Google in the Northern District of California, relying on Judge Mehta's findings, for damages and an injunction (https://finance.yahoo.com/technology/articles/brave-sues-google-over-alleged-201907768.html). Opened.

### 1.10 Choice screens and small engines

- EU DMA choice screens began in March 2024. StatCounter's European mobile search series: Google 95.82% in February 2024 and 95.86% in November 2026; DuckDuckGo 0.39% to 0.58%; Ecosia 0.22% to 0.47%; Qwant 0.02% to 0.08% (CSV download from https://gs.statcounter.com/search-engine-market-share/mobile/europe). Opened.
- Georgetown Knight Institute paper, January 2026: choice screens "produce measurable effects" but shifts are "typically below 2%" (https://kgi.georgetown.edu/wp-content/uploads/2026/01/The-Magical-Number-2-Minus-Two_Vasqez-Duque_3.pdf). Opened.
- Browser choice screens did more for Firefox: picked "every 10 seconds", more than six million selections; NBER Working Paper 35112 found Firefox daily users in the EU 113% higher than expected on iOS and 12% on Android; desktops (about 310 million in the EU) have no choice screen (Mozilla, 11 May 2026, https://blog.mozilla.org/netpolicy/2026/05/11/six-million-selections-later-how-the-dma-is-giving-people-browser-choice/). Opened; the NBER page itself was blocked.
- UK CMA, 23 September 2026: second consultation on a Google search choice screen for Android and Chrome, shown in fully random order, with eligibility opened to AI assistants; DuckDuckGo backed 12 options (https://assets.publishing.service.gov.uk/media/6ab29c76fe72ed1e2b02eebe/consultation_user_choice_conduct_requirement.pdf). Opened.

## 2. Browsers

### 2.1 Shares (StatCounter, November 2026)

- Worldwide, all platforms: Chrome 69.63%, Safari 16.24%, Edge 5%, Firefox 2.48%, Samsung Internet 2.01%, Opera 1.8% (https://gs.statcounter.com/browser-market-share). Desktop: Chrome 67.65%, Edge 12.61%, Safari 7.63%, Firefox 5.64%, Opera 1.88% (https://gs.statcounter.com/browser-market-share/desktop/worldwide). Opened.
- Europe, all platforms: Chrome 60.36%, Safari 19.21%, Edge 7.04%, Firefox 4.46% (https://gs.statcounter.com/browser-market-share/all/europe). Opened.
- Egypt, all platforms: Chrome 80.56%, Safari 8.71%, Edge 3.45%, Firefox 2.64%, Samsung Internet 2.27%, Brave 1.04% (https://gs.statcounter.com/browser-market-share/all/egypt). Opened.
- Egypt, desktop: Chrome 76.48%, Edge 9.95%, Firefox 7.26%, Brave 3%, Safari 1.49%, Opera 0.8% (https://gs.statcounter.com/browser-market-share/desktop/egypt). Egypt, mobile: Chrome 82.37%, Safari 12.66%, Samsung Internet 3.14%, Firefox 0.32% (https://gs.statcounter.com/browser-market-share/mobile/egypt). Opened.
- Saudi Arabia, all platforms: Chrome 61.23%, Safari 25.53%, Edge 3.04%, "Mozilla" 2.75%, UC Browser 2.21%, Samsung Internet 1.74%. Desktop: Chrome 70.94%, Edge 8.43%, "Mozilla" 8.01%, Safari 6.09%, Firefox 4%, Brave 1.19% (https://gs.statcounter.com/browser-market-share/all/saudi-arabia, https://gs.statcounter.com/browser-market-share/desktop/saudi-arabia). Opened. StatCounter lists "Mozilla" separately from Firefox without defining it on the page.
- UAE, all platforms: Chrome 77.65%, Safari 11.37%, Edge 2.54%, UC Browser 2.54%, Opera 1.92%, Firefox 1.58%. Desktop: Chrome 78.59%, Edge 8.36%, Safari 5.19%, Firefox 4.91%, Opera 1.21%, Brave 0.52% (https://gs.statcounter.com/browser-market-share/all/united-arab-emirates, https://gs.statcounter.com/browser-market-share/desktop/united-arab-emirates). Opened.
- Device split: Egypt mobile 63.73%, desktop 33.54%, tablet 2.74%; Saudi Arabia mobile 64.3%, desktop 34.3%; UAE mobile 69.8%, desktop 29.33%; worldwide mobile 60.9%, desktop 37.52% (https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/egypt and the same path for saudi-arabia, united-arab-emirates, worldwide). Opened.
- Egypt operating systems: Android 56.06%, Windows 29.33%, iOS 10.82% (https://gs.statcounter.com/os-market-share/all/egypt). Egyptian Windows desktops: Windows 11 56.88%, Windows 10 42.15% (worldwide Windows 10 is 25.6%), although Windows 10 support ended 14 October 2025 (https://gs.statcounter.com/windows-version-market-share/desktop/egypt, https://gs.statcounter.com/windows-version-market-share/desktop/worldwide, https://www.microsoft.com/en-us/windows/end-of-support). Opened (Microsoft page seen in search).

### 2.2 AI browsers

- Perplexity Comet: launched July 2025 for top-tier subscribers, free to everyone from 2 October 2025 (section 1.8).
- OpenAI ChatGPT Atlas: launched 21 October 2025 on macOS for Free, Plus, Pro and Go users; agent mode in preview for paid tiers; Windows, iOS and Android "coming soon" (https://openai.com/index/introducing-chatgpt-atlas/). Opened.
- Dia and The Browser Company: Atlassian agreed on 4 September 2025 to buy The Browser Company, maker of Arc and Dia, for $610 million in cash (https://techcrunch.com/2025/09/04/atlassian-to-buy-arc-developer-the-browser-company-for-610m/). Opened.
- Opera Neon: shown May 2025, early access October, public on 11 December 2025 at $19.90 a month (https://techcrunch.com/2025/12/11/opera-wants-you-to-pay-20-a-month-to-use-its-ai-powered-browser-neon/). Opened. A free plan from August 2026 is reported by one review site (https://wetheflywheel.com/en/radar/opera-neon-review/): UNVERIFIED.
- Edge Copilot Mode: launched 28 July 2025 as an opt-in "experimental mode" that reads open tabs and can act on some tasks (https://blogs.windows.com/msedgedev/2025/07/28/introducing-copilot-mode-in-edge-a-new-way-to-browse-the-web/). Opened.
- Gemini in Chrome: introduced September 2025 as a floating window; on 28 January 2026 it moved into a sidebar and Google began "auto browse", an agent for US AI Pro and Ultra subscribers (https://techcrunch.com/2026/01/28/chrome-takes-on-ai-browsers-with-tighter-gemini-integration-agentic-features-for-autonomous-tasks/). Opened.

Security problems reported:

- Brave, 20 August 2025: Comet fed page text to its model without separating it from the user's instructions, so hidden text on a page (or in a Reddit comment) could make it act, for example to reach the user's email (https://brave.com/blog/comet-prompt-injection/). Opened.
- Brave, 21 October 2025: nearly invisible text in screenshots also injected commands into Comet; indirect prompt injection is "a systemic challenge facing the entire category of AI-powered browsers" (https://brave.com/blog/unseeable-prompt-injections/). Opened.
- Brave, 8 June 2026: "Indirect Prompt Injection remains a fundamental security challenge for AI"; on-device models are not immune; Brave also published a prompt-injection flaw in Opera Neon (https://brave.com/series/security-privacy-in-agentic-browsing/). Opened (series page).
- OpenAI, 22 December 2025: "Prompt injection, much like scams and social engineering on the web, is unlikely to ever be fully 'solved'"; the UK NCSC said such attacks "may never be totally mitigated" (https://techcrunch.com/2025/12/22/openai-says-ai-browsers-may-always-be-vulnerable-to-prompt-injection-attacks/, https://openai.com/index/hardening-atlas-against-prompt-injection/). Opened.
- Gartner, 1 December 2025, "Cybersecurity Must Block AI Browsers for Now": default settings "prioritize user experience over security"; AI sidebars send page content, history and open tabs to cloud back ends (https://www.theregister.com/software/2025/12/08/block-all-ai-browsers-for-the-foreseeable-future-gartner/2793276). Report summary opened; Gartner's document is paywalled.
- December 2025: Brave previewed its own agent in a nightly build inside an isolated browsing profile, apart from normal browsing (reported in the TechCrunch Opera Neon article above). Opened.

### 2.3 Firefox and Mozilla

- 26 to 28 February 2025: new Firefox Terms of Use and the removal of "we never sell your data" from the FAQ caused a backlash; on 28 February Mozilla rewrote the licence clause ("This does not give Mozilla any ownership in that content") and explained the legal meaning of "sell" (https://blog.mozilla.org/en/firefox/update-on-terms-of-use/). Opened. Further rewrite 3 March 2025 (https://techcrunch.com/2025/03/03/mozilla-rewrites-firefoxs-terms-of-use-after-user-backlash/). Seen in search.
- 16 December 2025, new CEO Anthony Enzor-DeMeo: "AI should always be a choice, something people can easily turn off", and Firefox "will evolve into a modern AI browser" (https://blog.mozilla.org/en/mozilla/leadership/mozillas-next-chapter-anthony-enzor-demeo-new-ceo/). Opened.
- Community reaction, December 2025: an open letter on r/firefox, "Firefox doesn't need AI, it needs leadership that listens"; the CEO replied that a kill switch was coming (https://www.pcmag.com/news/not-happy-about-firefox-becoming-an-ai-browser-new-ceo-promises-ai-kill, 19 December 2025). Opened. The Reddit post had about 5,100 votes (https://www.reddit.com/r/firefox/comments/1poe7kb/an_open_letter_to_mozillas_new_ceo_firefox_doesnt/). Seen in search.
- Firefox 148, 24 February 2026: an "AI controls" section with one switch that blocks current and future generative AI features (https://www.firefox.com/en-US/blog/ai-controls/). Opened.
- 18 August 2026: "Smart Window" (AI chat over open tabs, browsing "memories") is opt-in, first in the US and Canada, built with Exa, which Mozilla pays; no transcripts kept unless users opt in (https://tech.yahoo.com/ai/meta-ai/articles/mozilla-bringing-ai-firefox-only-130000159.html, a Fast Company syndication). Opened.

### 2.4 Firefox forks

- Flathub installs on Linux, read 18 December 2026 (total, then last month): LibreWolf 2,084,738 and 49,121; Zen 1,551,991 and 43,227; Floorp 492,080 and 7,383; Waterfox 434,699 and 11,179; Firefox itself 12,848,215 and 204,032 (Flathub stats API for io.gitlab.librewolf-community, app.zen_browser.zen, one.ablaze.floorp, net.waterfox.waterfox, org.mozilla.firefox). Opened. Last month, LibreWolf plus Zen equalled about 45% of Firefox's Flathub installs. Linux only, and installs are not active users.
- Zen passed "an estimated 500,000 users" (a team member on Reddit, reported 11 June 2026) (https://piunikaweb.com/2026/06/11/zen-indie-browser-500000-users/). Report opened; the Reddit post not opened: UNVERIFIED.
- No reliable active-user figures were found for LibreWolf, Floorp or Waterfox.

### 2.5 The end of Arc

- 27 May 2025: The Browser Company told Arc members it was no longer actively developing Arc and was moving to Dia (https://browsercompany.substack.com/p/letter-to-arc-members-2025). Seen in search.
- 22 October 2026: Arc will stop working on Mac and Windows on 22 December 2026; accounts are deleted within 30 days; TechCrunch reports the company cited the rising cost of keeping a browser secure in the age of AI and said its engineering and security teams will focus on Dia; users asked for Arc to be open-sourced (https://techcrunch.com/2026/10/22/arc-browser-sunsets-december-22-as-the-browser-company-doubles-down-on-dia/). Opened.

### 2.6 Vivaldi

- 28 August 2025, "Vivaldi takes a stand: keep browsing human": no AI chatbots or agents in the browser; cites Pew's click data and publishers' traffic losses (https://vivaldi.com/blog/keep-exploring/). Opened.
- Users: "officially 4.5 million" in a Vivaldi post of 14 October 2026 (https://social.vivaldi.net/@Vivaldi/117441325947639233); date opened, wording seen in search only. 4 million claimed in March 2026 (https://en.wikipedia.org/wiki/Vivaldi_(web_browser)), seen in search. Partly UNVERIFIED.

### 2.7 Brave browser

- 133.7 million monthly and 56.4 million daily active users "as of Nov 30, 2026" (https://brave.com/transparency/). Opened. 101 million monthly and 42 million daily at 30 September 2025, after about 2.5 million net new users a month for two years (https://brave.com/blog/100m-mau/). Opened.
- How Brave makes money (Brave FAQ): new-tab takeovers, Brave Search Ads and other first-party Brave Ads (opted-in users get 70% of that ad revenue back as BAT); subscriptions (Firewall + VPN, Talk, Leo, Search Premium, Origin); a 1% fee on fiat-to-crypto purchases in Brave Wallet and a fee on creator tips; Search API subscriptions; partnership deals (https://brave.com/faq/). Opened.
- Growth claims: ad revenue up 2.85 times year on year and product listing ads added to Brave Search (press release of 10 November 2026, as reported by https://ppc.land/brave-search-queries-gain-56-in-a-year-to-2-7bn-a-month/). No revenue base published.
- Why Brave is not on Gecko: Brave started on Gecko in 2015, but "Gecko lacked important product features, led to more Web compatibility (webcompat) issues, and overall had poorer performance"; it moved to Electron, then to a Chromium fork (https://brave.com/faq/). Opened.
- 2 November 2026: The New York Times, Daily News, Chicago Tribune and Orlando Sentinel sued Brave in the Southern District of New York: copyright claims over the search index, Ask Brave and the Search API; a DMCA anti-circumvention claim over the browser's paywall blocker (on by default, as Ars confirmed in testing); and claims that Brave blocks the papers' ads while selling its own. The suit says Brave made "more than $100 million" from reselling publishers' work, citing outside estimates (https://arstechnica.com/tech-policy/2026/11/nyt-demands-brave-shut-down-its-paywall-blocker-and-end-deals-with-ai-firms/). Opened.
- 22 July 2025: Brave 1.81 blocks Windows Recall screenshots by default (https://brave.com/privacy-updates/35-block-recall/). Opened.

## 3. Blockers and safety

### 3.1 Manifest V3 and the end of uBlock Origin in Chrome

- Chrome's own timeline: January 2022 the Chrome Web Store stopped taking new Manifest V2 extensions; 31 March 2025 MV2 was disabled with an option to re-enable; 24 July 2025 (Chrome 138) MV2 was disabled everywhere, and Chrome 139 removed the enterprise policy that kept it alive; 31 August 2026 all remaining MV2 extensions were removed from the Chrome Web Store, and existing installs on Chrome 138 or earlier can no longer update or be reinstalled (https://developer.chrome.com/docs/extensions/develop/migrate/mv2-deprecation-timeline). Opened.
- uBlock Origin's README: "Chrome Web Store: Removed on 2026-08-31"; uBlock Origin Lite (MV3) remains; it quotes Microsoft: Edge starts moving consumers off MV2 from August 2026, aiming to finish by the end of 2026, enterprises in early 2027 (https://github.com/gorhill/uBlock). Opened. The full uBlock Origin is still described as a blocker "for Chromium and Firefox".

### 3.2 Ad-blocker use

- eyeo "Ad-blocking report 2026" (May 2026): 1.1 billion ad-blocking users in Q4 2025, 30% of internet users, up 13% since 2023; desktop 448 million (down 4%), mobile 629 million (up 27%), with most mobile blockers in low- and middle-income countries; Acceptable Ads users over 400 million (https://eyeo.com/wp-content/uploads/2026/05/eyeo_2026-ad-blocking-report.pdf). Opened.
- Ad-block rate by country (GWI data in the same report): Egypt 30%, Saudi Arabia 28%, UAE 24%, Morocco 17%, Turkey 32%, USA 33%, Indonesia 41% (same source). Opened.
- GWI via DataReportal: 29.5% of internet users block ads at least sometimes (Q2 2025) (https://backlinko.com/ad-blockers-users). Seen in search.

### 3.3 YouTube against ad blockers

- March 2025: a new banner, "Ad blockers violate YouTube's Terms of Service"; videos do not play until YouTube is allowlisted; YouTube also tested server-side ad insertion, which puts ads inside the video stream (https://adguard.com/en/blog/youtube-new-banner-adblockers-violate-tos.html). Opened (AdGuard is an interested party).
- 11 to 19 February 2026: videos failed to load for ad-block users until filter lists were patched; in late 2026 a fake "Experiencing interruptions?" buffering popup; ReVanced's GitHub repositories were disabled after a DMCA notice in March 2026; YouTube Premium in the US costs $15.99 after an April 2026 rise and Premium Lite $8.99 in 87 countries (https://adblock-tester.com/ad-blockers/youtube-ad-blockers-that-still-work-in-2025/, updated 8 November 2026). Opened, but a secondary tester site: UNVERIFIED at YouTube.

### 3.4 Scam losses

- GASA "Global State of Scams 2025" with Feedzai (7 October 2025; 46,000 adults in 42 markets, including Egypt, Saudi Arabia, the UAE and Türkiye): 57% experienced a scam in 12 months and 23% lost money; an estimated $442 billion lost; shopping scams hit 54% of victims (https://gasa.org/knowledge-base/blog/global-scams-on-the-rise-over-half-of-adults-worldwide-report-scam-encounters, https://gasa.org/knowledge-base/blog/gasa-policy-agenda-2026). Opened.
- Same report, average loss among those who lost money: Saudi Arabia $2,511, second highest after Austria; Egypt $156, among the ten lowest (report PDF copy, https://uploads.agencialupa.org/2025/11/2594f1_94a72790e5cf4d24bc59e521872a4377.pdf). Opened.
- GASA "Global State of Scams 2026" with Outseer (19 November 2026; 58,900 adults in 42 markets): 64% encountered a scam and 9% lost money (a different measure from 2025's 23%, so not directly comparable); in Africa 21% lost money; 55% of those who met a scam engaged with it; 57% of victims found out by themselves; 71% support banks blocking suspected high-value scam payments without asking (https://gasa.org/knowledge-base/blog/global-scams-remain-widespread-nearly-two-in-three-adults-worldwide-report-scam-encounters-9-lost-money). Opened.
- UAE, GASA with Trend Micro (27 January 2026; 1,000 residents): seven in ten met a scam; one scam encounter every three days on average (about 111 a year); one in three lost money; shopping scams hit 70% of victims; 96% take a step to check offers (https://gasa.org/knowledge-base/blog/scams-hit-uae-residents-every-three-days-on-average-new-research-finds). Opened.
- Egypt-wide totals: no primary figure found. An aggregator cites 172,464 cases recorded in 2025 and EGP 11.73 billion lost (https://scamstats.org/country/eg/): UNVERIFIED.

### 3.5 Demand for built-in protection

- 71% of adults support banks blocking suspected scam payments without permission, and 57% of victims discovered the scam themselves (GASA 2026, above).
- UAE residents mostly hold government and police responsible for protecting them, and half of those who reported a scam saw no action or did not know the outcome (GASA UAE, above).
- Vendors are building protection into browsers: DuckDuckGo's free Scam Blocker (June 2025, section 1.5); Brave blocks Windows Recall by default (section 2.7).
- F-Secure (17 September 2025) reported strong US demand, and willingness to pay, for scam protection delivered by service providers (https://company.f-secure.com/en/newsroom/untapped-gold-mine-new-study-shows-urgent-demand-for-scam-protection-critical-growth-opportunity-for-csps). Seen in search.

## 4. Communities and help

### 4.1 Stack Overflow

- New questions per month (my Stack Exchange API count, 18 December 2026): March 2014 207,169 (peak); November 2022 109,113 (ChatGPT launched at the end of that month); November 2023 50,269; November 2024 20,805; November 2025 5,265; December 2025 4,102; June 2026 1,684; October 2026 826; November 2026 725. November 2026 is 99.3% below November 2022.
- Press: December 2025 questions were down 78% on a year earlier (https://www.devclass.com/ai-ml/2026/01/05/dramatic-drop-in-stack-overflow-questions-as-devs-look-elsewhere-for-help/4079575, 5 January 2026). Seen in search.

### 4.2 Reddit

- Q3 2026: 130.3 million daily active uniques (+12%), 515.2 million weekly (+16%), revenue $895 million (+53%) (https://investor.redditinc.com/news-events/news-releases/news-details/2026/Reddit-Reports-Third-Quarter-2026-Results/default.aspx). Seen in search (Reddit's own release and SEC exhibit).
- Reddit Answers (AI search over Reddit, tested from December 2024): 15 million weekly active uniques in Q4 2025, up from 1 million in Q1 2025; 80 million people searched Reddit each week in Q4 2025, up from 60 million (Q4 2025 earnings call, 5 February 2026, https://s203.q4cdn.com/380862485/files/doc_financials/2025/q4/Reddit-Q4-25-Earnings-Call-Transcript.pdf). Opened.
- AI data deals: Google pays about $60 million a year under a 2024 deal; in July 2026 the WSJ reported Reddit had discussed cutting off Google's AI access because AI Overviews cut its search traffic (https://www.cnbc.com/2026/07/22/reddit-stock-google-ai-content-deal.html). Opened. On 17 December 2026 Reddit said the agreement had entered a final 120-day period with renewal unresolved (https://finance.yahoo.com/markets/stocks/articles/reddit-google-risk-explained-data-023239794.html). Opened.
- "Adding reddit to searches": acknowledged by Google executives in 2023 (section 1.3); in 2025 Reddit was among the three sources Google's AI summaries cite most (Pew, section 1.2).
- Reddit is suing scrapers that resell its content through search results (Perplexity, SerpApi and others, October 2025; section 1.8).

### 4.3 Discord

- October 2025: a breach at customer-service vendor 5CA; "approximately 70,000 users ... may have had government-ID photos exposed", photos that had been sent for age-related appeals (https://discord.com/press-releases/update-on-security-incident-involving-third-party-customer-service). Opened.
- February 2026: Discord delayed global age checks after a user backlash; from 23 September 2026 it rolled them out to all users, estimating age from account signals so that "more than 90%" need no ID or face scan; it had already launched checks in Brazil and Texas because of local laws (https://techcrunch.com/2026/09/22/discords-age-verification-era-is-upon-us-despite-community-backlash/). Opened.

### 4.4 Arabic Q&A and help communities

- Arabic is the content language of 0.7% of websites, English 49.4% (W3Techs, December 2026) (https://w3techs.com/technologies/details/cl-ar-, https://w3techs.com/technologies/overview/content_language). Opened.
- Arabic Wikipedia: 1,344,643 articles and 5,858 active users; Egyptian Arabic Wikipedia: 1,634,372 articles (largely bot-made) and 316 active users; English Wikipedia: 7,281,253 articles and 248,840 active users (siteinfo APIs of ar, arz and en.wikipedia.org, 18 December 2026). Opened.
- Hsoub I/O, the Arabic Reddit-style forum, still runs (its feedback community shows 74.3 thousand followers); a member's post titled "حسوب تموت" ("Hsoub is dying"), October 2026, says the platform is dying little by little (https://io.hsoub.com/HsoubIO/185936-%D8%AD%D8%B3%D9%88%D8%A8-%D8%AA%D9%85%D9%88%D8%AA). Seen in search only; the site blocked my requests: UNVERIFIED.
- Ujeeb, Mawdoo3's Quora-style Arabic Q&A, launched with a $23.5 million Series B, still has an App Store listing and its site answers (https://www.menabytes.com/mawdoo3-23-5-million/, https://apps.apple.com/us/app/%D8%A3%D8%AC%D9%8A%D8%A8-ujeeb-%D8%A7%D8%B3%D8%A3%D9%84-%D9%88%D8%A3%D8%AC%D8%A8-%D8%A7%D9%84%D8%A3%D8%B3%D8%A6%D9%84%D8%A9/id1477745548). Seen in search; activity level unknown.
- No current traffic figures were found for Arabic help or Q&A sites. Treat Arabic community health as UNVERIFIED.

### 4.5 Naver Knowledge iN: the local-language precedent

- Knowledge iN launched in October 2002 as a question-and-answer service; in October 1999 Korea had only 159,525 registered domains and an estimated 50,000 useful sites, and many Korean sites blocked Google's crawler; Knowledge iN helped Naver pass Yahoo in 2003 and Daum in 2004 (Asianometry essay, 2021, https://www.asianometry.com/p/how-naver-beat-google-search-in-south). Opened; an essay, not a primary source.
- Naver had 62.86% of Korean search in 2025 (58.14% in 2024), Google 29.55%, per InternetTrend (https://www.koreatimes.co.kr/business/companies/20260104/naver-tops-60-in-koreas-search-market-data, 4 January 2026). Opened. First half of 2026: Naver 64.28%, Google 28.37% (https://asiatimes.com/2026/11/korean-model-for-ai-search-naver-pays-creators-to-feed-its-ai/, 30 November 2026). Opened.
- Naver Mate (announced May 2026): about 20 billion won (about $15 million) a year to around 3,000 creators a month whose Blog, Cafe, Knowledge iN or premium posts are cited in Naver's AI answers; a base of 300,000 won a month, plus 10 million won a month for the top creator in each of ten fields; part of a pledge of 1 trillion won over five years for Naver's content ecosystem (same Asia Times source). Opened.

## 5. What activists and communities talk about

### 5.1 Enshittification

- Cory Doctorow, "Enshittification: Why Everything Suddenly Got Worse and What to Do About It", Farrar, Straus and Giroux (MCD imprint), 7 October 2025, 352 pages, sold without DRM; Verso published the UK edition in October 2025; winner of the 2026 Locus Award for Nonfiction (https://books.google.com/books/about/Enshittification.html?id=eyc4EQAAQBAJ). Opened. Verso page (https://www.versobooks.com/products/3341-enshittification) seen in search.

### 5.2 The "dead internet" idea

- Early September 2025, Sam Altman on X: "i never took the dead internet theory that seriously but it seems like there are really a lot of LLM-run twitter accounts now" (https://time.com/7316046/sam-altman-dead-internet-theory/). Opened.
- Imperva Bad Bot Report: automated traffic passed human traffic at 51% of all web traffic in 2024 (2025 report) and reached 53% in 2025 (2026 report) (https://www.imperva.com/resources/resource-library/reports/2025-bad-bot-report/, seen in search; https://www.imperva.com/bad-bot-report/, opened).

### 5.3 "AI slop" and the words of the year

- 2025: Merriam-Webster chose "slop", defined as "digital content of low quality that is produced usually in quantity by means of artificial intelligence"; Macquarie "AI slop"; Oxford "rage bait"; Collins "vibe coding"; Cambridge "parasocial"; Dictionary.com "67" (https://www.euronews.com/2025/12/15/merriam-websters-2025-word-of-the-year-is-slop, https://www.cnet.com/tech/services-and-software/slop-is-merriam-websters-2025-word-of-the-year-as-ai-content-floods-the-internet/, https://techcrunch.com/2025/12/15/merriam-webster-names-slop-the-word-of-the-year/). Opened. The American Dialect Society also chose "slop" (https://en.wikipedia.org/wiki/AI_slop), seen in search.
- 2026 (newer): Merriam-Webster "agency" (14 December), Oxford "slopaganda", Cambridge "human" (18 November, citing compounds such as "human-written"), Collins "mogging", Macquarie "pervert glasses", Dictionary.com "maxxing" (https://time.com/article/2026/11/19/2026-words-of-the-year-dictionary-collins-cambridge-oxford-merriam/, updated 15 December 2026). Opened.

### 5.4 Digital sovereignty and "European alternatives"

- european-alternatives.eu lists European replacements for US digital products by category (https://european-alternatives.eu/). Opened. The email company Tuta claims the site's traffic rose 1,100% in 2025 (https://tuta.com/blog/boycott-us-choose-european-products): a vendor claim, UNVERIFIED.
- Summit on European Digital Sovereignty, Berlin, 18 November 2025, hosted by Germany and France, more than 900 participants; commitments include open-source tools in public administration (LaSuite, openDesk) and the EU digital identity wallet (https://www.elysee.fr/en/emmanuel-macron/2025/11/18/summit-on-european-digital-sovereignty-delivers-landmark-commitments-for-a-more-competitive-and-sovereign-europe). Opened.
- WIRED, 8 June 2026, documented dozens of moves off US technology: the European Parliament's default search switched to Qwant, the French government's LaSuite office software, the International Criminal Court leaving Microsoft, the Dutch government moving code off GitHub, a European Commission plan to rely less on US technology (https://www.wired.com/story/all-the-ways-europe-is-ditching-american-technology/). Opened.

### 5.5 "Stop Killing Games"

- The European citizens' initiative "Stop Destroying Videogames" collected signatures from 31 July 2024 to 31 July 2025; after national verification it was submitted on 26 January 2026; the Commission's reply C(2026) 4110 of 16 June 2026 says a legal duty to keep sold games playable "is not envisaged"; instead it will start talks by the end of 2026 on an industry code of conduct for games' end of life, and report on the Digital Content Directive by the end of 2026 (https://citizens-initiative.europa.eu/document/download/75d642bc-6ff5-4713-b1cf-14f4aaf15869_en?filename=C_2026_4110_EN.pdf). Opened. Valid signatures: 1,294,188 per the organisers (https://en.wikipedia.org/wiki/Stop_Killing_Games), seen in search.

### 5.6 Age-verification laws and the backlash

- UK Online Safety Act: age checks for adult content enforced from 25 July 2025; Proton VPN said UK sign-ups rose more than 1,400% within minutes, then held about 1,800% above normal (https://www.wired.com/story/vpn-use-spike-age-verification-laws-uk/, 29 July 2025). Opened.
- UK Parliament petition "Repeal the Online Safety Act": 550,136 signatures, now closed; the government replied that it is working with Ofcom on "robust but proportionate regulation", not repeal (https://petition.parliament.uk/petitions/722903, read through its JSON on 18 December 2026). Opened.
- US: the Supreme Court upheld Texas's age-verification law for adult sites, 6 to 3, on 27 June 2025 (Free Speech Coalition v. Paxton, https://www.supremecourt.gov/opinions/24pdf/23-1122_3e04.pdf). Seen in search.
- Australia: from 10 December 2025 social media platforms must take reasonable steps to stop under-16s having accounts (https://www.esafety.gov.au/about-us/industry-regulation/social-media-age-restrictions). Seen in search; the page timed out.
- Discord's ID breach and its September 2026 global age checks (section 4.3) are the most cited example of the privacy risk.

### 5.7 The small or indie web

- Kagi Small Web, an MIT-licensed list of personal sites, feeds human-written posts into Kagi results and is paired with SlopStop (section 1.4). Opened.
- IndieWeb's "Homebrew Website Club" meetings are still scheduled into 2027 (https://indieweb.org/). Opened.
- No reliable size or growth figures were found; claims such as "32,000 personal websites" come from unsourced blogs. UNVERIFIED.

### 5.8 Linux desktop share

- Steam Hardware and Software Survey, November 2026: Linux 4.19% (up 0.23 points), Windows 93.57%, macOS 2.25%; SteamOS is 21.66% of Linux users, CachyOS 16% (https://www.phoronix.com/news/Steam-Survey-November-2026). Opened.
- StatCounter desktop operating systems worldwide, November 2026: Windows 76%, OS X 10.83%, Linux 6.12%, macOS 5.27% (https://gs.statcounter.com/os-market-share/desktop/worldwide). Opened. Egypt desktop: Windows 88.62%, Linux 5.51% (https://gs.statcounter.com/os-market-share/desktop/egypt). Opened.

### 5.9 The Windows 11 backlash

- Forced accounts: Insider build 26220.6772 (6 October 2025) removed the known ways to make a local account during setup, including "OOBE\BYPASSNRO" and "start ms-cxh:localonly" (https://arstechnica.com/gadgets/2025/10/microsoft-removes-even-more-microsoft-account-workarounds-from-windows-11-build/). Opened.
- Recall: Signal blocked it in May 2025; Brave blocks it by default from version 1.81 (22 July 2025); AdGuard followed (https://brave.com/privacy-updates/35-block-recall/ opened; https://www.theverge.com/news/713676/brave-adguard-windows-recall-block-microsoft seen in search).
- "Agentic OS": on 10 November 2025 Windows chief Pavan Davuluri posted that "Windows is evolving into an agentic OS"; replies were overwhelmingly negative ("Straight up, nobody wants this") (https://www.windowscentral.com/microsoft/windows-11/windows-president-confirms-os-will-become-ai-agentic-generates-push-back-online, 11 November 2025). Opened. He then locked replies (https://www.windowslatest.com/2025/11/14/windows-11-agentic-os-ai-upgrade-faces-backlash-microsoft-responds-by-closing-replies/) and said "we know we have a lot of work to do" (https://www.windowscentral.com/microsoft/windows-11/windows-president-addresses-current-state-of-windows-11-after-ai-backlash-we-know-we-have-a-lot-of-work-to-do). Both seen in search.
- Windows 10 support ended 14 October 2025 (https://www.microsoft.com/en-us/windows/end-of-support); 42% of Egyptian Windows desktops still ran it in November 2026 (section 2.1).

## 6. What this means for Saqr Tech (my analysis, not sourced fact)

1. Nour will not win search share. Google holds 96 to 97% in Egypt and the Gulf; Bing, with Microsoft's money, holds 1.6 to 2.4%. Ecosia and Qwant, after a decade, with their own index and EU regulation on their side, hold about 1% in their home markets. Nour's honest job is to be the default inside Sadim, the source Wasl cites, and the best place for one or two narrow Arabic tasks (news headlines, Wikipedia short records). Measure it by how many Sadim users keep it as default, not by market share.
2. No regulator will hand Nour users. The US remedies cover US default deals only, and their data and syndication go to certified competitors that pass audits, show a plan to invest and pose no US national-security risk; syndication is paid. EU and UK choice screens move under 2%. Egypt and the Gulf have no equivalent.
3. Sadim addresses the smallest slice. Desktop is a third of Egyptian traffic and Sadim is desktop only. The one encouraging number: Firefox has 7.3% and Brave 3.0% of Egyptian desktops, above world levels, so a few percent of Egyptian desktop users already pick a non-default browser.
4. The largest risk for Sadim is upkeep, not features. Arc's maker, bought by Atlassian for $610 million, is shutting Arc down, reportedly over the cost of keeping a browser secure; Brave dropped Gecko before its first release over missing features, webcompat and performance; Firefox ESR security releases never stop. A one-person fork is credible only if every ESR security update ships on time, every time.
5. Keep Wasl user-triggered and give it one off switch. Prompt injection is unsolved by its makers' own account, and Firefox's community forced an AI kill switch within ten weeks. A browser that says "the assistant reads only what you attach, and one switch turns it off" is on the right side of both the security evidence and the backlash. Do not ship agentic actions.
6. Built-in blocking is now a real advantage for a Gecko browser, because Chrome has removed full uBlock Origin, and 30% of Egyptian internet users block ads. But stay on the right side of the line drawn by the NYT suit against Brave: no paywall-bypass rules in SShield lists, and no replacing publishers' ads with Saqr Tech's own ads.
7. Scam protection is the strongest local selling point. Saudi victims lose $2,511 on average, UAE residents meet a scam every three days, and people want institutions to block scams for them. SShield's dangerous-site lists and look-alike crawler match that need better than ad blocking does, and the lists can serve users of any browser.
8. Clicks are the currency Arabic publishers are losing. AI answers cut clicks sharply, and AI Mode already works in Arabic. An engine that shows links and sends visitors, and stores only titles and short records, has a real argument with Arabic publishers; an engine that summarises them away does not.
9. Generic Q&A will not grow. Stack Overflow is near zero and big platforms answer with AI. Community should stay a help centre for Saqr Tech's own products. The Naver precedent shows local-language content can be a moat, but it took Naver two decades and now costs about $15 million a year in creator payments alone; with a $0 budget, credit and visibility for Arabic contributors is the most Saqr Tech can offer.
10. Holding identity documents is a liability (Discord). Community's no-email, no-ID design is right; watch for age-check rules in Egypt and the Gulf before they arrive.
11. The activist vocabulary (slop, enshittification, agency, "human") is Western and European. It supports positioning around "human-made, no slop, you control the AI", but I found no evidence that Egyptian or Gulf users choose products for these reasons; test that before building a brand on it. European "sovereignty" demand favours European companies, not Egyptian ones.
12. Paid search is a small niche even at its best (Kagi: about 77,500 payers worldwide). Brave shows ad-funded privacy can scale, but it took ten years, outside funding and its own index; its API at $5 per 1,000 searches is the only independent Western index for hire, and the $5 monthly credit (about 1,000 searches) is the most a $0 budget gets.

## 7. What I could not verify

- Gartner's "Cybersecurity Must Block AI Browsers for Now" (paywalled; summary from The Register only).
- The NBER paper on DMA browser choice screens and the UPenn and Northeastern AI Mode experiment (both blocked; numbers via Mozilla and secondary summaries).
- Perplexity's "more than 100 million monthly active users" (Financial Times, paywalled).
- Brave's 10 November 2026 press release (2.7 billion queries, ad revenue 2.85 times): seen only through PPC Land.
- Brave Search's addition to Chrome's engine list in July 2026 (secondary reports only).
- Vivaldi's 4.5 million users (date of the post confirmed, wording from search), Zen's 500,000 users (secondary), and any user counts for LibreWolf, Floorp and Waterfox.
- Opera Neon's free plan from August 2026 (one review site).
- The Hsoub I/O "Hsoub is dying" post (site blocked) and any traffic figures for Arabic Q&A sites; Ujeeb's activity.
- Egypt-wide scam loss totals (aggregator only).
- YouTube's February 2026 break and price changes (tester site only).
- Stop Killing Games' exact count of valid signatures (Wikipedia, seen in search); Reddit's Q3 2026 figures (seen in search, from Reddit's own release).
- Kagi's June 2025 member count (Wikipedia, seen in search).

