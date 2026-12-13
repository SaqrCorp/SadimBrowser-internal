# What people like and hate in search engines, and the rules Nour takes from it

Read 2026-12-12. This file builds on `docs/research/feedback/` (collected 2026-12-11: `engines-a.md`, `engines-b.md`,
`features.md`) and on `docs/RESEARCH.md` sections 8.2 and 9. It does not repeat them: where they already cover a point,
it cites the file and the heading. Everything below that is not a citation of those files is new and was read on
2026-12-12, the day the owner asked: "look at users' feedback about search engines (Google's, Bing's, etc.), see what
they like and hate and apply it".

## Method

**Question.** What do people like and hate in Google, Bing, DuckDuckGo, Brave Search, Kagi, Yandex and Startpage, on
fifteen topics (speed, ads and SEO spam, AI answers on top, privacy, freshness, Arabic quality, spelling correction,
operators, result diversity, dead links, settings without an account, keyboard navigation, opening a result in a new
tab, copying a result's link, partial results and outages), and which rules follow for Nour.

**Where I looked (all on 2026-12-12, User-Agent `NourSearchResearch/0.2 (research for SaqrCorp; github.com/SaqrCorp)`,
one request at a time):**

- **Hacker News** through the Algolia API (`hn.algolia.com/api/v1/search`, `tags=comment` or `tags=story`,
  `numericFilters=created_at_i>1735689600`, so 2025-01-01 or later): 30 searches (for example "google goto redirect
  copy link", "google cache operator", "showing results for instead", "open search results in new tab", "kagi outage",
  "yandex search results", "startpage captcha", "arabic search results", "google goto" as a story search), then
  `/api/v1/items/<id>` for the full text of every item quoted (18 items), and a story lookup for each comment's thread
  title.
- **Reddit, only through the Arctic Shift archive** (`arctic-shift.photon-reddit.com`), because `www.reddit.com`
  answers 403 to the sandbox (recorded in the brief and in `engines-a.md`, Method; not tried again).
  `/api/posts/search` answered 422 "Timeout. Maybe slow down a bit" for 9 of 10 keyword searches (r/google "goto" and
  "copy link", r/duckduckgo "new tab", r/Yandex "search" and "results", r/bing "copilot", r/StartpageSearch
  "settings", r/brave_browser "search results", r/SearchKagi "outage"); each was sent once, 6 to 8 seconds apart, and
  not retried. One search worked (r/google "showing results for", 25 posts). Other threads were found with the
  workspace web search tool (Brave) and read by id: `/api/posts/ids` (2 requests, 28 posts) and `/api/comments/tree`
  (3 threads). No 429 this time.
- **Vendor pages:** Google's blog (The Keyword and the MENA blog) and the Google Search Status Dashboard; the Bing Search
  and Bing Webmaster blogs; DuckDuckGo's help pages; Brave's blog; Kagi's docs, blog and status page; Yandex's
  company news and search help; Startpage's blog and settings page; indexnow.org; Cloudflare's blog and Workers pricing.
- **Forums:** kagifeedback.org (Flarum API: one search for "arabic", 3 discussions read) and community.brave.app
  (Discourse `search.json` for "arabic search", 1 topic read).
- **News:** The Verge, Ars Technica, TechCrunch, 404 Media, Search Engine Roundtable, Search Engine Journal, Pew Research
  Center, Arab News, and three Arabic outlets (Masrawy, البوابة العربية للأخبار التقنية at aitnews.com, Al Bayan).

**What refused me (2026-12-12):** searchengineland.com answered 403 to curl and to the fetch tool for every article
(the goto confirmation, the 2011 "+" removal, the 2013 tilde removal, the 2011 Verbatim launch); Startpage's support
site (support.startpage.com) answered 403; alriyadh.com failed the TLS check (curl exit code 60). They are listed in
Sources as UNVERIFIED and not quoted. HN item 44183111 ("Kagi Experiencing Partial Outage") answered 404 on the
Algolia items API. Google Search Community threads are drawn by script (as `features.md`, Method, found) and were not
used.

**Counts.** 91 new sources opened and read: 48 vendor, news and price pages, 18 Hacker News items, 21 Reddit threads,
4 forum threads. 7 more are listed as UNVERIFIED. Every quote was checked by a script against the text saved from the
fetch (HTML tags removed, whitespace and curly quotes normalised): 109 quotes or fragments, 0 mismatches. Quotes are
under 25 words; a paraphrase says "paraphrase".

**Limits.** Complaints are easier to find than quiet satisfaction, so complaints outnumber praise. Counts are items
collected, not how common a view is. Hacker News over-represents developers. Vendor pages say what a vendor claims, not
what users get. Arabic-language user complaints were found only in news articles and forum threads, not in
Reddit's Arabic communities (the archive cannot search them; `engines-b.md`, Method, says the same). Items older than
2025 are marked "older" and kept only where they date a change (operators removed in 2011, 2013 and 2024; the
2019 site diversity change).

## Findings by topic

Format of each item: engine · quote or paraphrase · URL · publication date · read date.

### Speed

Like:

- Google · "It's one of the poster children of speed being part of the interface." · https://news.ycombinator.com/item?id=44741190 · 2025-07-31 · read 2026-12-12
- Kagi · fast and direct, three items · `features.md`, Loved, Speed (read 2026-12-11)
- Brave Search · paraphrase: a reader says Brave's AI answer sits in a fixed box and does not push results down · https://news.ycombinator.com/item?id=47217792 · 2026-03-02 · read 2026-12-12

Hate:

- Google · "How else are you going to load a hideously incorrect AI summary block without your initial page latency being through the roof?" (on Google requiring JavaScript) · https://news.ycombinator.com/item?id=42747092 · 2025-01-18 · read 2026-12-12
- Google · Google "says it has begun requiring users to turn on JavaScript"; its spokesperson said "fewer than .1%" of searches are made with JavaScript off · https://techcrunch.com/2025/01/17/google-begins-requiring-javascript-for-google-search/ · 2025-01-17 · read 2026-12-12
- Brave Search · "It's when I search anything in the address bar that it takes forever to load." (r/brave, 2 points; the poster also gets captchas on a VPN) · https://www.reddit.com/r/brave/comments/1px9wxt/ · 2025-12-27 · read 2026-12-12
- Kagi and DuckDuckGo · about a second per query, slow from Asia · `features.md`, Hated, Speed (read 2026-12-11)
- Startpage · 20 to 60 second bot checks · `engines-a.md`, Startpage (read 2026-12-11)

### Ads and SEO spam

Like:

- Brave Search · "lets you up rank or down rank websites without having to set up an account" · https://news.ycombinator.com/item?id=46258939 · 2025-12-13 · read 2026-12-12
- Kagi · no ads, blocking SEO and AI pages · `features.md`, Loved, "AI-written and SEO spam pages" and "Ads above results" (read 2026-12-11)

Hate:

- Google · "First 5 results: Pinterest. Pinterest. Quora. Some AI listicle. Pinterest again." (r/google, 9 points; the poster then promotes an extension he built) · https://www.reddit.com/r/google/comments/1rnwiao/ · 2026-03-08 · read 2026-12-12
- Google · "Anyone else has noticed that the search is not showing the websites you are looking for in the top results?" (r/google, 17 points) · https://www.reddit.com/r/google/comments/1y6a3ql/ · 2026-11-26 · read 2026-12-12
- Google · scam ads and ads above the fold · `engines-a.md`, Google, Complaints (read 2026-12-11)
- Startpage · "15 ads on top", ads that look like links · `engines-a.md`, Startpage, Complaints (read 2026-12-11)

### AI answers on top and the off switches

Like:

- Google · "It takes what I would have had to dig through 10 pages of search results to find and puts it right at the top." (r/google, 111 points) · https://www.reddit.com/r/google/comments/1v78mi9/ · 2026-07-26 · read 2026-12-12
- Bing · the vendor's claim: "Copilot Search cites its sources prominently" · https://blogs.bing.com/search/April-2025/Introducing-Copilot-Search-in-Bing · 2025-04-04 · read 2026-12-12
- DuckDuckGo · the no-AI entry point: "there are no AI-assisted answers, no chat prompts, and fewer AI images in the search results, the company claims."; "web visits to its no-AI search page were up nearly 30% week-over-week" · https://techcrunch.com/2026/06/01/duckduckgo-makes-its-no-ai-search-engine-easier-to-access-as-its-traffic-booms/ · 2026-06-01 · read 2026-12-12
- DuckDuckGo · help page: noai.duckduckgo.com "works the same as search on duckduckgo.com, except all AI features are turned off" · https://duckduckgo.com/duckduckgo-help-pages/ai-features/about-noaiduckduckgocom · undated help page · read 2026-12-12
- Kagi · AI on request: "If you add a question mark at the end of your query ("?") Quick Answer will trigger automatically"; also "by pressing 'q'"; the Auto setting can be turned off ("Automatically trigger Quick Answer when your search terms end with a question mark") · https://help.kagi.com/kagi/ai/quick-answer.html and https://help.kagi.com/kagi/settings/ai.html · undated docs · read 2026-12-12
- Brave Search · noai.search.brave.com, safe. and school. hosts: "When using these search sites, the changed settings are locked"; "Schools in particular have been asking for AI-free options" · https://brave.com/blog/search-subdomains/ · 2026-12-07 · read 2026-12-12

Hate:

- Google · "I hate how they added the "AI mode" and put it right where the "All" option used to be." (r/google, 116 points) · https://www.reddit.com/r/google/comments/1rcozh2/ · 2026-02-23 · read 2026-12-12
- Google · "I absolutely hate that the AI answers push down the whole content and you constantly misclick." · https://news.ycombinator.com/item?id=47217792 · 2026-03-02 · read 2026-12-12
- Google · the vendor's own direction: "the biggest upgrade to our Search box in over 25 years" (paraphrase: the box is rebuilt around AI) · https://blog.google/products-and-platforms/products/search/search-io-2026/ · 2026-05-19 · read 2026-12-12
- Google · wrong answers: "1 in 10 AI answers is wrong" (Ars reporting a New York Times analysis with Oumi on SimpleQA) · https://arstechnica.com/google/2026/04/analysis-finds-google-ai-overviews-is-wrong-10-percent-of-the-time/ · 2026-04-07 · read 2026-12-12; and "Google's AI Overview, which is easy to fool into stating nonsense as fact" · https://www.404media.co/googles-ai-is-destroying-search-the-internet-and-your-brain/ · 2025-07-23 · read 2026-12-12 (only the opening was in the fetched page)
- Google · fewer clicks: users who saw an AI summary "clicked on a traditional search result link in 8% of all visits" (15% without one) · https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/ · 2025-07-22 · read 2026-12-12
- Google · the off switch is a URL trick: "The magic word is udm=14." · https://www.theverge.com/2024/5/24/24164263/how-to-turn-off-googles-ai-search-if-youre-tired-of-eating-rocks-and-glue · 2024-05-24 (older) · read 2026-12-12; "The power of URL parameters lets you unofficially turn off Google's AI Overview." · https://arstechnica.com/gadgets/2024/05/google-searchs-udm14-trick-lets-you-kill-ai-search-for-good/ · 2024-05-24 (older) · read 2026-12-12; still the advice in 2025: "add “udm=14” to your browser’s default search URL to get rid of Google Search AI Overviews" · https://www.theverge.com/news/613907/google-search-ai-overviews-avoid-udm14 · 2025-02-15 · read 2026-12-12. Users on udm=14 "is not a toggle": `features.md`, Hated, "AI answers" (read 2026-12-11)
- Bing · "I don't like how there is the Copilot search thing when I make a search, any way to get rid of it?" (r/bing, 2 points) · https://www.reddit.com/r/bing/comments/1py26ml/ · 2025-12-28 · read 2026-12-12; the vendor frames it as "the best of both a traditional search engine and generative AI chat all in one" · Bing blog above
- Yandex · AI inside search: Neuro is "an AI product that combines the strengths of its own search engine and a proprietary large language model" · https://yandex.com/company/news/16-04-2024 · 2024-04-16 (older) · read 2026-12-12; Alice AI: "The new neural network is now available at alice.yandex.ru", and in the Alice and Search apps (paraphrase of the rest) · https://yandex.com/company/news/2025-10-28-01 · 2025-10-28 · read 2026-12-12. No Yandex user praise or complaint about these AI answers was found.
- Brave Search and DuckDuckGo · AI shown with AI off, AI wrong "more than one time in five" · `engines-b.md`, Brave Search and DuckDuckGo, Complaints (read 2026-12-11)

### Privacy

Like:

- Startpage · the vendor's claim: "Startpage lets you privately search without recorded IP addresses, saved search queries, tracking cookies, or personal profiles." · https://www.startpage.com/privacy-please/featured-article/howstartpageworks · 2026-05-22 · read 2026-12-12
- Kagi · Privacy Pass: "you'll be truly anonymous - which means your account settings won't be available" · https://blog.kagi.com/kagi-privacy-pass · 2025-02-13 · read 2026-12-12
- DuckDuckGo · "your settings are saved via non-personal browser cookies" · https://duckduckgo.com/duckduckgo-help-pages/settings/save · undated help page · read 2026-12-12

Hate:

- Google · on the goto redirects: "deceptively allows to track user click in a way that is unexpected by them" · https://news.ycombinator.com/item?id=49508374 · 2026-08-31 · read 2026-12-12
- Brave Search · its own redirect scheme says "From the user's point of view, nothing changes", and warns "a redirect can become a vector for phishing attacks" · https://brave.com/blog/google-goto-anti-scraping/ · 2026-11-11 · read 2026-12-12
- Kagi · "trust me bro" privacy, history tied to an account · `engines-b.md`, Kagi, Complaints (read 2026-12-11)

### Freshness

Like:

- Bing and Yandex · IndexNow lets a site send "a simple ping so that search engines know that a URL and its content has been added, updated, or deleted"; supported by Microsoft Bing, Naver, Seznam.cz, Yandex and Yep (as the page lists) · https://www.indexnow.org/ · undated · read 2026-12-12; Bing's case for it: "crawlers operate on their own schedule" · https://blogs.bing.com/webmaster/September-2024/IndexNow-When-and-How-Websites-Should-Notify-Search-Engines · 2024-09-12 (older) · read 2026-12-12
- Kagi · sort by recency · `features.md`, Loved, "Date filters and sort by date" (read 2026-12-11)

Hate:

- Kagi · "Kagi often lags behind Google. It will return outdated or irrelevant articles quite often." · https://news.ycombinator.com/item?id=50386033 · 2026-11-05 · read 2026-12-12
- Google · recent-results filter broken (249 points), document dates trusted · `features.md`, Hated, "Date filters and sort by date" (read 2026-12-11)

### Arabic quality

Like:

- Kagi · "I find the quality of search in Arabic better than English without blocking many sites like I have with English." (US-based Arabic user) · https://news.ycombinator.com/item?id=42652849 · 2025-01-10 · read 2026-12-12
- Kagi · Maps wrote Arabic city names backwards ("Arabic is cursive and written right-to-left."); staff later: "This should now be resolved in production!" (2026-07-30) · https://kagifeedback.org/d/9523 · 2026-01-11 · read 2026-12-12
- Google · Arabic support added to AI features: the AI Overviews rollout "also includes support for new languages, such as Arabic and Turkish." · https://blog.google/intl/en-mena/product-updates/explore-get-answers/bringing-ai-overviews-to-mena-and-in-arabic-globally/ · 2025-05-20 · read 2026-12-12; AI Mode in "36 new languages, including Modern Standard Arabic" · https://www.arabnews.com/node/2618104/media · 2025-10-08 · read 2026-12-12

Hate:

- Google · an Arabic report of the Guardian's investigation of AI Overviews on health questions: «أظهر أن النظام قدّم إرشادات غير صحيحة لمرضى سرطان البنكرياس» [it showed the system gave incorrect guidance to pancreatic cancer patients] · https://aitnews.com/2026/01/12/%D8%AC%D9%88%D8%AC%D9%84-%D8%AA%D8%B9%D8%B7%D9%84-%D9%85%D9%8A%D8%B2%D8%A9-%D8%A7%D9%84%D9%85%D9%84%D8%AE%D8%B5%D8%A7%D8%AA-%D8%A8%D8%A7%D9%84%D8%B0%D9%83%D8%A7%D8%A1-%D8%A7%D9%84%D8%A7%D8%B5/ · 2026-01-12 · read 2026-12-12
- Google · Arabic advice to readers: «فمن الأفضل تجاوز الملخص والذهاب مباشرة إلى المصدر» [it is better to skip the summary and go straight to the source] · https://www.albayan.ae/technology/science-technology/artificial-intelligence/1556547 · 2026-10-06 · read 2026-12-12; and in 2024 «وأقرت جوجل عبر مدونتها الرسمية بأن الاختبارات المكثفة قبل الإطلاق لم تكن كافية» [Google admitted on its blog that the extensive testing before launch was not enough] · https://www.masrawy.com/news/tech-reports/details/2024/6/2/2591769/%D8%AC%D9%88%D8%AC%D9%84-%D8%AA%D8%B9%D8%AA%D8%B1%D9%81-%D8%A8%D8%A3%D8%AE%D8%B7%D8%A7%D8%A1-%D8%A7%D9%84%D8%A8%D8%AD%D8%AB-%D8%A8%D8%A7%D9%84%D8%B0%D9%83%D8%A7%D8%A1-%D8%A7%D9%84%D8%A7%D8%B5%D8%B7%D9%86%D8%A7%D8%B9%D9%8A-%D9%88%D8%AA%D8%A4%D9%83%D8%AF-%D8%A7%D9%84%D8%B9%D9%85%D9%84-%D8%B9%D9%84%D9%89-%D8%A5%D8%B5%D9%84%D8%A7%D8%AD%D9%87%D8%A7 · 2024-06-02 (older) · read 2026-12-12
- Google · paraphrase: an r/islam post (337 points) says Google's AI result tied an Arabic title of address to criminal groups; the top reply (296 points) disputes it ("Let's be honest. These guys called themselves amir-ul-momineen."), another says "Google AI isn't that good and it just pulls directly from the websites" · https://www.reddit.com/r/islam/comments/1oqnv5r/ · 2025-11-07 · read 2026-12-12 (the screenshot itself was not read)
- Google · paraphrase: Google shows a prayer-times card only for an Arabic query: "Currently in Google, this rich card appears only if the user searches in Arabic" (a feature request to Brave Search for both languages) · https://community.brave.app/t/651800 · 2026-04-15 · read 2026-12-12
- Kagi · English settings, one Arabic sub-result: "the Login subresult is Arabic" · https://kagifeedback.org/d/8231 · 2025-09-09 · read 2026-12-12; pasting «أنا عطشان» put text from the region filter into the box (paraphrase: "the text from the region filter list appears randomly in the search box") · https://kagifeedback.org/d/9878 · 2026-02-18 · read 2026-12-12
- Brave Search and Kagi · Arabic laid out left to right, no Arabic interface, no RTL view · `engines-b.md`, "Arabic: direction, interface and fonts" (read 2026-12-11)
- Bing · interface turning Arabic against the user's setting · `engines-a.md`, Bing, Complaints (read 2026-12-11)

### Spelling correction

Like:

- Google · correction as a spelling tool: "when I didn't know how to spell a word I would google it, it would correct me" (r/google, 3 points) · https://www.reddit.com/r/google/comments/1om4k3w/ · 2025-11-02 · read 2026-12-12
- Google · "I get a hyperlinked suggestion that attempts to correct my misspelling" (paraphrase of the rest: the suggestion is welcome; the complaint is about what follows) · https://www.reddit.com/r/google/comments/1o0eldm/ · 2025-10-07 · read 2026-12-12

Hate:

- Google · overriding the user: "Even my query searched within Verbatim was ignored in favor of an autocorrected one" · https://news.ycombinator.com/item?id=43532053 · 2025-03-31 · read 2026-12-12
- Google · "Google Keeps Trying To "Fix" My Grammar Incorrectly" (title of an image post, r/mildlyinfuriating, 4,919 points; the image was not read) · https://www.reddit.com/r/mildlyinfuriating/comments/1i78urc/ · 2025-01-22 · read 2026-12-12
- Google · after following the correction, the box reverts: "when you click into the search bar with the FIXED WORD it changes it back to the one with the typo." · https://www.reddit.com/r/google/comments/1oh9fvk/ · 2025-10-27 · read 2026-12-12 (same report in r/google 1om4k3w above)

### Operators that stop working

Like:

- Google · the vendor's 2022 promise for quotes: "we'll only show pages that contain those exact words or phrases." · https://blog.google/products-and-platforms/products/search/how-were-improving-search-results-when-you-use-quotes/ · 2022-08-04 (older) · read 2026-12-12
- Yandex · operators documented with their rules: "The excluded word should be placed at the end of the search query." · https://yandex.com/support/search/en/query-language/search-context · undated help page · read 2026-12-12
- All · users teach quotes, `site:` and minus to each other · `features.md`, Loved, "Quotes and operators" and "Verbatim mode" (read 2026-12-11)

Hate:

- Google · `+` removed in 2011: "Google recently removed this from the page and no longer supports this special operator." · https://www.seroundtable.com/google-search-plus-operator-14196.html · 2011-10-24 (older) · read 2026-12-12
- Google · `~` removed in 2013, "because of lack of use" · https://www.seroundtable.com/tilde-google-search-feature-gone-16977.html · 2013-06-25 (older) · read 2026-12-12; Google's Dan Russell, quoted: "Because too few people were using it to make it worth the time, money, and energy to maintain." · http://googlesystem.blogspot.com/2013/06/googles-tilde-operator-no-longer-works.html · 2013-06-22 (older) · read 2026-12-12
- Google · `cache:` removed in 2024: "Google removed their documentation for the cache: search operator because it no longer works." · https://www.searchenginejournal.com/google-removes-cache-search-operator-documentation/528022/ · 2024-09-24 (older) · read 2026-12-12
- Google · "Many years ago they removed search operators that allowed for exact string matching. At that point I knew it was a circus" · https://news.ycombinator.com/item?id=48217329 · 2026-05-21 · read 2026-12-12
- Google, DuckDuckGo, Bing · "When i use apostrophes to advanced search, theyre just ignored!!!!!!!" (r/firefox, 129 points; "apostrophes" here means quotes) · https://www.reddit.com/r/firefox/comments/1joolk7/ · 2025-04-01 · read 2026-12-12
- Startpage and Ecosia · operators treated as bot traffic · `engines-a.md`, Startpage and Ecosia (read 2026-12-11); Google, Kagi: quotes ignored, Verbatim broken · `features.md`, Hated, "Quotes and operators" and "Verbatim mode" (read 2026-12-11)

### Result diversity

Like:

- Google · the 2019 site diversity change: "Google said they generally won't show more than two results from the same domain in the top Google search results." · https://www.seroundtable.com/google-search-domain-diversity-update-27696.html · 2019-06-07 (older) · read 2026-12-12; "That means no more than two pages from the same site." · https://www.searchenginejournal.com/google-site-diversity-change/311557/ · 2019-06-06 (older) · read 2026-12-12
- Google · the opposite wish: a user who adds "reddit" wants the whole page from Reddit and complains "its only showing 1 single reddit that may or may not even match what im searchingg for." (r/google, 3 points) · https://www.reddit.com/r/google/comments/1u53xax/ · 2026-06-13 · read 2026-12-12

Hate:

- Google · "Before a single webpage, Google showed me:" then a list of an AI overview, discussion posts twice, facts, news and four other searches (r/google, 183 points; list paraphrased) · https://www.reddit.com/r/google/comments/1y1f6zb/ · 2026-11-20 · read 2026-12-12
- Google · one site taking the page (Pinterest three times in five) · r/google 1rnwiao, under "Ads and SEO spam"
- Google · Reddit everywhere: "Add reddit in the end of your search and you will get every answer" (496 points), and in reply "Sadly, it has become less and less reliable." (240 points) · https://www.reddit.com/r/google/comments/1ik8nw0/ (post "Google Search is Almost Unusable in 2025.", 2,962 points) · 2025-02-07 · read 2026-12-12. More in `engines-a.md`, Google, "Reddit-appended queries" (read 2026-12-11)

### Dead links

Like:

- Google · the old cache, in Google's Search Liaison's words: "it was meant for helping people access pages when way back, you often couldn't depend on a page loading." · https://www.searchenginejournal.com/google-removes-cache-search-operator-documentation/528022/ · 2024-09-24 (older) · read 2026-12-12

Hate:

- All · link rot measured: "Some 38% of webpages that existed in 2013 are not available today, compared with 8% of pages that existed in 2023." · https://www.pewresearch.org/data-labs/2024/05/17/when-online-content-disappears/ · 2024-05-17 (older) · read 2026-12-12
- Google · "any site with articles or anything that's not something to buy comes back as not found." (r/google, 2 points) · https://www.reddit.com/r/google/comments/1ihtidv/ · 2025-02-04 · read 2026-12-12
- Brave Search · its redirect links can die: "Redirect URLs might expire, so they should not be trusted as bookmarks or for long-term storage." · https://brave.com/blog/google-goto-anti-scraping/ · 2026-11-11 · read 2026-12-12

### Settings stored without an account

Like:

- Startpage · "Don’t want a cookie? Copy the Settings URL below, then bookmark or set as homepage." · https://www.startpage.com/do/settings · undated settings page · read 2026-12-12
- DuckDuckGo · cookies, not an account: "your settings are saved via non-personal browser cookies" · https://duckduckgo.com/duckduckgo-help-pages/settings/save · undated · read 2026-12-12; and in its browser "people who have switched to the DuckDuckGo web browser already have their AI settings preserved, even if they clear their browser history." · TechCrunch, 2026-06-01, above · read 2026-12-12
- Brave Search · ranking sites with no account · HN 46258939, under "Ads and SEO spam"

Hate:

- DuckDuckGo · "EVERY TIME I open/start my computer and open my Browser, it isn't on, and I have to repeat those steps." (r/duckduckgo, about "Open Links in a New Tab"; staff: the browser's data clearing erased the search cookie) · https://www.reddit.com/r/duckduckgo/comments/1sf4eqv/ · 2026-04-07 · read 2026-12-12
- Startpage · the cost of a cookie: "It will reset if you delete your cookies." · Startpage settings page above
- Kagi, Brave, Ecosia · settings lost or re-checked · `features.md`, Hated, "Settings stored without an account" (read 2026-12-11)

### Keyboard navigation

Like:

- DuckDuckGo · "↓ or j goes to the next search result."; "Ctrl/Cmd + Enter or ' or v opens the highlighted result in a new window/tab in the background." · https://duckduckgo.com/duckduckgo-help-pages/features/keyboard-shortcuts · undated help page · read 2026-12-12
- Kagi · `q` opens Quick Answer after the results load · Kagi Quick Answer docs above
- DuckDuckGo · "keyboard navigation" as a perk · `features.md`, Loved, "Keyboard navigation" (read 2026-12-11)

Hate:

- All · keyboard users caught by bot checks: "And so what am I supposed to do if a false positive happens? I use keyboard navigation on many pages." · https://news.ycombinator.com/item?id=44380493 · 2025-06-25 · read 2026-12-12
- Few items: people rarely raise keyboard navigation, as `features.md`, Method, also found.

### Open in a new tab

Like:

- All · "I'll middle-click them so they open in a new tab" (5 or more at a time) · https://news.ycombinator.com/item?id=49723861 · 2026-09-16 · read 2026-12-12
- All · "Any way to have search results open in a new tab instead of same tab?" (on a Show HN search router) · https://news.ycombinator.com/item?id=43237269 · 2025-03-03 · read 2026-12-12
- DuckDuckGo · "how do I get links from a search page to open in a new tab?" (r/duckduckgo, 0 points) · https://www.reddit.com/r/duckduckgo/comments/1mz2svt/ · 2025-08-24 · read 2026-12-12; DuckDuckGo has the setting, and its staff explain "The setting to open links in new tabs is actually a search setting, and not one that’s set in the browser." · https://www.reddit.com/r/duckduckgo/comments/1sf4eqv/ · 2026-04-08 · read 2026-12-12

Hate:

- Google · forced new tabs: "After a recent update, I can't click on any Google search result without a new tab opening." · https://learn.microsoft.com/en-us/answers/questions/5787001/how-do-i-stop-google-search-results-from-opening-a · 2026-02-24 · read 2026-12-12
- DuckDuckGo · the setting lost on restart · r/duckduckgo 1sf4eqv, under "Settings stored without an account"

### Copying a result's link

Like:

- Kagi · URL redirects to clean front ends · `features.md`, Loved, "Clean URLs and redirects" (read 2026-12-11)
- No praise of a plain result link was found; every complaint below is about losing one.

Hate:

- Google · what changed: "Google Search is rewriting organic result links to google.com/goto?url=... instead of exposing the destination URL directly in the HTML." · https://www.autom.dev/blog/google-search-goto-links · 2026-08-27 · read 2026-12-12; "Direct URLs in Google search results have been replaced with redirect URLs" (story, 681 points) · https://news.ycombinator.com/item?id=49668386 · 2026-09-12 · read 2026-12-12
- Google · confirmed; a spokesperson: "We have a long history of deploying technical measures against evolving forms of abuse" · https://www.seroundtable.com/google-search-goto-tracking-41957.html · 2026-08-26 · read 2026-12-12
- Google · "I went to copy a Google result earlier and got a giant google.com/goto URL instead of the actual link." (r/SideProject, 41 points) · https://www.reddit.com/r/SideProject/comments/1w03jim/ · 2026-08-27 · read 2026-12-12; "all results don't show the direct link but this" (r/uBlockOrigin, 29 points) · https://www.reddit.com/r/uBlockOrigin/comments/1we7491/ · 2026-09-12 · read 2026-12-12; "it breaks right click and copy link location" · `features.md`, Hated, "Clean URLs and redirects" (read 2026-12-11)
- Brave Search · followed in November: "a link copied from the results page is the redirect, not the destination." · https://brave.com/blog/google-goto-anti-scraping/ · 2026-11-11 · read 2026-12-12; reply on HN: "feels like we're seeing search engines die in real time" · https://news.ycombinator.com/item?id=50546828 · 2026-11-19 · read 2026-12-12

### Partial results, reliability and outages

Like:

- Kagi and Google · public status pages with times: Kagi's "Global outage" page says "Resolved · 55 hours 47 minutes" (from 2025-06-04) · https://status.kagi.com/cmbi7nh14000o2744dzccpzll · 2025-06-04 · read 2026-12-12; Kagi also posted "Intermittent issues regarding blank results pages" · https://status.kagi.com/cm7dwfn0d000eobenyfn0hzo0 · 2025-02-20 · read 2026-12-12; Google: "There's an ongoing data center issue that may impact serving of some pages in some locales." · https://status.search.google.com/incidents/pW6WN7Ymo49q7z8pKk9w · 2025-10-03 · read 2026-12-12

Hate:

- Bing and DuckDuckGo · one supplier down takes others with it: "Other search engines like DuckDuckGo and Ecosia, which rely on Bing's API, were unable to load search results during the outage." · https://www.theverge.com/2024/5/23/24163094/microsoft-bing-search-outage-copilot-duckduckgo-chatgpt · 2024-05-23 (older) · read 2026-12-12
- DuckDuckGo · "Sorry, we ran into an error displaying these results. Click here to try again."; "I tried looking for an official status page, but couldn't find one." (story, 26 points) · https://news.ycombinator.com/item?id=44581754 · 2025-07-16 · read 2026-12-12
- Yandex · partial results after data centers went offline: "yandex.com's search results are currently only showing a single page of 10 results." · https://news.ycombinator.com/item?id=50095349 · 2026-10-14 · read 2026-12-12; the cause as Cloudflare reports it: "reported Ukrainian drone strikes hit three Yandex facilities in Russia, progressively knocking data centers and network capacity offline." · https://blog.cloudflare.com/yandex-outage/ · 2026-10-14 · read 2026-12-12; image search: "Returning results that have absolutely nothing to do with the uploaded image." (r/searchengines, 4 points) · https://www.reddit.com/r/searchengines/comments/1km8db8/ · 2025-05-14 · read 2026-12-12
- Startpage · blocked, not slowed: "blocks you completely and only shows the form where you can say why you think they are wrong." · https://news.ycombinator.com/item?id=49160821 · 2026-08-03 · read 2026-12-12
- Google · "googs give me a captcha (that i refuse to complete) every time now." · https://news.ycombinator.com/item?id=48268553 · 2026-05-25 · read 2026-12-12
- Brave Search · captchas "every search" · `engines-b.md`, Brave Search, Complaints (read 2026-12-11)

## Rules for Nour

"What Nour does today" was checked in the code on branch `iiGreenFOXYT/engine-pipeline` on 2026-12-12, before this PR's
changes; files are under `worker/` unless named. "Applied in this PR" means the parent session builds it in this same
PR; it is not claimed as shipped until that PR's tests run. Prices are as read on 2026-12-12.

| Rule | Finding it comes from | What Nour does today | Status |
| --- | --- | --- | --- |
| E1. Never put an AI answer above the results unless the reader asked for it. | [AI answers](#ai-answers-on-top-and-the-off-switches) | Ask Wasl answers only on request: one offer line for a question-like query (`src/ask.ts`, `isQuestionLike`, `offerHtml`), an answer only after the reader presses it or ends the query with "?"; in link mode (the default) nothing is sent to Wasl | Already true |
| E2. Keep one switch that removes every AI element, stored on the device, and keep it across restarts. | [AI answers](#ai-answers-on-top-and-the-off-switches), [Settings](#settings-stored-without-an-account) | `ai=0` or the `nour_ai` cookie hides the Wasl tab and the line (`aiHidden` in `src/app.ts`; Settings row) | Already true |
| E3. Have every AI answer link the results it used and say it may be wrong. | [AI answers](#ai-answers-on-top-and-the-off-switches) | `answerHtml` links `[n]` to result n; "Answer by Wasl, may be wrong" (`conversationHtml`, `src/ask.ts`) | Already true |
| E4. Keep All as the first tab and the results page a results page; never move a reader into a chat by default. | [AI answers](#ai-answers-on-top-and-the-off-switches) | Tabs All, Wasl (after All, only while Ask Wasl is on), News, Images (`src/page.ts`) | Already true |
| E5. Show at most one ad a page, labelled in words, and none until a real campaign. | [Ads and SEO spam](#ads-and-seo-spam) | `SPONSORS` is "off" in `wrangler.toml`; one ad a page when on (`src/sponsors.ts`, `docs/MONETIZATION.md`) | Already true |
| E6. State an operator contract: documented operators keep working exactly (quotes, -word, site:, -site:, verbatim, lang:), and a search they leave empty says so instead of loosening them. | [Operators](#operators-that-stop-working) | Quotes, `-word`, `-"phrase"`, `site:`, `-site:` and `verbatim=1` are read in one pass (`src/operators.ts`); no written contract yet | Applied in this PR |
| E7. List every operator in both languages in a help disclosure on the results page (built as "Search tips", closed, under the results, opening without script). | [Operators](#operators-that-stop-working) | No operator help on the page (only the Verbatim word in `src/strings.ts`) | Applied in this PR |
| E8. Add `lang:ar` and `lang:en` so a reader can pin the results language in the query. | [Arabic quality](#arabic-quality), [Operators](#operators-that-stop-working) | Language comes from the `lang` parameter, the query's script and `hl` (`src/params.ts`, `src/search.ts`); no `lang:` operator | Applied in this PR |
| E9. Retire an operator only with a dated line in the operator help and in `CHANGELOG.md`, never silently. | [Operators](#operators-that-stop-working) | No operator has been retired; no such rule written | Later |
| E10. Never show a captcha for searching, and never treat an operator, a quoted phrase or a fast keyboard user as a bot. | [Partial results](#partial-results-reliability-and-outages), [Keyboard](#keyboard-navigation) | Abuse is held by 60 searches a minute per address (`src/rateLimit.ts`); no captcha anywhere in `worker/src` (grep) | Already true |
| E11. Offer a spelling correction as a link; replace the query only when it found nothing, and then offer the typed words back. | [Spelling correction](#spelling-correction) | "Did you mean" link; applied only when the typed query has no result, with "Search instead for" (`spellingLine`, `src/page.ts:529`; `src/search.ts:946`) | Already true |
| E12. Never correct inside quotes, with an operator, or in Verbatim. | [Spelling correction](#spelling-correction) | Operators and `verbatim=1` turn spelling off (`src/operators.ts`, header comment) | Already true |
| E13. After the reader follows a correction, keep the corrected words in the search box. | [Spelling correction](#spelling-correction) | The correction links to `/search?q=<correction>` and the box shows the address's `q` (`src/page.ts:148`, `:530`) | Already true |
| E14. Link every result straight to its destination, with no redirect and no click tracking. | [Copying a result's link](#copying-a-results-link), [Privacy](#privacy) | Result titles link `readable(item.url)` directly (`src/page.ts:429`); pages send `Referrer-Policy: no-referrer` (`src/app.ts:135`) | Already true |
| E15. Put a "copy link" button on each result that copies the clean destination URL. | [Copying a result's link](#copying-a-results-link) | None | Applied in this PR |
| E16. Offer "open results in a new tab" as a setting stored in a cookie, off by default, never forced. | [Open in a new tab](#open-in-a-new-tab) | No such setting; no `target` on result links (grep `_blank` in `worker/src` finds none) | Applied in this PR |
| E17. Keep `/`, `j` and `k` working on the results page, so a reader can search and move between results without a mouse. | [Keyboard navigation](#keyboard-navigation) | `/` focuses the box, `j` and `k` move between result titles (`public/nour.js`, lines 227 to 237) | Already true |
| E18. Store every setting on the device, never behind an account. | [Settings](#settings-stored-without-an-account) | Cookies only: `nour_hl`, `nour_theme`, safe search, `nour_ai` (`src/app.ts`), `nour_sites` (`src/sites.ts`), `nour_home` (`src/home/route.ts`); no accounts | Already true |
| E19. Offer a settings link that carries the settings in its address, for readers who clear cookies. | [Settings](#settings-stored-without-an-account) | `ai=0` and `hl` work in the address; the other settings do not | Later |
| E20. Keep at most two results from one site in the first ten while other sites have results. | [Result diversity](#result-diversity) | `SITE_CAP` 2 within `DIVERSE_DEPTH` 10, with "More from" (`src/search.ts:65`) | Already true |
| E21. Let the reader block, raise or lower a site without an account. | [Ads and SEO spam](#ads-and-seo-spam), [Result diversity](#result-diversity) | Site options and the `nour_sites` cookie (`src/sites.ts`) | Already true |
| E22. Answer a repeated query from isolate memory so a common search is fast. | [Speed](#speed) | No result cache; each search reads the shards and D1 | Applied in this PR |
| E23. Send per-stage timings in a `Server-Timing` header with no query text, and report index ages, breaker states and the cache hit ratio in `/api/v1/health`. | [Speed](#speed), [Freshness](#freshness), [Partial results](#partial-results-reliability-and-outages) | No `Server-Timing`; health reports status, the Wikipedia builds' versions and dump dates, the feeds' last run and R2 use (`healthResponse`, `src/api.ts:90`) | Applied in this PR |
| E24. Give each index a deadline and a circuit breaker; show what came back, with one line on the page naming the index that was slow or failed. | [Partial results](#partial-results-reliability-and-outages) | When one index fails the other still answers; both failing is `503 index_unavailable` (`src/search.ts:885`); no deadline, breaker or note | Applied in this PR |
| E25. Keep search working without JavaScript. | [Speed](#speed) | One deferred script; every page works without it (AGENTS.md, `worker/` contract) | Already true |
| E26. Show each news result's date and keep the recent filter (day, week, month). | [Freshness](#freshness) | Dates on results (`src/page.ts`), `recent=day\|week\|month` (`src/params.ts`), feeds read every 15 minutes (`ingest/`); index ages are E23 | Already true |
| E27. Check stored links and drop those that answer 404 or 410; for a page that is gone, offer the Internet Archive's copy. | [Dead links](#dead-links) | News is pruned after 30 days (`pruneNews`, `packages/news`); links are never checked | Later |
| E28. Keep a public status line that says when an index is down and since when, in both languages. | [Partial results](#partial-results-reliability-and-outages) | `/api/v1/health` JSON only; no page for readers | Later |
| E29. Answer regional queries in either language (prayer times asked in English too) and set each Arabic result right to left. | [Arabic quality](#arabic-quality) | Instant answers include prayer times in Arabic and English (`src/instant.ts`, tested in `test/instant.test.ts`); each title and snippet is an isolated run in its own direction (`textRun`, `src/page.ts`); not checked live | Already true |
| E30. When Nour's own indexes find nothing for a web query, fall back to a paid web index, labelled as such. | [Ads and SEO spam](#ads-and-seo-spam), [Partial results](#partial-results-reliability-and-outages) | Empty state offers close titles, fewer words and other ways (`emptyState`, `src/page.ts`); no outside index | Later (costs money): $5 per 1,000 requests on Brave's Search API, with $5 of free credits a month (https://brave.com/search/api/, read 2026-12-12); link checks at scale (E27) may need Workers Paid, "minimum charge of $5 USD per month for an account" (https://developers.cloudflare.com/workers/platform/pricing/, read 2026-12-12) |

## Sources

New sources, read 2026-12-12 unless marked. The files of 2026-12-11 are cited by path and heading above and are not
listed again.

**Vendor pages**

- "How we're improving search results when you use quotes" · Google (The Keyword), Yonghao Jin · 2022-08-04 · https://blog.google/products-and-platforms/products/search/how-were-improving-search-results-when-you-use-quotes/ · read 2026-12-12
- "A new era for AI Search" (Google Search's I/O 2026 updates) · Google (The Keyword), Elizabeth Reid · 2026-05-19 · https://blog.google/products-and-platforms/products/search/search-io-2026/ · read 2026-12-12
- "Bringing AI Overviews to MENA, and in Arabic globally" · Google MENA Blog · 2025-05-20 · https://blog.google/intl/en-mena/product-updates/explore-get-answers/bringing-ai-overviews-to-mena-and-in-arabic-globally/ · read 2026-12-12
- "Incident details: Serving is experiencing an ongoing issue" · Google Search Status Dashboard · 2025-10-03 to 2025-10-06 · https://status.search.google.com/incidents/pW6WN7Ymo49q7z8pKk9w · read 2026-12-12
- "Introducing Copilot Search in Bing" · Microsoft Bing Blog · 2025-04-04 · https://blogs.bing.com/search/April-2025/Introducing-Copilot-Search-in-Bing · read 2026-12-12
- "IndexNow: When and How Websites Should Notify Search Engines" · Microsoft Bing Webmaster Blog · 2024-09-12 · https://blogs.bing.com/webmaster/September-2024/IndexNow-When-and-How-Websites-Should-Notify-Search-Engines · read 2026-12-12
- "Home" · IndexNow.org · undated · https://www.indexnow.org/ · read 2026-12-12
- "About noai.duckduckgo.com" · DuckDuckGo Help Pages · undated · https://duckduckgo.com/duckduckgo-help-pages/ai-features/about-noaiduckduckgocom · read 2026-12-12
- "How To Use Keyboard Shortcuts on DuckDuckGo Search" · DuckDuckGo Help Pages · undated · https://duckduckgo.com/duckduckgo-help-pages/features/keyboard-shortcuts · read 2026-12-12
- "How DuckDuckGo Keeps Your Search Settings Anonymous" · DuckDuckGo Help Pages · undated · https://duckduckgo.com/duckduckgo-help-pages/settings/save · read 2026-12-12
- "Brave Search now offers new sites with no-AI, Safe Search, and school-safe defaults" · Brave · 2026-12-07 · https://brave.com/blog/search-subdomains/ · read 2026-12-12
- "How Google's anti-scraping move became our problem (and how we solved it in a user-first way)" · Brave Search Team · 2026-11-11 · https://brave.com/blog/google-goto-anti-scraping/ · read 2026-12-12
- "Brave Search API" (pricing) · Brave · undated · https://brave.com/search/api/ · read 2026-12-12
- "Quick Answer" · Kagi's Docs · undated · https://help.kagi.com/kagi/ai/quick-answer.html · read 2026-12-12
- "AI Search Settings" · Kagi's Docs · undated · https://help.kagi.com/kagi/settings/ai.html · read 2026-12-12
- "Introducing Privacy Pass authentication for Kagi Search" · Kagi Blog · 2025-02-13 · https://blog.kagi.com/kagi-privacy-pass · read 2026-12-12
- "Global outage" · Kagi Status · 2025-06-04 to 2025-06-07 · https://status.kagi.com/cmbi7nh14000o2744dzccpzll · read 2026-12-12
- "Intermittent issues regarding blank results pages" · Kagi Status · 2025-02-20 · https://status.kagi.com/cm7dwfn0d000eobenyfn0hzo0 · read 2026-12-12
- "Yandex launches Neuro, a powerful AI product that integrates Search and Generative AI" · Yandex · 2024-04-16 · https://yandex.com/company/news/16-04-2024 · read 2026-12-12
- "“Alice, what’s new?”: Yandex introduces Alice AI" (the dash in the title written as a colon) · Yandex · 2025-10-28 · https://yandex.com/company/news/2025-10-28-01 · read 2026-12-12
- "Search by individual words and phrases" · Yandex Search Help · undated · https://yandex.com/support/search/en/query-language/search-context · read 2026-12-12
- "How Startpage Works: Private Search Without Tracking" · Startpage Blog · 2026-05-22 · https://www.startpage.com/privacy-please/featured-article/howstartpageworks · read 2026-12-12
- "Settings" (save settings page) · Startpage · undated · https://www.startpage.com/do/settings · read 2026-12-12
- "Yandex outage: Data shows that instead of going dark, malicious bots went on the move" · Cloudflare Blog, Marina Elmore and Lai Yi Ohlsen · 2026-10-14 · https://blog.cloudflare.com/yandex-outage/ · read 2026-12-12
- "Pricing" (Workers) · Cloudflare Docs · undated · https://developers.cloudflare.com/workers/platform/pricing/ · read 2026-12-12

**News and research**

- "How to turn off Google’s AI search if you’re tired of eating rocks and glue" · The Verge, Sean Hollister · 2024-05-24 · https://www.theverge.com/2024/5/24/24164263/how-to-turn-off-googles-ai-search-if-youre-tired-of-eating-rocks-and-glue · read 2026-12-12
- "A reminder that there is a way out of Google’s AI Search." · The Verge, Wes Davis · 2025-02-15 · https://www.theverge.com/news/613907/google-search-ai-overviews-avoid-udm14 · read 2026-12-12
- "Microsoft outage took down Copilot, DuckDuckGo, and ChatGPT search features" · The Verge, Jess Weatherbed · 2024-05-23 · https://www.theverge.com/2024/5/23/24163094/microsoft-bing-search-outage-copilot-duckduckgo-chatgpt · read 2026-12-12
- "Google Search’s “udm=14” trick lets you kill AI search for good" · Ars Technica, Ron Amadeo · 2024-05-24 · https://arstechnica.com/gadgets/2024/05/google-searchs-udm14-trick-lets-you-kill-ai-search-for-good/ · read 2026-12-12
- "Testing suggests Google's AI Overviews tell millions of lies per hour" · Ars Technica, Ryan Whitwam · 2026-04-07 · https://arstechnica.com/google/2026/04/analysis-finds-google-ai-overviews-is-wrong-10-percent-of-the-time/ · read 2026-12-12
- "Google begins requiring JavaScript for Google Search" · TechCrunch, Kyle Wiggers · 2025-01-17 · https://techcrunch.com/2025/01/17/google-begins-requiring-javascript-for-google-search/ · read 2026-12-12
- "DuckDuckGo makes its ‘no-AI’ search engine easier to access as its traffic booms" · TechCrunch, Sarah Perez · 2026-06-01 · https://techcrunch.com/2026/06/01/duckduckgo-makes-its-no-ai-search-engine-easier-to-access-as-its-traffic-booms/ · read 2026-12-12
- "Google’s AI Is Destroying Search, the Internet, and Your Brain" · 404 Media, Emanuel Maiberg · 2025-07-23 · https://www.404media.co/googles-ai-is-destroying-search-the-internet-and-your-brain/ · read 2026-12-12 (only the opening was in the fetched page)
- "Google Kills + Search Operator" · Search Engine Roundtable, Barry Schwartz · 2011-10-24 · https://www.seroundtable.com/google-search-plus-operator-14196.html · read 2026-12-12
- "Google Kills ~Tilde Search Function" · Search Engine Roundtable, Barry Schwartz · 2013-06-25 · https://www.seroundtable.com/tilde-google-search-feature-gone-16977.html · read 2026-12-12
- "Google Change Restricts Two Listings From Same Domain For Most Search Results" · Search Engine Roundtable, Barry Schwartz · 2019-06-07 · https://www.seroundtable.com/google-search-domain-diversity-update-27696.html · read 2026-12-12
- "Confirmed: Google Search Rolling Out google.com/goto Tracking Parameters" · Search Engine Roundtable, Barry Schwartz · 2026-08-26 · https://www.seroundtable.com/google-search-goto-tracking-41957.html · read 2026-12-12
- "Google's Tilde Operator No Longer Works" · Google Operating System (unofficial blog) · 2013-06-22 · http://googlesystem.blogspot.com/2013/06/googles-tilde-operator-no-longer-works.html · read 2026-12-12
- "Google Removes Cache: Search Operator Documentation" · Search Engine Journal, Roger Montti · 2024-09-24 · https://www.searchenginejournal.com/google-removes-cache-search-operator-documentation/528022/ · read 2026-12-12
- "Google Announces Site Diversity Change to Search Results" · Search Engine Journal, Roger Montti · 2019-06-06 · https://www.searchenginejournal.com/google-site-diversity-change/311557/ · read 2026-12-12
- "google.com/goto: Google's anti-scraping update" · Autom (a scraping API vendor) · 2026-08-27 · https://www.autom.dev/blog/google-search-goto-links · read 2026-12-12
- "Google users are less likely to click on links when an AI summary appears in the results" · Pew Research Center, Athena Chapekis and Anna Lieb · 2025-07-22 · https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/ · read 2026-12-12
- "When Online Content Disappears" · Pew Research Center · 2024-05-17 · https://www.pewresearch.org/data-labs/2024/05/17/when-online-content-disappears/ · read 2026-12-12
- "Google expands AI Mode to Arabic and 35 other languages" · Arab News, Gabriele Malvisi · 2025-10-08 · https://www.arabnews.com/node/2618104/media · read 2026-12-12
- «جوجل تعطل ميزة الملخصات بالذكاء الاصطناعي في بعض نتائج البحث الطبية» · البوابة العربية للأخبار التقنية (aitnews.com) · 2026-01-12 · https://aitnews.com/2026/01/12/%D8%AC%D9%88%D8%AC%D9%84-%D8%AA%D8%B9%D8%B7%D9%84-%D9%85%D9%8A%D8%B2%D8%A9-%D8%A7%D9%84%D9%85%D9%84%D8%AE%D8%B5%D8%A7%D8%AA-%D8%A8%D8%A7%D9%84%D8%B0%D9%83%D8%A7%D8%A1-%D8%A7%D9%84%D8%A7%D8%B5/ · read 2026-12-12
- «فخ السرعة.. ماذا يخفي ملخص جوجل بالذكاء الاصطناعي؟» · Al Bayan, وائل زكير · 2026-10-06 · https://www.albayan.ae/technology/science-technology/artificial-intelligence/1556547 · read 2026-12-12
- «جوجل تعترف بأخطاء البحث بالذكاء الاصطناعي.. وتؤكد العمل على إصلاحها» · Masrawy · 2024-06-02 · https://www.masrawy.com/news/tech-reports/details/2024/6/2/2591769/%D8%AC%D9%88%D8%AC%D9%84-%D8%AA%D8%B9%D8%AA%D8%B1%D9%81-%D8%A8%D8%A3%D8%AE%D8%B7%D8%A7%D8%A1-%D8%A7%D9%84%D8%A8%D8%AD%D8%AB-%D8%A8%D8%A7%D9%84%D8%B0%D9%83%D8%A7%D8%A1-%D8%A7%D9%84%D8%A7%D8%B5%D8%B7%D9%86%D8%A7%D8%B9%D9%8A-%D9%88%D8%AA%D8%A4%D9%83%D8%AF-%D8%A7%D9%84%D8%B9%D9%85%D9%84-%D8%B9%D9%84%D9%89-%D8%A5%D8%B5%D9%84%D8%A7%D8%AD%D9%87%D8%A7 · read 2026-12-12
- "How do I stop Google search results from opening a new tab?" · Microsoft Q&A · 2026-02-24 · https://learn.microsoft.com/en-us/answers/questions/5787001/how-do-i-stop-google-search-results-from-opening-a · read 2026-12-12

**Hacker News** (through the Algolia API; HN does not publish comment points)

- Comment on "Fast" · 2025-07-31 · https://news.ycombinator.com/item?id=44741190 · read 2026-12-12
- "Google begins requiring JavaScript for Google Search" (story, 175 points, and its comments) · 2025-01-18 · https://news.ycombinator.com/item?id=42747092 · read 2026-12-12
- Comment on "Microslop Manifesto" · 2026-03-02 · https://news.ycombinator.com/item?id=47217792 · read 2026-12-12
- Comment on "Some surprising things about DuckDuckGo" · 2025-12-13 · https://news.ycombinator.com/item?id=46258939 · read 2026-12-12
- Comment on "Google changes its search box" · 2026-05-21 · https://news.ycombinator.com/item?id=48217329 · read 2026-12-12
- Comment on "I don't think I can trust Google as my search engine anymore" · 2025-03-31 · https://news.ycombinator.com/item?id=43532053 · read 2026-12-12
- Comment on "An update on Wayback Machine access" · 2026-09-16 · https://news.ycombinator.com/item?id=49723861 · read 2026-12-12
- Comment on "Show HN: Search Engine Wrapper/Router" · 2025-03-03 · https://news.ycombinator.com/item?id=43237269 · read 2026-12-12
- Comment on "Search for everyone" · 2026-11-05 · https://news.ycombinator.com/item?id=50386033 · read 2026-12-12
- Comment on "Yandex outage: data shows that instead of going dark, malicious bots moved" (story 50094673, 290 points) · 2026-10-14 · https://news.ycombinator.com/item?id=50095349 · read 2026-12-12
- Comment on "In less than a year, Google made scraping 10× harder" · 2026-08-31 · https://news.ycombinator.com/item?id=49508374 · read 2026-12-12
- Comment on "A three month review of kagi search and the orion web browser (2024)" · 2025-01-10 · https://news.ycombinator.com/item?id=42652849 · read 2026-12-12
- Comment on "Search engines alternatives now that Google isn't Google anymore" · 2026-05-25 · https://news.ycombinator.com/item?id=48268553 · read 2026-12-12
- Comment on "Ask HN: What are the viable alternatives to DuckDuckGo?" · 2026-08-03 · https://news.ycombinator.com/item?id=49160821 · read 2026-12-12
- "DuckDuckGo Is Down" (story, 26 points, and its comments) · 2025-07-16 · https://news.ycombinator.com/item?id=44581754 · read 2026-12-12
- "google.com/goto: Google's anti-scraping update" (story, 681 points, and its comments) · 2026-09-12 · https://news.ycombinator.com/item?id=49668386 · read 2026-12-12
- "Brave Search now uses Redirect URLs in search results" (story, 8 points, and its comment) · 2026-11-18 · https://news.ycombinator.com/item?id=50546828 · read 2026-12-12
- Comment on "Bot or human? Creating an invisible Turing test for the internet" · 2025-06-25 · https://news.ycombinator.com/item?id=44380493 · read 2026-12-12

**Reddit** (through the Arctic Shift archive; scores are the archive's)

- "Google’s search engine is just slop" · r/google · 2026-11-20 · 183 points · https://www.reddit.com/r/google/comments/1y1f6zb/ · read 2026-12-12
- "Google search is getting weird" · r/google · 2026-11-26 · 17 points · https://www.reddit.com/r/google/comments/1y6a3ql/ · read 2026-12-12
- "only showing one reddit per search" · r/google · 2026-06-13 · 3 points · https://www.reddit.com/r/google/comments/1u53xax/ · read 2026-12-12
- "Google search in 2026 feels like a different product than it was 5 years ago and not in a good way" · r/google · 2026-03-08 · 9 points · https://www.reddit.com/r/google/comments/1rnwiao/ · read 2026-12-12
- "Google Search is Almost Unusable in 2025." (and its comment tree) · r/google · 2025-02-07 · 2,962 points · https://www.reddit.com/r/google/comments/1ik8nw0/ · read 2026-12-12
- "I hate how they added the "AI mode" and put it right where the "All" option used to be." · r/google · 2026-02-23 · 116 points · https://www.reddit.com/r/google/comments/1rcozh2/ · read 2026-12-12
- "I am the only one that actually likes Google's Ai feature" · r/google · 2026-07-26 · 111 points · https://www.reddit.com/r/google/comments/1v78mi9/ · read 2026-12-12
- "Google Search Bar Correction - Switches Back to Incorrect Spelling" · r/google · 2025-10-07 · 3 points · https://www.reddit.com/r/google/comments/1o0eldm/ · read 2026-12-12
- "This google search feature change is absolutely idiotic" · r/google · 2025-10-27 · 1 point · https://www.reddit.com/r/google/comments/1oh9fvk/ · read 2026-12-12
- "google search corrections" · r/google · 2025-11-02 · 3 points · https://www.reddit.com/r/google/comments/1om4k3w/ · read 2026-12-12
- "Links for literally all search results returning 404 or not found pages" · r/google · 2025-02-04 · 2 points · https://www.reddit.com/r/google/comments/1ihtidv/ · read 2026-12-12
- "Google Keeps Trying To “Fix” My Grammar Incorrectly" · r/mildlyinfuriating · 2025-01-22 · 4,919 points · https://www.reddit.com/r/mildlyinfuriating/comments/1i78urc/ · read 2026-12-12 (title only; the image was not read)
- "Look how racist google is when you search for a Arabic tittle name..." (and its comment tree) · r/islam · 2025-11-07 · 337 points · https://www.reddit.com/r/islam/comments/1oqnv5r/ · read 2026-12-12 (the image was not read)
- "Does anyone know a search engine that isnt dogshit?" · r/firefox · 2025-04-01 · 129 points · https://www.reddit.com/r/firefox/comments/1joolk7/ · read 2026-12-12
- "How to disable AI" · r/bing · 2025-12-28 · 2 points · https://www.reddit.com/r/bing/comments/1py26ml/ · read 2026-12-12
- "Settings>Open Links in a New Tab" (and its comment tree, DuckDuckGo staff reply 2026-04-08) · r/duckduckgo · 2026-04-07 · 2 points · https://www.reddit.com/r/duckduckgo/comments/1sf4eqv/ · read 2026-12-12
- "how to get links to open in new tab" · r/duckduckgo · 2025-08-24 · 0 points · https://www.reddit.com/r/duckduckgo/comments/1mz2svt/ · read 2026-12-12
- "Brave search is soooooo slow" · r/brave · 2025-12-27 · 2 points · https://www.reddit.com/r/brave/comments/1px9wxt/ · read 2026-12-12
- "Google made search result URLs impossible to copy, so I fixed it" · r/SideProject · 2026-08-27 · 41 points · https://www.reddit.com/r/SideProject/comments/1w03jim/ · read 2026-12-12
- "How to bypass Google's GOTO url rewrite for search result links?" · r/uBlockOrigin · 2026-09-12 · 29 points · https://www.reddit.com/r/uBlockOrigin/comments/1we7491/ · read 2026-12-12
- "Why has Yandex reverse image search gotten so terrible lately?" · r/searchengines · 2025-05-14 · 4 points · https://www.reddit.com/r/searchengines/comments/1km8db8/ · read 2026-12-12

**Forums**

- "Kagi maps spells Arabic-language city names backwards." · kagifeedback.org · 2026-01-11 (fixed 2026-07-30) · 4 votes · https://kagifeedback.org/d/9523 · read 2026-12-12
- "PCloud search leads to arabic subresult" · kagifeedback.org · 2025-09-09 · 3 votes · https://kagifeedback.org/d/8231 · read 2026-12-12
- "Pasting Arabic term into search box brings text from region filter into search query" · kagifeedback.org · 2026-02-18 · 2 votes · https://kagifeedback.org/d/9878 · read 2026-12-12
- "Feature Suggestion: Add Prayer Times Rich Result in Brave Search + Arabic Language Support" · community.brave.app · 2026-04-15 · 1 like, 54 views · https://community.brave.app/t/651800 · read 2026-12-12

**UNVERIFIED (listed, not quoted)**

- "Google confirms deploying goto URL redirects to search results links" · Search Engine Land · 2026-08-27 (snippet: date from the HN story that links it) · https://searchengineland.com/google-confirms-deploying-goto-url-redirects-to-search-results-links-485926 · UNVERIFIED (403 to curl and to the fetch tool)
- "Google Removes The + Search Command" · Search Engine Land · 2011 (snippet) · https://searchengineland.com/google-sunsets-search-operator-98189 · UNVERIFIED (403)
- "Google Drops Another Search Operator: Tilde For Synonyms" · Search Engine Land · 2013 (snippet) · https://searchengineland.com/google-drops-another-search-operator-tilde-for-synonyms-164403 · UNVERIFIED (403)
- "Responding To Complaints, Google Adds Verbatim Search Results" · Search Engine Land · 2011 (snippet) · https://searchengineland.com/responding-to-complaints-google-adds-verbatim-search-results-101226 · UNVERIFIED (403)
- "What is the Settings URL?" · Startpage Support · undated · https://support.startpage.com/hc/en-us/articles/4616565301524-What-is-the-Settings-URL · UNVERIFIED (403); the snippet says Startpage supports a settings URL "for anyone who prefers not to accept cookies, or who deletes them regularly" (snippet)
- «محركات البحث العربية حضور محدود ونتائج ضعيفة!» · جريدة الرياض · date not read · https://www.alriyadh.com/168649 · UNVERIFIED (TLS certificate check failed, curl exit code 60)
- "Kagi Experiencing Partial Outage" · Hacker News · 2025-06-04 (date of the comment that links it) · https://news.ycombinator.com/item?id=44183111 · UNVERIFIED (404 on the Algolia items API)
