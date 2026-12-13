# What users say about Brave and Brave Search (read 2026-12-11)

Raw notes behind `docs/BUSINESS.md`, section 0. Every quote was read in an API response or a page fetched on
2026-12-11; quotes are verbatim and under 25 words, "..." marks a cut. Counts are items collected, not how common a
view is, and the items were found by searching for these topics, so a count says what people discuss, not what
made them switch.

## Method

- **Hacker News** through the Algolia API (`hn.algolia.com/api/v1/search`): 10 story searches (all years, by points)
  and 10 comment searches limited to 2025-01-01 and later (`created_at_i>1735689600`), 15 comments each. Algolia gives
  no points for comments.
- **Reddit** answers 403 to the sandbox (`docs/RESEARCH.md`, section 8.2), so r/brave_browser was read through the
  Arctic Shift archive (`arctic-shift.photon-reddit.com/api/comments/search`, `after=2025-06-01`, 25 newest comments
  per keyword). The keywords `crypto`, `leo`, `youtube` and `vpn` answered `422` (the archive's timeout); `bloat`,
  `rewards`, `shields`, `switched`, `memory` and `search results` answered. One request at a time, no retry, User-Agent
  `NourSearchResearch/0.1 (research for SaqrCorp; github.com/SaqrCorp)`.
- **App Store reviews** through Apple's public review feed for the Brave iOS app (id 1052879175): the 50 newest reviews
  in the United States store and the 50 newest in the Egyptian store
  (`itunes.apple.com/<us|eg>/rss/customerreviews/id=1052879175/sortBy=mostRecent/json`). Google Play's reviews are
  drawn by script and were not read.
- **Press and Brave's own posts** for the incidents, each opened or found by web search on 2026-12-11 (links below).
- 289 distinct comments (HN and Reddit) and 100 App Store reviews in all. Saved locally as JSON; not committed.

## Themes in the 289 comments

| Theme | Comments that mention it | Tone |
| --- | --- | --- |
| Ad and tracker blocking (Shields, uBlock, "no ads") | 67 | Mostly praise |
| Rewards, BAT, crypto | 48 | Mostly complaint |
| Speed, memory, battery | 41 | Mostly praise, some doubt |
| "Bloat" (features to turn off) | 35 | Complaint, with replies that most is off by default |
| Brave Search | 33 | Mixed: own index praised, results and images criticised |
| Privacy in general | 26 | Praise, some distrust of the company |
| YouTube without ads | 25 | Praise |
| Leo and AI | 24 | Mixed to negative |
| VPN | 9 | Mixed; the 2023 install is remembered |
| Tor windows | 5 | Praise |

## Themes in the 100 App Store reviews (mean rating 4.08)

| Theme | Reviews | Mean rating |
| --- | --- | --- |
| Ads, pop-ups or trackers blocked (or not blocked) | 22 | 4.09 |
| Bugs after an update | 12 | 3.08 |
| Privacy or security | 11 | 4.55 |
| YouTube | 7 | 4.14 |
| Speed, light | 6 | 5.00 |
| AI that cannot be turned off | 4 | 3.25 |

Two of the Egyptian store's reviews are in Arabic: «اعلانات كتير جدا» ["far too many ads"], 1 star, 2026-10-23, and
«مش بيقفل الاعلانات في ios» ["it does not block ads on iOS"], 1 star, 2026-06-18. A US review titled "Force AI" (2
stars, 2026-12-08): "No easy available option to turn off AI".

## Praise (quotes)

- "I switched to Brave and could not be happier. Chrome user experience without creepy panopticon." · HN · 2026-10-14 ·
  https://news.ycombinator.com/item?id=50082796
- "Once I set it up, it's been just a clean, ad-free browser." · HN · 2026-09-28 ·
  https://news.ycombinator.com/item?id=49880215
- "I really like Brave, blocks youtube ads and generally just works where other chrome alternatives don't" · HN ·
  2025-06-07 · https://news.ycombinator.com/item?id=44212098
- "Brave also has lower memory consumption than google chrome." · HN · 2026-06-16 ·
  https://news.ycombinator.com/item?id=48557458
- "No, Brave Search does not use Google - it is a completely new and original index built by Brave." · r/brave_browser
  · 23 points · 2026-10-29 · https://www.reddit.com/r/brave_browser/comments/1xhwz14/_/19rth0mncenwg/
- "You literally have a "memory saver" option that you can turn on." · r/brave_browser · 12 points · 2026-11-26 ·
  https://www.reddit.com/r/brave_browser/comments/1y5qktt/_/19t7cszg88da8/
- "This app is better than the other ones for many reasons my main one is the ad blocker and protects from most
  tracking." · App Store (US) · 5 stars · 2026-12-08

## Complaints (quotes)

- "It's the tremendous amount of bloat that has made me discard Brave as a possibility when switching away from
  Chrome." · HN · 2025-06-29 · https://news.ycombinator.com/item?id=44411163
- "I don't really hate the browser itself I just hate all the bloat it comes with" · r/brave_browser · 9 points ·
  2026-10-18 · https://www.reddit.com/r/brave_browser/comments/1x902mt/_/phh30vh/
- "Most of the "bloat" people talk about isn't even on by default, and most of it can be disabled in 5 minutes" (a
  reply defending Brave) · r/brave_browser · 36 points · 2026-11-11 ·
  https://www.reddit.com/r/brave_browser/comments/1xt44il/_/19sg8yirzx2u8/
- "I cant get past the vc / crypto coin / brave-reward holding garbage." · HN · 2026-02-03 ·
  https://news.ycombinator.com/item?id=46865734
- "Brave took crypto donations in name of creators who didn't know about or signed up for their project." · HN ·
  2026-09-29 · https://news.ycombinator.com/item?id=49888844
- "it clearly sounds like their profits have been coming from scraping the web and selling that to other AI
  companies" · HN · 2026-11-07 · https://news.ycombinator.com/item?id=50401742
- "If they respected the robots.txt, the quality of the search engine would be much lower unfortunately." · HN ·
  2026-11-07 · https://news.ycombinator.com/item?id=50404345
- "Brave search has maybe worse results and I miss the bangs to change result location" · HN · 2026-07-22 ·
  https://news.ycombinator.com/item?id=49006689
- "The image results are pretty lackluster sometimes so I fallback to Google or DDG occasionally." · r/brave_browser ·
  18 points · 2026-10-02 · https://www.reddit.com/r/brave_browser/comments/1ww0w1z/_/pdglp9i/
- "last i checked Brave's Leo was slop" · HN · 2026-09-27 · https://news.ycombinator.com/item?id=49872041
- "They offer a one time payment paid option that removes the extra "bloat" that supports the company." (on Brave
  Origin) · HN · 2026-09-30 · https://news.ycombinator.com/item?id=49913092

Arabic: Brave Search lays Arabic results out left to right and has no Arabic interface (community posts of 2025-03-08
and 2026-11-10, `docs/RESEARCH.md`, section 8.2: https://community.brave.app/t/603367, https://community.brave.app/t/660945).

## The incidents, with dates

| Date | What happened | Source |
| --- | --- | --- |
| 2016-04 | 17 members of the Newspaper Association of America wrote to Brave that replacing publishers' ads with its own would be illegal | https://www.wired.com/2016/04/brave-software-publishers-respond/ , https://www.newsmediaalliance.org/digital-publishers-put-brave-software-notice-substituting-ads/ |
| 2018-12 | Tom Scott: Brave collected tips in creators' names before they had joined ("No opt-in, no consent"); Brave changed the tipping text | https://web.archive.org/web/20181224011529/https:/twitter.com/tomscott/status/1076160979388518407 |
| 2020-06-06 | Typing binance.us in the address bar added Brave's affiliate code; Brave apologised and promised never to change the default completion (HN, 592 points) | https://brave.com/blog/referral-codes-in-suggested-sites/ , https://news.ycombinator.com/item?id=23442027 |
| 2021-02-19 | Private windows with Tor leaked .onion addresses to the DNS resolver (HN, 362 points) | https://news.ycombinator.com/item?id=26194764 , https://www.coindesk.com/tech/2021/02/22/brave-browser-was-exposing-addresses-in-tor-mode-for-months |
| 2023-10-18 | The Windows installer had added Brave's VPN services without asking (HN, 168 points) | https://www.ghacks.net/2023/10/18/brave-is-installing-vpn-services-without-user-consent/ , https://news.ycombinator.com/item?id=37932754 |
| 2023 to now | Google fallback mixing: an opt-in that lets the browser fetch Google's results for a weak query; still offered after the April 2023 move to Brave's own index | https://search.brave.com/help/google-fallback , https://brave.com/blog/search-independence/ |
| 2026-02 | The free Search API plan replaced by a $5 monthly credit with a card; developers of OpenClaw and others objected | https://github.com/openclaw/openclaw/issues/16629 , https://brave.com/blog/most-powerful-search-api-for-ai/ |
| 2026-07-21 and 2026-11-02 | News Corp countersued; The New York Times and three Alden papers sued, saying the unnamed crawler copies articles and the API resells them to AI companies | https://llmpulse.ai/blog/brave-search-index-licensing/ (secondary; cites heise and The Next Web) |

Not found: anything about a Gemini fallback in Brave Search. Brave's own pages describe only Google fallback mixing;
"Gemini fallback" is UNVERIFIED and left out of the plan.
