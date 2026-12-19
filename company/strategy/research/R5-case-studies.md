# R5: Case studies for Saqr Tech (successes and failures)

Desk research for Karim Saqr, 2026-12-18. Research only: no code, no repository changes.

## How to read these notes

- Each fact has its source URL in square brackets.
- Confirmed: the page was opened and the fact read on it. Pages were opened with webfetch; when webfetch returned HTTP 429 (rate limit), pages were opened with curl from the sandbox and the extracted text was read. Search snippets alone never count as confirmed.
- (secondary): opened, but an encyclopedia, blog or compiler, not the company or a major outlet.
- UNVERIFIED: seen only in search results, or the page blocked automated access (Reuters, Bloomberg, The Guardian, Fast Company, Counterpoint, Britannica, MediaPost, ProPublica, Indie Hackers and others returned 401, 403 or 429).
- Market shares differ by tracker; where it matters both are given.

## 1. Ecosystem builders and "third options"

### 1.1 Xiaomi: MIUI first, then phones
- 16 August 2010: MIUI V0.8.16 released on the MIUI forum to 100 users; the welcome screen showed their names, not a logo; it covered only SMS, contacts and calls [https://www.gizchina.com/2020/08/21/xiaomi-reveals-details-on-the-first-miui-version-released-10-years-ago/] [https://xiaomidna.com/topics/miui-evolution-from-the-first-version-to-the-current-12th-version/ (secondary)].
- A new build every Friday ("Orange Friday"), more than 460 by 2020; the first 100 acted as unpaid product managers, filing bugs daily [https://www.howtheybegan.com/stories/lei-jun-miui-first-100-fans (secondary)].
- Mi 1 phone at 1,999 yuan from August 2011, 300,000 pre-orders in 34 hours [https://en.wikipedia.org/wiki/Xiaomi_Mi_1 (secondary)]. February 2015: MIUI passed 100 million activated accounts, but 87 million Xiaomi phones had shipped and only 13 million MIUI users were on other brands [https://technode.com/2015/02/13/xiaomis-custom-android-system-miui-100m-users/].
- April 2018: hardware net margin capped at 5% [https://techcrunch.com/2018/04/25/xiaomi-promises-to-give-money-back-to-customers-if-its-profits-get-too-high/]. 2024: revenue RMB 365.9 billion, internet services RMB 34.1 billion (about 9%), global MAU over 700 million [https://backendnews.net/xiaomi-posts-36-increase-in-revenue-sees-strong-q4-growth/].
- Lesson for Saqr Tech: copy the ritual (named first testers, a fixed weekly build day), not the economics: about 87% of MIUI users came with Xiaomi phones, so the ecosystem was paid for by something people bought.

### 1.2 Samsung
- Founded 1 March 1938 by Lee Byung-chul as a trading company [https://en.wikipedia.org/wiki/Samsung (secondary)]; Samsung Electronics 1969, advised by Sanyo's founder, with a Samsung-Sanyo joint venture [https://en.wikipedia.org/wiki/Samsung_Electronics (secondary)].
- After the 1993 "New Management" speech, about 150,000 defective phones were burned at the Gumi factory in March 1995 [https://www.kedglobal.com/lee-kun-hee-s-legacy/newsView/ked202010260003].
- Own OS failed: Bada peaked near 3% of global smartphone sales in Q3 2012 and was folded into Tizen in 2013 [https://www.makeuseof.com/before-android-won-samsung-had-its-own-phone-os-and-it-almost-worked/ (secondary)]; the Bada developer forum closed in January 2015 [https://www.koreaherald.com/article/3631676].
- Lesson for Saqr Tech: learn from a stronger partner, win on quality; even Samsung could not make its own phone OS stick, so building on Gecko (as Sadim does) is the realistic path.

### 1.3 Huawei HarmonyOS: the forced third option
- Launched mid-2019 after US actions cut Huawei off from Google software [https://www.cnbc.com/amp/2021/02/23/huawei-harmonyos-google-android-rival-to-roll-out-to-phones-in-april.html]; consumer revenue fell to 243.4 billion yuan in 2021, down nearly 50% [https://www.cnbc.com/2022/03/28/huawei-annual-results-2021-revenue-declines-but-profit-surges.html].
- Counterpoint: HarmonyOS outsold iOS in China in all four quarters of 2024; about 4% of the world [https://www.gsmarena.com/harmonyos_surpasses_ios_in_china_android_remains_the_undisputed_global_leader-news-66946.php].
- December 2026: 103 million devices on Android-free HarmonyOS 5 to 7, 12 million registered developers, 460,000 apps, of which just over 17,000 are offered outside China [https://soyacincau.com/2026/12/03/huawei-harmonyos-over-103-million-devices-12-million-developers/].
- Lesson for Saqr Tech: a new platform became real only with a captive home market and a forced break; outside China it is thin. A MENA option should stay compatible with the open web and Firefox add-ons, not ask for a new app world.

### 1.4 Yandex: Russian morphology beat Google at home
- From 1990 Volozh and Segalovich built search at the small firm Arkadia (later CompTek); the engine "was based on the morphology of the Russian language"; Yandex-Web launched 23 September 1997, indexing the Russian web of about 5,000 sites [https://yandex.com/company/history].
- November 2026: Yandex 69.58%, Google 29.04% in Russia [https://gs.statcounter.com/search-engine-market-share/all/russian-federation].
- February 2024: the Dutch parent sold the Russian business for 475 billion rubles (about $5.2 billion), roughly half its market value, under a Russian rule [https://techcrunch.com/2024/02/05/yandex-to-sell-its-remaining-russian-businesses-for-5-2b-half-its-market-value/].
- Lesson for Saqr Tech: the wedge was handling the language better than Google (Nour's Arabic folding and stemming is that wedge); the risk was political, and the founders lost the company.

### 1.5 Naver: Knowledge iN created Korean content
- October 1999: only 159,525 Korean domains and many sites blocked Google; Knowledge iN (2002) helped Naver pass Yahoo (2003) and Daum (2004) [https://www.asianometry.com/p/how-naver-beat-google-search-in-south (secondary)].
- July 2007: 44,000 questions and 110,000 answers a day; Naver handled more than 77% of Korean searches (NYT story) [https://www.taipeitimes.com/News/editorials/archives/2007/07/09/2003368791].
- 2025: Naver 62.9% (58.1% in 2024); March 2026 Naver 63.8%, Google 28.7% (InternetTrend) [https://www.koreatimes.co.kr/amp/business/tech-science/20260416/naver-remains-dominant-player-in-koreas-search-market]; Statcounter shows Google 54.69%, Naver 36.39% for November 2026 [https://gs.statcounter.com/search-engine-market-share/all/south-korea].
- Lesson for Saqr Tech: where the web in your language is thin, create the content (Community Q&A, Wasl answers with sources) and make Nour the best place to find it.

### 1.6 Seznam (Czech Republic)
- 1996 hand-made directory; licensed full-text search from Jyxo; own index only from 2005 (30 million documents); share about 53% in 2000 (Seznam's figure), 42.84% vs Google 54.69% in May 2012, 26% at end 2018 [https://www.searchengines.net/seznam/ (secondary)].
- November 2026: Google 78.87%, Seznam 14.08% [https://gs.statcounter.com/search-engine-market-share/all/czech-republic].
- December 2020: Seznam claimed CZK 9.072 billion from Google for abuse of dominance through Android licensing and app stores [https://blog.seznam.cz/en/2020/12/czech-seznam-cz-sends-over-czk-9-billion-bill-to-google-as-a-damage-compensation-claim/].
- Lesson for Saqr Tech: a local portal (maps, mail, news) held Google off for 15 years, but phone defaults decided; Nour needs default placement in Sadim and Wasl more than small ranking gains.

### 1.7 Baidu
- Founded January 2000 to sell search to Chinese portals; pivoted when portals would not pay; built pay-for-placement search; Nasdaq IPO 5 August 2005 [https://www.ebsco.com/research-starters/history/baidu-inc].
- Share 47% in mid-2006, 64% when Google announced its exit in January 2010 [https://www.forbes.com/2010/01/15/baidu-china-search-intelligent-technology-google.html].
- 2016 Wei Zexi case: paid results capped at 30% of a page; healthcare was 20 to 30% of search revenue [https://www.bbc.com/news/world-asia-china-36248193].
- Lesson for Saqr Tech: selling search to other sites (an API) is a valid first business for Nour; ads on health and sensitive queries can destroy trust, so keep the existing "no sponsored results on sensitive topics" rule.

### 1.8 Who started small and local, and what held Google off
| Company | Small and local start? | What held Google off | Where it weakened |
| --- | --- | --- | --- |
| Xiaomi | Yes: 100 forum users | not search; hardware plus services | software alone did not pay |
| Samsung | No: conglomerate | partnered with Google | own OS failed |
| Huawei | No: telecom giant | sanctions plus China's market | 17,000 apps outside China |
| Yandex | Yes: small firm, morphology | Russian language quality, local services, politics | founders lost it (2024) |
| Naver | Yes: Korean only | created Korean content, closed garden | trackers disagree |
| Seznam | Yes: one founder's directory | Czech portal services | Android defaults: 53% to 14% |
| Baidu | Yes: B2B supplier | Chinese language, Google's exit | ad trust scandal |

Summary: the ones that held Google off combined better local language handling, content or services Google could not index, and control of defaults or politics. Language quality alone did not survive phone defaults (Seznam).

### 1.9 Closest precedents for Sadim plus Nour (added)
- Zoho (India): founded 1996 as AdventNet, renamed 2009, never raised outside equity [https://www.operatorbook.dev/stories/zoho-revenue-14b-number-built-without-vc (secondary)]; more than 150 million users and over 16 data centres, now designing its own servers (June 2026) [https://www.indiatoday.in/technology/news/story/zoho-launches-own-servers-to-cut-ai-infrastructure-costs-sridhar-vembu-career-options-safe-from-ai-2924511-2026-06-10]. Its Arattai messenger reached 7.5 million downloads by 3 October 2025 after ministers endorsed it [https://economictimes.indiatimes.com/tech/technology/arattai-hits-7-5-million-downloads-as-zoho-backed-messaging-platform-trends-on-social-media-app-charts/articleshow/124320866.cms], then left India's top 100: about 13.8 million downloads in October, under 200,000 in early November, MAU near 4 million [https://www.newindianexpress.com/business/2025/Nov/06/from-hype-to-hush-why-zohos-arattai-fell-off-indias-app-charts]. Lesson: the closest living model (non-US, non-China, bootstrapped, many apps on own infrastructure), and proof that patriotic surges do not keep users.
- Cliqz (Germany, Burda): own browser and index; closed April 2020: "several hundred thousand daily users... not enough to run a search engine", and it "failed to convince the political stakeholders" [https://techcrunch.com/2020/05/01/cliqz-pulls-the-plug-on-a-european-anti-tracking-alternative-to-google-search/].
- Qwant (France): launched July 2013; losses EUR 23.5 million (2019) and EUR 13 million (2020) on sales of EUR 7.5 million; now 75% owned by Octave Klaba's holding [https://en.wikipedia.org/wiki/Qwant (secondary)]; 0.82% of French search in November 2026 [https://gs.statcounter.com/search-engine-market-share/all/france].
- Neeva (US): founded 2019, raised $77.5 million [https://en.wikipedia.org/wiki/Neeva (secondary)]; closed June 2023: "it is one thing to build a search engine, and an entirely different thing to convince regular users of the need to switch" [https://www.theverge.com/2023/5/20/23731397/neeva-search-engine-google-shutdown].
- Opera (Norway): after a $1.2 billion deal fell through, sold to a Chinese consortium led by Qihoo 360 for $600 million in July 2016 [https://www.engadget.com/2016-07-18-opera-browser-sold-to-a-chinese-consortium-for-600-million.html].
- Lesson for Saqr Tech: browser plus own search failed even with tens of millions behind it; the index is the cost and switching is the bottleneck. Keep Nour's index narrow (Arabic first) and near zero cost until usage proves demand.

## 2. Arab precedents

### 2.1 Sakhr (Kuwait, then Cairo)
- Founded 1982 as a division of Al Alamiah; Arabic MSX computers (AX-100 shown June 1985); more than two million computers and five million programs sold; first Arabic morphological analyzer 1985 [https://sakhr.ai/history/].
- After the 1990 invasion of Kuwait it moved to Cairo and ended hardware; Arabic OCR 1995, then spell checking, diacritization and machine translation; in 2026 it sells Arabic data for AI training and evaluation [https://sakhr.ai/history/].
- With Windows 3.x Sakhr was first with Arabic support; Microsoft then hired Sakhr's lead Arabic architect and Sakhr sued (an Egyptian engineer's personal account) [https://baheyeldin.com/arabization/microsoft-and-arabization.html (secondary)].
- Why it faded: war, loss of its hardware platform, and the platform owner shipping "good enough" Arabic itself.
- Lesson for Saqr Tech: Arabic quality is a moat only until a platform owner ships Arabic; own the user relationship (accounts, default search, assistant). Sakhr's Arabic data could be a partner for Zaki and Nour evaluation.

### 2.2 Maktoob (Jordan)
- The founders first ran Business Optimisation Consultants in Amman (internet consulting, from 1994); Maktoob launched in 2000 as the first Arabic e-mail [https://thestartupscene.me/BehindTheStartup/From-Maktoob-to-Kambio-Jordan-s-Samih-Toukan-Walks-Us-Through-His-Entrepreneurial-Journey].
- Yahoo bought it in August 2009: 16.5 million users, "one in three people online throughout the Arab world" [https://www.aljazeera.com/news/2009/8/25/yahoo-buys-maktoob]. Price undisclosed: $75 to 80 million per paidContent [https://www.cbsnews.com/news/paidcontent-yahoo-acquiring-arab-portal-maktoob-after-all-around-75m-80m/], $75 to 100 million estimated [https://www.thenationalnews.com/business/maktoob-buyout-clicks-with-yahoo-1.496233]; $175 million (Petra via Bloomberg) UNVERIFIED.
- Lesson for Saqr Tech: one basic Arabic utility reached a third of Arab internet users, funded by consulting; the exit price was modest and the brand went to a US company.

### 2.3 Careem
- Founded 2012 in Dubai as a corporate car booking service; few people had credit cards and "a lot of the transactions are still happening in cash" [https://restofworld.org/2025/careem-ceo-mudassir-sheikha-interview/].
- Uber, March 2019: $3.1 billion ($1.7 billion convertible notes, $1.4 billion cash); 30 million registered users in 120 cities [https://www.cnbc.com/2019/03/26/uber-to-buy-middle-east-ride-sharing-rival-careem-for-3point1-billion.html]. April 2023: e& bought 50.03% of Careem Technologies for $400 million [https://techcrunch.com/2023/04/10/uber-sells-400m-stake-in-careem-super-app-business/].
- Lesson for Saqr Tech: B2B revenue first and building for local habits (cash, phone support) let a regional team beat a richer US rival, which then paid to buy it.

### 2.4 Souq
- Founded 2005 as an auction site in the Maktoob group; fixed-price catalogue from 2010; Souq.com Egypt became Amazon.eg on 1 September 2021, "marking the end of Souq.com" [https://en.wikipedia.org/wiki/Souq_(company) (secondary)].
- Amazon paid $580 million in cash (filings), after reported talks above a $1 billion valuation [https://techcrunch.com/2017/07/03/amazon-souq-com-completed/].
- Lesson for Saqr Tech: the region's best-known e-commerce exit was priced below earlier talk and erased the local brand; if the aim is a lasting MENA institution, set ownership so it cannot simply be bought and renamed.

### 2.5 Anghami
- Launched 2012; claimed about 58% of Middle East music streaming at its Nasdaq listing on 4 February 2022 [https://talks.anghami.com/anghami-lists-on-nasdaq/], through a SPAC at a $220 million valuation [https://techcrunch.com/2022/03/31/all-eyes-are-on-swvl-as-it-starts-trading-on-a-spac-combination/].
- Operating losses $62.1 million (2024) and $87.4 million (2025); fixed-fee OSN+ content deal, piracy, control weaknesses [https://www.stocktitan.net/sec-filings/ANGH/20-f-anghami-inc-files-annual-report-foreign-issuer-d8eacd53f6ff.html]. 30 June 2026: controlling shareholder OSN proposed a take-private at $3.39 a share [https://www.stocktitan.net/news/ANGH/anghami-confirms-receipt-of-preliminary-non-binding-going-private-pruskpjahgp6.html]; OSN's 67% stake UNVERIFIED.
- Lesson for Saqr Tech: owning the Arabic catalogue won share, but licensed content is a cost that grows with use; avoid businesses whose main cost is someone else's content, and do not list early.

### 2.6 Swvl (Egypt): expanding abroad too fast
- Founded 2017 in Cairo; listed on Nasdaq 31 March 2022 via Queen's Gambit, targeting $1.5 billion [https://techcrunch.com/2022/03/31/all-eyes-are-on-swvl-as-it-starts-trading-on-a-spac-combination/].
- November 2022: 20 countries (Germany, Spain, Japan, Argentina, Mexico and more), partly via acquisitions (door2door, Voltlines, Urbvan, Shotl, Viapool); value down to $53 million, shares at $0.40, a Nasdaq warning, a 50% headcount cut after 400+ earlier [https://techcrunch.com/2022/11/28/swvl-reduces-its-headcount-by-50-six-months-after-axing-400-staff/].
- After retreating to business contracts in Egypt and the Gulf: FY2025 revenue $24.2 million (+41%), net income $1.3 million vs a $10.3 million loss [https://www.swvl.com/article/swvl-announces-fy-2025-results-revenue-up-41-to-24-2-million-net-income-1-3-million-ndr-of-128-gcc-revenue-up-122]; Q3 2026 recurring revenue 81%, $15.7 million cash [https://launchbaseafrica.com/2026/11/30/swvl-margins/].
- Lesson for Saqr Tech: 20 countries in five years nearly killed it; profit came from depth in two markets. Grow by depth in one language market, not by country count.

### 2.7 Instabug, now Luciq (Egypt): developer tools sold worldwide
- Began in Egypt in 2012 as a friends' meetings app, pivoted to an in-app bug reporter; more than 25,000 customers and 2.5 billion devices by 2021 [https://www.london.edu/think/iepc-instabug-shake-it-till-you-make-it].
- Public launch February 2016 at Y Combinator; $46 million Series B (May 2022); customers DoorDash, Verizon, Porsche; "profitable at one time", not in 2022 [https://techcrunch.com/2022/05/17/instabug-lands-46m-to-help-keep-your-apps-from-crashing/]. Renamed Luciq in September 2025 [https://dabafinance.com/en/news/instabug-rebrands-luciq-mobile-observability].
- Lesson for Saqr Tech: an Egyptian team can earn dollars from global developers from day one; Nour's API, SShield's lists and TWLM tool calling are candidates.

### 2.8 Fawry (Egypt)
- Founded 2008; August 2019 EGX IPO oversubscribed 30.3 times, 36% of shares (about $100 million), first-day value about $366 million [https://weetracker.com/2019/08/12/cairo-based-fintech-startup-fawry-ipos-at-a-usd-366-mn-market-cap/].
- FY2025: revenue EGP 8.65 billion (+57%), net profit EGP 2.89 billion (+80%); 36 member banks, more than 377,000 agents [https://www.fawry.com/wp-content/uploads/2026/03/Earnings-Release-4Q25-English-1.pdf].
- Lesson for Saqr Tech: built on how Egyptians actually pay (cash at agents), then added banking; local practice compounded for 17 years.

### 2.9 MoneyFellows (Egypt): the gam'eya, digitised
- October 2022: $31 million Series B first close; about 6% fee for early slots; 4.5 million registered users, only 7% monthly active [https://techcrunch.com/2022/10/31/money-fellows-an-egyptian-fintech-digitizing-money-circles-raises-31m-funding/].
- May 2025: $13 million pre-Series C; 8.5 million users; profitable in Egypt; unfilled slots under 10%; expanding abroad [https://techcrunch.com/2025/05/04/moneyfellows-raises-13m-to-take-its-group-savings-model-outside-egypt/].
- Lesson for Saqr Tech: the strongest Egyptian pattern is digitising a habit people already trust; the risk sits with the group, not a balance sheet.

### 2.10 Thndr (Egypt)
- $20 million Series A, February 2022; 87% of users invested for the first time, 40% live outside Cairo and Alexandria, 75% started with under $500 [https://techcrunch.com/2022/02/08/egyptian-investment-app-thndr-nabs-20m-from-tiger-global-prosus-and-others/].
- Lesson for Saqr Tech: a US model adapted to first-timers (education, small tickets) worked; the adaptation was the product.

### 2.11 Breadfast (Egypt)
- Founded 2017 [https://en.wikipedia.org/wiki/Breadfast (secondary)]; $26 million Series A (November 2021); revenue doubled in dollars in FY2023 despite devaluation; 28 fulfilment points, all but one profitable; 500,000 orders a month to about 150,000 users [https://launchbaseafrica.com/2024/04/15/how-egyptian-online-grocery-startup-breadfast-doubled-its-revenue-and-turned-profitable-despite-currency-depreciation/].
- Lesson for Saqr Tech: stayed in Egypt and owned the hard part of its chain; depth beat breadth again.

### 2.12 Vezeeta (Egypt)
- Launched 2012 as "Uber for ambulance", became doctor booking; $40 million Series D (2020), $73 million in total; 50 cities in Egypt, Saudi Arabia, Jordan and Lebanon; cut about 10% of 500 staff in June 2022 [https://techcrunch.com/2022/06/28/egyptian-healthtech-startup-vezeeta-cuts-10-of-500-person-staff/].
- March 2026: an investor's 9% stake implies about $22.4 million, down from about $105 million; Vezeeta is moving into running a physical medical facility [https://launchbaseafrica.com/2026/04/24/78-below-cost-the-unforgiving-math-behind-digital-health-startup-vezeetas-pivot-to-bricks-and-mortar/].
- Lesson for Saqr Tech: regional expansion on venture money did not build a moat; value fell about 79%.

### 2.13 Local practice vs Silicon Valley copy
| Built on local practice | Outcome | Copied the Silicon Valley playbook | Outcome |
| --- | --- | --- | --- |
| MoneyFellows (gam'eya) | 8.5M users, profitable in Egypt | Swvl (SPAC, 20 countries) | 90%+ fall; profit only after retreat |
| Fawry (cash agents) | EGP 2.89B profit 2025 | Vezeeta (multi-country, VC) | value about 79% lower |
| Careem (cash, B2B rides) | $3.1B sale | Anghami (early SPAC listing) | losses, take-private bid |
| Maktoob (Arabic e-mail) | 16.5M users, Yahoo sale | Souq (Amazon model) | $580M sale, brand ended |
| Breadfast, Thndr (local habits) | growing, Breadfast profitable | Instabug (global dev tools) | global customers, $46M raised |
Instabug is the exception: it did not copy a consumer model; it sold a tool to global developers.

## 3. Privacy and independence challengers

### 3.1 Proton
- Beta 16 May 2014 drew 10,000 signups in a weekend; Indiegogo raised over $550,000 from more than 10,000 people [https://proton.me/blog/indiegogo-anniversary-four-years]. More than 1 million users when it left beta in March 2016 (about 22 months); $2 million from CRV and FONGIT [https://techcrunch.com/2016/03/17/protonmails-encrypted-email-service-exits-beta-adds-ios-android-apps/].
- 100 million accounts, 18 April 2023 [https://proton.me/blog/proton-100-million-accounts]; June 2024 the Proton Foundation became main shareholder and no venture investors remain [https://techcrunch.com/2024/06/17/privacy-app-maker-proton-transitions-to-non-profit-foundation-structure/].
- Lumo assistant, 23 July 2025: open-source models, European data centres, no account needed [https://techcrunch.com/2025/07/23/protons-new-privacy-first-ai-assistant-encrypts-all-chats-keeps-no-logs/].
- Paying share: "between 1 and 3 percent, and Proton sits in that bucket" (Andy Yen, August 2026) [https://www.wired.com/story/the-big-interview-podcast-andy-yen-proton/].
- Lesson for Saqr Tech: community money first, one flagship, then a bundle under one account (Proton's path is Wasl's account plus Nour, Sadim, SShield); expect 1 to 3% to pay.

### 3.2 Kagi
- Launched 1 June 2022, paid only; profitable announced May 2024 [https://blog.kagi.com/what-is-next-for-kagi]; June 2025: almost 50,000 customers, "break-even profitable since this time last year", goal 5 million customers for $1 billion revenue [https://blog.kagi.com/first-three-years].
- December 2026: 77,524 members, 951,800 queries a day [https://kagi.com/stats]. Paying share 100%; 1 million not reached after 4.5 years.
- Lesson for Saqr Tech: paid search is a small profitable niche, not a mass market; a paid Nour tier fits power users only, later.

### 3.3 Brave
- Browser launched 20 January 2016 [https://en.wikipedia.org/wiki/Brave_(web_browser) (secondary)]; over 1 million MAU at end 2017 (about 2 years) [https://brave.com/blog/update-brave-browser-and-bat-achievements-in-2017-and-goals-for-2018/]; 100 million MAU and 42 million DAU on 30 September 2025 [https://brave.com/blog/100m-mau/].
- Money: opt-in Brave Ads (users earn BAT), search ads, premium; Sacra estimates $100 million annualized revenue in March 2025 [https://sacra.com/c/brave/]; Brave's own profitability claim UNVERIFIED.
- Lesson for Saqr Tech: a privacy browser with its own search took about 10 years to 100 million users and earns from search ads, not subscriptions.

### 3.4 DuckDuckGo
- First day with over 1 million direct searches: 13 February 2012 [https://avc.com/2012/02/duck-duck-go-passed-1mm-searches-per-day/].
- "Profitable since 2014 and today our revenue exceeds $100 million a year" (2021), from non-tracking search ads [https://spreadprivacy.com/duckduckgrowing/]. Paying share not published.
- Lesson for Saqr Tech: ads matched to the query, not the person, can fund private search; Nour's sponsored results should stay query-only.

### 3.5 Vivaldi
- Version 1.0 April 2016; about 1 million users by January 2017, not profitable, needed 3 to 5 million users; revenue from search engine deals [https://arstechnica.com/information-technology/2017/01/vivaldi-opera-one-million-users/].
- Now 4.0 million users, no external investors, no paid tier [https://vivaldi.com/company/] [https://vivaldi.com/blog/vivaldi-business-model/].
- Lesson for Saqr Tech: a power-user browser grew from 1 to 4 million in about 10 years and lives on search deals; Sadim's money will come from search too.

### 3.6 Signal
- About $50 million a year to run by 2025; funded by donations and "a generous initial loan from Brian Acton"; goal: small donors [https://signal.org/blog/signal-is-expensive/].
- Acton's 2018 loan reached $105 million, "now mostly gift"; real revenue maybe $2 million a year (blogger reading Form 990s, 2023) [https://nelsonslog.wordpress.com/2023/12/08/signal-foundation-financials/ (secondary)]. 2024 revenue $29.4 million vs $38.0 million expenses: UNVERIFIED.
- Lesson for Saqr Tech: private communication at scale without ads needs a patron; with none, every free feature needs a cost cap.

### 3.7 Mastodon
- Announced 6 October 2016; 1,627,557 registered users on 3,460 servers by October 2018 [https://blog.joinmastodon.org/2018/10/mastodons-2-year-anniversary/]; 1 million on 1 December 2017 (about 14 months) [https://en.wikipedia.org/wiki/Mastodon_(social_network) (secondary)].
- 2024: 9.10 million accounts; MAU fell from 1.51 million (January) to 938,000 (December); revenue EUR 2.2 million; Patreon EUR 248,531; under 1% of users donate regularly [https://joinmastodon.org/reports/Mastodon%20Annual%20Report%202024.pdf].
- Lesson for Saqr Tech: spikes from a rival's crisis fade, and donations cover under 1% of users; Community should not depend on donations.

### 3.8 Ecosia
- Founded 2009 in Berlin; 20 million MAU; all profits to climate action; more than 215 million trees [https://companies.ecosia.org/hubfs/143969174/External%20assets%20for%20companies/Ecosia-Search-Engine-InfoDoc-FAQ.pdf?hsLang=en]; it already reported 20 million in 2022 [https://www.computing.co.uk/news/4051082/green-search-engine-ecosia-jump-user].
- Steward ownership since 2018 through a Purpose Foundation golden share [https://purpose-economy.org/en/companies/ecosia/]. Income EUR 1.39 million (2015) to EUR 43.24 million (2025), flat at about EUR 34 to 35 million in 2022 to 2024 [https://www.operatorbook.dev/stories/ecosia-revenue (secondary, summing Ecosia's monthly reports)].
- Lesson for Saqr Tech: a clear purpose recruits users but users plateaued; purpose needs product gains.

### 3.9 Summary: paying share and time to 1 million
| Product | Start | Time to 1 million | Size now | Share paying | Money |
| --- | --- | --- | --- | --- | --- |
| Proton | May 2014 | about 22 months | 100M accounts (2023) | 1 to 3% | subscriptions |
| Kagi | June 2022 | not reached | 77,524 members | 100% | subscriptions |
| Brave | January 2016 | about 2 years (MAU) | 100M MAU (2025) | not published | search ads, opt-in ads |
| DuckDuckGo | 2008 | users not published; 1M searches a day Feb 2012 | not published | not published | contextual ads |
| Vivaldi | April 2016 (1.0) | about 9 months after 1.0 | 4.0M | 0% | search deals |
| Signal | not found | not found | not published | donors not published | donations, Acton loan |
| Mastodon | October 2016 | about 14 months | 938k MAU (2024) | under 1% donate | donations, grants |
| Ecosia | 2009 | not found | 20M MAU | 0% | search ad share |

## 4. Mascots and characters

### 4.1 Duolingo's owl
- Social-first strategy since 2021, run by a 23-year-old coordinator; 8.2 million TikTok followers by November 2023 [https://www.contagious.com/en/article/news-and-views/duolingo-social-media-marketing].
- 11 February 2025 "Duo is dead": mentions up about 25,560% that day, about 169,000 mentions over 4 to 17 February [https://www.meltwater.com/en/blog/duolingo-dead-mascot-campaign]. The Q1 2025 letter says it "generated 1.7 billion organic impressions", the company "spent practically nothing on it", and DAU reached 46.6 million, up 49% (quoted in [https://w2d1.media/content-machine/duolingo/] and [https://christopholivierconsulting.com/dtc-brand-marketing-spend/]; the letter itself blocked automated access).
- What went wrong: the April 2025 "AI-first" memo caused a backlash and the company stopped edgy posts [https://www.customerexperiencedive.com/news/duolingo-ai-first-consumer-backlash-lessons/757133/]; the Q3 2025 letter blamed slower DAU growth partly on posting less "unhinged" content, and by June 2026 performance-marketing spend had tripled [https://w2d1.media/content-machine/duolingo/].
- Lesson for Saqr Tech: a character with a voice is a near-free channel, but it amplifies whatever the company does; one tone-deaf decision turned it.

### 4.2 Mailchimp's Freddie
- Brand rule: the name is always paired with Freddie, "always winking" [https://mailchimp.com/about/brand-assets/]. "Did You Mean MailChimp?" reached 334 million people by mid-2017 vs 36 million for the previous best campaign [https://www.entrepreneur.com/starting-a-business/why-mailchimps-insane-fake-ad-campaign-paid-off/294550]. Ben Chestnut drawing the first Freddie in 2001: UNVERIFIED.
- Lesson for Saqr Tech: a bootstrapped company kept one character for 20 years; consistency, not budget.

### 4.3 Firefox's fox
- Logo by Jon Hicks, chosen 2 January 2004: "A firefox is actually a cute red panda" but a fox read better [https://hicks.design/journal/firefox-logo].
- December 2004: a two-page NYT ad listing thousands of donors, organised by Spread Firefox (50,000+ members) [https://blog.mozilla.org/press/2004/12/mozilla-foundation-places-two-page-advocacy-ad-in-the-new-york-times/]; 100 million downloads by October 2005 [https://blog.mozilla.org/press/2005/10/firefox-surpasses-100-million-downloads/].
- Lesson for Saqr Tech: the bigger asset was a community that felt ownership (names in the ad); the Community forum and named testers can play that role.

### 4.4 Others and evidence
- Reddit's Snoo was doodled by co-founder Alexis Ohanian in a marketing class and used from the 2005 launch [https://www.wired.com/story/the-transformative-power-of-reddits-alien-mascot/].
- System1 with IPA data (September 2019): campaigns with a recurring character were 37% more likely to report market share gains and 30% more likely to report profit gains; use fell from 41% of IPA entries (1992) to 12%, and 4% of US ads [https://martechseries.com/analytics/behavioral-marketing/memorable-characters-ads-boost-chances-profit-30-just-4-us-brands-using-says-system1/]. Caveat: large advertisers, correlation only.
- Did a mascot help a small company? Mailchimp and Reddit used characters from day one at near-zero cost; Duolingo's breakthrough came at scale. No case shows a mascot rescuing a weak product.
- Lesson for Saqr Tech: Wasl's character and Actopoth's octopus already exist; give one character a stable voice per product, and never let it joke about anything the company cannot defend.

## 5. Products funded by services, and open source that earns

### 5.1 Mailchimp
- Ben Chestnut and Dan Kurzius ran the Rocket Science Group web design agency and built Mailchimp on the side; founded 2001 in Atlanta [https://mailchimp.com/about/].
- Freemium on 1 September 2009: 85,000 users, more than 450,000 a year later [https://web.archive.org/web/20111231171025/http://blog.mailchimp.com/going-freemium-one-year-later].
- Intuit agreed to pay about $12 billion in cash and stock (September 2021) [https://investors.intuit.com/news-events/press-releases/detail/162/intuit-to-acquire-mailchimp]; in November 2026 Intuit agreed to sell it to Bending Spoons for $3.68 billion, under a third of the price [https://www.cnbc.com/2026/11/19/intuit-mailchimp-sale-bending-spoons.html].
- Lesson for Saqr Tech: agency cash can fund a product for years without investors, and a free tier multiplied users five times in a year.

### 5.2 37signals and Basecamp
- Web design firm founded 1999 [https://en.wikipedia.org/wiki/37signals (secondary)]; "We did client work until Basecamp revenue was able to support our expenses"; four people and one server at Basecamp's launch in February 2004 [https://signalvnoise.com/posts/650-ask-37signals-how-to-go-from-clients-to-products].
- 2021: after banning political talk at work, one third of the company resigned [https://en.wikipedia.org/wiki/37signals (secondary)].
- Lesson for Saqr Tech: client work pays until the product pays; then stop.

### 5.3 MENA: Maktoob and InstaDeep
- Maktoob grew out of the founders' Amman consulting firm (see 2.2).
- InstaDeep: founded in Tunis in 2014 with "two laptops, $2,000"; bootstrapped until 2018; published AI research brought clients such as DeepMind, Google and BioNTech [https://techcrunch.com/2023/01/31/instadeeps-acquisition-is-a-classic-case-of-an-african-startup-gone-global/]; BioNTech bought it for up to GBP 562 million in January 2023 [https://techcrunch.com/2023/01/10/biontech-acquires-tunisian-born-and-u-k-based-ai-startup-instadeep-for-562m/].
- Lesson for Saqr Tech: published model research (Zaki, TWLM) can bring paying clients from abroad.

### 5.4 Open source that earns
- Red Hat: subscriptions; FY2019 revenue $3.4 billion; IBM closed its $34 billion purchase on 9 July 2019 [https://www.redhat.com/en/about/press-releases/ibm-closes-landmark-acquisition-red-hat-34-billion-defines-open-hybrid-cloud-future] [https://www.ibm.com/investor/news/ibm-completes-acquisition-of-red-hat].
- Discourse (open-source forum): hosting, about $120,000 a month in May 2017 [https://en.wikipedia.org/wiki/Discourse_(software) (secondary)]; $20 million Series A in August 2021 [https://blog.discourse.org/2021/08/discourse-series-a/].
- Ghost: non-profit since 2013 that "can never be bought or sold"; live $11,094,112 annual run rate, 29,915 customers, 100 million+ installs [https://ghost.org/about/].
- Plausible: bootstrapped team of four; $1 million ARR in June 2022; more than 7,000 paying subscribers; a year to reach $400 a month [https://plausible.io/blog/open-source-saas].
- Lesson for Saqr Tech: open code plus paid hosting works for tiny teams; SShield (MPL-2.0) with a hosted service follows the Ghost and Plausible pattern.

## 6. The most decision-relevant lessons for Saqr Tech
1. Named testers and a weekly build day, but a paid product to fund it (Xiaomi, 1.1).
2. Win on Arabic quality and Arabic content (Yandex, Naver, 1.4 and 1.5).
3. Defaults decide search share; Sadim and Wasl must carry Nour (Seznam, 1.6).
4. Browser plus own search burns money; keep the index narrow and cheap (Cliqz, Qwant, Neeva, 1.9).
5. Stay compatible; a new platform needs a captive market (HarmonyOS, Samsung, 1.2 and 1.3).
6. Digitise local habits; depth before countries (MoneyFellows, Fawry vs Swvl, Vezeeta, section 2).
7. Exits to giants end local brands; choose ownership early (Souq, Maktoob, Proton, Ecosia, Ghost).
8. Expect 1 to 3% to pay (Proton, Mastodon, Kagi).
9. Query-only ads and search deals fund private products (DuckDuckGo, Brave, Vivaldi).
10. Community money and ownership first (Proton crowdfunding, Firefox ad).
11. A mascot is cheap reach that amplifies mistakes (Duolingo).
12. Services fund products (Mailchimp, 37signals, Maktoob, InstaDeep).
13. Open source plus hosting earns at small scale (Ghost, Plausible, Discourse).
14. Arabic support alone is not a moat (Sakhr).
15. Patriotic surges fade without parity (Arattai).

## 7. Not verified
- Maktoob at $175 million (Bloomberg, Petra); OSN's 67% of Anghami; Careem deal closing date; Brave's own profitability claim (MediaPost blocked); Signal's 2024 Form 990 figures (ProPublica blocked); Counterpoint's exact 2024 HarmonyOS share in China; Ben Chestnut drawing the first Freddie (X); Thndr's 2026 user count (FT); a December 2026 report of a $60 million Vezeeta round (af.net), which conflicts with the 2026 valuation data; time to 1 million users for Signal and Ecosia; DuckDuckGo's user count.
- The Duolingo Q1 2025 letter was not opened directly; its quotes were confirmed on two pages that cite it.
