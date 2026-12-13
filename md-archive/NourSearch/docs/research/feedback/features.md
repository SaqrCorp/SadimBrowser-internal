# Search features users love and hate, across engines

Research for Nour (SaqrCorp/NourSearch), 2026-12-11. This file covers features across Google, Bing, DuckDuckGo,
Brave Search, Kagi, Startpage, Ecosia and Perplexity. Per-engine praise and complaints are in `feedback-a.md` and
`feedback-b.md` beside it; this file does not repeat them.

## Method

**Question.** Which search features do users love and which do they hate, 2025 and 2026 first.

**Sources and what was queried (all on 2026-12-11, User-Agent `NourSearchResearch/0.1 (research for SaqrCorp;
github.com/SaqrCorp)`):**

- **Hacker News** through the Algolia API: 77 comment searches by feature (and 6 story searches) (for example "kagi block domains",
  "udm=14", "google ignores quotes", "infinite scroll search results", "translated reddit results"), all with
  `created_at_i>1735689600` (from 2025-01-01); 52 searches inside the largest search threads of the period (for
  example "When did Google get so weird?", 2,017 points; "Everything that's wrong with Google Search in one image",
  1,291 points; "Kagi added a setting for removing paywalled links", 1,275 points); and story lookups for the points
  of every thread an item comes from.
- **Reddit, only through the Arctic Shift archive** (`arctic-shift.photon-reddit.com`), because Reddit blocks the
  sandbox (403, recorded in the brief; not tried again). r/SearchKagi was read in full from 2025-01-01 (793 posts,
  8 pages of 100). r/duckduckgo was read from 2026-07-15 to 2026-12-11 (1,000 posts, 10 pages); I stopped there to
  keep the load low. For r/google, r/degoogle, r/bing, r/brave_browser, r/privacy, r/perplexity_ai, r/Ecosia and
  r/search I found threads with the web search tool, then read each post from the archive by ID (43 posts in one
  request) and read the comment trees of 5 threads. Every Reddit item below was read from the archive, not from
  reddit.com; links point to reddit.com as the brief asks.
- **Vendor boards and help pages:** kagifeedback.org through its public JSON API (25 searches, 13 discussions read);
  community.brave.com, which now redirects to community.brave.app (3 topics read as JSON); help pages of Kagi,
  DuckDuckGo, Brave, Ecosia and Google (listed with each proposal).
- **Web search tool** (`web_search`) to find threads and help pages.

**What blocked me or limited the work:**

- reddit.com: blocked for the sandbox (403, per the brief, 2026-12-11). Not worked around; the archive was used.
- Arctic Shift: keyword searches on post titles timed out every time ("Timeout. Maybe slow down a bit", HTTP 422),
  for r/SearchKagi, r/duckduckgo and r/google alike, so I listed whole subreddits by date and searched them locally,
  or looked posts up by ID. At the start my script sent about one archive request a second, interleaved with HN
  requests, and after 3 timeouts got HTTP 429 "Too many requests" 14 times in a row; I stopped it and from then on
  sent one archive request per step, several seconds apart, with no retry loop. 16 of the 37 later requests still
  timed out and were sent once more on a later step. In all I sent about 63 requests to the archive. The archive's `r/kagi` is an unrelated
  subreddit (1 post since 2025, in Japanese); Kagi's community is r/SearchKagi, which I used instead.
- Google Search Community threads (support.google.com/websearch/thread/...) draw their content with script; the
  fetch returned only the page frame, so they are not used as evidence. The Google help page on AI Overviews did load.
- Startpage support pages answered 403 to the research User-Agent (2026-12-11); they are not cited. Pages I could
  only see as search-result snippets are marked `(snippet)` where cited (Google's 2011 verbatim post, a DuckDuckGo
  help page, Bing).
- DuckDuckGo's keyboard-shortcuts help page returned only the home page; Kagi's keyboard page was not at the address
  I tried (404). Keyboard navigation has almost no evidence below for that reason and because users rarely raise it.
- Hacker News hides comment scores. For an HN comment the points shown are the points of the story it was posted
  under ("story 1,291 points"), not of the comment. Reddit scores are the archive's (it refreshes them after about
  36 hours).

**Quoting rules kept.** 273 items in total (182 HN, 75 Reddit, 13 kagifeedback.org, 3 Brave community), 105 from 2025
and 168 from 2026, from 168 distinct threads. Every quote was checked by a script against the text fetched from the
API (whitespace and HTML entities normalised; " … " marks words left out) and is under 25 words. Region or language
is noted where the thread shows it. Most items are in English: these communities are English-speaking, and I found
no Arabic threads on these features in them, so this is an international, English-language sample with a few
European, Israeli, Canadian and Asian voices. The raw API responses, the ledger of all 273 items and the scripts are in
`/tmp/codesmith/ff-raw/` (outside the repository).

**How to read the counts.** "Supporting items found" counts the items in the ledger for that feature and side;
items come from where I searched, so a count is a floor, not a measure of how common a view is. HN is over-represented
(developers, paying Kagi users), which favours power-user features such as operators, lenses and bangs.

## Loved

### AI answers: on request, forced, and the off switch

What is loved is control, not the AI itself: Kagi's Quick Answer that runs only when the query ends in "?", and DuckDuckGo's off switch and AI-free entry point. A minority likes the AI answers as such (Google's AI Overview, Brave's answers, Perplexity's cited sources).

Supporting items found: 14 (11 distinct threads).

- "Personally I use duckduckgo with AI turned off in settings" · HN (comment) · 2026-09-27 · story 2017 points · https://news.ycombinator.com/item?id=49870981
- "I like that DDG gives me that option, as well as the option to remove AI images." · r/duckduckgo · 2026-07-29 · 5 points · https://www.reddit.com/r/duckduckgo/comments/1va8z1c/
- "I like ai overview" · r/google (comment) · 2025-06-13 · 20 points · https://www.reddit.com/r/google/comments/1las2mk/_/mxn7ubx/
- "Especially the way Kagi does it, where it stays out of your way, unless you add "?" at the end of a query." · HN (comment) · 2025-02-05 · story 1134 points · https://news.ycombinator.com/item?id=42951439

### Per-user domain blocking

Blocking a domain for good is the Kagi feature praised most often in what I read; Pinterest is the domain named most. A user who left Kagi rebuilt it as a DuckDuckGo userscript, and a DuckDuckGo user welcomed its new block list.

Supporting items found: 12 (10 distinct threads).

- "I block it and my results improve." · HN (comment) · 2026-11-18 · story 715 points · https://news.ycombinator.com/item?id=50541351
- "The top seven blocked domains on Kagi are all Pinterest" · HN (comment) · 2026-03-18 · story 795 points · https://news.ycombinator.com/item?id=47425264
- "I use Kagi for this: you can block domains from appearing in your search results." · HN (comment) · 2025-10-28 · story 1300 points · https://news.ycombinator.com/item?id=45730135
- "If I see a crappy blog spam site, I just block it and it never shows up again." · HN (comment) · 2025-02-13 · story 939 points · https://news.ycombinator.com/item?id=43041306

### Bangs (!w, !g) and snaps (@r)

DuckDuckGo's !bangs (and Kagi's bangs, custom bangs and @ snaps for site:) are praised as the fastest way to search one site; a new engine advertises "all DDG bangs" in its title.

Supporting items found: 10 (9 distinct threads).

- "I just love the bangs, because I tend to go to sources I trust anyway." · HN (comment) · 2026-08-11 · story 938 points · https://news.ycombinator.com/item?id=49258659
- "DuckDuckGo bangs are a great feature for landing on a specific website with your search" · HN (comment) · 2026-05-25 · story 571 points · https://news.ycombinator.com/item?id=48267529
- "Bangs are not new, but with Kagi I can create my owns" · HN (comment) · 2025-09-25 · story 1291 points · https://news.ycombinator.com/item?id=45370389
- "I use it daily for reddit to get site:reddit.com which is crazy helpful" · r/SearchKagi · 2025-05-31 · 14 points · https://www.reddit.com/r/SearchKagi/comments/1l0496q/

### Lenses, goggles and scoped searches

Kagi lenses (Academic, Small Web, Programming, user-made) and Brave Goggles are used to scope a search to trusted sites; users share them in a community hub.

Supporting items found: 8 (8 distinct threads).

- "goggles which allow to block off crappy searches like pinterest all the time + a neat community feature" · HN (comment) · 2026-05-25 · story 571 points · https://news.ycombinator.com/item?id=48267541
- "Custom lenses that search only coding resources or recipes or whatnot" · HN (comment) · 2026-03-17 · story 795 points · https://news.ycombinator.com/item?id=47415517
- "I’ve been seeing so many great Kagi Lenses & Themes shared here and in Discord" · r/SearchKagi · 2025-09-10 · 103 points · https://www.reddit.com/r/SearchKagi/comments/1ndhy8s/
- "The academic lens is like Google Scholar, but better." · HN (comment) · 2025-02-05 · story 1134 points · https://news.ycombinator.com/item?id=42945047

### Raising, lowering and pinning sites

Raise, lower and pin (Kagi) and Brave's Rerank are praised as the way to keep good references (Wikipedia, docs) on top and demote Quora, Medium and similar without removing them.

Supporting items found: 8 (7 distinct threads).

- "Personalized results is a killer feature (blocking, boosting and suppressing domains)" · HN (comment) · 2026-08-22 · story 1275 points · https://news.ycombinator.com/item?id=49403547
- "So now I've got a big filter list of the websites I trust" · r/degoogle (comment) · 2026-06-17 · 32 points · https://www.reddit.com/r/degoogle/comments/1u8hvmd/_/os9tho6/
- "I can customize results by prioritizing or blocking different domains." · HN (comment) · 2026-05-25 · story 571 points · https://news.ycombinator.com/item?id=48268752
- "I can "pin" and always get wikipedia results or "block" and never get pintrest or raise or lower as needed." · HN (comment) · 2025-02-13 · story 939 points · https://news.ycombinator.com/item?id=43042245

### Privacy, no tracking, no account

No tracking and no sign-in: Startpage for Google results without the profile, DuckDuckGo for not harvesting data, and Kagi's account-free search (Nov 2026).

Supporting items found: 6 (5 distinct threads).

- "With this new no-account-needed free search option, I could probably get away with doing all my general web searching on Kagi" · HN (comment) · 2026-11-06 · story 759 points · https://news.ycombinator.com/item?id=50388982
- "My default search engine is Startpage, which uses Google's API behind the scenes, so I have Google's results with no frills." · HN (comment) · 2026-11-05 · story 129 points · https://news.ycombinator.com/item?id=50374249
- "Startpage if you still want the Google's search results but with vastly superior privacy" · HN (comment) · 2026-09-02 · story 590 points · https://news.ycombinator.com/item?id=49541330
- "I switched to DuckDuckGo years ago for privacy, but now I feel like I'm staying because the quality is actually better." · r/degoogle · 2026-01-06 · 159 points · https://www.reddit.com/r/degoogle/comments/1q5l4jn/

### Instant answers (calculator, weather, dictionary)

Deterministic answer boxes (weather, calculator, finance, dictionary) are valued; users note that Google's udm=14 hides them along with the AI, and miss them on Kagi.

Supporting items found: 5 (5 distinct threads).

- "it doesn't suppress the other sometimes-useful non-AI Google answer blocks." · HN (comment) · 2026-08-17 · story 340 points · https://news.ycombinator.com/item?id=49332891
- "I used its widgets frequently, plus the financial, weather widgets" · HN (comment) · 2026-07-22 · story 332 points · https://news.ycombinator.com/item?id=49006689
- "you also lose the widgets that google puts at the top of search" · HN (comment) · 2026-05-25 · story 571 points · https://news.ycombinator.com/item?id=48267074
- "missing useful/cool search widgets from google and ddg (coinflip, rng, minigames, weather)" · HN (comment) · 2025-07-10 · story 181 points · https://news.ycombinator.com/item?id=44522036

### Reddit and forum results

Appending "reddit" or site:reddit.com to a query is described as the routine way to get human answers past SEO pages.

Supporting items found: 5 (4 distinct threads).

- "Now I'm practically appending 'reddit' to every query to find actual answers." · HN (comment) · 2026-09-28 · story 2017 points · https://news.ycombinator.com/item?id=49876036
- "A current popular strategy is to append `site:reddit.com` to guarantee human-generated answers." · HN (comment) · 2025-09-22 · story 4 points · https://news.ycombinator.com/item?id=45340599
- "Reddit is not even a great source a lot of the time, just a way better start than a ton of marketing sites." · HN (comment) · 2025-03-01 · story 276 points · https://news.ycombinator.com/item?id=43218073
- "I also append so many searches on google with "reddit" because the top results are generally SEO spam." · HN (comment) · 2025-02-05 · story 757 points · https://news.ycombinator.com/item?id=42951443

### Quotes and operators (site:, -, OR, before:)

Users still teach each other quotes, site: and minus, and ask whether an engine supports them ("dorking").

Supporting items found: 4 (4 distinct threads).

- "a DSL that accepts quotes, logical operators, and specific terms definitely allows for far greater" · HN (comment) · 2026-09-28 · story 2017 points · https://news.ycombinator.com/item?id=49872672
- "Using quotes, site:news.ycombinator.com to search a site, or add a "-" to remove results from that site." · HN (comment) · 2026-05-27 · story 1075 points · https://news.ycombinator.com/item?id=48298055
- "Using "web" search on Google, for example, putting all search terms in quotes, helps enormously." · HN (comment) · 2026-05-20 · story 701 points · https://news.ycombinator.com/item?id=48205975
- "Does Kagi allow google dorking?" · r/SearchKagi · 2025-05-18 · 16 points · https://www.reddit.com/r/SearchKagi/comments/1kppnhs/

### Verbatim mode

Google's Verbatim tool is the standard advice when quotes fail; one user asks for a toggle that makes quote rules the default.

Supporting items found: 4 (4 distinct threads).

- "use the normal search quote rules for mandatory content and a toggle to select which is default would help" · HN (comment) · 2026-09-28 · story 2017 points · https://news.ycombinator.com/item?id=49872268
- "I tried every search mentioned by the author in Google verbatim, and the government's website was always first." · HN (comment) · 2025-04-29 · story 715 points · https://news.ycombinator.com/item?id=43829655
- "Use Google verbatim mode." · HN (comment) · 2025-04-03 · story 61 points · https://news.ycombinator.com/item?id=43564691
- "You can put Google Search into Verbatim mode (via Search tools) to make it respect quotation marks." · HN (comment) · 2025-01-31 · story 788 points · https://news.ycombinator.com/item?id=42893717

### Maps and local results

Local results and maps are the one thing many people still go back to Google for.

Supporting items found: 4 (4 distinct threads).

- "The only thing Google remains good at is local search." · HN (comment) · 2026-05-25 · story 571 points · https://news.ycombinator.com/item?id=48266974
- "The biggest thing that I miss about google is when I want to quickly get information about a local business" · r/SearchKagi · 2025-08-06 · 17 points · https://www.reddit.com/r/SearchKagi/comments/1miwafj/
- "The only thing I fall back to Google for are local results (specifically local business search - like restaurants)." · HN (comment) · 2025-07-17 · story 290 points · https://news.ycombinator.com/item?id=44595612
- "I usually only use Google if I need local results / Google Maps." · HN (comment) · 2025-02-05 · story 1134 points · https://news.ycombinator.com/item?id=42950816

### AI-written and SEO spam pages

Tools against SEO and AI pages are welcomed: Kagi's SlopStop flags, ad-free ranking, and personal blocking.

Supporting items found: 4 (4 distinct threads).

- "I applaud any effort to stem the deluge of slop in search results." · HN (comment) · 2025-11-13 · story 589 points · https://news.ycombinator.com/item?id=45919721
- "some sort of flag or downranking of AI-content SEO websites" · r/SearchKagi · 2025-08-28 · 35 points · https://www.reddit.com/r/SearchKagi/comments/1n1xdnr/
- "My approach with Kagi is just to block SEO spam when it shows up in my results" · HN (comment) · 2025-07-17 · story 290 points · https://news.ycombinator.com/item?id=44595431
- "I pay $10/month just to have search results that aren't littered with SEO spam." · HN (comment) · 2025-02-13 · story 939 points · https://news.ycombinator.com/item?id=43041104

### Image search

DuckDuckGo's filter for AI-generated images and Kagi's Pinterest blocking in image search are given as reasons to switch or to pay.

Supporting items found: 4 (4 distinct threads).

- "these two features alone are worth my annual subscription fee to Kagi." · HN (comment) · 2026-02-23 · story 95 points · https://news.ycombinator.com/item?id=47122676
- "Finally made the switch to DuckDuckGo a few months ago after they introduced a feature that lets you hide AI images." · HN (comment) · 2025-08-22 · story 58 points · https://news.ycombinator.com/item?id=44980323
- "DuckDuckGo now lets you hide AI-generated images in search results" · HN (story title) · 2025-07-18 · 155 points · https://news.ycombinator.com/item?id=44606803
- "I never need to see Pinterest in any image search results again." · HN (comment) · 2025-02-13 · story 939 points · https://news.ycombinator.com/item?id=43041306

### Ads above results

No ads (Kagi), few ads (DuckDuckGo shows up to two) and an ads-off setting (DuckDuckGo) are noticed; one user prefers ads to yet another account.

Supporting items found: 4 (3 distinct threads).

- "I'd rather see some early 2000s level Google ads then have a yet another account + subscription, please." · HN (comment) · 2026-11-05 · story 759 points · https://news.ycombinator.com/item?id=50384659
- "Kagi gives me better results by default, no ads" · HN (comment) · 2026-05-25 · story 571 points · https://news.ycombinator.com/item?id=48268752
- "Skipping past the top two sponsored results in DDG really isn't that big a deal" · HN (comment) · 2025-06-09 · story 555 points · https://news.ycombinator.com/item?id=44222976

### Speed

Kagi is praised as fast and direct.

Supporting items found: 3 (3 distinct threads).

- "I usually land where I want to go so fast through Kagi that I barely see it" · HN (comment) · 2026-12-03 · story 109 points · https://news.ycombinator.com/item?id=50741242
- "It's fast, the results are great" · HN (comment) · 2025-04-29 · story 715 points · https://news.ycombinator.com/item?id=43830316
- "Kagi is like Google in it's prime - fast, relevant and giving a range of results." · HN (comment) · 2025-04-09 · story 350 points · https://news.ycombinator.com/item?id=43627968

### Date filters and sort by date

Sort by recency (Kagi) and before:/after: operators are wanted for finding older or newer pages; a calendar menu is called too slow.

Supporting items found: 3 (3 distinct threads).

- "For example before:2015 would show us results before 2015. I know there’s a calendar style menu but it’s too inconvenient." · r/duckduckgo · 2026-08-30 · 6 points · https://www.reddit.com/r/duckduckgo/comments/1w2e6w4/
- "before: and after: are super useful for narrowing down a result to within a certain timeframe, like before AI." · HN (comment) · 2026-08-14 · story 938 points · https://news.ycombinator.com/item?id=49294659
- "It's awesome that Kagi lets you order search results by recency" · r/SearchKagi · 2025-11-24 · 13 points · https://www.reddit.com/r/SearchKagi/comments/1p57ve8/

### Settings stored without an account

Settings kept without an account are noticed: DuckDuckGo's settings page and its share-to-device link, Startpage's customisation, a Kagi token URL used as a keyword bookmark.

Supporting items found: 3 (2 distinct threads).

- "So you never have to worry about whether you're signed in." · HN (comment) · 2026-11-05 · story 759 points · https://news.ycombinator.com/item?id=50386092
- "there should be a private way to share settings to another device … saw you already provide that!" · HN (comment) · 2026-05-25 · story 571 points · https://news.ycombinator.com/item?id=48269281

### Paywalled results filter (added)

Kagi's setting that removes paywalled links reached 1,275 points on HN; the reason given is that paywalled pages rank on text the reader cannot see.

Supporting items found: 3 (1 distinct thread).

- "Kagi added a setting for removing paywalled links from search results" · HN (story title) · 2026-08-21 · 1275 points · https://news.ycombinator.com/item?id=49388154

### Clean URLs and redirects

Kagi's URL redirects (old.reddit.com, non-AMP, private front ends) are called a favourite feature.

Supporting items found: 2 (2 distinct threads).

- "Compiled a list of privacy redirects I use a lot. This is probably my favourite feature of Kagi." · r/SearchKagi · 2026-10-14 · 15 points · https://www.reddit.com/r/SearchKagi/comments/1x5ko12/
- "So AMP to non-AMP and reddit.com to old.reddit.com (Advanced > Redirects)." · HN (comment) · 2025-02-05 · story 1134 points · https://news.ycombinator.com/item?id=42945937

### Region and language settings

Users ask for region controls they can set per search (region bangs) and for explicit settings that override guessing.

Supporting items found: 2 (2 distinct threads).

- "I miss the bangs to change result location" · HN (comment) · 2026-07-22 · story 332 points · https://news.ycombinator.com/item?id=49006689
- "an expert mode where explicit signals override inference with genuinely usable advanced search features (language, filters, etc) as first-class tools." · HN (comment) · 2025-12-28 · story 82 points · https://news.ycombinator.com/item?id=46413936

### Infinite scroll vs pages

A minority prefers scrolling; one proposes pages by default with page size and infinite scroll as settings.

Supporting items found: 2 (1 distinct thread).

- "pressing a button to go to next page is like a chore." · HN (comment) · 2026-07-15 · story 228 points · https://news.ycombinator.com/item?id=48921622

### Safe search

Safe search on by choice is common among adults.

Supporting items found: 1 (1 distinct thread).

- "Plenty of adults have SafeSearch on." · HN (comment) · 2026-05-25 · story 1066 points · https://news.ycombinator.com/item?id=48271163

### Keyboard navigation

Keyboard navigation came up once, as a perk of DuckDuckGo.

Supporting items found: 1 (1 distinct thread).

- "I get nice perks like keyboard navigation" · HN (comment) · 2026-10-09 · story 23 points · https://news.ycombinator.com/item?id=50016472

### "People also ask"

The questions themselves are sometimes useful; the complaint is the answers under them.

Supporting items found: 1 (1 distinct thread).

- "I see a question on people also ask that I would like to know the answer to." · r/google · 2025-05-18 · 12 points · https://www.reddit.com/r/google/comments/1kpvj2s/

## Hated

### AI answers: on request, forced, and the off switch

The largest cluster. Google's AI Overviews cannot be turned off (Google's own help page says so), and udm=14 "is not a toggle"; Bing's Copilot and Ecosia's AI arrived on by default; Brave's off switch resets when site data is cleared. Wrong AI answers (Google, DuckDuckGo Assist, Perplexity citations) feed the same complaint, as does AI chrome that takes space (Kagi's floating Quick Answer button, DuckDuckGo's Search Assist button on mobile).

Supporting items found: 22 (18 distinct threads).

- "Schools that block Google's AI will lose access to Google’s search engine." · r/duckduckgo · 2026-11-03 · 242 points · https://www.reddit.com/r/duckduckgo/comments/1xn5goq/
- "The AI answer dominates the page, and is usually wrong, so it's just a waste of the most valuable space on the page." · HN (comment) · 2026-09-28 · story 2017 points · https://news.ycombinator.com/item?id=49874024
- "I am regularly asked if I know how to turn off Google AI overviews because many people find them to be garbage" · HN (comment) · 2025-07-20 · story 583 points · https://news.ycombinator.com/item?id=44625039
- "can we please get rid of ai overview" · r/google · 2025-06-13 · 744 points · https://www.reddit.com/r/google/comments/1las2mk/

### Quotes and operators (site:, -, OR, before:)

Quotes, site:, minus and time limits ignored or loosened, on Google, DuckDuckGo, Ecosia and Kagi alike, and a page of loose results shown instead of "no results".

Supporting items found: 20 (18 distinct threads).

- "Even ignoring the AI, I hate how useless exact text search has become." · HN (comment) · 2026-09-27 · story 2017 points · https://news.ycombinator.com/item?id=49870858
- "But quotes are no longer strictly adhered to either. The top 5 results simply didn't contain my search terms." · r/degoogle · 2026-06-17 · 204 points · https://www.reddit.com/r/degoogle/comments/1u8hvmd/
- "Sometimes "there is nothing that matches" is the truth, and it's what the person needs to know." · r/google · 2026-06-14 · 122 points · https://www.reddit.com/r/google/comments/1u5h231/
- "the search engines will ignore any "operators" you try to use if they generate "too few" results" · HN (comment) · 2025-06-30 · story 915 points · https://news.ycombinator.com/item?id=44428172

### Region and language settings

Engines guess language and country (often from the IP) and override the browser, the query and the user's own setting (Google, DuckDuckGo, Kagi); multilingual users and people abroad are hit hardest.

Supporting items found: 13 (9 distinct threads).

- "It's more and more rare that any results from my country are prioritized, even when they're prioritized - even pinned, at times." · r/SearchKagi · 2026-06-24 · 38 points · region: Norway · https://www.reddit.com/r/SearchKagi/comments/1ue8n08/
- "my localization kept defaulting to Groningen for no apparent reason." · HN (comment) · 2026-05-25 · story 571 points · region: Netherlands (Groningen) · https://news.ycombinator.com/item?id=48268314
- "that link points me to the US website of the brand. That even happens for EU / UK-based companies." · kagifeedback.org · 2025-08-06 · 35 votes · region: UK · https://kagifeedback.org/d/7920-wrong-region-for-brand-websites
- "So why is it impossible to find results relevant to country A, in country A's language, while browsing from country B" · HN (comment) · 2025-05-19 · story 670 points · region: lives in two countries · https://news.ycombinator.com/item?id=44031441

### Ads above results

Ads above and between results on Google (8 ad links before the real site, ads that look like results), six or seven ads above results on DuckDuckGo for one user and an ad whose shown address was not its target, and ads inside AI answers on Perplexity.

Supporting items found: 12 (9 distinct threads).

- "the #1 result had a different URL than what is shown on the screen, almost like a malicious ad" · r/duckduckgo · 2026-11-20 · 62 points · https://www.reddit.com/r/duckduckgo/comments/1y0qgog/
- "Maybe 2% is actual content, the rest is ads." · HN (comment) · 2026-09-28 · story 2017 points · https://news.ycombinator.com/item?id=49883825
- "Not logged in I got 8 ad links in total before the real site." · HN (comment) · 2025-09-25 · story 1291 points · https://news.ycombinator.com/item?id=45373755
- "WAY too many ads. The entire first page was ads." · r/google · 2025-03-27 · 185 points · https://www.reddit.com/r/google/comments/1jl83ad/

### AI-written and SEO spam pages

SEO blogs and AI-written pages crowd the first page on every engine, Kagi included.

Supporting items found: 9 (9 distinct threads).

- "Even Kagi's results are mostly AI generated articles these days." · HN (comment) · 2026-11-18 · story 715 points · https://news.ycombinator.com/item?id=50546532
- "DDG is just useless AI spam that's forced its way to the top of results." · r/duckduckgo · 2026-08-21 · 110 points · https://www.reddit.com/r/duckduckgo/comments/1vut2x2/
- "I feel like 50% or more of the search results I am getting are AI generated fake sites." · HN (comment) · 2026-06-01 · story 309 points · https://news.ycombinator.com/item?id=48361223
- "the search results lately feel like 50% ads and 50% AI-generated spam." · r/degoogle · 2026-01-06 · 159 points · https://www.reddit.com/r/degoogle/comments/1q5l4jn/

### Per-user domain blocking

Complaints here are about limits of blocking, not about blocking: DuckDuckGo allows five domains, Brave's Rerank stops at 240, Kagi cannot block a TLD or bulk-add a list.

Supporting items found: 8 (7 distinct threads).

- "5 is such a small number, I was really surprised when I hit the limit." · r/duckduckgo · 2026-12-04 · 12 points · https://www.reddit.com/r/duckduckgo/comments/1ycalfe/
- "five domains isn't nearly enough to block them all." · r/duckduckgo · 2026-10-17 · 9 points · https://www.reddit.com/r/duckduckgo/comments/1x86isg/
- "I checked my blocked sites and it’s just MSN and Yahoo who were also reposting CNN’s story." · r/duckduckgo · 2026-09-21 · 32 points · https://www.reddit.com/r/duckduckgo/comments/1wmdwcf/
- "I tried adding .ru and *.ru to the blocklist but the asterisk won't get saved and .ru won't block anything." · kagifeedback.org · 2025-05-13 · 16 votes · https://kagifeedback.org/d/7104-not-possible-to-block-tld-in-personalised-results

### Image search

Image search filled with Pinterest and AI images, even with an AI filter on (DuckDuckGo), and weaker than before (Google).

Supporting items found: 7 (7 distinct threads).

- "Google image search has been taken over by those kinds of pictures" · HN (comment) · 2026-11-01 · story 719 points · https://news.ycombinator.com/item?id=50326026
- "Image search with AI blocked, and half the results are from craiyon, a well known AI image generator." · r/duckduckgo · 2026-10-04 · 19 points · https://www.reddit.com/r/duckduckgo/comments/1wxs6nx/
- "Even if i set to hide, the images are full of AI slop" · r/duckduckgo · 2026-09-12 · 53 points · https://www.reddit.com/r/duckduckgo/comments/1we7b23/
- "The results are quite good except images" · HN (comment) · 2026-08-21 · story 1275 points · https://news.ycombinator.com/item?id=49390943

### Machine-translated results (added)

Machine-translated Reddit threads and Wikipedia articles shown as if written in the reader's language (Google, Kagi). Directly relevant to an Arabic and English engine.

Supporting items found: 7 (4 distinct threads).

- "The issues with auto-translated Reddit pages unfortunately also happens with Kagi." · HN (comment) · 2025-12-12 · story 433 points · https://news.ycombinator.com/item?id=46242720
- "Auto-translated Reddit posts that "fake" being from that language are deeply annoying" · HN (comment) · 2025-07-01 · story 469 points · https://news.ycombinator.com/item?id=44432500
- "let me tell you what I really hate - translated reddit posts." · HN (comment) · 2025-05-19 · story 670 points · https://news.ycombinator.com/item?id=44029160
- "Kagi allows you to do things like inject CSS to filter out pre-translated Reddit results" · HN (comment) · 2025-03-10 · story 543 points · https://news.ycombinator.com/item?id=43320795

### Safe search

Safe search that lets explicit images through, an off setting that does not turn it off, and no way for schools to lock it.

Supporting items found: 5 (5 distinct threads).

- "Anyone on an enforced-safesearch network can now go to kagi.com, turn SafeSearch off, and search for porn or anything else" · HN (comment) · 2026-11-05 · story 759 points · https://news.ycombinator.com/item?id=50386179
- "return copius amounts of inappropriate images even on the safe.duckduckgo domain" · r/duckduckgo · 2026-10-31 · 47 points · https://www.reddit.com/r/duckduckgo/comments/1xk7n4l/
- "Even when using direct quotes, all top results are just porn" · r/duckduckgo · 2026-08-26 · 6 points · https://www.reddit.com/r/duckduckgo/comments/1vyjswz/
- "My elementary aged kids can’t use “safe search” without being exposed to pornography" · HN (comment) · 2026-05-17 · story 808 points · https://news.ycombinator.com/item?id=48169663

### "People also ask"

"People also ask" pushes results down and its answers are now AI text that often does not answer the question.

Supporting items found: 5 (5 distinct threads).

- "Google shows an AI overview and "people also ask" with zero search results above the fold." · HN (comment) · 2026-08-11 · story 938 points · https://news.ycombinator.com/item?id=49261012
- "HATE Google Search for that, this dumb "people also ask" and the Gemini answer that takes ages to generate" · HN (comment) · 2026-04-29 · story 346 points · https://news.ycombinator.com/item?id=47954983
- "I click on it, and it is AI blubbering about something completely unrelated to the question" · r/google · 2025-05-18 · 12 points · https://www.reddit.com/r/google/comments/1kpvj2s/
- "Is there any way to stop the AI overview from completely taking over the entire "People also ask" section?" · r/google · 2025-03-08 · 7 points · https://www.reddit.com/r/google/comments/1j6gn6k/

### Verbatim mode

Verbatim modes that break (Kagi), trigger captchas when signed out (Google), or are too strict when the user only wants every word required.

Supporting items found: 5 (5 distinct threads).

- "Verbatim and exact match search has been apparently broken for months now." · kagifeedback.org · 2026-09-16 · 26 votes · https://kagifeedback.org/d/11496-what-the-hell-is-going-on-with-search
- "The work around is take the quotes out and go to Options Verbatim, then it gives me some of the Google results." · kagifeedback.org · 2026-09-14 · 15 votes · https://kagifeedback.org/d/11285-exact-match-searches-sometimes-return-no-results-even-if-results-exist/2
- "If it was still possible to get verbatim results from Google" · HN (comment) · 2026-07-05 · story 342 points · https://news.ycombinator.com/item?id=48796366
- "I frequently get flagged as suspicious activity and have to pass a captcha when trying to use the Google verbatim search function" · HN (comment) · 2026-05-07 · story 415 points · https://news.ycombinator.com/item?id=48046099

### Settings stored without an account

Settings that do not stick: Brave's AI switch and Kagi's theme lost when site data is cleared, Ecosia's AI checkbox that re-checks itself, DuckDuckGo's block list missing from its settings URL and cloud save.

Supporting items found: 5 (5 distinct threads).

- "I lose my dark mode preference whenever I nuke the local storage on my browser." · r/SearchKagi · 2026-06-30 · 4 points · https://www.reddit.com/r/SearchKagi/comments/1uk4nz0/
- "Blocked sites aren’t being set across devices, neither by using the cloud save nor the bookmarklet." · HN (comment) · 2026-05-25 · story 571 points · https://news.ycombinator.com/item?id=48269281
- "is there any way to reset the kagi settings?" · r/SearchKagi · 2025-04-13 · 5 points · https://www.reddit.com/r/SearchKagi/comments/1jy7s1e/
- "Every time I go into settings and uncheck it, it's checked the next time I go onto the settings page." · r/Ecosia · 2025-04-13 · 1 points · https://www.reddit.com/r/Ecosia/comments/1jyb352/

### Reddit and forum results

New Reddit threads missing from DuckDuckGo and Kagi, and AI answers built from two Reddit comments.

Supporting items found: 5 (4 distinct threads).

- "if I look for current events I often don't get Reddit results, even when I add "site:reddit.com"." · r/SearchKagi · 2026-10-18 · 21 points · https://www.reddit.com/r/SearchKagi/comments/1x9ai63/
- "AI overview often uses things like Reddit comments as the source, which are often partially or completely wrong." · HN (comment) · 2026-09-28 · story 2017 points · https://news.ycombinator.com/item?id=49875317
- "On Google the first couple results are the new discussion posts on Reddit like it should be, but not on DDG." · r/duckduckgo · 2026-09-05 · 7 points · https://www.reddit.com/r/duckduckgo/comments/1w7zvsv/
- "Why do i get a reddit post with 1 upvote at the top of my query?" · r/degoogle · 2026-05-20 · 44 points · https://www.reddit.com/r/degoogle/comments/1tiyvau/

### Infinite scroll vs pages

Infinite scroll loses your place, breaks Back and hides how deep a result is; Kagi users ask for page numbers and for more than 200 results.

Supporting items found: 5 (3 distinct threads).

- "I really, really wish they'd have a setting I could toggle to see more than 200 search results per query." · HN (comment) · 2026-11-05 · story 759 points · https://news.ycombinator.com/item?id=50385353
- "I have always hated infinite scroll because it becomes way more difficult to understand the index of a search result" · HN (comment) · 2026-07-14 · story 228 points · https://news.ycombinator.com/item?id=48901192
- "Always hated infinite scroll in most apps" · r/SearchKagi · 2025-12-12 · 6 points · https://www.reddit.com/r/SearchKagi/comments/1pkvz63/

### Speed

Kagi at about a second per query, DuckDuckGo slow from Asia, and AI answers that make the page wait.

Supporting items found: 4 (4 distinct threads).

- "Search is slow. Latency for most queries is about a second. Sometimes 3 seconds. Google is shockingly fast in comparison." · HN (comment) · 2026-08-22 · story 1275 points · https://news.ycombinator.com/item?id=49403547
- "an AI overview wasting space and slowly generating an answer that could be completely made up" · HN (comment) · 2026-05-19 · story 701 points · https://news.ycombinator.com/item?id=48199865
- "The slow speed at which DuckDuckGo loads/responds to searches from Asia is quite apparent." · HN (comment) · 2025-12-14 · story 164 points · region: Asia · https://news.ycombinator.com/item?id=46260403
- "DuckDuckGo is just too slow to load for me compared to Google" · HN (comment) · 2025-02-28 · story 329 points · https://news.ycombinator.com/item?id=43203300

### Date filters and sort by date

Google's date filters ignored or unreliable, and Kagi's date range missing in image search.

Supporting items found: 4 (4 distinct threads).

- "Searching for recent results on Google has ceased functioning" · r/google · 2026-08-01 · 249 points · https://www.reddit.com/r/google/comments/1vci3w1/
- "This date filter issue isn’t just in news, it’s happening across most Google search products." · HN (comment) · 2026-08-01 · story 284 points · https://news.ycombinator.com/item?id=49138267
- "Filtering by specific date ranges not available for image and video searches" · r/SearchKagi · 2025-12-31 · 1 points · https://www.reddit.com/r/SearchKagi/comments/1q0bfrs/
- "Date displayed in Google Search results is often the self-described date from the document itself." · HN (comment) · 2025-12-01 · story 888 points · https://news.ycombinator.com/item?id=46103734

### Maps and local results

DuckDuckGo maps that put the pin in the wrong place without directions; Kagi Maps slow and covered by widgets.

Supporting items found: 4 (4 distinct threads).

- "it gives me a random place nowhere near where I have searched. It does not have a directions option." · r/duckduckgo · 2026-12-09 · 4 points · https://www.reddit.com/r/duckduckgo/comments/1ygn8j5/
- "the Maps feature has always been a weak point for me. It is quite slow to load" · r/SearchKagi · 2026-06-10 · 9 points · https://www.reddit.com/r/SearchKagi/comments/1u240zi/
- "The only gripe I have is that the default maps are painful to use." · HN (comment) · 2026-05-25 · story 571 points · https://news.ycombinator.com/item?id=48271383
- "There's no way to turn that off; you can only choose what sort is used for the POIs." · kagifeedback.org · 2025-07-22 · 8 votes · https://kagifeedback.org/d/7776-maps-are-getting-worse

### Privacy, no tracking, no account

Sign-in walls (Kagi before Nov 2026), fingerprinting to count free searches, and an AI chat that surfaced a real name.

Supporting items found: 4 (3 distinct threads).

- "It is supremely frustrating to search for something and be met with a login screen instead" · HN (comment) · 2026-11-05 · story 759 points · https://news.ycombinator.com/item?id=50384743
- "DuckDuckGo AI Chat revealed my real name despite no local history and strict anonymity claims" · r/duckduckgo · 2026-08-09 · 16 points · https://www.reddit.com/r/duckduckgo/comments/1vjkbtm/
- "with the added issue of needing to be logged in." · r/SearchKagi · 2025-08-09 · 53 points · https://www.reddit.com/r/SearchKagi/comments/1mlq0k5/

### Clean URLs and redirects

Google's /goto redirect links (Sept 2026) break copy link and hide the target.

Supporting items found: 4 (2 distinct threads).

- "I gave up on it entirely after the Javascript requirement and opaque redirect URLs in its SERPs" · HN (comment) · 2026-10-30 · story 81 points · https://news.ycombinator.com/item?id=50308745
- "Well, for one it breaks right click and copy link location." · HN (comment) · 2026-09-12 · story 681 points · https://news.ycombinator.com/item?id=49669708

### Instant answers (calculator, weather, dictionary)

Deterministic boxes replaced by AI text (Google's dictionary, a weather AI that disagrees with the weather box), and widgets that are hard to trigger (Kagi).

Supporting items found: 3 (2 distinct threads).

- "The part I hate the most is they got rid of the dictionary/thesaurus/etymology thing and replaced it with AI overview." · HN (comment) · 2026-09-27 · story 2017 points · https://news.ycombinator.com/item?id=49870762
- "Having a hard time figuring out how to trigger a widget like calc or ip address." · r/SearchKagi · 2025-07-31 · 14 points · https://www.reddit.com/r/SearchKagi/comments/1mecntd/

### Paywalled results filter (added)

Against the paywall filter: it needs an allow list for sites the user pays for.

Supporting items found: 3 (1 distinct thread).

- "This needs to have a whitelist feature, as I am a paying subscriber to a few well known paywalled news sites" · HN (comment) · 2026-08-21 · story 1275 points · https://news.ycombinator.com/item?id=49393846

### Lenses, goggles and scoped searches

Kagi lenses cap at 10 sites, and the Small Web lens does not reach its goal for some.

Supporting items found: 2 (2 distinct threads).

- "the current kagi lenses allow only 10 sites which is not really enough for shopping" · HN (comment) · 2026-08-21 · story 1275 points · https://news.ycombinator.com/item?id=49392987
- "Kagi's small web lens seems to have a similar goal but doesn't really get there." · HN (comment) · 2026-01-19 · story 697 points · https://news.ycombinator.com/item?id=46675963

### Raising, lowering and pinning sites

Few complaints: Brave's Rerank has no "lower", and a Kagi pin that did not hold.

Supporting items found: 2 (2 distinct threads).

- "Brave search has a similar feature, but they only seem to support "block" not "lower", which is what I use a lot more often." · HN (comment) · 2025-02-13 · story 939 points · https://news.ycombinator.com/item?id=43042245
- "Pin/Raise not always working; eg. with letterboxd.com website" · kagifeedback.org · 2025-01-09 · 5 votes · https://kagifeedback.org/d/5888-pinraise-not-always-working-eg-with-letterboxdcom-website

### Bangs (!w, !g) and snaps (@r)

Few complaints: a !w bang that started following location instead of the browser language, and a broken special bang.

Supporting items found: 2 (2 distinct threads).

- "!ducky and ! do not take me to I'm Feeling Ducky." · r/duckduckgo · 2026-11-25 · 4 points · https://www.reddit.com/r/duckduckgo/comments/1y4wisu/
- "It used to be the !w bang would send me to the English Wikipedia, now it sends me to a localized Wikipedia" · r/duckduckgo · 2026-10-31 · 2 points · region: non-English country, English browser · https://www.reddit.com/r/duckduckgo/comments/1xk3vbc/

## Ranked

**Scoring.** Each feature is ranked separately for loved and for hated by (1) supporting items found, then (2) distinct
threads they come from, then (3) thread points: the sum, over distinct threads, of the HN story's points, the Reddit
post's score, the kagifeedback.org discussion's votes or the Brave community topic's likes. Points only break ties,
because an HN comment's thread is sometimes a large story that is not about search (for example a 1,300-point story
on AI-written blog posts), and HN hides comment scores. "Strongly" shows in two ways the table cannot: the largest
search threads of the period are about forced AI, ads and broken quotes (2,017 and 1,291 points), and the feature
announcements users voted highest were an AI-free DuckDuckGo (1,075 points), a paywalled-link filter (1,275), Kagi's
account-free search (759) and community slop flags (589).

A loved feature and a hated one often share a row: what users love is a control (block a site, turn AI off, quote a
phrase), and what they hate is that control being missing, capped or ignored.

### Loved

| # | Feature | Items | Threads | Thread points |
| --- | --- | --- | --- | --- |
| 1 | AI answers: on request, forced, and the off switch | 14 | 11 | 6,251 |
| 2 | Per-user domain blocking | 12 | 10 | 5,421 |
| 3 | Bangs (!w, !g) and snaps (@r) | 10 | 9 | 3,796 |
| 4 | Lenses, goggles and scoped searches | 8 | 8 | 3,509 |
| 5 | Raising, lowering and pinning sites | 8 | 7 | 3,569 |
| 6 | Privacy, no tracking, no account | 6 | 5 | 1,711 |
| 7 | Instant answers (calculator, weather, dictionary) | 5 | 5 | 1,512 |
| 8 | Reddit and forum results | 5 | 4 | 3,054 |
| 9 | Quotes and operators (site:, -, OR, before:) | 4 | 4 | 3,809 |
| 10 | Verbatim mode | 4 | 4 | 3,581 |
| 11 | Maps and local results | 4 | 4 | 2,012 |
| 12 | AI-written and SEO spam pages | 4 | 4 | 1,853 |
| 13 | Image search | 4 | 4 | 1,247 |
| 14 | Ads above results | 4 | 3 | 1,885 |
| 15 | Speed | 3 | 3 | 1,174 |
| 16 | Date filters and sort by date | 3 | 3 | 957 |
| 17 | Settings stored without an account | 3 | 2 | 1,330 |
| 18 | Paywalled results filter (added) | 3 | 1 | 1,275 |
| 19 | Clean URLs and redirects | 2 | 2 | 1,149 |
| 20 | Region and language settings | 2 | 2 | 414 |
| 21 | Infinite scroll vs pages | 2 | 1 | 228 |
| 22 | Safe search | 1 | 1 | 1,066 |
| 23 | Keyboard navigation | 1 | 1 | 23 |
| 24 | "People also ask" | 1 | 1 | 12 |

### Hated

| # | Feature | Items | Threads | Thread points |
| --- | --- | --- | --- | --- |
| 1 | AI answers: on request, forced, and the off switch | 22 | 18 | 5,672 |
| 2 | Quotes and operators (site:, -, OR, before:) | 20 | 18 | 5,198 |
| 3 | Region and language settings | 13 | 9 | 1,633 |
| 4 | Ads above results | 12 | 9 | 3,812 |
| 5 | AI-written and SEO spam pages | 9 | 9 | 1,542 |
| 6 | Per-user domain blocking | 8 | 7 | 78 |
| 7 | Image search | 7 | 7 | 3,305 |
| 8 | Machine-translated results (added) | 7 | 4 | 2,115 |
| 9 | Safe search | 5 | 5 | 1,625 |
| 10 | "People also ask" | 5 | 5 | 1,379 |
| 11 | Verbatim mode | 5 | 5 | 807 |
| 12 | Settings stored without an account | 5 | 5 | 586 |
| 13 | Reddit and forum results | 5 | 4 | 2,089 |
| 14 | Infinite scroll vs pages | 5 | 3 | 993 |
| 15 | Speed | 4 | 4 | 2,469 |
| 16 | Date filters and sort by date | 4 | 4 | 1,422 |
| 17 | Maps and local results | 4 | 4 | 592 |
| 18 | Privacy, no tracking, no account | 4 | 3 | 828 |
| 19 | Clean URLs and redirects | 4 | 2 | 762 |
| 20 | Instant answers (calculator, weather, dictionary) | 3 | 2 | 2,031 |
| 21 | Paywalled results filter (added) | 3 | 1 | 1,275 |
| 22 | Lenses, goggles and scoped searches | 2 | 2 | 1,972 |
| 23 | Raising, lowering and pinning sites | 2 | 2 | 944 |
| 24 | Bangs (!w, !g) and snaps (@r) | 2 | 2 | 6 |

## Proposals for Nour

Nour's rules for every design below: no account, settings kept on the device in a cookie like the home's `nour_home`
(written only when it differs from the default, read by the Worker, never stored or logged by Nour), works without
script (forms and links that answer with a 303 back, as `/settings/save` and `/home/save` do), international by
default. Nour's cookies today are `HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=31536000` (`setCookie` in
`worker/src/app.ts`), and `parsePrefs` ignores a `nour_home` value over 400 characters. A browser keeps at most
about 4,096 bytes for one cookie's name and value, and every cookie on a path is sent with every request to that
path. The search CPU budget is 10 ms; the last measurement is p95 6.6 ms for a first search on a new isolate
(`docs/ARCHITECTURE.md`, section 5), so any new work per search has about 3 ms of room.

### 1. Block, raise and lower sites, kept on the device

**What users say.** Loved: 12 items for blocking and 8 for raising, lowering and pinning (20 items, 17 threads), the
most praised feature after "AI only when I ask". Hated: 8 items, all about the limits of the feature, none against
it: DuckDuckGo's five-domain cap ("5 is such a small number"), Brave Rerank stopping at 240 sites, no way in Kagi to
block a whole TLD such as `.ru` or to paste a list of 50 sites, DuckDuckGo's block list not carried by its settings
URL or cloud save, and a DuckDuckGo user who could not find a CNN story, suspected censorship and had to check their
own block list (MSN and Yahoo, which had reposted it) to rule it out (r/duckduckgo, 2026-09-21, 32 points,
https://www.reddit.com/r/duckduckgo/comments/1wmdwcf/). Pinterest is the site named most; a comment citing Kagi's
public statistics says its seven most-blocked domains are all Pinterest's (HN, 2026-03-18,
https://news.ycombinator.com/item?id=47425264). Users also expect the list to apply to AI answers: "Kagi Assistant
uses Kagi Search - with all modifications user made (eg blocked domains, lenses etc)." (HN, 2026-01-26,
https://news.ycombinator.com/item?id=46771398).

**How the engines that have it work.**

- **Kagi** (account required): a shield icon beside each result offers Block, Lower, Normal, Higher and Pin; the
  lists are on a settings page; "Personalized" can be unticked for one search; whole domains only, no wildcards or
  patterns. https://help.kagi.com/kagi/features/website-info-personalized-results.html and
  https://help.kagi.com/kagi/settings/personalized-results.html
- **DuckDuckGo** (no account): "•••" beside a result, "Block this site from all results"; up to five domains,
  managed in Search Settings; "Show all results" shows blocked sites again for the moment; `-site:` for one search.
  Settings live in non-personal cookies, mirrored by URL parameters.
  https://duckduckgo.com/duckduckgo-help-pages/results/how-to-block-sites-from-appearing-in-search-results and
  https://duckduckgo.com/duckduckgo-help-pages/settings/save
- **Brave Search** (no account): Rerank, a panel of domains with thumbs up (raise) and thumbs down (discard),
  "only on that user’s device", cleared in settings; built on Goggles. https://brave.com/blog/search-rerank/ ; the
  240-site limit is reported in https://community.brave.app/t/way-to-blacklist-websites-from-brave-search/585447/4

**Design for Nour.**

- **Cookie `nour_sites`**, `Path=/search`, written only when a list is not empty. Value: `v1|h=pinterest.com~quora.com|d=medium.com|u=wikipedia.org~docs.python.org`
  (`h` hidden, `d` lower, `u` higher). Hosts are lower case, `www.` dropped, international names in their `xn--`
  form (Arabic domains included), so a value holds only `a-z 0-9 . -` plus the separators `| ~ =`, all legal in a
  cookie without escaping. An entry matches its host and every subdomain (`pinterest.com` covers
  `ar.pinterest.com`); an entry that starts with a dot is a whole suffix (`.ru`), which answers the Kagi request.
  No pin: "higher" covers it, and a pin that does not hold was itself a complaint.
- **Size.** Cap the value at 3,500 bytes, leaving room under the 4,096-byte limit. A host is about 10 to 17 bytes
  with its separator, so the cap holds about 200 to 300 sites: forty times DuckDuckGo's five, and near Brave's 240,
  with no account. The settings page shows "N of about 250 used" from the byte count. **Cost to watch:** a 3.5 KB
  cookie would travel with every request on its path. `Path=/search` keeps it off the home, pictures (`/img/`),
  static files and the API; the management page therefore lives at `/search/sites`, not under `/settings`.
- **Ranking.** Parse the cookie once per request into three `Set`s (microseconds for 3.5 KB). After `fuse` and before
  `diversify` in `worker/src/search.ts`, look up each candidate's host and its parent suffixes (at most about 4
  lookups for each of at most 30 candidates): hidden ones are dropped, "higher" multiplies the fused score by 2 and
  "lower" by 0.5, then the list is sorted again. `diversify` still caps a raised site at two results (`SITE_CAP`).
  The same filter applies to news rows, image results drawn by `/search`, the Wikipedia side panel and the sources
  Ask Wasl reads. Do not fetch more candidates to refill the page (that is where CPU goes); show fewer results
  instead. Estimated cost: well under 0.1 ms, inside the 10 ms budget.
- **Say what was hidden.** Under the results: "2 results from sites you hid. Show them" (a link that adds
  `sites=0` for that search only, like DuckDuckGo's "Show all results" and Kagi's per-search switch). This answers the
  "censoring?" confusion.
- **Without script.** Each result gets a `<details>` "Site options" disclosure (a native element, no script) with
  three links: "Hide results from example.com", "Show it higher", "Show it lower". Each is a GET to
  `/search/sites/set?a=h&s=example.com&back=...` that sets the cookie and answers 303 to `back` (checked with
  `safeBack`). Because a link from another site could add a block, the set route acts only when
  `Sec-Fetch-Site` is `same-origin` (or the `Origin` or `Referer` is Nour's own) and otherwise shows a one-button
  confirmation page.
- **Bulk add, export, another device.** `/search/sites` shows the three lists as text areas, one host per line, with
  Save and Reset: pasting a list of 50 answers the r/SearchKagi request, and copying the text moves the list to
  another device without an account. A "settings link" that carries the list in the URL (as Startpage and DuckDuckGo
  do) is possible (3.5 KB fits in a URL) but must open the same confirmation page before it writes anything.
- **Words.** English: "Hide results from this site", "Show it higher", "Show it lower", "Sites you hid". The Arabic
  strings must be written natively by the owner's Arabic writer, not translated (Nour's invariant).

### 2. A verbatim toggle that honours quotes and operators

**What users say.** The second-largest hated cluster: 20 items from 18 threads about quotes, `site:`, minus and time
limits being ignored or loosened, on Google, DuckDuckGo, Ecosia and Kagi alike, plus 5 items about verbatim modes
that break, trigger captchas or are too strict, and 4 loved items for Google's Verbatim tool as the fix (33 items in
all). Two lines carry the point for Nour: "Sometimes "there is nothing that matches" is the truth, and it's what the
person needs to know." (r/google, 2026-06-14, 122 points, https://www.reddit.com/r/google/comments/1u5h231/) and "use
the normal search quote rules for mandatory content and a toggle to select which is default would help" (HN,
2026-09-28, https://news.ycombinator.com/item?id=49872268). A Kagi user asks for the middle ground: every word required,
any order (https://www.reddit.com/r/SearchKagi/comments/1kaes1m/).

**Nour today does the hated thing.** `analyzeQuery` in `packages/text/src/query.ts` splits the folded query on
anything that is not a letter or digit (so `"`, `-` and `:` vanish), drops stop words in both languages (`the`,
`what`, «في», «من» and others), keeps at most 8 words (`MAX_QUERY_TERMS`) and matches stems; `packages/news/src/search.ts`
ORs each word with its stem; `worker/src/search.ts` adds partial matches at `PARTIAL_WEIGHT` 0.5; `worker/src/spell.ts`
tries up to 8 spellings. A user who types `"حرب أكتوبر" -فيلم` or `"exact error text" site:github.com` gets none of it
honoured.

**How the engines that have it work.**

- **Kagi:** Verbatim in the Options menu, kept on until cleared; a search setting makes verbatim the default; when a
  verbatim search finds nothing Kagi says that verbatim is on. Filters also offer region, recency and a date range.
  https://help.kagi.com/kagi/features/verbatim.html , https://help.kagi.com/kagi/settings/search.html ,
  https://help.kagi.com/kagi/features/filtering-results.html . Its exact-match search has been reported broken
  since August 2026 (https://kagifeedback.org/d/11496-what-the-hell-is-going-on-with-search).
- **Google:** Tools, then "All results", then Verbatim, since 2011
  (https://search.googleblog.com/2011/11/search-using-your-terms-verbatim.html, (snippet), not fetched); Advanced
  Search and filters on https://support.google.com/websearch/answer/2466433 . Signed-out verbatim searches draw
  captchas (https://news.ycombinator.com/item?id=48046099), and `site:` was reported ignored for signed-out users in
  November 2026 (https://news.ycombinator.com/item?id=50661189).
- **DuckDuckGo:** `site:` and `-site:` documented on the block-sites page above; Brave lists its operators at
  https://search.brave.com/help/operators (linked from a Brave community answer; not fetched).

**Design for Nour.**

- **Operators are always honoured, toggle or not**, because a typed operator is an explicit instruction: `"phrase"`,
  `-word`, `-"phrase"`, `site:host`, `-site:host`, `A OR B`, `before:2020`, `after:2025-06` (year, month or day).
  Parse them before `analyzeQuery`, in `packages/text`, so Wasl's calls to `/api/v1/search` read them the same way.
  When an operator leaves nothing, say so: "No results with “…”." with one link, "Search without quotes", and never
  loosen silently.
- **Verbatim toggle** for everything else: no stop words dropped, words matched as typed (folded) rather than by stem,
  every word required, no partial-match list, and the spelling suggestion offered as a link only, never searched in
  place of the query. This is the Kagi user's "every word required" mode; the phrase part comes from quotes.
- **The Arabic fold stays on in verbatim.** Case, hamza seats, taa marbuta, alef maqsura, diacritics and tatweel are
  normalisation, as case is in English; switching them off would make «أكتوبر» miss «اكتوبر». `[CONFIRM]` with the
  owner whether a stricter "exact letters" mode is ever wanted; I would not build it.
- **Where it lives.** A cookie `nour_vb=1` (9 bytes, `Path=/`), set from Settings, and a `vb=1` URL parameter for one
  search, shown as a "Verbatim" line in the existing Filter panel (`worker/src/page.ts`), which already holds time
  and language and works without script.
- **Cost.** News (D1 FTS5): phrases (`"a b"`), `NOT`, column filters and `site` and date conditions are native FTS5
  and SQL, so the cost is in D1, not in Worker CPU. Wikipedia shards: check phrases and exact words by scanning the
  folded title and lead of the candidates already parsed (at most about 30), a few hundred characters each, well
  under 1 ms. Two limits to state in help: a phrase is found only in what Nour stores (headline, summary, article
  lead; never full text), and a quoted sentence longer than 8 words is searched by its 8 rarest words, then checked
  whole. Verbatim must not raise the number of candidates parsed, since JSON parsing of shard documents is the main
  CPU cost; it shows fewer results instead.

### 3. An option to hide AI answers entirely, the Ask Wasl button included

**What users say.** The largest cluster on both sides: 22 hated items (18 threads) and 14 loved (11 threads). Loved
is control: Kagi's answer only on "?" ("Its fantastic having it off by default and being able to opt-in",
https://news.ycombinator.com/item?id=42653087), DuckDuckGo's off switch and its AI-free entry point (a 1,075-point
story, https://news.ycombinator.com/item?id=48296649). Hated is the lack of it and the things around it: "And no,
UDM=14 is not a toggle." (https://news.ycombinator.com/item?id=50293662), Ecosia's AI on by default ("Default
settings matter A LOT.", https://www.reddit.com/r/Ecosia/comments/1mic3a2/_/n75dkbd/), off switches that reset when
site data is cleared (Brave, https://community.brave.app/t/how-to-remove-ai-in-brave-search/651991/3), schools told
they lose Google search if they block its AI (r/duckduckgo, 242 points,
https://www.reddit.com/r/duckduckgo/comments/1xn5goq/), and AI buttons that take room: Kagi's floating Quick Answer
button (90 votes, https://kagifeedback.org/d/8729-feedback-on-the-new-quick-answer-experience) and DuckDuckGo's
Search Assist button on mobile (https://www.reddit.com/r/duckduckgo/comments/1x86cch/). A smaller group likes AI
answers (Google's, Brave's, Perplexity's sources), so Nour's default of "on request" stays.

**How the engines work.**

- **Google:** "Features cannot be turned off. However, you can select the Web filter" (fetched 2026-12-11:
  https://support.google.com/websearch/answer/14901683); `udm=14` in the address opens that filter.
- **DuckDuckGo:** Search Settings, AI Features: Search Assist set to Never, Duck.ai off; noai.duckduckgo.com turns all
  AI features off and filters AI images; settings kept in cookies or URL parameters.
  https://duckduckgo.com/duckduckgo-help-pages/ai-features/opting-out-of-ai and
  https://duckduckgo.com/duckduckgo-help-pages/ai-features/about-noaiduckduckgocom (snippet)
- **Brave Search:** "Answer with AI" switch in search settings, saved on the device; since December 2026 also
  noai.search.brave.com, safe.search.brave.com (Safe Search Strict) and school.search.brave.com (both).
  https://brave.com/blog/search-subdomains/
- **Kagi:** Quick Answer only when the query ends in "?" or on the "q" key; "Auto Quick Answer" can be turned off.
  https://help.kagi.com/kagi/ai/quick-answer.html
- **Ecosia:** "AI-free searching" in Settings turns off AI Overviews and AI Chat in one step (blog dated 02/07/2026).
  https://blog.ecosia.org/ai-free-search/
- **Bing:** a Copilot switch in search settings is described on Microsoft Q&A, and later reports say it was removed in
  2025 (snippets only, not verified: https://learn.microsoft.com/en-us/answers/questions/2342461/how-can-i-disable-copilot-in-bing-search-engine).

**Design for Nour.**

- **Setting** in `/settings` (the existing no-script form): "Ask Wasl: Show the button / Hide it". Default: show,
  since Ask Wasl already runs only on request. Hidden writes `nour_ai=off` (13 bytes, `Path=/`); showing it again
  deletes the cookie.
- **With it off:** no Ask Wasl button on the results page or the home, no AI text anywhere on the page. Instant answers
  stay, because they are computed, not generated; keep them that way (see 4e).
- **A parameter that survives cleared cookies:** `ai=0` on any page has the same effect for that request and is kept
  in the links Nour draws, so `https://<nour>/search?q=%s&ai=0` set as the browser's search engine stays AI-free even
  for people who clear site data on exit (the Brave and Ecosia complaints). Zero CPU; the page is smaller.
- **No AI in what Nour shows by itself.** Snippets stay the source's own summary text, never written by a model (a
  DuckDuckGo complaint: "search results on DuckDuckGo contain AI-generated descriptions",
  https://news.ycombinator.com/item?id=48268350). Write this as a rule in `docs/DESIGN.md`.
- **Words.** English: "Hide the Ask Wasl button". Arabic written natively by the owner's writer.

### 4. Five more that are cheap and clearly wanted

**a. Language: what the user set beats what the IP suggests; never show machine-translated copies.** Evidence: 13
hated items on region and language (9 threads) and 7 on machine-translated results (4 threads, including "Don't guess
my language", 670 points, https://news.ycombinator.com/item?id=44028153): 20 items. Nour already lets the page
language follow the browser or the query, labels a result whose language differs ("In Arabic", «بالإنجليزية») and
offers a per-search `lang` filter (`ar`, `en`, `auto`). Add: (1) a saved "Results language" (`nour_rl=ar|en`, 9
bytes, only when not `auto`) so the filter does not have to be chosen every time; (2) a written rule that the
connecting country never changes the language of results or of the page (location is used only for local modules
such as weather, as `nour_home` does); (3) when Nour indexes general web pages, drop machine-translated copies (for
example Reddit's `?tl=` addresses, named in https://news.ycombinator.com/item?id=44030206) and keep the original with
its language label. Cost: no CPU per search; one string test per URL at index time. This matters more for Nour than
for most engines: an Arabic reader shown a machine translation of an English thread as if it were Arabic is the exact
complaint, in reverse.

**b. Pages with numbers, never infinite scroll.** Evidence: 7 items (5 hated about infinite scroll and too few
results, 2 for pages or a setting). Nour already ends a list with "More results" and a previous-page link
(`pager` in `worker/src/page.ts`, `maxOffset` 40). Add the page number and the positions ("Results 11 to 20"; the Arabic string from the Arabic writer, with digits per the Regional setting) and keep `offset` in
the address so Back and shared links return to the same place. Cost: none for the labels. Deeper pages cost CPU,
because each page fuses the lists again from the top; raise `maxOffset` only after measuring.

**c. Before and after dates, and "past year".** Evidence: 7 items (3 loved: Kagi's sort by recency, `before:`,
4 hated: Google's date filters ignored or unreliable), plus the "ignored my time restrictions" items under operators.
Nour already has `recent` = day, week or month. Add `year` and the `before:` and `after:` operators of proposal 2 (a
`WHERE` on the story date in D1). State on the page that Wikipedia articles have no date and are left out of a dated
search rather than guessed. Cost: one SQL condition; no Worker CPU.

**d. Direct, readable result links and ads that never look like results.** Evidence: 4 hated items on redirect
links (Google's `/goto` change, a 681-point story, https://news.ycombinator.com/item?id=49668386; "breaks right click
and copy link location") and 12 hated items on ads, including "the ads are indistinguishable from real results now"
(https://news.ycombinator.com/item?id=49872462) and a DuckDuckGo ad whose shown address was not its target
(https://www.reddit.com/r/duckduckgo/comments/1y0qgog/). Nour already links straight to the source (`readable(item.url)`
in `worker/src/page.ts`) with `referrer-policy: no-referrer`. Add to `docs/DESIGN.md` as rules: a result's `href` is
always its target, never a Nour redirect or click counter; the host shown is the host linked; anything sponsored later
is labelled in words, set apart from results, and never in a result's shape. Cost: none.

**e. Safe search and AI-off that a school or family network can lock.** Evidence: 5 hated items on safe search
(explicit images through the filter, an off switch that does not work, no way to enforce it: "Anyone on an
enforced-safesearch network can now go to kagi.com, turn SafeSearch off",
https://news.ycombinator.com/item?id=50386179) and the 242-point schools post above. Brave answered with
safe., noai. and school. addresses. Nour can do the same with two host names on its own zone: `safe.<nour>` forces
safe search to Strict and `school.<nour>` forces Strict and Ask Wasl hidden, whatever the cookies say, so a network can
point its DNS at them. Cost: a `Host` check per request; custom domains on the zone are free on Workers, but check
Cloudflare's current limits before adding them.

**Also worth keeping as rules (no work):** deterministic instant answers (calculator, units, weather, dictionary) are
loved and their replacement by AI text is hated (5 loved, 3 hated: "they got rid of the dictionary/thesaurus/etymology
thing and replaced it with AI overview", https://news.ycombinator.com/item?id=49870762); keep Nour's instant answers
computed. "People also ask" has 5 hated items and 1 loved; Nour does not have it and should not add it.
