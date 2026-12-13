# May each news feed be resold through a paid API? (read 2026-12-11)

Raw notes behind `docs/BUSINESS.md`, section 1.6. The feed list is `sources/feeds.json` on
`origin/iiGreenFOXYT/english-news` (PR #33): 21 Arabic and 16 English feeds, 37 in all. For the ten feeds PR #33
added, its terms table in `docs/RESEARCH.md` ("English news feeds") was read on 2026-12-11 and is repeated here. For
the other 27, each outlet's terms page was found by web search and fetched on 2026-12-11 with a plain browser
User-Agent; the line quotes or paraphrases what the page says about reuse. Nothing here is legal advice: every "Yes"
and "Ask" is `[CONFIRM]` for a lawyer.

"Paid API" means Nour returns the headline, the feed's summary cut to 300 characters, the link and the date to a
customer who pays. "Yes" means the outlet's own licence allows that commercially with credit; "Ask" means the outlet
offers a licence or a partner feed; "No" means the terms limit use to personal or non-commercial use or forbid
storing; "UNVERIFIED" means no reuse clause was found on a page that loaded.

| Feed id | Outlet | Terms page read | What it says | Paid API |
| --- | --- | --- | --- | --- |
| `bbc-arabic` | BBC Arabic | https://www.bbc.co.uk/usingthebbc/terms-of-use/ (section 15, via PR #33) | A person may add the feed to a site with credit; business use of the feeds needs the BBC's permission and may cost a fee | Ask (metadata licence); dropped from `sources/feeds.json` 2026-12-13 (December audit: terms forbid Nour's use) |
| `france24-ar` | France 24 | https://www.francemm.com/legal-notice (via PR #33) | Personal and private use only; collecting or storing content without authorisation forbidden | No; dropped from `sources/feeds.json` 2026-12-13 (December audit: terms forbid Nour's use) |
| `aljazeera-net` | Al Jazeera | https://terms.aljazeera.net/index-ar.html | All rights reserved; no unauthorised copying, text and data mining or scraping («التنقيب في النصوص أو البيانات أو تجريف الويب») | No |
| `skynewsarabia` | Sky News Arabia | https://www.skynewsarabia.com/terms-الشروط-والأحكام | The page that loaded names only the trademarks ("لا تستخدم إلا بتصريح مسبق"); no clause on articles or feeds | UNVERIFIED |
| `dw-arabic` | DW | https://corporate.dw.com/en/dw-world-content-for-your-website/a-669303 (via PR #33) | Free partner feed on request by email; content unchanged, credited, not shortened | Ask (free); dropped from `sources/feeds.json` 2026-12-13 (December audit: terms forbid Nour's use) |
| `rt-arabic` | RT Arabic | https://arabic.rt.com/channel/disclaimer/ | Content may not be reproduced or republished; for personal, not commercial, use («مخصصة للاستخدام الشخصي وليس للاغراض التجارية») | No |
| `cnn-arabic` | CNN Arabic | https://arabic.cnn.com/terms | Long terms; no clause on feeds or reuse of articles found; copyright reserved | UNVERIFIED (treat as No) |
| `euronews-ar` | Euronews | https://www.euronews.com/terms-and-conditions | Download for personal use only; no copying, redistribution or commercial exploitation without permission | No |
| `aawsat` | Asharq Al-Awsat | https://aawsat.com/الأحكام-والشروط | Even a link or display of its content needs the publisher's prior approval | No |
| `youm7-economy`, `youm7-urgent` | Youm7 | No terms page found; the home page says «حقوق النشر محفوظة» | All rights reserved | UNVERIFIED |
| `masrawy` | Masrawy | https://www.masrawy.com/policy | A privacy policy; it says Masrawy itself publishes nothing without naming the source; nothing on others reusing its content | UNVERIFIED |
| `almasryalyoum` | Al-Masry Al-Youm | https://www.almasryalyoum.com/html/copyright | Online edition under CC BY-NC-SA 3.0; otherwise personal non-commercial use only | No (NonCommercial) |
| `vetogate` | Vetogate | No terms page found | | UNVERIFIED |
| `hespress` | Hespress | https://www.hespress.com/conditions | Hespress alone licenses reuse of its articles; a republished article needs a link and its terms | Ask |
| `alquds` | Al-Quds Al-Arabi | https://www.alquds.co.uk/ answered 403 | | UNVERIFIED |
| `arabi21` | Arabi21 | https://arabi21.com/agrement | No copying or republishing except for personal use («إلا لأغراض استعمالك الشخصي فقط») | No |
| `annahar` | An-Nahar | https://www.annahar.com/terms | Personal, non-commercial use; commercial reuse by request to the address given | Ask |
| `alhurra` | Alhurra (MBN) | https://alhurra.com/en/terms-of-use | MBN "welcomes the reuse, republication, and redistribution" with a permanent link and notice; "any commercial use of MBN content is strictly prohibited" | No for a paid API |
| `aa-arabic` | Anadolu Agency | https://www.aa.com.tr/en/p/information-policy | A data-protection page; no reuse clause read | UNVERIFIED |
| `un-news-ar` | UN News | https://news.un.org/en/content/copyright answered 404 | robots.txt refused NourBot in PR #33's local run and every live run to 2026-12-13 | Out (robots.txt); dropped from `sources/feeds.json` 2026-12-13 |
| `aljazeera-en` | Al Jazeera English | https://www.aljazeera.com/terms-and-conditions (via PR #33) | Personal, non-commercial use; storing, text and data mining need written permission | No; dropped from `sources/feeds.json` 2026-12-13 (December audit: terms forbid Nour's use) |
| `arabnews` | Arab News | https://www.arabnews.com/node/51204 answered 403 | | UNVERIFIED |
| `thenational` | The National | https://www.thenationalnews.com/terms-and-conditions/ | "solely for your personal, non-commercial use"; may not be "stored or distributed" without written permission | No |
| `egyptindependent` | Egypt Independent | https://www.egyptindependent.com/terms/ | Rules for comments only | UNVERIFIED |
| `middleeasteye` | Middle East Eye | https://www.middleeasteye.net/terms-and-conditions | "You must not re-publish in any form any material ... without our express written permission"; MEE runs a syndication form | Ask |
| `al-monitor` | Al-Monitor | https://www.al-monitor.com/visitor-agreement | "for your personal, noncommercial use only" | No |
| `conversation-*` (6) | The Conversation | https://theconversation.com/global/republishing-guidelines (via PR #33) | CC BY-ND 4.0; extracts allowed with a link | Yes, with credit and link |
| `globalvoices` | Global Voices | https://globalvoices.org/about/global-voices-attribution-policy/ (via PR #33) | CC BY 3.0, "even commercially" | Yes, with credit and link |
| `mongabay` | Mongabay | https://news.mongabay.com/copyright/creative-commons/ (via PR #33) | CC BY-ND 4.0 | Yes, with credit and link |
| `nasa` | NASA | https://www.nasa.gov/nasa-brand-center/images-and-media/ (via PR #33) | Generally not under copyright in the US; no implied endorsement | Yes, credited |
| `ec-presscorner` | European Commission | https://commission.europa.eu/legal-notice_en (via PR #33) | CC BY 4.0 unless stated | Yes, with credit |

Totals: **Yes 10 feeds (5 outlets, all English)**; Ask 5 feeds (BBC Arabic, DW Arabic, Hespress, An-Nahar, Middle East
Eye); No 11; UNVERIFIED 10; Out 1. No Arabic feed is cleared for a paid API
today.

What this means: the first paid product can carry Wikipedia (CC BY-SA 4.0), Wikidata (CC0) and the ten open-licence
English feeds; Arabic news needs agreements first. DW's partner feed is free and covers Arabic and English; the BBC's
metadata licence covers BBC Arabic. Both were already the recommendations of PR #33.
