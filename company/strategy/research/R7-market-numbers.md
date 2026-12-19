# R7: Market numbers for Saqr Tech (Egypt, Saudi Arabia, UAE, MENA, world)

Compiled 2026-12-18 for Karim Saqr. Desk research only: no code, no repository touched.

## How these numbers were checked

- Found with web search, then the page itself was opened (webfetch, or a direct HTTP fetch of the same URL from the
  sandbox) and the number was read in the page text, PDF text or the site's own CSV export.
- Labels used on every row:
  - **VERIFIED**: seen on the primary page (the publisher of the data).
  - **SECONDARY**: seen on an opened page that reports someone else's data; the primary was not opened.
  - **UNVERIFIED**: seen only in search snippets, or the page refused access (403, bot wall).
- Two dates per figure where they differ: the period the number describes, and when it was published or read.
- USD conversions use the Central Bank of Egypt buy rate of 17 Dec 2026: **1 USD = 54.0831 EGP**
  (https://www.cbe.org.eg/en/economic-research/statistics/cbe-exchange-rates). Conversions and percentages of wages are
  my arithmetic, marked "calc".

---

## 0. The numbers that matter most

| # | Fact | Number | Source (date) | Label |
|---|---|---|---|---|
| 1 | Egypt internet users | 99.0 million, 82.2% of 121 million people | DataReportal Digital 2027: Egypt, https://datareportal.com/reports/digital-2027-egypt (data Oct 2026, published 5 Nov 2026) | VERIFIED |
| 2 | Saudi / UAE internet users | 35.0 million (99.0%) / 11.5 million (99.0%) | https://datareportal.com/reports/digital-2027-saudi-arabia (5 Nov 2026); https://datareportal.com/reports/digital-2027-united-arab-emirates (4 Nov 2026) | VERIFIED |
| 3 | Mobile share of web page views | Egypt 63.73%, Saudi 64.3%, UAE 69.8%, world 60.9% | StatCounter, https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/egypt (Nov 2026, read 18 Dec 2026) | VERIFIED |
| 4 | Google's search share | Egypt 97.38%, Saudi 96.32%, UAE 96.26%, world 91.08% | https://gs.statcounter.com/search-engine-market-share/all/egypt (Nov 2026) | VERIFIED |
| 5 | Arabic share of websites | 0.7% (English 49.4%) | W3Techs, https://w3techs.com/technologies/overview/content_language (18 Dec 2026) | VERIFIED |
| 6 | EGP to USD | 54.0831 buy / 54.2230 sell | CBE, link above (17 Dec 2026) | VERIFIED |
| 7 | Egypt private-sector minimum wage | EGP 7,000 a month since 1 Mar 2025; EGP 8,500 from 1 Jan 2027 | SEE News, https://see.news/egypt-raises-private-sector-minimum-wage-to-egp-8500-from-january-2027 (15 Nov 2026) | SECONDARY (National Council for Wages decision) |
| 8 | ChatGPT Plus / Go in Egypt (iPhone price) | EGP 999.99 / EGP 249.99 a month | Apple App Store Egypt, https://apps.apple.com/eg/app/chatgpt/id6448311069 (read 18 Dec 2026) | VERIFIED |
| 9 | Egypt adults with an active financial account | 79% (56.4 million of 71.4 million aged 15+) | CBE, https://www.cbe.org.eg/en/news-publications/news/2026/08/06/09/00/financial-inclusion-rates-6-aug-26 (end June 2026, published 6 Aug 2026) | VERIFIED |
| 10 | InstaPay registered users | more than 24 million (through Sep 2026) | CairoScene quoting CBE deputy governor, https://cairoscene.com/News/InstaPay-Transactions-Reach-EGP-7-Trillion-Through-September (10 Nov 2026) | SECONDARY |
| 11 | Working-age people using generative AI | UAE 73.3%, Saudi 31.4%, Egypt 15.5%, world 18.8% | Microsoft AI Diffusion Report Q2 2026, https://www.microsoft.com/en-us/research/wp-content/uploads/2026/09/Microsoft-AI-Diffusion-Report-2026-Q2.pdf (data Jun 2026, published Sep 2026) | VERIFIED |
| 12 | Egypt Thanaweya Amma candidates | 921,709 began the 2026 exams | Egyptian Streets, https://egyptianstreets.com/2026/06/21/ministry-of-education-921709-students-begin-egypts-thannaweya-ammah-2026/ (21 Jun 2026) | SECONDARY (Ministry of Education figure) |
| 13 | Egypt higher-education students | about 4.2 million (2025/2026) | Al Mal quoting CAPMAS, https://almalnews.com/2151188/ (early Dec 2026) | SECONDARY |
| 14 | Egyptian internet users 16+ who paid for any AI tool last month | 9.3% | HeadTopics summary of DataReportal Digital 2027 Egypt (GWI Q2 2026), https://eg.headtopics.com/news/15751606157815872112-90364247 (2 Dec 2026) | SECONDARY |

---

## 1. Internet, phones, social media

### 1.1 Headline counts (DataReportal Digital 2027 series, data October 2026)

Sources:
- Egypt: https://datareportal.com/reports/digital-2027-egypt (published 5 Nov 2026). VERIFIED.
- Saudi Arabia: https://datareportal.com/reports/digital-2027-saudi-arabia (published 5 Nov 2026). VERIFIED.
- UAE: https://datareportal.com/reports/digital-2027-united-arab-emirates (published 4 Nov 2026). VERIFIED.

| Measure | Egypt | Saudi Arabia | UAE |
|---|---|---|---|
| Population (UN, Oct 2026) | 121 million (+1.5% a year) | 35.3 million (+1.7%) | 11.6 million (+1.9%) |
| Median age | 24.7 | 29.7 | 31.6 |
| Cellular mobile connections (GSMA Intelligence) | 128 million (107% of population) | 53.8 million (152%) | 24.9 million (215%) |
| Share of connections on 3G/4G/5G | 96.2% | 99.9% | 100% |
| Internet users | 99.0 million (82.2%) | 35.0 million (99.0%) | 11.5 million (99.0%) |
| People offline | 21.5 million (17.8%) | about 1% | about 1% |
| Social media user identities | 57.5 million (47.7%) | 44.8 million (127%) | 13.7 million (117%) |
| Median mobile download (Ookla, Aug 2026) | 52.32 Mbps | 224.54 Mbps | 675.51 Mbps |
| Median fixed download (Ookla, Aug 2026) | 98.56 Mbps | 174.04 Mbps | 382.40 Mbps |

Notes:
- DataReportal warns that its 2027 figures are not comparable with older reports because sources were revised.
- "Social media user identities" are not unique people; in the Gulf they exceed the population.
- Egypt age mix (UN, end 2026, same page): 0 to 4: 9.9%; 5 to 12: 17.0%; 13 to 17: 10.1%; 18 to 24: 12.0%;
  25 to 34: 14.9%; 35 to 44: 13.6%; 45 to 54: 10.1%; 55 to 64: 7.0%; 65+: 5.4%.
- Egypt's mobile speed is about a quarter of Saudi Arabia's and under a tenth of the UAE's: product pages and model
  downloads must stay light for Egypt.

### 1.2 Smartphone users (no clean count exists; best proxies)

| Proxy | Number | Source (date) | Label |
|---|---|---|---|
| Egypt: active mobile internet subscriptions on handsets (voice and data) | 98.12 million, +7.16% a year (end Sep 2026) | MCIT Q3 2026 bulletin as reported by certi.news, https://certi.news/en/article/19277 (6 Dec 2026) | SECONDARY |
| Egypt: mobile subscriptions | 127.33 million, 113.18% penetration (end Sep 2026) | same | SECONDARY |
| Egypt: data-only subscriptions on non-phone devices | 2.56 million (end Sep 2026) | same | SECONDARY |
| Low and middle income Arab economies (Egypt included): adults owning a phone | 90%; two in three phone owners have a smartphone; 68% of adults use the internet (2024) | World Bank Global Findex 2025 regional note, https://thedocs.worldbank.org/en/doc/145df06f1b02813f508616d49c7d37d3-0050012026/original/Findex-Note-Arab-World.pdf (2026, data 2024) | VERIFIED |
| Saudi: individuals aged 15 to 74 who use a mobile phone to go online | 98.4% (laptop 8.6%, tablet 9.9%); internet use 99.0% | GASTAT ICT Access and Usage 2025, https://www.stats.gov.sa/documents/20117/2435267/ICT+Access+and+Usage+2025-EN.pdf/d91fc7dd-2f2e-ee1a-248c-c8f38102ef01?t=1767603674645 (survey 2025, published early 2026) | VERIFIED |
| Egypt: smartphone ownership among teens | 83% at ages 15 to 17, 74% at 11 to 14, 59% under 10 | CAPMAS analysis of Kaspersky "Growing Up Online", reported by Youm7, https://www.youm7.com/story/2026/8/16/x/7515231 (short link that redirects; full link in section 5) (16 Aug 2026) | SECONDARY |
| Egypt: "96.5% smartphone ownership" (GWI, internet users 16 to 64) | 96.5% | NAOS summary of Digital 2026 Egypt, https://naos-solutions.com/egyptians-and-digital-2026-report/ | UNVERIFIED (not opened) |

Reading: a fair planning figure for Egypt is "most of the 99 million internet users are on Android phones", with the
98 million handset data subscriptions as an upper bound (one person can hold two SIMs).

### 1.3 MENA and world

| Measure | Number | Source (date) | Label |
|---|---|---|---|
| Arab States internet use | 74% of population (2026) | ITU Facts and Figures 2026, https://www.itu.int/itu-d/reports/statistics/2026/10/13/ff26-internet-use/ (13 Oct 2026) | VERIFIED |
| World internet use | 76%, 6.3 billion people; 2 billion offline (2026) | same | VERIFIED |
| Africa internet use (for Egypt's continental context) | 42% | same | VERIFIED |
| World social media user identities | 5.81 billion (69.9%), Oct 2026 | DataReportal Digital 2027 Global Overview, https://datareportal.com/reports/digital-2027-global-overview-report (late 2026) | VERIFIED |
| World active generative AI users | 3.24 billion (38.9% of population), +1.2 billion (+57.2%) in a year to Oct 2026 | same | VERIFIED |

### 1.4 Top platforms

**Self-declared monthly use, internet users aged 16+ (GWI survey, Q2 2026)**, from the three DataReportal pages
above. VERIFIED.

| Rank | Egypt | Saudi Arabia | UAE |
|---|---|---|---|
| 1 | Facebook 87.7% | WhatsApp 86.7% | WhatsApp 84.1% |
| 2 | WhatsApp 80.2% | YouTube 83.7% | YouTube 81.4% |
| 3 | YouTube 74.4% | TikTok 81.9% | Instagram 78.5% |
| 4 | TikTok 71.6% | Instagram 75.7% | TikTok 75.5% |
| 5 | Messenger 71.5% | Snapchat 74.4% | Facebook 75.2% |
| 6 | Instagram 68.5% | X 65.4% | Messenger 57.3% |
| 7 | Telegram 64.2% | Telegram 62.6% | Telegram 50.9% |
| 8 | Snapchat 42.8% | Facebook 57.1% | LinkedIn 48.7% |
| 9 | X 37.3% | Messenger 38.3% | X 48.2% |
| 10 | LinkedIn 25.5% | Pinterest 35.0% | Snapchat 46.7% |
| others | Pinterest 22.5%, Threads 17.7%, iMessage 11.1%, Kuaishou 10.2%, Reddit 8.6% | LinkedIn 28.6%, iMessage 22.0%, Threads 18.0% | Pinterest 35.3% |

**Advertising reach (platform ad tools, late 2026)**, same pages. VERIFIED.

| Platform | Egypt | Saudi Arabia | UAE |
|---|---|---|---|
| TikTok (18+) | 57.5 million | 44.8 million | 13.7 million |
| YouTube | 53.1 million | 27.6 million | 9.91 million |
| Facebook | 51.0 million | 17.6 million | 10.2 million |
| Instagram | 22.0 million | 18.3 million | 8.90 million |
| Snapchat | 22.0 million | 26.6 million | 5.09 million |
| LinkedIn (members) | 20.0 million | 15.0 million | 12.0 million |
| X | 4.23 million | 13.5 million | 2.08 million |
| Threads | 4.90 million | not read | not read |
| Pinterest | 7.01 million | not read | not read |
| Reddit | 972 thousand | not read | not read |

Reading for Saqr Tech: Facebook, WhatsApp and Telegram are the close-circle channels in Egypt (Telegram at 64.2% is
unusually high); X is large in Saudi Arabia (65.4% monthly use, 13.5 million ad reach) and small in Egypt by ad
reach (4.23 million); LinkedIn reaches a fifth of Egypt's internet users.

### 1.5 Mobile vs desktop web traffic (StatCounter page views, November 2026, read 18 Dec 2026). VERIFIED.

URLs: https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/egypt,
.../saudi-arabia, .../united-arab-emirates, .../worldwide (same path, country at the end).

| | Mobile | Desktop | Tablet |
|---|---|---|---|
| Egypt | 63.73% | 33.54% | 2.74% |
| Saudi Arabia | 64.3% | 34.3% | 1.4% |
| UAE | 69.8% | 29.33% | 0.86% |
| World | 60.9% | 37.52% | 1.58% |

Desktop is still a third of Egyptian page views, which matters for a desktop browser (Sadim) and for Wasl on the web.

---

## 2. StatCounter shares (November 2026, read 18 Dec 2026). All VERIFIED.

URL pattern: `https://gs.statcounter.com/<stat>/<platform>/<country>` with country one of `egypt`, `saudi-arabia`,
`united-arab-emirates`, `worldwide`. StatCounter measures page views on about 1.5 million sites that carry its tag;
it is not a count of people.

### 2.1 Browsers, all platforms (`browser-market-share/all/...`)

| | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Egypt | Chrome 80.56% | Safari 8.71% | Edge 3.45% | Firefox 2.64% | Samsung Internet 2.27% | Brave 1.04% |
| Saudi | Chrome 61.23% | Safari 25.53% | Edge 3.04% | "Mozilla" 2.75% | UC Browser 2.21% | Samsung Internet 1.74% |
| UAE | Chrome 77.65% | Safari 11.37% | Edge 2.54% | UC Browser 2.54% | Opera 1.92% | Firefox 1.58% |
| World | Chrome 69.63% | Safari 16.24% | Edge 5% | Firefox 2.48% | Samsung Internet 2.01% | Opera 1.8% |

### 2.2 Desktop browsers (`browser-market-share/desktop/...`)

| | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Egypt | Chrome 76.48% | Edge 9.95% | Firefox 7.26% | Brave 3% | Safari 1.49% | Opera 0.8% |
| Saudi | Chrome 70.94% | Edge 8.43% | "Mozilla" 8.01% | Safari 6.09% | Firefox 4% | Brave 1.19% |
| UAE | Chrome 78.59% | Edge 8.36% | Safari 5.19% | Firefox 4.91% | Opera 1.21% | Brave 0.52% |
| World | Chrome 67.65% | Edge 12.61% | Safari 7.63% | Firefox 5.64% | "Mozilla" 1.93% | Opera 1.88% |

### 2.3 Mobile browsers (`browser-market-share/mobile/...`)

| | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Egypt | Chrome 82.37% | Safari 12.66% | Samsung Internet 3.14% | UC Browser 0.5% | Opera 0.48% | Firefox 0.32% |
| Saudi | Chrome 56.24% | Safari 35.83% | UC Browser 3.41% | Samsung Internet 2.53% | Opera 1.42% | Edge 0.19% |
| UAE | Chrome 77.37% | Safari 13.85% | UC Browser 3.63% | Opera 2.23% | Samsung Internet 2.09% | Yandex 0.39% |
| World | Chrome 71.26% | Safari 21.24% | Samsung Internet 3.03% | Opera 1.77% | UC Browser 0.95% | Firefox 0.6% |

### 2.4 Search engines (`search-engine-market-share/all/...`)

| | Google | Bing | Yandex | Yahoo | DuckDuckGo | other |
|---|---|---|---|---|---|---|
| Egypt | 97.38% | 1.56% | 0.71% | 0.18% | 0.11% | Petal 0.04% |
| Saudi | 96.32% | 2.22% | 1.05% | 0.2% | 0.1% | Petal 0.06% |
| UAE | 96.26% | 2.35% | 0.93% | 0.19% | 0.15% | CocCoc 0.03% |
| World | 91.08% | 4.68% | 1.1% | 1.17% | 0.66% | Baidu 0.45% |

### 2.5 Mobile operating systems (`os-market-share/mobile/...`)

| | Android | iOS |
|---|---|---|
| Egypt | 83.44% | 16.54% |
| Saudi | 60.61% | 39.38% |
| UAE | 82.04% | 17.94% |
| World | 72.06% | 27.92% |

### 2.6 Desktop operating systems (`os-market-share/desktop/...`)

StatCounter lists "OS X" and "macOS" separately; the Mac total is my sum (calc).

| | Windows | Mac (OS X + macOS) | Linux | ChromeOS |
|---|---|---|---|---|
| Egypt | 88.62% | 5.77% (1.87 + 3.9) | 5.51% | 0.11% |
| Saudi | 74.78% | 19.12% (15.03 + 4.09) | 5.93% | 0.17% |
| UAE | 73.63% | 14.34% (6.8 + 7.54) | 10.9% | 1.14% |
| World | 76% | 16.1% (10.83 + 5.27) | 6.12% | 1.78% |

### 2.7 Social media referrals to websites (`social-media-stats/all/...`)

| | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Egypt | YouTube 66.85% | Facebook 28.66% | Instagram 2.09% | Twitter 1.71% |
| Saudi | Facebook 49.69% | YouTube 31.29% | Twitter 11.29% | Instagram 6.5% |
| UAE | Facebook 74.17% | Twitter 12.59% | YouTube 6.24% | Instagram 4.43% |
| World | Facebook 68.5% | YouTube 9.99% | Twitter 8.9% | Instagram 5.57% |

### 2.8 Where website visits come from: search vs social vs AI chatbots (`search-vs-social-vs-ai-chatbot-market-share/all/...`)

| | Search | Social | AI chatbots |
|---|---|---|---|
| Egypt | 79.2% | 20.75% | 0.05% |
| Saudi | 85.87% | 14.07% | 0.06% |
| UAE | 90.28% | 9.68% | 0.04% |
| World | 90.57% | 9.37% | 0.06% |

### 2.9 AI chatbot referral shares (`ai-chatbot-market-share/all/...`, monthly series from the page's CSV export)

Warning: in October and November 2026 ChatGPT's share collapses everywhere (world 80.47% in Sep, 51.03% in Oct,
4.91% in Nov) while Gemini jumps to about 60%. Every country shows the same break in the same month, so it looks like a
change in how referrals are tracked, not a change in use. September 2026 is the last month I would trust.

| Country | ChatGPT Sep 2026 | Gemini Sep 2026 | Perplexity | Copilot | Claude | Nov 2026 (after the break) |
|---|---|---|---|---|---|---|
| Egypt | 72.2% | 21.43% | 3.93% | 1.61% | 0.81% | Gemini 67.5%, Perplexity 24.06%, Claude 4.59%, ChatGPT 3.42% |
| Saudi | 74.67% | 16.86% | 4.31% | 3.12% | 1.04% | Gemini 66.78%, Perplexity 18.91%, ChatGPT 7.81%, Claude 6.17% |
| UAE | 80.67% | 13.39% | 2.27% | 2.38% | 1.28% | Gemini 60.55%, Claude 17.98%, Perplexity 13.86%, ChatGPT 7.37% |
| World | 80.47% | 10.94% | 5.84% | 1.78% | 0.95% | Gemini 60.54%, Perplexity 29.46%, ChatGPT 4.91%, Claude 4.67% |

Trend before the break: in Egypt, ChatGPT fell from 83.26% (Jan 2026) to 72.2% (Sep 2026) while Gemini rose from
8.57% to 21.43%. Gemini is stronger in Egypt than in the Gulf.

### 2.10 What section 2 means for the products

- **Sadim (Gecko)**: Firefox already holds 7.26% of Egyptian desktop page views, above the world's 5.64%, and Brave
  holds 3%. On phones the market is Chrome (82%) on Android (83%). Egypt desktops are Windows (88.6%); Linux (5.5%) is
  about as common as the Mac (5.8%), so a Linux build is not a niche in Egypt. In the UAE, Linux shows 10.9%.
- **Nour**: Google has 96 to 97% of search in all three countries; Bing is the only other engine above 1% in the Gulf.
  Yandex (0.7 to 1.05%) is ahead of DuckDuckGo in all three.
- **SShield**: on mobile, Egypt is a Chrome-on-Android market; a blocker that works only inside a desktop browser
  reaches the third of traffic that is desktop.

---

## 3. Arabic on the web

| Measure | Number | Source (date) | Label |
|---|---|---|---|
| Websites whose content language is Arabic | 0.7% (English 49.4%, Persian 1.0%, Turkish 1.6%) | W3Techs, https://w3techs.com/technologies/overview/content_language (18 Dec 2026) | VERIFIED |
| Arabic share of pages in Common Crawl | 0.6675% (CC-MAIN-2026-43), 0.6771% (2026-47), 0.6890% (2026-51); English 42.56% to 44.19% | Common Crawl statistics, https://commoncrawl.github.io/cc-crawl-statistics/plots/languages (read 18 Dec 2026) | VERIFIED |
| Arabic speakers | "used daily by more than 500 million people" | UN, https://www.un.org/en/observances/arabiclanguageday, and UNESCO, https://www.unesco.org/en/world-arabic-language-day (read 18 Dec 2026, World Arabic Language Day) | VERIFIED (older editions of the same pages said 400 million) |
| Standard Arabic speakers (Ethnologue, L1 + L2) | 335 million, 5th in the world | Ethnologue 200, https://www.ethnologue.com/insights/ethnologue200/ (2025/2026 edition) | UNVERIFIED (403 on open; seen in snippets and in Visual Capitalist) |
| Arabic speakers' share of world internet users | 4.36% | OBDILCI via khaleejseo, https://khaleejseo.com/blog/arabic-internet-statistics/ (July 2025) | UNVERIFIED |

**Wikipedia size, read live from each wiki's API on 18 Dec 2026** (e.g.
https://ar.wikipedia.org/w/api.php?action=query&meta=siteinfo&siprop=statistics&format=json; same for `en` and
`arz`). VERIFIED.

| Edition | Articles | Words in articles | Active editors (30 days) | Words per article (calc) |
|---|---|---|---|---|
| English | 7,281,253 | 5.34 billion | 248,840 | 734 |
| Arabic | 1,344,640 | 513 million | 5,858 | 382 |
| Egyptian Arabic (arz) | 1,634,372 | 272 million | 316 | 166 |

Calc: Arabic Wikipedia has 18.5% of English's article count but only 9.6% of its words and 2.4% of its active editors.
Egyptian Arabic has more articles than Arabic with 316 active editors.

**How much is machine-made** (Alshahrani et al., "Leveraging Corpus Metadata to Detect Template-based Translation: An
Exploratory Case Study of the Egyptian Arabic Wikipedia Edition", LREC-COLING 2024 OSACT workshop,
https://arxiv.org/html/2404.00565, 2024). VERIFIED.

- Arabic Wikipedia: 31.5% of articles created by bots; one bot (JarBot) created about 260,000 articles (29.31%).
- Egyptian Arabic Wikipedia: 42.72% of articles were template-translated from English without human review, although
  its metadata shows them as created by registered humans.
- Moroccan Wikipedia: 22.30% bot-created.
- An earlier paper by the same group (ArabicNLP 2023, https://aclanthology.org/2023.arabicnlp-1.19.pdf) is quoted as
  "nearly 40%" bot-generated for Arabic Wikipedia. UNVERIFIED (PDF not read).

Calc: Arabic is spoken by about 6% of the world (500 million of about 8.3 billion; world population implied by
DataReportal's 5.81 billion = 69.9%) but is 0.7% of websites and 0.69% of crawled pages: under-supplied by a factor of
about 8 to 9. For Nour, a third to two fifths of the Arabic Wikipedia material is bot or template text; for Saqr Tech's
small models, the usable human-written Arabic pool is smaller than raw counts suggest.

---

## 4. Money

### 4.1 Exchange rates and prices

| Measure | Number | Source (date) | Label |
|---|---|---|---|
| USD | 54.0831 buy, 54.2230 sell | CBE, https://www.cbe.org.eg/en/economic-research/statistics/cbe-exchange-rates (17 Dec 2026) | VERIFIED |
| Saudi riyal | 14.4160 buy, 14.4548 sell | same | VERIFIED |
| UAE dirham | 14.7237 buy, 14.7634 sell | same | VERIFIED |
| Euro | 57.8581 buy | same | VERIFIED |
| Egypt urban inflation | 14.3% a year in Nov 2026 (12.7% in Oct) | IntelliNews quoting CAPMAS, https://www.intellinews.com/egypts-urban-inflation-jumps-to-14-3-in-november/ (CAPMAS release 10 Dec 2026, article 11 Dec 2026) | SECONDARY |

### 4.2 Wages and household income (Egypt)

| Measure | Number | Source (date) | Label |
|---|---|---|---|
| Private-sector minimum wage | EGP 7,000 a month since 1 Mar 2025 (calc: USD 129) | SEE News, https://see.news/egypt-raises-private-sector-minimum-wage-to-egp-8500-from-january-2027 (15 Nov 2026) | SECONDARY |
| Next minimum wage | EGP 8,500 from 1 Jan 2027 (+21.4%; calc: USD 157); part-time hourly minimum EGP 34 (was 28); annual raise at least 3% of the insurance wage, minimum EGP 350 | same | SECONDARY |
| Private-sector employment | about 26.5 million of a 32 million workforce (2025); nearly 4 million private establishments, formal and informal | same (Planning Minister Ahmed Rustom) | SECONDARY |
| Average monthly wage, all sectors, 2024 | EGP 6,336 (2023: 5,005); private sector EGP 5,796; public and public business sector EGP 14,660; men 6,523, women 5,529 | CAPMAS annual employment and wages bulletin, released 6 Jan 2026, reported by Cairo24, https://www.cairo24.com/2348501, and Mubasher | SECONDARY |
| Average annual net household income (HIECS 2019/2020, last full release found) | EGP 69,100 (urban 80,900, rural 59,700) | Ministry of Planning, https://mped.gov.eg/singlenews?id=137 (Dec 2020) | VERIFIED |
| HIECS 2023/2024 | only preliminary items found (for example, average household spending on tobacco EGP 12,900 a year) | Youm7, https://www.youm7.com/story/2025/5/30/ (30 May 2025, from search) | UNVERIFIED (full results not found) |

The household income figure is six years old and predates two devaluations; use wages (above) for price setting.

### 4.3 What Egyptians pay for subscriptions (EGP a month)

iPhone prices come from the Egypt App Store and include Apple's cut; web prices are usually lower. Calc columns use
54.0831 EGP per USD and the EGP 7,000 minimum wage.

| Service | Price in Egypt | USD (calc) | % of min wage (calc) | Source (read 18 Dec 2026) | Label |
|---|---|---|---|---|---|
| Spotify Premium Individual (web) | EGP 79 | 1.46 | 1.1% | https://www.spotify.com/eg-en/premium/ (3 months at EGP 0 offer ends 31 Dec 2026) | VERIFIED |
| Spotify Student / Duo / Family (web) | EGP 39 / 109 / 139 | 0.72 / 2.02 / 2.57 | | same | VERIFIED |
| Netflix Basic / Standard / Premium (iPhone) | EGP 109.99 / 190.00 / 269.99 | 2.03 / 3.51 / 4.99 | 1.6% to 3.9% | https://apps.apple.com/eg/app/netflix/id363590051 | VERIFIED |
| Netflix on the web | EGP 110 / 190 / 270 | | | NetflixIndex, https://www.netflixindex.com/country/egypt (Oct 2026) | UNVERIFIED |
| YouTube Premium (iPhone) | EGP 114.99; Family 209.99; YouTube Music 90.99 | 2.13 | 1.6% | https://apps.apple.com/eg/app/youtube-music/id1017492454 | VERIFIED |
| YouTube Premium on the web | EGP 69.99 or 87.99 (sources disagree) | | | itscheaper.in, subscriptionland.com | UNVERIFIED |
| ChatGPT Go (iPhone) | EGP 249.99 | 4.62 | 3.6% | https://apps.apple.com/eg/app/chatgpt/id6448311069 | VERIFIED |
| ChatGPT Plus (iPhone) | EGP 999.99 | 18.49 | 14.3% | same | VERIFIED |
| ChatGPT Pro (iPhone) | EGP 5,399.99 and 9,999.99 tiers | 99.85 / 184.90 | | same | VERIFIED |
| ChatGPT Go on the web | EGP 220 (Plus 999.99, incl. 14% VAT) | | | zemith.com, https://www.zemith.com/en/learn/chatgpt-price-egypt | UNVERIFIED |
| Google One 100 GB / 200 GB (iPhone) | EGP 94.99 / 144.99 | 1.76 / 2.68 | 1.4% | https://apps.apple.com/eg/app/google-one/id1451784328 | VERIFIED |
| Google AI Plus 400 GB / 2 TB (iPhone) | EGP 279.99 / 559.99 | 5.18 / 10.35 | 4.0% / 8.0% | https://apps.apple.com/eg/app/google-gemini/id6477489729 | VERIFIED |
| Google AI Pro 5 TB (iPhone) | EGP 1,099.99 | 20.34 | 15.7% | same | VERIFIED |
| Google AI Pro on the web | EGP 939.99 | | | 5abeer.ai, costgoat.com (Dec 2026) | UNVERIFIED |

Reading: Egyptians pay EGP 79 to 270 for entertainment. ChatGPT Go at EGP 220 to 250 is the price point the AI
market has set; Plus at EGP 1,000 is a seventh of a minimum wage.

### 4.4 Cards and digital payments (Egypt)

| Measure | Number | Source (date) | Label |
|---|---|---|---|
| Financial inclusion (any active account: bank, post, wallet, prepaid card) | 79% of people 15+, 56.4 million of 71.4 million; women 72.5%; youth 15 to 35: 58% (end June 2026) | CBE, https://www.cbe.org.eg/en/news-publications/news/2026/08/06/09/00/financial-inclusion-rates-6-aug-26 (6 Aug 2026) | VERIFIED |
| Survey-based account ownership (Findex) | about 45% of adults (2024) | World Bank Findex 2025 Arab note, link in 1.2 (2026) | VERIFIED |
| Adults who made or received a digital payment | 36% in Egypt (2024), above the 30% Arab LMIC average | same | VERIFIED |
| Findex: Egypt account ownership 43.1% (27.4% in 2021); debit card 32.6% | as stated | apiardata.com, haipay.net, statbase.org | UNVERIFIED (not opened) |
| InstaPay registered users | more than 24 million; more than 2.4 billion transactions worth about EGP 7 trillion (through Sep 2026) | CairoScene quoting CBE Deputy Governor Rami Aboulnaga at PAFIX, https://cairoscene.com/News/InstaPay-Transactions-Reach-EGP-7-Trillion-Through-September (10 Nov 2026) | SECONDARY |
| InstaPay a year earlier | more than 16 million users, 1.1 billion transactions, EGP 2.4 trillion (June 2025) | Daily News Egypt, https://www.dailynewsegypt.com/2025/11/17/cbes-digital-transformation-push-lifts-financial-inclusion-to-76-3-in-june-2025-assistant-governor/ (17 Nov 2025) | SECONDARY |
| Mobile wallets | 67 million (through Sep 2026, CBE) | CairoScene, as above | SECONDARY |
| Mobile wallets (telecom, NTRA) | 57.01 million registered, H1 2026; Vodafone Cash 57% of active wallets | Arab Finance, https://www.arabfinance.com/en/news/newdetails/egypt-mobile-wallet-transactions-rise-62-percent-in-h1-2026 | UNVERIFIED |
| Meeza (national card scheme) cards issued | more than 43.5 million (June 2025) | Daily News Egypt, as above | SECONDARY |
| Fawry active network customers | 55.5 million (9M 2026; 54.5 million a year earlier) | Fawry 9M 2026 earnings release, https://ent.news/2026/11/1145.pdf (15 Nov 2026) | VERIFIED |
| Fawry prepaid cards issued / myFawry app downloads | 4.24 million (+90.5%) / 30.0 million | same | VERIFIED |
| Households buying anything online | 16.8%; households using the internet 81.3% | CAPMAS E-commerce Indicators 2026 (16,523 households, 14,016 establishments), reported by Al Borsa, https://www.alborsaanews.com/2026/10/11/1998360 (11 Oct 2026) | SECONDARY |

Reading: a payments path exists for almost everyone (wallets, InstaPay, Fawry cash at 55 million customers), but
card ownership is low; Paymob or Fawry plus wallets is the realistic checkout, not cards only.

### 4.5 How many Egyptians pay for any app

No survey was found that measures this directly. UNVERIFIED as a general figure. Closest proxies:

- 9.3% of Egyptian internet users aged 16+ paid for an AI tool subscription in the past month (GWI Q2 2026, from the
  DataReportal Digital 2027 Egypt deck as summarised by akhbarak via HeadTopics,
  https://eg.headtopics.com/news/15751606157815872112-90364247, 2 Dec 2026). SECONDARY.
- Only 2.5% of Egyptian establishments sell online (CAPMAS 2026, Al Borsa link above). SECONDARY.
- Watch It (Egyptian streaming) about 1.2 million subscribers; MBC Shahid about 5 million across the region (Dataxis,
  https://dataxis.com/researches-highlights/1633309/). UNVERIFIED.

### 4.6 Saudi Arabia and UAE: willingness to pay (brief)

| Measure | Number | Source (date) | Label |
|---|---|---|---|
| Consumers aged 18 to 50 in KSA and UAE who subscribed to a video streaming service in the past year | over half; 21% cancelled for lack of use, 20% for cost; 47% hit by password-sharing crackdowns (2,000 respondents) | Deloitte Digital Consumer Trends 2025, https://www.deloitte.com/middle-east/en/about/press-room/deloitte-digital-consumer-trends-2025-report-reveals-ai-adoption-surge-social-commerce-boom-and-changing-digital-behaviors-in-the-uaeand-ksa.html (1 Sep 2025) | VERIFIED |
| GCC in-app purchase revenue growth, Q1 2024 to Q1 2026 | +41% (downloads +9%); UAE +46%, Saudi +43%; global benchmark +21% | Sensor Tower and Bidease, https://sensortower.com/blog/sensor-tower-bidease-2026-middle-east-app-growth-report (Sep 2026) | VERIFIED |
| GCC in-app purchase revenue level | about USD 700 million, +20% a year (UAE +26%) | Sensor Tower, https://sensortower.com/blog/middle-east-app-growth-report (fall 2025; the report PDF says this is Q2 2025) | VERIFIED for the number; period UNVERIFIED |
| Saudi social commerce | 73% of KSA and UAE consumers bought through social media in the past year | Deloitte 2025, as above | VERIFIED |

Reading: Gulf users already pay for apps and their in-app spending is growing about twice as fast as the world's.
Gulf subscription prices in SAR and AED were not collected in this round.

---

## 5. Audiences for a local AI assistant and safe browsing (Egypt)

| Audience | Number | Source (date) | Label |
|---|---|---|---|
| Thanaweya Amma candidates, 2026 | 921,709 began exams (918,306 new system, 3,403 old) | Egyptian Streets, https://egyptianstreets.com/2026/06/21/ministry-of-education-921709-students-begin-egypts-thannaweya-ammah-2026/ (21 Jun 2026) | SECONDARY |
| Thanaweya Amma results, new system, first round | 883,690 registered, 825,867 sat, 620,314 passed (75.1%); science stream 543,120 registered | Cairo Governorate portal, https://www.cairo.gov.eg/en/news/2026/july/29/education/ (29 Jul 2026) | SECONDARY (official portal quoting the ministry) |
| Higher-education students, 2025/2026 | about 4.2 million (+5.1%; 4.0 million a year earlier); public universities and Al-Azhar 2.334 million (55.6%) | Al Mal quoting CAPMAS, https://almalnews.com/2151188/%D8%A7%D9%84%D8%A5%D8%AD%D8%B5%D8%A7%D8%A1-4-2-%D9%85%D9%84%D9%8A%D9%88%D9%86-%D8%B7%D8%A7%D9%84%D8%A8-%D8%A8%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85-%D8%A7%D9%84%D8%B9%D8%A7%D9%84%D9%8A/ (early Dec 2026) | SECONDARY |
| University graduates a year | nearly 750,000, about 50,000 engineers | ITIDA at WorkShift Summit 2026, Zawya, https://www.zawya.com/en/press-release/events-conferences/egypt-puts-freelancers-at-core-of-offshoring-push-330353 (Jun 2026) | SECONDARY |
| Children 5 to 12 / teens 13 to 17 | 17.0% / 10.1% of 121 million (calc: about 20.6 million / 12.2 million) | DataReportal Egypt, UN data (end 2026) | VERIFIED (calc is mine) |
| Children online: smartphone ownership | 83% at 15 to 17, 74% at 11 to 14, 59% under 10 | CAPMAS analysis of Kaspersky "Growing Up Online" (10,000 online interviews, 5,000 parent and child pairs aged 3 to 17, five countries including Egypt), Youm7, https://www.youm7.com/story/2026/8/16/%D9%81%D8%AE-%D8%A7%D9%84%D8%B4%D8%A7%D8%B4%D8%A7%D8%AA-%D8%AF%D8%B1%D8%A7%D8%B3%D8%A9-%D8%AA%D9%83%D8%B4%D9%81-83-%D9%85%D9%86-%D9%85%D8%B1%D8%A7%D9%87%D9%82%D9%8A-%D9%85%D8%B5%D8%B1-%D9%8A%D9%85%D8%AA%D9%84%D9%83%D9%88%D9%86-%D9%87%D9%88%D8%A7%D8%AA%D9%81/7515231 (16 Aug 2026) | SECONDARY |
| Children online: risks | social media use 84% at 15 to 17, about 35% under 10; 29% contacted by unknown adults; 30% have public accounts; 77% play games not suited to their age; violent content seen on purpose 23%, by accident 41%; 37% get angry when cut off | same | SECONDARY |
| Saudi consumers' view on age limits (for Gulf safe browsing) | 41% say social media should be 16+ only; 66% of Gen Z support stricter controls | Deloitte Digital Consumer Trends 2026 KSA, https://www.deloitte.com/middle-east/en/about/press-room/ai-becomes-default-for-saudi-consumers-as-deloittes-2026-digital-consumer-trends-report-reveals-decisive-shift-in-how-the-kingdom-lives.html (21 May 2026) | VERIFIED |
| Micro, small and medium enterprises | about 3.858 million, 99.3% of all enterprises, about 12.5 million jobs (82% of employment) | CBE Deputy Governor Tarek El-Kholy, Daily News Egypt via Zawya, https://www.zawya.com/en/business/bank-financing-for-smes-in-egypt-reaches-over-5bln-1449498 (30 Sep 2026) | SECONDARY |
| Establishments online | 52.4% use the internet; 2.5% sell online; of those, social media 61.1%, own website 35.6%, apps 26.3%; top barrier shipping cost 46.7% | CAPMAS E-commerce Indicators 2026, Al Borsa (11 Oct 2026) | SECONDARY |
| Small businesses using WhatsApp | 67% (Facebook 91%) | GoDaddy MENA Small Business Survey, Zawya, https://www.zawya.com/en/press-release/research-studies/godaddys-small-business-survey-reveals-the-majority-of-egypts-small-businesses-are-optimistic-about-growth-in-2023-569731 (early 2023) | VERIFIED as published, but dated |
| "Over 90% of Egyptian businesses use WhatsApp" | as stated | chatdaddy.tech vendor blog | UNVERIFIED |
| Digital freelancers | about 850,000; Egypt 9th in the world in freelancing (World Bank, as cited by ITIDA) | ITIDA at WorkShift Summit 2026, Zawya (Jun 2026) | SECONDARY |

Reading: students are the largest single audience (about 0.9 million exam candidates and 4.2 million in higher
education each year); children aged 5 to 17 are about 33 million people, which is the SShield family audience.

---

## 6. AI use in Egypt and the Gulf

### 6.1 Share of people using AI

| Measure | Egypt | Saudi Arabia | UAE | Source (date) | Label |
|---|---|---|---|---|---|
| Working-age (15 to 64) population that used generative AI in the quarter | 15.5% (Q1: 14.8%) | 31.4% (rank 25; Q1 29.4%) | 73.3% (rank 1; Q1 70.1%) | Microsoft AI Diffusion Q2 2026, https://www.microsoft.com/en-us/research/wp-content/uploads/2026/09/Microsoft-AI-Diffusion-Report-2026-Q2.pdf (Sep 2026) | VERIFIED |
| Same report, other MENA | Qatar 43.5%, Jordan 31.2%, Lebanon 27.7%, Oman 27.6%, Kuwait 22.6%, Libya 15.5%, Tunisia 13.9%, Algeria 13.8%, Iraq 13.0%, Morocco 12.0%, Mauritania 10.4%, Sudan 8.0%, Syria 7.4%; Turkey 18.9%; world 18.8%; Global South 16.2%; US 33.0% | | | same | VERIFIED |
| Survey of adults | aware of AI apps 65% (22% in 2023); of those aware, ChatGPT used by 26.3%, Gemini 10.9%, Meta 2.9%; used for work 51.7%, personal 38.3%, study 32.3%; 93.9% rate answers positively; 55% worry about personal data; 56% expect job losses | | | IDSC (Cabinet) poll, 15 to 28 Jul 2026, Middle East AI News, https://www.middleeastainews.com/p/idsc-poll-94-of-egyptian-ai-users (8 Sep 2026), and SceneNow | SECONDARY |
| Online adults 16+ (GWI Q2 2026) | 92.3% used an AI tool last month; ChatGPT 43.2%, Gemini 41%; 9.3% paid; 50.3% for general information; 37% for brand research; 17.7% feel fully comfortable | | | DataReportal Digital 2027 Egypt deck via HeadTopics (2 Dec 2026), link in 4.5 | SECONDARY (the 37.0% brand figure is VERIFIED on the DataReportal global page) |
| Use AI to research brands (online adults) | 37.0% | 33.8% | 33.4% | DataReportal Digital 2027 Global Overview, https://datareportal.com/reports/digital-2027-global-overview-report | VERIFIED |
| Saudi internet users who adopted AI | | 45.2% (Saudi Internet Report 2025); mobile data 53 GB per person a month; 61.3% online 7+ hours a day | | Saudi Gazette on CST report, https://saudigazette.com.sa/article/663089 (19 Jul 2026) | SECONDARY |
| Saudi consumers 18 to 50 actively using AI tools | | 66% (1,000 respondents) | | Deloitte DCT 2026 KSA, link in section 5 (21 May 2026) | VERIFIED |
| KSA and UAE consumers 18 to 50 who used generative AI | | 58% (both countries together) | 58% | Deloitte DCT 2025, link in 4.6 (1 Sep 2025) | VERIFIED |
| UAE residents 18 to 34 using ChatGPT weekly | | | nearly 80% | OpenAI's MENA policy lead Rod Solaimani, Gulf News, https://gulfnews.com/uae/abu-dhabi/80-of-young-adults-use-chatgpt-weekly-openai-executive-says-1.500734485 (4 Nov 2026) | SECONDARY (company statement) |
| Saudi establishments using AI | | 33.1% (2025, +20% on 2024) | | GASTAT via Saudi Gazette, https://saudigazette.com.sa/article/662133 (14 Jun 2026) | SECONDARY |

Why Egypt's numbers disagree (15.5% vs 92.3%): Microsoft counts all people aged 15 to 64 from usage telemetry; GWI
surveys an online panel of internet users aged 16+, which skews urban and educated. The IDSC poll sits between them
(65% aware x 26.3% ChatGPT users = about 17% of respondents, calc). Use Microsoft and IDSC for population sizing, GWI for
the behaviour of the connected urban audience.

### 6.2 ChatGPT and other AI sites by traffic

| Measure | Egypt | Saudi Arabia | UAE | Source (date) | Label |
|---|---|---|---|---|---|
| chatgpt.com rank among all websites | #5 (after Google, YouTube, Facebook and a betting site) | #7 | #3 | Similarweb Top Websites, https://www.similarweb.com/top-websites/egypt/ (also /saudi-arabia/, /united-arab-emirates/), November 2026 ranking, read 18 Dec 2026 | VERIFIED |
| gemini.google.com rank | #14 | #14 | #12 | same | VERIFIED |
| claude.ai rank | #25 | #18 | #13 | same | VERIFIED |
| ChatGPT share of each country's visits / top MENA countries by ChatGPT traffic | not obtained | not obtained | not obtained | Similarweb's chatgpt.com page returned 403 | UNVERIFIED |
| chatgpt.com worldwide visits | 5.9 billion in Nov 2026; US 21.77% | | | Similarweb snippet | UNVERIFIED |

### 6.3 Arabic-language AI use

- Arabic is one of the three leading non-English languages on ChatGPT (with Spanish and Portuguese); users who mainly
  use a language other than English are over half of active users. OpenAI, "How ChatGPT adoption has expanded",
  https://openai.com/index/how-chatgpt-adoption-has-expanded/ (30 Jun 2026). VERIFIED. No Arabic share in percent was
  published.
- AI chatbots send almost no traffic to websites yet: 0.05% of referrals in Egypt, 0.06% in Saudi Arabia, 0.04% in the
  UAE, against 79 to 90% from search (StatCounter, section 2.8). Nour's audience still arrives through search.

---

## 7. Sizing cheat sheet (my arithmetic on the numbers above; estimates, not sourced facts)

| Question | Estimate | Built from |
|---|---|---|
| Egyptians who used generative AI in mid 2026 | about 12 million | 15.5% x about 77 million aged 15 to 64 (Microsoft rate; UN age shares from DataReportal) |
| Egyptian adults who use ChatGPT | about 13 million | 65% aware x 26.3% (IDSC) x about 76 million adults 18+ |
| Egyptians paying for any AI tool | about 1 to 6.5 million | floor: 12 million users x about 10% payers (9.3 / 92.3 from GWI); ceiling: 9.3% x about 70 million online adults |
| Saudi working-age GenAI users | about 7.5 million | 31.4% x about 24 million aged 15 to 64 (rough share of 35.3 million) |
| UAE working-age GenAI users | about 6 million | 73.3% x about 8.5 million aged 15 to 64 (rough share of 11.6 million) |
| A Wasl price that matches local habits | EGP 79 to 250 a month (USD 1.5 to 4.6), 1.1% to 3.6% of a minimum wage | Spotify EGP 79 to ChatGPT Go EGP 250 |
| Close-circle to Cairo step | Cairo-area students and freelancers: part of 4.2 million students and 850,000 freelancers | section 5 |
| Arabic content gap | about 8 to 9 times fewer Arabic pages than speakers would suggest | 6% of humanity vs 0.7% of websites |

---

## 8. Conflicts to keep in mind

- **Arabic speakers**: UN and UNESCO pages now say "more than 500 million" (read 18 Dec 2026); the same pages said
  400 million in 2025; Ethnologue counts 335 million for Standard Arabic only. UNVERIFIED for Ethnologue.
- **Egypt AI adoption**: 15.5% (Microsoft, population) vs 92.3% (GWI, online panel). Different bases, both reported.
- **StatCounter AI chatbot shares**: a tracking break in Oct to Nov 2026; use Sep 2026.
- **Egypt mobile wallets**: 67 million (CBE, Sep 2026) vs 57.01 million registered telecom wallets (NTRA, H1 2026).
  Different scopes (CBE includes bank wallets such as Meeza Digital).
- **Egypt accounts**: 79% (CBE, any active account incl. wallets) vs about 45% (World Bank Findex survey, 1,001
  adults). Use CBE for reach, Findex for real use.
- **UAE Android share 82%** on StatCounter looks high next to Saudi's 61%; treat device splits as page-view shares.
- **"Mozilla" label** on StatCounter (8.01% of Saudi desktop views) is a separate, unexplained user-agent group.

## 9. Not verified (could not open, blocked, or not found)

- Ethnologue's 335 million Standard Arabic speakers (403).
- Similarweb chatgpt.com traffic by country and top MENA countries by ChatGPT traffic (403).
- Web (non App Store) prices in Egypt for YouTube Premium, Google AI Pro, ChatGPT Go and Netflix.
- Findex 2024 Egypt account (43.1%) and debit card (32.6%) point values (only the regional note was opened).
- A survey of how many Egyptians pay for any app (none found).
- HIECS 2023/2024 full household income and spending results (not found published).
- Telecom-only wallet count (57.01 million, NTRA), and "over 90% of businesses use WhatsApp" (vendor claim).
- The 2023 "nearly 40% bot-generated" Arabic Wikipedia figure (PDF not read; the 2024 paper's 31.5% is used instead).
- The GWI AI figures for Egypt (92.3%, 43.2%, 41%, 9.3%) were read only in a news summary of the DataReportal deck.
- A direct count of smartphone users in Egypt, Saudi Arabia and the UAE (proxies given in 1.2).
