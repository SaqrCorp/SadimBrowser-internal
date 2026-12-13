# What people praise and dislike in Google, Bing, Yandex, Perplexity, Startpage and Ecosia

Research for Nour, collected on 2026-12-11. Every quote below was read in a page or API response and checked by a
script against the saved text (whitespace, curly quotes and Markdown asterisks normalised). Two items come from search
result snippets only and are marked `(snippet)`. Quotes are verbatim, spelling included, and cut to under 25 words.

## Method

- **Reddit.** `www.reddit.com` answered 403 to curl from the sandbox on 2026-12-11, as the brief said; it was not
  worked around. Reddit items were read through the Arctic Shift archive API
  (`arctic-shift.photon-reddit.com`) because Reddit blocked the sandbox. Threads were found with the web search tool
  (Brave), then read by id: `/api/posts/ids` for 92 posts in one request, `/api/comments/tree?link_id=t3_<id>&limit=120`
  for 33 threads, and `/api/posts/search` for 2025-2026 posts in r/StartpageSearch, r/Ecosia and r/bing. Requests ran
  one at a time from one script, 5 seconds apart. Scores are the archive's copy and may differ from Reddit today. Links
  use `https://www.reddit.com/r/<sub>/comments/<post>/` and `.../_/<comment>/`.
- **What the archive refused.** `/api/posts/search` answered 422 "Timeout. Maybe slow down a bit" for most keyword
  searches (r/google, r/ecosia, r/Yandex, r/AskARussian comments, r/Search), even with a one-month window, and once 429
  "Too many requests" on a comment tree. Searches were not retried in a loop; the subreddits were reached through
  thread ids instead. r/Search returned 0 posts for 2025-2026. So r/search, r/yandex, r/privacy and r/google are
  covered by the threads found through web search, not by a full scan.
- **Hacker News.** Algolia API `hn.algolia.com/api/v1/search?tags=comment&numericFilters=created_at_i>1735689600`
  (from 2025-01-01), 22 queries: "google AI overview wrong", "AI overviews turn off", "google search results ads
  above", "google search SEO spam", "append reddit to google", "google ignores quotes", "udm=14", "google maps local
  results", "google search still best", "bing copilot", "bing msn", "bing rewards", "bing results language", "yandex
  search", "yandex censorship", "perplexity citations", "perplexity hallucinat", "perplexity search", "perplexity pro",
  "startpage", "ecosia", "ecosia index". HN does not publish points for comments, so the score field says so.
- **Vendor forums.** Five Microsoft Q&A threads (learn.microsoft.com) on Bing's language and the MSN feed, read in
  full. Google Search Community and Search Central threads (support.google.com) answered 200 but the thread text is
  drawn by script and is not in the page, so no item comes from them; not worked around. One kagifeedback.org thread on
  Yandex (2024-11-20) was read but not used, since it is about Kagi's choice of index. The Ecosia help article on search
  providers was read for context (results come from Bing, Google or EUSP by country, device and settings).
- **Requests** carried the User-Agent `NourSearchResearch/0.1 (research for SaqrCorp; github.com/SaqrCorp)`.
- **Dates.** All but one item are from 2025 or 2026; the one older item is marked "older (2024)".
- **Region.** Few people say where they are. Stated or clear regions: Germany, Singapore (Bing), Russia (Yandex), India
  (Perplexity), a Spanish speaker (Startpage), Europe outside the US (Startpage), the US (Google sports). The Bing users
  who got Arabic by mistake did not say where they were.
- **Limits.** Complaint threads are easier to find than quiet satisfaction, so complaints outnumber praise. Counts are
  items collected, not how common a problem is. No Russian-, Portuguese- or Arabic-language comment was found within the
  archive's limits; Latin America is one Spanish snippet.

## Google

Praise is about result depth and local results (Maps, opening hours, places), which even paying Kagi users fall back
to. Complaints cluster on ads and AI Overviews above the first result, AI-written pages in the results, quotes and
Verbatim being ignored, and the habit of adding "reddit" to every query. HN users pass around `&udm=14` (the Web tab)
as the only reliable way to drop AI Overviews.

Praise (5)

- "The only thing I fall back to Google for are local results (specifically local business search - like restaurants)." · Hacker News · 2025-07-17 · points not shown for comments · https://news.ycombinator.com/item?id=44595612 · local results: a Kagi user
- "Anytime I need to search an entity with physical presence, I use Google Maps first." · Hacker News · 2026-08-29 · points not shown for comments · https://news.ycombinator.com/item?id=49486947 · local results
- "Comparably great results though. One huge advantage they have is very personalized results" · r/degoogle · 2026-05-20 · 44 points · https://www.reddit.com/r/degoogle/comments/1tiyvau/ · result quality: from a scored review of eight engines
- "Google's still king vs. DDG (Bing-ish), Startpage, & Kagi. By a longshot." · Hacker News · 2026-08-21 · points not shown for comments · https://news.ycombinator.com/item?id=49391508 · result quality
- "of the hundreds of times I've google searched and used info from the AI overview, it's been wrong like maybe twice" · r/google · 2025-06-13 · 15 points · https://www.reddit.com/r/google/comments/1las2mk/_/mxnhtcw/ · AI Overviews

Complaints (14)

- "Anything with "Sponsored" is just ignored. I will NOT accept your blatant attempt at hijacking my search results." · r/assholedesign · 2025-01-22 · 657 points · https://www.reddit.com/r/assholedesign/comments/1i75t0c/_/m8i1xzf/ · ads above results
- "Google puts a scam website at the top of the search and my mom fell for it" · r/assholedesign · 2025-09-16 · 6876 points · https://www.reddit.com/r/assholedesign/comments/1ni2sxi/ · ads above results: title of the post
- "You don't get the actual results at all above the fold anymore, and on smaller screens it's sometimes 2 full scrolls" · Hacker News · 2026-11-18 · points not shown for comments · https://news.ycombinator.com/item?id=50546382 · ads above results
- "the top 5 results are the same websites with articles clearly written by AI containing little to no information" · r/NoStupidQuestions · 2026-04-22 · 335 points · https://www.reddit.com/r/NoStupidQuestions/comments/1ssjdp2/_/ohmoqfw/ · SEO spam and AI content farms
- "SEO spammers have beat Google, since whatever you search for, the majority of results are AI slop." · Hacker News · 2025-04-29 · points not shown for comments · https://news.ycombinator.com/item?id=43832006 · SEO spam and AI content farms
- "it wouldn't be so bad if it wasnt forced but the fact I can't turn it off is the human equivalent of hell" · r/google · 2025-05-27 · 455 points · https://www.reddit.com/r/google/comments/1kwyjfg/ · AI Overviews: no off switch
- "listing times and dates of events that don't exist at our addresses that people are showing up to" · Hacker News · 2025-07-23 · points not shown for comments · https://news.ycombinator.com/item?id=44664699 · AI Overviews: mistakes: writes for an organisation whose details the overview got wrong
- "it would regularly hallucinate scores, hallucinate opponents, get the locations of games wrong" · Hacker News · 2026-09-28 · points not shown for comments · https://news.ycombinator.com/item?id=49882881 · AI Overviews: mistakes: US college sports
- "I just get ten pages of AI slop and sponsored ads that don't even answer the question" · r/NoStupidQuestions · 2026-04-22 · 1540 points · https://www.reddit.com/r/NoStupidQuestions/comments/1ssjdp2/ · Reddit-appended queries
- "they add Reddit to the end of almost every Google search now because the normal results aren't as useful anymore" · r/OutOfTheLoop · 2026-07-17 · 1246 points · https://www.reddit.com/r/OutOfTheLoop/comments/1uz4xou/ · Reddit-appended queries
- "Key search terms are ignored completely as are search operators such as quotation marks, plus and negative signs" · r/google · 2025-04-25 · 29 points · https://www.reddit.com/r/google/comments/1k7df0b/ · quotes and operators ignored
- "with quotation marks and Google still can't just search for what I searched for" · r/mildlyinfuriating · 2026-03-19 · 73 points · https://www.reddit.com/r/mildlyinfuriating/comments/1ry2gtk/ · quotes and operators ignored
- "Now it doesn't even show me supermarkets in the area where there are dozens of them." · r/GoogleMaps · 2025-03-02 · 50 points · https://www.reddit.com/r/GoogleMaps/comments/1j1xwru/ · local results: Google Maps search
- "I particularly despise these ads in Maps because the ad often obscures the search result I'm looking for" · Hacker News · 2026-02-18 · points not shown for comments · https://news.ycombinator.com/item?id=47064559 · local results

## Bing

Praise is about fewer ads at the top, plain web results and Copilot answers that stay close to the results below.
Complaints are mostly about the product around search: the interface or results switching to Arabic, German or Chinese
against the user's settings, MSN feeds and Edge pop-ups, and Rewards chores and blocks.

Praise (5)

- "No ads. Bing doesn't show advertised results on the top, instead the first results are actual websites, non-sponsored." · r/unpopularopinion · 2026-06-06 · 703 points · https://www.reddit.com/r/unpopularopinion/comments/1tyi53x/ · fewer ads: r/unpopularopinion; replies dispute the "no ads"
- "When I search I want websites as results, that's why I prefer Bing or Edge." · r/unpopularopinion · 2026-06-06 · 9 points · https://www.reddit.com/r/unpopularopinion/comments/1tyi53x/_/oq3jxdk/ · websites, not widgets
- "Instead of structuring a Google query in an attempt to find a relevant page filled with ads, I just ask Copilot" · Hacker News · 2025-04-30 · points not shown for comments · https://news.ycombinator.com/item?id=43840434 · Copilot
- "Bing's Copilot seems a lot more grounded on current search results below it versus Google's Gemini" · Hacker News · 2025-06-11 · points not shown for comments · https://news.ycombinator.com/item?id=44249368 · Copilot
- "Bing already has great summaries,sources and knowledge panels." · r/bing · 2026-10-20 · 2 points · https://www.reddit.com/r/bing/comments/1xb7y5v/ · answer panels

Complaints (12)

- "Why all of a sudden my bing turns into Arabic, i want it ENGLISH PLEASE!" · Microsoft Q&A · 2025-11-10 · no votes shown · https://learn.microsoft.com/en-us/answers/questions/5615795/why-all-of-a-sudden-my-bing-turns-into-arabic-i-wa · wrong language or region: question title
- "I'm now encountered with a Full Arabic Bing... Mind you, I don't have any VPNs" · r/MicrosoftRewards · 2025-11-07 · 33 points · https://www.reddit.com/r/MicrosoftRewards/comments/1oqsuff/ · wrong language or region
- "For some searches, the first ones all end up in Chinese/ Japanese." · Microsoft Q&A · 2025-12-07 · no votes shown · https://learn.microsoft.com/en-us/answers/questions/5650197/how-to-fix-microsoft-bing-giving-me-chinese-articl · wrong language or region: user in Singapore, region and language set to Singapore
- "For the past few days my Microsoft Bing search results have been in different languages." · Microsoft Q&A · 2026-02-08 · no votes shown · https://learn.microsoft.com/en-us/answers/questions/5766922/what-to-do-when-all-your-microsoft-bing-search-res · wrong language or region
- "the next day Bing starts to show me search results in German again" · Microsoft Q&A · 2024-11-23 · no votes shown · https://learn.microsoft.com/en-us/answers/questions/2347885/bing-search-keeps-switching-to-german · wrong language or region: older (2024); lives in Germany, wants English results
- "Latest update has a msn page taking up half my screen." · Microsoft Q&A · 2026-05-03 · no votes shown · https://learn.microsoft.com/en-us/answers/questions/5878951/how-to-stop-msn-screen-from-loading-on-my-home-pag · MSN clutter: Windows 11, Edge home page
- "The problem is that Edge pops up as if it’s trying to force me to use Bing." · r/browsers · 2025-11-19 · 69 points · https://www.reddit.com/r/browsers/comments/1p0ztx4/ · pushed on users: title of the post
- "Rewards? I don't want fucking homework from my search engine, thanks." · r/unpopularopinion · 2026-06-06 · 11 points · https://www.reddit.com/r/unpopularopinion/comments/1tyi53x/_/oq3es3m/ · rewards
- "The amount of stress and time wasted doing that made me rethink how absurd it is" · r/MicrosoftRewards · 2025-05-01 · 26 points · https://www.reddit.com/r/MicrosoftRewards/comments/1kc5k8j/_/mq0d6vi/ · rewards: about "unusual activity" blocks while earning points
- "It's overly wordy, will tell you everything but the answer to the question you asked." · r/bing · 2026-02-19 · 12 points · https://www.reddit.com/r/bing/comments/1r97as0/ · Copilot
- "Bing fell very easily for SEO slop; yes, even worse than Google." · Hacker News · 2025-01-07 · points not shown for comments · https://news.ycombinator.com/item?id=42627133 · result quality
- "it has no ads sure, but it also doesnt give you the results youre looking for." · r/unpopularopinion · 2026-06-06 · 80 points · https://www.reddit.com/r/unpopularopinion/comments/1tyi53x/_/oq3eemu/ · result quality: reply to a post praising Bing

## Yandex

Praise comes from people outside Russia who use it for image search and for results that US engines remove (often
pirated content). Complaints: Russian pages and Russian-language results for English users, political bias and missing
borders, a captcha wait, and a decline in image search after the 2024 sale. A Russian user calls its push to be the
default a dark pattern.

Praise (4)

- "Yandex is literally the best on the market" · Hacker News · 2025-12-02 · points not shown for comments · https://news.ycombinator.com/item?id=46122646 · image search: image and reverse image search
- "it's consistently returning more relevant results than Google for some time already" · Hacker News · 2025-12-28 · points not shown for comments · https://news.ycombinator.com/item?id=46413746 · result quality: also less removal of torrent-related results
- "Yandex is how Google used to be. Not perfect but far better results than the garbage we're getting now from google." · r/searchengines · 2026-06-18 · 3 points · https://www.reddit.com/r/searchengines/comments/1u8s00t/_/osblhpl/ · result quality
- "Yandex does actual provide superior search results than most western/us-based companies" · r/degoogle · 2026-11-05 · 3 points · https://www.reddit.com/r/degoogle/comments/1xojwys/_/19s6kkgfazq2q/ · result quality

Complaints (9)

- "The best one I have found is the Russian Yandex but there's to many Russian pages in the results." · r/degoogle · 2025-03-22 · 0 points · https://www.reddit.com/r/degoogle/comments/1jhhz51/ · outside Russia: Russian results
- "Ive set English to the default aystem language and still all of my results come in Russian" · r/Yandex · date not read · score not read · https://www.reddit.com/r/Yandex/ · outside Russia: Russian results: snippet of a post on the subreddit page; date and link to the post not read (snippet)
- "But politically, of course Yandex is biased towards Russia and censors the Western stuff" · r/degoogle · 2025-03-22 · 5 points · https://www.reddit.com/r/degoogle/comments/1jhhz51/_/mj7do8m/ · politics and censorship
- "Yandex censorship around this is really amusing. They did indeed drop all mentions of countries and borders everywhere" · Hacker News · 2025-02-03 · points not shown for comments · https://news.ycombinator.com/item?id=42923327 · politics and censorship: about maps and borders
- ""work with" the Russian government to push propaganda" · r/degoogle · 2026-11-05 · 7 points · https://www.reddit.com/r/degoogle/comments/1xojwys/_/19s6jmywpdbk4/ · politics and trust
- "Search goes too far with dark patterns to make itself default and not that good" · r/AskARussian · 2025-06-04 · 15 points · https://www.reddit.com/r/AskARussian/comments/1l2tfyw/_/mvwhna8/ · dark patterns: r/AskARussian; uses other engines "unless i need something specifically russian"
- "It also hates such queries and will force you to wait 2 minutes for a captcha to load" · Hacker News · 2026-04-09 · points not shown for comments · https://news.ycombinator.com/item?id=47701838 · captcha
- "Yandex is useless right now, and it's a pity. It was getting really good until a couple of years ago." · r/searchengines · 2026-06-18 · 5 points · https://www.reddit.com/r/searchengines/comments/1u8s00t/_/oscbdkh/ · decline: about image search after the 2024 sale
- "results have become really bad and irrelevant" · r/searchengines · 2025-08-26 · 9 points · https://www.reddit.com/r/searchengines/comments/1n0uvls/ · decline: reverse image search

## Perplexity

Praise is for inline citations and speed to an answer. The same feature is the main complaint: numbers and statements
that are not on the cited page, links that do not exist, and Deep Research reports built on them. Paying users also
complain about Pro limits cut without notice and answers that take minutes.

Praise (4)

- "Citations! Perplexity does the best job with references." · Hacker News · 2025-07-10 · points not shown for comments · https://news.ycombinator.com/item?id=44516648 · citations
- "Perplexity does much better at citing its sources and providing accurate quotes, at least in my experience." · Hacker News · 2026-06-03 · points not shown for comments · https://news.ycombinator.com/item?id=48383396 · citations: compared with ChatGPT on legal cases
- "I mostly just use Perplexity nowadays, for sheer speed of search -> information gained" · Hacker News · 2026-07-20 · points not shown for comments · https://news.ycombinator.com/item?id=48975321 · speed
- "The fact that perplexity always searches things in the web makes it answer more accurate no matter the question." · r/perplexity_ai · 2025-12-21 · 0 points · https://www.reddit.com/r/perplexity_ai/comments/1ps6fec/ · always searches

Complaints (10)

- "I have gone to the references to check the source, the statement and the number in the answer does not exist on the page" · r/perplexity_ai · 2025-03-03 · 1 points · https://www.reddit.com/r/perplexity_ai/comments/1j2fw6t/ · citations that do not support the claim
- "Depending on the model used from 100% to 20% of the urls I tested did not exist." · Hacker News · 2025-10-22 · points not shown for comments · https://news.ycombinator.com/item?id=45670903 · citations that do not support the claim
- "Following the sources I could not find any of the clients it mentioned" · r/perplexity_ai · 2026-01-03 · 55 points · https://www.reddit.com/r/perplexity_ai/comments/1q2sv58/ · hallucination: Deep Research report
- "perplexity does nothing to make sure it's answer are correct let alone the citations. They just look plausible." · Hacker News · 2026-09-02 · points not shown for comments · https://news.ycombinator.com/item?id=49539069 · hallucination
- "From 500 a month to 20 without notice is ridiculous." · r/perplexity_ai · 2026-02-09 · 47 points · https://www.reddit.com/r/perplexity_ai/comments/1qzunq8/_/o4e9bfl/ · price and limits: Pro research limit
- "The product has gotten more expensive but now provides less features instead of getting better and cheaper over time." · r/perplexity_ai · 2026-02-09 · 198 points · https://www.reddit.com/r/perplexity_ai/comments/1qzunq8/ · price and limits
- "A very simple query such as this one took almost 3 minutes..." · r/perplexity_ai · 2026-01-11 · 2 points · https://www.reddit.com/r/perplexity_ai/comments/1q9k74q/ · speed: "What equals 2^-1 ?" with a reasoning model
- "Yesterday it took just under nine minutes to deliver a detailed and accurate answer" · Hacker News · 2026-05-20 · points not shown for comments · https://news.ycombinator.com/item?id=48206427 · speed: accurate but slow
- "I just need exact URL. Perplexity miserably fails at this." · Hacker News · 2025-04-09 · points not shown for comments · https://news.ycombinator.com/item?id=43629246 · finding a page
- "And now perplexity has been awful" · r/perplexity_ai · 2026-06-06 · 39 points · https://www.reddit.com/r/perplexity_ai/comments/1tyn0is/ · quality drop: India: Pro redeemed through the Airtel Thanks app

## Startpage

Praise: Google's results without the tracking and with less clutter, good local results in Europe, news from the
publisher rather than an aggregator. Complaints in 2026 are dominated by bot checks that took 20 to 60 seconds or locked
long-time users out (the Startpage team acknowledged this on 2026-11-12), ads that look like results, and operators that
trigger a block.

Praise (5)

- "My default search engine is Startpage, which uses Google's API behind the scenes, so I have Google's results with no frills." · Hacker News · 2026-11-05 · points not shown for comments · https://news.ycombinator.com/item?id=50374249 · results vs Google
- "google (and startpage, by extension) is stil great for showing local stuff" · Hacker News · 2026-07-22 · points not shown for comments · https://news.ycombinator.com/item?id=49006582 · local results: outside the US ("Here we haven't had yet the degradation of results they have in the us")
- "it gives me good search results, and, despite the trillion ads (on mobile), still feels less cluttered than other search engines I've tried" · r/privacy · 2026-04-03 · 1 points · https://www.reddit.com/r/privacy/comments/1rwh10g/_/oe0fngw/ · less clutter
- "every single freaking news article is provided from the real "news" agency and not from the garbage MSN aggregator" · r/StartpageSearch · 2026-10-20 · 6 points · https://www.reddit.com/r/StartpageSearch/comments/1xahts4/ · news sources
- "I've been using https://startpage.com for more than ten years and can't fault it." · Hacker News · 2026-08-03 · points not shown for comments · https://news.ycombinator.com/item?id=49160544 · long-term trust

Complaints (9)

- "For every single thing I search, it genuinely takes like 30 whole seconds, every time." · r/StartpageSearch · 2026-10-06 · 41 points · https://www.reddit.com/r/StartpageSearch/comments/1wz7798/ · speed and bot checks
- "10 years of daily use, and Startpage suddenly treats me like a bot and blocks me. No VPN, no proxy, no Tor" · r/StartpageSearch · 2026-10-13 · 32 points · https://www.reddit.com/r/StartpageSearch/comments/1x4j4aw/ · speed and bot checks: then asked for an email address
- "When I start using operands, Startpage blocks my connection." · r/StartpageSearch · 2026-12-03 · 4 points · https://www.reddit.com/r/StartpageSearch/comments/1ybupq9/ · operators: wanted to exclude facebook and linkedin
- "And like 15 ads on top of actual results. Even google doesn't do that" · r/browsers · 2026-02-19 · 21 points · https://www.reddit.com/r/browsers/comments/1r94uyr/_/o69w5z8/ · ads
- "the ads look like normal links and I fucking hate it" · r/browsers · 2026-02-19 · 20 points · https://www.reddit.com/r/browsers/comments/1r94uyr/_/o6a11hp/ · ads
- "the 4 sponsored results shouldn't include a Spoofed Gemini.google URL and spoofed page names" · r/StartpageSearch · 2025-03-31 · 3 points · https://www.reddit.com/r/StartpageSearch/comments/1jnvmkg/ · ads: search for "Google Gemini"
- "Si bien es privado y entrega resultados relativamente decentes, buscas algo y te salen como 10 anuncios por encima del resultado real" · r/browsers · date not read · score not read · https://www.reddit.com/r/browsers/comments/1r94uyr/ · ads: Spanish. Gloss: "It is private and gives fairly decent results, but you search and get about 10 ads above the real result" (snippet)
- "Tried it for a while, but it would always give me bad results" · r/browsers · 2026-02-19 · 27 points · https://www.reddit.com/r/browsers/comments/1r94uyr/_/o69s66o/ · results vs Google
- "The search results are google but worse?" · r/degoogle · 2026-05-20 · 44 points · https://www.reddit.com/r/degoogle/comments/1tiyvau/ · results vs Google: from a scored review of eight engines

## Ecosia

Praise: few ads, no AI by default, and open reports on where the money goes. Complaints: results weaker than Google's
for specific queries, AI-written sites, quotes and `site:` treated as suspicious, a "Search without AI" setting that
turns itself back on, and a loss of trust over sharing data with Google. Ecosia serves Bing, Google or its own EUSP
index depending on country, device and settings, so two users can be judging different indexes.

Praise (5)

- "Advertisment in search results is quite minimal, unlike Google." · r/ZeroWaste · 2025-05-15 · 32 points · https://www.reddit.com/r/ZeroWaste/comments/1kn9tfa/_/msgpv6o/ · fewer ads
- "the main draw for me is the lack of AI results." · r/ZeroWaste · 2025-05-15 · 46 points · https://www.reddit.com/r/ZeroWaste/comments/1kn9tfa/_/mshbr76/ · no AI by default
- "They are really transparent with their earnings and where they are going." · r/ZeroWaste · 2025-05-15 · 39 points · https://www.reddit.com/r/ZeroWaste/comments/1kn9tfa/_/msiadce/ · trust
- "I would recommend trying Ecosia, their search have become really good. Better than DuckDuckGo, Bing and Google to be honest." · Hacker News · 2025-11-08 · points not shown for comments · https://news.ycombinator.com/item?id=45856727 · result quality
- "Google gave me a page of velocity frequent flyer results without your blog. Ecosia had your blog as the first result." · Hacker News · 2026-09-28 · points not shown for comments · https://news.ycombinator.com/item?id=49872467 · result quality

Complaints (9)

- "Ecosia just sucks when it comes to searching something because 99% of the time it: -Can't find anything" · r/Ecosia · 2026-06-08 · 5 points · https://www.reddit.com/r/Ecosia/comments/1u0au30/ · result quality: also unrelated AI and adult images
- "now it's declined again, thanks to the influx of AI slop websites" · r/Ecosia · 2026-10-28 · 86 points · https://www.reddit.com/r/Ecosia/comments/1xhph2b/ · AI content farms
- "I have to scroll over five ads to get the first non-ad result" · r/Ecosia · 2026-10-24 · 54 points · https://www.reddit.com/r/Ecosia/comments/1xecwtn/ · ads: a reply could not reproduce it and counted two ads on top
- "in the search engine, it thinks it's "suspicious" and opens up the page with the Captcha" · r/Ecosia · 2026-11-21 · 32 points · https://www.reddit.com/r/Ecosia/comments/1y1z1ri/ · operators: after typing quotes or site:
- "I try to use the "" operator to at least try to include previously ignored search words. But the results ignore this" · r/Ecosia · 2026-10-05 · 11 points · https://www.reddit.com/r/Ecosia/comments/1wyj4xg/ · operators: with Google chosen as the engine
- "After some days, sometimes a week, it just unticks by itself" · r/Ecosia · 2026-10-14 · 5 points · https://www.reddit.com/r/Ecosia/comments/1x64bzr/ · AI off switch: the "Search without AI" setting
- "This works for all but the AI summary/overview which is in the local language." · r/Ecosia · 2026-10-28 · 3 points · https://www.reddit.com/r/Ecosia/comments/1xhqmm2/ · wrong language or region: region local, language English
- "I liked them until they announced they were to begin sharing information with Google" · r/degoogle · 2025-10-29 · 185 points · https://www.reddit.com/r/degoogle/comments/1oiz5se/_/nlzcu8h/ · trust
- "I try Ecosia first, but their indexing is garbage so I typically then go to Brave." · Hacker News · 2025-11-26 · points not shown for comments · https://news.ycombinator.com/item?id=46052483 · index quality

## Recurring complaints

Each complaint above counts once, in the cluster it fits best. Counts are items collected, not how common a problem is.

1. Results that miss what was asked, so people add "reddit", switch engine or give up: 11 items (Google 2, Bing 1, Startpage 2, Ecosia 2, Yandex 2, Perplexity 2).
2. Ads that crowd out or look like results (including scam and spoofed ads): 9 items (Google 4, Startpage 4, Ecosia 1).
3. Results or answers in the wrong language or region, against the user's settings: 8 items (Bing 5, Ecosia 1, Yandex 2).
4. AI answers that are wrong or cite sources that do not say it: 7 items (Google 2, Perplexity 4, Bing 1).
5. Trust: political bias, data sharing, and paid plans cut without notice: 6 items (Yandex 3, Ecosia 1, Perplexity 2).
6. SEO spam and AI-written pages filling the results: 5 items (Google 3, Bing 1, Ecosia 1).
7. Exact search broken: quotes and operators ignored, or treated as bot traffic: 5 items (Google 2, Startpage 1, Ecosia 2).
8. Slow answers, bot checks and captchas that block real people: 5 items (Startpage 2, Yandex 1, Perplexity 2).
9. Pushy design: nags, feeds, rewards chores and dark patterns to stay default: 5 items (Bing 4, Yandex 1).
10. AI forced on, with no lasting off switch: 2 items (Google 1, Ecosia 1).

Notes on the clusters:

- The clusters cross engines. Wrong-language results are mostly Bing, but Ecosia's AI summary and Yandex for English
  users show the same fault: the engine did not follow the language the user set.
- Exact search breaks two ways: Google silently ignores quotes, while Startpage and Ecosia treat quotes, `site:` or other
  operators as bot traffic and block or show a captcha.
- AI shows up on both sides. The lack of AI answers is a reason people give for choosing Ecosia, and the inability to turn
  AI Overviews off is one of the highest-scored Google complaints found (455 points). Perplexity users praise its
  citations and then complain when the cited page does not say it.
- Praise that recurs: plain web results above the fold, few ads that are clearly labelled, good local results, and
  citations a reader can check.
