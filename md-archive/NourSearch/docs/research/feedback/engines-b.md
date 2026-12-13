# What people praise and dislike: DuckDuckGo, Brave Search, Kagi, and non-English search

Research for Nour, 2026-12-11. Part B of the user-feedback study. Every quote below was read in an API response or a
page fetched on 2026-12-11; nothing is from memory. Quotes are verbatim and under 25 words; "..." marks a cut inside a
quote. Non-English quotes carry an English gloss in brackets.

## Method

- **Reddit, through the Arctic Shift archive.** Reddit blocks this sandbox (www.reddit.com and old.reddit.com answer 403,
  per the brief, checked 2026-12-11); I did not try Reddit directly and did not work around the block. Every Reddit item
  here was read through `arctic-shift.photon-reddit.com`: `comments/search` (keyword in `body`, a subreddit, `after`
  2025-01-01 or later), `posts/ids` (titles and text by id) and `comments/tree` (a thread's comments). Links are built in
  the brief's form. Scores are the archive's (Reddit's) score at archiving time.
- **Hacker News** through the Algolia API (`hn.algolia.com/api/v1/search`, `tags=comment` or `story`,
  `created_at_i>1735689600`, 31 queries). Algolia does not return points for comments, so HN comments show
  "points n/a"; stories show their points.
- **Vendor forums.** community.brave.com (now served at community.brave.app; Discourse `search.json` and `/t/<id>.json`,
  12 topics read) and kagifeedback.org (Flarum `/api/discussions/<id>`, 10 discussions read). Likes or votes are the
  topic's or discussion's total.
- **Finding non-English threads.** The workspace `web_search` tool (34 queries in English, Arabic, French, German,
  Portuguese, Turkish, Indonesian, Spanish) found thread ids; each Reddit thread used here was then read through the
  archive's id lookup and comment tree, never from a search snippet. No item below is snippet-only.
- **User-Agent** on every request: `NourSearchResearch/0.1 (research for SaqrCorp; github.com/SaqrCorp)`. Requests ran
  one at a time from small batch scripts, Arctic Shift requests interleaved with HN ones, no `sleep`, no retry loops.

**What blocked me or came back empty (2026-12-11, times UTC):**

- Arctic Shift answered `429 Too many requests` at 01:01:43, 01:04:23 and 01:04:39 (reset 37 s and 21 s); my script
  then skipped the rest of that batch. Other tasks were likely using the same archive from the same address.
- Arctic Shift keyword search answered `422 Timeout. Maybe slow down a bit` for every try in the large or non-English
  subreddits: r/egypt (comments and posts, «جوجل», "google", "duckduckgo", "search engine"), r/saudiarabia, r/arabs,
  r/jordan, r/UAE, r/de ("Suchmaschine"), r/france ("moteur de recherche"), r/Turkey ("arama motoru"), r/degoogle,
  r/brave, and all `posts/search` keyword queries, including r/duckduckgo. One attempt each, one re-try at most.
  `posts/ids` and `comments/tree` kept working, which is how the non-English threads were read.
- r/kagi returned no items (the Kagi community is r/SearchKagi, 7,240 members in the archive's list); r/search
  returned no items for "duckduckgo" since 2025.
- Not reached: r/indonesia, r/spain, r/morocco, r/algeria, r/lebanon, r/Turkey threads found by web search were from
  2024 or earlier or not about search quality (for example DuckDuckGo being blocked in Indonesia in 2024), so none is
  used. r/indonesia, r/spain, r/algeria, r/Turkey, r/UAE: nothing from 2025-2026 about these three engines.
- Not found anywhere: a user complaint from 2025-2026 about Arabic spelling variants (hamza, ta marbuta, alef) or about
  Franco-Arabic (Arabizi) queries on any engine. Absence in what I could search is not evidence that the problem is
  absent; these communities were the ones the archive could not search.

## DuckDuckGo

Region and language items that name DuckDuckGo are here; Arabic items about any engine are in the last engine section.

### Praise

- "DuckDuckGo is far better on this. You can use add regions to search for, and quickly toggle them." · HN · 2025-07-19 · points n/a · https://news.ycombinator.com/item?id=44617530 (comparing it with Google for searching one region in one language)
- "le tris par pays qui jusqu'à 2 mois marchait bien est un win absolu" [the sort by country, which worked well until two months ago, is an absolute win] · r/besoinderaler · 2026-05-17 · 3 points · https://www.reddit.com/r/besoinderaler/comments/1teczw0/_/omade83/ (French; note "until two months ago")
- "Eu decidi trocar meus buscadores por ele recentemente. A qualidade dos resultados melhorou bastante." [I switched my search engines to it recently. The quality of results improved a lot.] · r/brasil · 2025-02-25 · 5 points · https://www.reddit.com/r/brasil/comments/1ixwzmb/_/meq9iup/ (Brazil)
- "AI is optional. The user configures DDG as he want." · r/duckduckgo · 2026-06-22 · 5 points · https://www.reddit.com/r/duckduckgo/comments/1uc6cjg/_/ot1uph8/ (on the Search Assist setting and noai.duckduckgo.com)

### Complaints

- "DuckDuckGo is based on Bing and most are resulted about the United States not the local as Malaysia or something other countries" · r/duckduckgo · 2026-10-14 · 1 point · https://www.reddit.com/r/duckduckgo/comments/1kxqftz/_/pgophww/ (Malaysia)
- "My search setting is set to Norway, but there was not a single norwegian page in the top 10 results" · r/duckduckgo · 2026-08-17 · 7 points · https://www.reddit.com/r/duckduckgo/comments/1vr3z18/ (Norwegian query from a Polish IP; results were Danish and Swedish. Same person the next day: "the region setting does not seem to do anything at all" · 1 point · https://www.reddit.com/r/duckduckgo/comments/1vr3z18/_/p4hdxt6/)
- "Local (non-American, and even more so non-English) searches fail consistently." · HN · 2026-02-27 · points n/a · https://news.ycombinator.com/item?id=47187422
- "since recently it sends me instead to the Dutch page" · r/duckduckgo · 2026-11-02 · 1 point · https://www.reddit.com/r/duckduckgo/comments/1xk3vbc/_/19s1b1csndsh0/ (the `!w` shortcut opening Dutch Wikipedia instead of English because the region filter is Netherlands)
- "Once I click on the More Results button, all of the results after that point are non Australian." · r/duckduckgo · 2025-04-09 · 2 points · https://www.reddit.com/r/duckduckgo/comments/1juzye7/ (Australia, region set)
- "DuckDuckGo over-affiliates results with user-IPs ... when I search for a specific subject, 99% percent of the time, I do not want localized results" · HN · 2026-08-03 · points n/a · https://news.ycombinator.com/item?id=49156489 (the opposite failure: local mechanics and hotels for a how-to query)
- "ce moteur est une honte tellement il te donne bien plus souvent ce que tu ne cherches pas" [this engine is a disgrace, it far more often gives you what you are not looking for] · r/besoinderaler · 2026-05-15 · 36 points · https://www.reddit.com/r/besoinderaler/comments/1teczw0/ (France)
- "DuckDuckGo já foi bom, hoje não mais." [DuckDuckGo used to be good, not anymore.] · r/brasil · 2025-02-25 · 55 points · https://www.reddit.com/r/brasil/comments/1ixwzmb/_/mepq9sd/ (Brazil)
- "These ai generated mass slop blogs should not be top result." · r/duckduckgo · 2026-10-15 · 5 points · https://www.reddit.com/r/duckduckgo/comments/1x64ypi/_/pgvts99/ (thread "Is the goal of search engines to make the search function so bad...", 96 points)
- "DuckDuckGo's AI might be possibly the worst AI i have used" · r/duckduckgo · 2026-07-03 · 1 point · https://www.reddit.com/r/duckduckgo/comments/1uivy31/_/ovccudw/ (Search Assist)
- "DuckDuckGo insists on shoving "AI Assist" entries in its results ... The answer's still "more than one time in five"." · HN · 2025-07-30 · points n/a · https://news.ycombinator.com/item?id=44731050 (how often the AI answer is wrong)
- "It makes no sense to region-lock the entire Duck.ai interface instead of just hiding the restricted ones." · r/duckduckgo · 2026-11-16 · 2 points · https://www.reddit.com/r/duckduckgo/comments/1xujiud/_/19sqrjzcz2fab/ (Venezuela; a reply with 11 points says "same in russia")

DuckDuckGo staff answers in these threads explain that the query's language, the language setting, the region and the
IP's location are all weighed (for example https://www.reddit.com/r/duckduckgo/comments/1w5dop5/_/p7ergf5/,
2026-09-02, and https://www.reddit.com/r/duckduckgo/comments/1vr3z18/_/p4anvyb/, 2026-08-17, where staff say the
query was read as Danish).

## Brave Search

### Praise

- "Brave Search has its own index which is fine, 10 blue links and no forced AI" · HN · 2026-05-25 · points n/a · https://news.ycombinator.com/item?id=48266470
- "Brave does well at surfacing forum threads and the AI summary has been surprisingly good for a while." · HN · 2026-09-30 · points n/a · https://news.ycombinator.com/item?id=49912132
- "I actually prefer brave over duck because of its superior search results which is comparable to that of google." · r/brave_browser · 2026-04-27 · 11 points · https://www.reddit.com/r/brave_browser/comments/1sxdixz/_/oim4ntg/
- "Typically Brave's AI result gives me exactly what I'm looking for" · r/brave_browser · 2026-10-18 · 1 point · https://www.reddit.com/r/brave_browser/comments/1lyqnu2/_/phkc0om/

### Complaints

- "For each search request written in Ukrainian language, Brave gives me exclusively russian sites, in russian language, and even AI features answers me in russian" · community.brave.com · 2026-09-05 · 1 like, 202 views · https://community.brave.app/t/657800 (Kyiv; "I can't even forbid some or prioritize another languages in settings")
- "even if I select portugal as the region it still gives me results from brazil. PT is not BR" · community.brave.com · 2025-01-07 · 1 like · https://community.brave.app/t/591207 (Portugal; ends "Im back to google" on 2025-02-06)
- "Brave Search still has a very limited index of results, especially in minority languages, which can often result in an answer in the wrong language." · community.brave.com · 2026-05-29 · 6 likes (topic) · https://community.brave.app/t/643296 (about the Ask Brave AI answer)
- "when I make a search, brave fully switches to German, search results and the app itself" · community.brave.com · 2026-04-21 · 0 likes · https://community.brave.app/t/652043 (Switzerland, phone set to English and French)
- "if I search "18mm garden hose," I only get 2 New Zealand results right at the bottom of the page." · community.brave.com · 2025-03-30 · 2 likes · https://community.brave.app/t/608336 (New Zealand, location and region set by hand)
- "I tried brave search engine, but it is not connected with the location. If i type a local grocery store it gives me random results." · r/brave_browser · 2026-04-19 · 6 points · https://www.reddit.com/r/brave_browser/comments/1sppmn6/_/oh1zt28/
- "Brave Search doesn't provide localized results for my country." · community.brave.com · 2025-05-12 · 0 likes · https://community.brave.app/t/617864 (Uruguay is not in the region list)
- "The results I get on Brave search are garbage compared to Google. It's also harder to avoid the AI slop" · r/brave_browser · 2026-10-16 · 0 points · https://www.reddit.com/r/brave_browser/comments/1x5mdfu/_/ph5v8o8/
- "The AI Search Snippet is displaying at the top of the search results when searching certain phrases." · community.brave.com · 2025-07-30 · 0 likes · https://community.brave.app/t/636434 (with "search with AI" turned off)
- "Brave search is really good but for god's sake, I am annoyed with the verify you are not a not thing every search." · r/brave_browser · 2026-06-03 · 3 points · https://www.reddit.com/r/brave_browser/comments/1tvdrpn/_/opjhj3h/ (also "if you don't mind 50+ captchas per week" · HN · 2026-11-03 · https://news.ycombinator.com/item?id=50355215)
- "being able to exclude results should not require a github account and all of the shit they want you to do for goggles." · r/brave_browser · 2026-04-25 · -1 points · https://www.reddit.com/r/brave_browser/comments/1sv5m1d/_/oiafq9y/
- "In one case buying shoes brought me to a scam copycat website that Google never would have done." · HN · 2026-07-22 · points n/a · https://news.ycombinator.com/item?id=49007812 (said of DuckDuckGo and Brave Search together)

## Kagi

### Praise

- "the option to block garbage domains like userbenchmark or sites with purely AI generated content is just too good." · HN · 2026-04-10 · points n/a · https://news.ycombinator.com/item?id=47714501
- "the ability to entirely block domains, so for example I never get any Pinterest links cluttering up the results" · HN · 2025-02-05 · points n/a · https://news.ycombinator.com/item?id=42946167
- "The academic lens is like Google Scholar, but better." · HN · 2025-02-05 · points n/a · https://news.ycombinator.com/item?id=42945047 (also "I also like the small web lens in kagi." · 2026-02-14 · https://news.ycombinator.com/item?id=47014806)
- "i appreciate that my first page of results isn't mostly ads." · r/SearchKagi · 2026-07-29 · 6 points · https://www.reddit.com/r/SearchKagi/comments/1v9ze8y/_/p0ilzb6/
- "日本語での検索がいいですよ" [searching in Japanese is good] · r/SearchKagi · 2026-04-02 · 6 points · https://www.reddit.com/r/SearchKagi/comments/1sa56m0/_/odtmry4/ (same thread: "I'm from Mexico, it works just as well for Spanish as for English" · 5 points · https://www.reddit.com/r/SearchKagi/comments/1sa56m0/_/odtbqmr/; «فارسیشم عالیه اتفاقا» [its Persian is great too, actually] · 2 points · https://www.reddit.com/r/SearchKagi/comments/1sa56m0/_/oduffnw/)
- "It stays out of your way and allows itself to blend into the background, no sudden UI changes" · HN · 2026-07-23 · points n/a · https://news.ycombinator.com/item?id=49015564

### Complaints

- "ultimately $10/month is too much for a search engine." · HN · 2026-11-06 · points n/a · https://news.ycombinator.com/item?id=50390150
- "I want to pay for Kagi, but it's priced way too high (for me). Would love it if they implemented Purchasing Power Parity (PPP)." · HN · 2025-02-14 · points n/a · https://news.ycombinator.com/item?id=43045222 (also from Brazil: "Eu gosto bastante do Kagi, to numa free trial dele, mas é bem caro." [I like Kagi a lot, I'm on a free trial, but it's quite expensive] · r/brasil · 2025-03-01 · 2 points · https://www.reddit.com/r/brasil/comments/1ixwzmb/_/mfg0xem/)
- "I would happily pay $3 a month for a completely stripped-back search-only service." · r/SearchKagi · 2026-11-26 · 7 points · https://www.reddit.com/r/SearchKagi/comments/1y5l9j9/_/19t7mlzhdsvi8/ (paying for AI and other products they do not use)
- "Kagi doesn't seem to work for anything else than American content." · HN · 2025-09-04 · points n/a · https://news.ycombinator.com/item?id=45126273 (thread on Google being down in eastern Europe and Turkey; also "It's even worse for non english content." · 2026-07-23 · https://news.ycombinator.com/item?id=49022239, and from Germany "kagi doesn't do well with German content" · 2025-02-05 · https://news.ycombinator.com/item?id=42947177)
- "regional searches barely giving me results in the desired language, almost always defaulting to English." · kagifeedback.org · 2026-05-21 · 3 votes · https://kagifeedback.org/d/10620 (German; staff answered 2026-11-12 that a German index was added)
- "there are few to no French suggestions and many non-French ones." · kagifeedback.org · 2026-06-12 · 3 votes · https://kagifeedback.org/d/10801 (autosuggest with region France and French interface; another user on 2026-10-02: "Kagi shows search suggestions in Chinese even though my region is set in Japan")
- "a French query on Canada - EN will often show no results." · kagifeedback.org · 2025-05-20 · 2 votes · https://kagifeedback.org/d/7161 (bilingual Canadian toggling regions; also Quebec: "I find myself having to switch to Google like 2/3 of the time with searches in french" · r/SearchKagi · 2026-06-18 · 2 points · https://www.reddit.com/r/SearchKagi/comments/1sa56m0/_/osbwjhf/)
- "It will consistently give me American sources and just fail to find any information." · r/SearchKagi · 2026-06-24 · 38 points · https://www.reddit.com/r/SearchKagi/comments/1ue8n08/ (region set to own country, local sites pinned; in the same thread "widget support in other languages than English is really lacking" · 9 points · https://www.reddit.com/r/SearchKagi/comments/1ue8n08/_/oti1yz5/)
- "It's not good at local searches or news searches. ... Finally it's considerably slower." · HN · 2026-05-25 · points n/a · https://news.ycombinator.com/item?id=48267360 (long-time subscriber)
- "I was the biggest Kagi fan until I found out that 2% of my monthly fee goes directly to Yandex/Russia" · HN · 2026-11-23 · points n/a · https://news.ycombinator.com/item?id=50616798
- "Kagi's privacy guarantee is more of a "trust me bro" and I say that as a Kagi subscriber." · HN · 2025-02-13 · points n/a · https://news.ycombinator.com/item?id=43041075 (also "I don't want my search history to be tied to an account" · 2025-08-06 · https://news.ycombinator.com/item?id=44819214)
- "its bugginess is emblematic of Kagi stretching its resources way too thin" · HN · 2025-07-31 · points n/a · https://news.ycombinator.com/item?id=44746941 (on the small team building a browser, mail and more; also "I'm really starting to accept this as a one-hit wonder company. I LOVE the search engine." · r/SearchKagi · 2026-11-24 · 11 points · https://www.reddit.com/r/SearchKagi/comments/1y3oet7/_/19t4c3gz1ijky/)

Vendor context: a Kagi employee on regional pricing, "Every search costs us the same to serve, whether you're a student
or a CEO, or live in downtown Manhattan or Eastern Europe." · r/SearchKagi · 2026-11-12 · 4 points ·
https://www.reddit.com/r/SearchKagi/comments/1xtav5q/_/19siponk0i5cw/. The Kagi founder wrote on HN that Kagi is "a
5-person team" building Orion (2026-01-09, https://news.ycombinator.com/item?id=46554890).

## Non-English and Arabic search

About any engine. Items naming DuckDuckGo, Brave or Kagi for a European or Asian language are in their sections above;
this section holds the Arabic items and the wrong-language items about other engines (mostly Google).

### Arabic: direction, interface and fonts

- "the results are showing in the left side of the screen ... the results of arabic research must be from right to left side" · community.brave.com · 2025-03-08 · 0 likes · https://community.brave.app/t/603367 (Brave Search; the same post: "the results in english are good")
- "Adding full Arabic language support for the Brave Search interface (menus, buttons, and settings)." · community.brave.com · 2026-11-10 · 1 like · https://community.brave.app/t/660945 (also asks to stop Arabic and English words "getting scrambled" in Leo; an older request, 2023-11-22: "Brave search user interface is not translated in Arabic." · 4 likes · https://community.brave.app/t/517160, older than 2025)
- "Can you please add the option to display Arabic-language content/search results in a Right-to-Left view?" · kagifeedback.org · 2025-06-03 · 9 votes (discussion) · https://kagifeedback.org/d/6894 (the opening post, 2025-04-18, Persian user: "When you type something in the search box, there is no RTL support")
- "The search results themselves were in Persian, but the Quick Answer was in Arabic." · kagifeedback.org · 2025-08-16 · 5 votes · https://kagifeedback.org/d/8029 (Kagi staff, 2025-08-21: a known bug in the underlying model)
- "Text in Arabic (e.g. Saudi Arabia, Egypt) is rendered left-to-right instead of right-to-left." · kagifeedback.org · 2023-10-03 (older than 2025) · 5 votes · https://kagifeedback.org/d/2207 (Kagi Maps; staff wrote on 2026-11-23 that it is fixed)
- "It's called Vazir, and it supports both Persian and Arabic simultaneously." · kagifeedback.org · 2025-03-08 · 1 vote · https://kagifeedback.org/d/6507 (asking Kagi for a proper Arabic-script font)

### Arabic: few good sources, translated pages, answers that change with the language

- «في حدا غيري حاسس ان المحتوى العربي على الإنترنت جداً ناقص و ضعيف؟» [does anyone else feel that Arabic content on the internet is very lacking and weak?] · r/arabs · 2020-06-12 (older than 2025; nothing newer found) · 223 points · https://www.reddit.com/r/arabs/comments/h7ihiv/ (the same post: «اغلب الصفحات العربية على ويكيبيديا مترجمة مباشرة من الصفحة الإنجليزية» [most Arabic Wikipedia pages are translated directly from the English page])
- «اذا بدك تبحث على شي علمي اكاديمي فالمحتوى العربي كتير ضعيف و المصادر قليلة و الترجمة ببعض الاحيان سيئة» [if you search for something scientific or academic, Arabic content is very weak, sources are few and translation is sometimes bad] · r/arabs · 2020-06-12 (older) · 1 point · https://www.reddit.com/r/arabs/comments/h7ihiv/_/fulg6wg/ (Levantine; the same comment: all their Google searches are in English except religious topics)
- «العرب موجودين بالمجتمعات اللي انا مهتمه فيها بس تحتاج تحفر بالانترنت عشان تلاقيهم» [Arabs are in the communities I care about, but you have to dig on the internet to find them] · r/SaudiForSaudis · 2024-12-18 (older than 2025) · 28 points (post) · https://www.reddit.com/r/SaudiForSaudis/comments/1hgxfc0/ (Gulf dialect)
- "when I wrote the same thing in Arabic, it said EGYPT WON! Who am I supposed to believe?" · r/google · 2024-10-19 (older than 2025) · 2 points · https://www.reddit.com/r/google/comments/1g7m307/ (Google gave opposite answers to the same question in English and Arabic)
- "I use it for Arabic dialects, and it's quite good at Lebanese, Syrian and Iraqi Arabic." · r/SearchKagi · 2026-09-20 · 1 point · https://www.reddit.com/r/SearchKagi/comments/1wl1hrr/_/paylu8i/ (praise, for Kagi Translate, not search)
- Franco-Arabic (Arabizi) and spelling variants: no user complaint about search found (see Method). Context only: "There's an Arabic version of pinyin called Arabizi which consists of the Roman alphabet plus the numbers 3,5,7 and 9." · HN · 2026-09-07 · points n/a · https://news.ycombinator.com/item?id=49600046

### Wrong language or wrong country, outside the three engines

- "Queries written in English still prioritize pages in Portuguese, even when equivalent English sources exist." · HN story "Tell HN: Google ignores English searches and forces localized results" · 2025-12-28 · 82 points · https://news.ycombinator.com/item?id=46413348 (Portuguese-speaking country; account, devices and interface all set to English)
- "I had to change my country to United States just to get it to stop giving me non-English technical documentation" · HN · 2025-04-29 · points n/a · https://news.ycombinator.com/item?id=43830207 (Google)
- "only gives results in Russian when searching in Cyrillic, even for words that do not exist in Russian" · HN · 2025-12-06 · points n/a · https://news.ycombinator.com/item?id=46172209 (Google, despite language settings)
- "When I change the language setting in Google to English, after a refresh or another search, it is back to Arabic." · r/brave_browser · 2024-05-26 (older than 2025) · 3 points · https://www.reddit.com/r/brave_browser/comments/1d1a8hr/ (Google inside Brave; a reply guesses the IP points to an Arabic-speaking country)

### Machine-translated pages ranking high (any engine)

- «même quand on ajoute "reddit" aux requests, tous les résultats sont auto-traduit, donc si on cherche qqch spécifique à la France c'est complètement inutile» [even when you add "reddit", every result is auto-translated, so for anything specific to France it is useless] · r/france · 2025-10-12 · 155 points · https://www.reddit.com/r/france/comments/1o4kqul/_/nj2ygnk/ (Google; a reply giving the "-tl" workaround has 146 points)
- "If I search in my native language almost every result is a Reddit thread that was originally in English but was machine translated to Portuguese" · HN · 2026-05-19 · points n/a · https://news.ycombinator.com/item?id=48199865 (Google)
- "Google serves up wikipedia articles auto-translated from English, often with made up (but plausible looking) domain terminology" · HN · 2025-07-01 · points n/a · https://news.ycombinator.com/item?id=44433006 (Norwegian plant and mushroom names)
- "My Google is set to German. Apparently Reddit has autotranslated all their content into German." · HN · 2025-01-16 · points n/a · https://news.ycombinator.com/item?id=42722693
- "The issues with auto-translated Reddit pages unfortunately also happens with Kagi." · HN · 2025-12-12 · points n/a · https://news.ycombinator.com/item?id=46242720
- "reddit started adding a local translation parameter to their URLs ... This is especially bad, because many posts get translated wrong." · community.brave.com · 2025-05-24 · 1 like, 1,226 views · https://community.brave.app/t/620580 (asks Brave Search to strip `?tl=`; a 2025-07-08 reply: English posts auto-translated to Spanish)

## Recurring complaints

Counts are items in this file (a quote or a quoted follow-up from a different person in a parenthesis counts once
each). Engines: D = DuckDuckGo, B = Brave Search, K = Kagi, G = Google.

1. **Results in the wrong language or from the wrong country, even after the user set region and language** (the IP
   or the guessed language wins over the user's choice). 16 items: D Norway, D Dutch `!w`, D Australia
   page 2, B Ukrainian to Russian, B Portugal to Brazil, B Switzerland to German, B minority-language AI answer,
   K German to English, K French autosuggest, K Japan to Chinese suggestions, K Canada French, K American sources,
   G Portuguese (Tell HN, 82 points), G English docs only via US country, G Cyrillic to Russian, G Arabic interface.
   International: Europe, Asia, Latin America, Oceania; not only MENA.
2. **Weak local results, worst in small or non-English countries.** 10 items: D Malaysia, D "local (non-American)",
   B New Zealand, B grocery store, B Uruguay not in the region list, K local and news, K Quebec, K American sources
   (also in 1), plus the opposite failure, D over-localising a how-to query, and the D sort-by-country praise that
   "worked well until two months ago".
3. **Machine-translated pages ranking high, mostly auto-translated Reddit.** 7 items, across G, K and B: French
   (155 points), Portuguese, Norwegian Wikipedia, German, Kagi, Brave `?tl=`, and the Arabic Wikipedia remark (2020).
4. **Thin index or poorer quality outside English.** 7 items: K "American content", K "worse for non english",
   K German content, K widgets only good in English, B "very limited index ... minority languages" (also in 1), the Arabic content
   threads (2), with praise on the other side for K in Japanese, Spanish, Persian and French (4).
5. **Arabic and right-to-left display.** 7 items: B results laid out left-to-right, B no Arabic interface (2026), the same request in
   2023, K no RTL view or RTL search box, K Maps RTL (fixed 2026), K Persian answered in Arabic, K no Arabic-script
   font.
6. **General result quality below Google, SEO and AI-written pages at the top.** 6 items: D "honte" (France),
   D "já foi bom" (Brazil), D slop blogs (96-point thread), B "garbage compared to Google", B and D scam copycat site,
   K "consistently give me American sources" (also in 1).
7. **AI answers wrong, unwanted, or shown after being turned off.** 5 items: D "worst AI", D wrong "more than one time
   in five", D Duck.ai region-locked, B AI snippet shown with AI off, B "harder to avoid the AI slop". Praise on the
   other side: B AI summaries (2), D AI optional and noai (1), D Search Assist (1).
8. **Price, and paying for products they do not use.** 4 items, all K: $10 too much, wants PPP, "bem caro" from
   Brazil, $3 for search only.
9. **Trust: who gets the money and the history.** 3 items, all K: Yandex payments, "trust me bro" privacy,
   history tied to an account.
10. **Friction: captchas, slowness, hard-to-reach controls, a small team stretched thin.** 6 items: B captchas (2),
    B excluding a site needs Goggles and GitHub, K slower than Google (in item 2's quote), K stretched thin,
    K "one-hit wonder".

What people praise, across the three: blocking and ranking domains (K, 3 items), no ads (K), lenses (K), an
independent index with plain links and optional AI (B), a region toggle that works (D, 2 items, one saying it stopped
working), and AI that can be turned off (D, B).
