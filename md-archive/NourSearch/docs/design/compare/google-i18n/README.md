# How Google Search handles international and regional use

Captures and notes for Nour, 2026-12-11. No code changed. Each image is in this folder; `notes.json` holds, per
capture, the address, the setting, the first five organic results, the footer's region line and what the image shows
(`seen`), plus the interface language, digits, Tools language item, AI Overview and ads.

## 1. Method

- **When and from where:** 2026-12-11, 01:02 to 01:21 UTC, from the sandbox's data-centre address. Google placed that
  address in Almont, Colorado (81210). Not signed in. Every search address carried `hl`, `gl` and `pws=0`.
- **Settings:** `hl=en&gl=US`, `hl=ar&gl=EG`, `hl=en&gl=EG`, `hl=ar&gl=SA`, `hl=fr&gl=FR`.
- **Queries:** `news` and «أخبار»; `pharmacy near me` and «صيدلية قريبة»; `what time is it`, `today's date`,
  «التاريخ اليوم»; «مواقيت الصلاة»; `weather`; `Naguib Mahfouz` and «نجيب محفوظ». Each query under en-US and ar-EG,
  most under en-EG and ar-SA, and news, weather and the date under fr-FR, plus cross pairs (a query in the other script
  from the interface).
- **Browser:** Playwright 1.61.1 Chromium with a plain Chrome 141 user agent, the context locale matching `hl`
  (`en-US`, `ar-EG`, `en-EG`, `ar-SA`, `fr-FR`). Desktop 1280x900 at 1x; phone 390x844 at 2x with a phone user agent,
  `isMobile` and touch. First screen as JPEG quality 72; full page for six pages.
- **Load:** 71 Google page loads in all, one at a time, each at least 13 seconds after the one before (never more
  than 5 a minute), no retries.
- **What blocked:** nothing. No consent page, no captcha, no 429, in any setting, fr-FR included. Two limits:
  the settings page showed "Your cookies seem to be disabled" on its first load in a fresh browser (it went away once
  the home had set its cookie), and the three pickers on the Language & region page (Display language, Results
  language filter, Results region) did not open from a scripted click, so their lists are not captured.
- **What a data-centre address changes:** with `gl=US` Google trusted the address (Almont, CO) and showed a clock, a
  date, a prayer times box and a map pack for that town. With `gl=EG`, `gl=SA` or `gl=FR` the address did not match
  the region, so Google said "Can't determine location" and fell back to the country (Cairo, Riyadh, Paris) or asked.
  A reader inside Egypt would see more local boxes than these captures show.
- **Reading:** every image was looked at by eye; the page text (kept outside this folder, in
  kept in the sandbox, not committed) was used to check words, digits and the presence of AI Overviews and ads.

Files: 40 desktop result pages (`<query>-<setting>-desktop.jpg`), 12 phone result pages (`-phone.jpg`), 6 full pages
(`-full.jpg`), 5 Tools menus (`-tools.jpg`, `-tools-lang.jpg`), 5 homes (`home-<setting>.jpg`), 6 settings pages
(`prefs-*.jpg`), `notes.json` and this README. Query keys: `news`, `akhbar` (أخبار), `pharmacy`, `saydaliya`
(صيدلية قريبة), `time`, `date`, `tarikh` (التاريخ اليوم), `salah` (مواقيت الصلاة), `weather`, `mahfouz`, `mahfouzar`
(نجيب محفوظ).

## 2. Behaviours by setting

"n/c" means not captured in that setting. File names drop `.jpg`.

| Behaviour | en-US | ar-EG | en-EG | ar-SA | fr-FR |
| --- | --- | --- | --- | --- | --- |
| Interface language and direction | English, LTR (`news-en-US-desktop`) | Arabic, whole page mirrored RTL, Arabic keyboard icon in the box (`akhbar-ar-EG-desktop`) | English, LTR, British spelling "customise" (`news-en-EG-desktop`) | Arabic, RTL (`akhbar-ar-SA-desktop`) | French, LTR (`news-fr-FR-desktop`) |
| Home: "offered in" line | None (`home-en-US`) | «متوفّر باللغة: English» (`home-ar-EG`) | "Google offered in: العربية" (`home-en-EG`) | «متوفّر باللغة: English» (`home-ar-SA`) | None (`home-fr-FR`) |
| Home: doodle | Animated doodle (`home-en-US`); also on phone results (`news-en-US-phone`) | Plain logo (`home-ar-EG`) | Plain logo (`home-en-EG`) | Plain logo (`home-ar-SA`) | Plain logo on the desktop home (`home-fr-FR`), doodle on phone results (`weather-fr-FR-phone`) |
| Region shown, and its source | Footer "81210, Colorado - From your IP address - Update location"; no country on the home (`news-en-US-desktop-full`, `home-en-US`) | «مصر · غير معروف · يتعذّر تحديد الموقع الجغرافي»; «مصر» on the home (`akhbar-ar-EG-desktop-full`, `home-ar-EG`) | "Egypt Unknown - Can't determine location" (`pharmacy-en-EG-desktop-full`) | «المملكة العربية السعودية · غير معروف» (`tarikh-ar-SA-desktop-full`) | "France Inconnu - Impossible de déterminer la position" (`news-fr-FR-desktop-full`) |
| Top stories for the news query | US English outlets: PBS, Reuters, NYT (`news-en-US-desktop`) | Arabic outlets: BBC Arabic, CNN Arabic, Youm7, Sky News Arabia (`akhbar-ar-EG-desktop`) | English, mixed: Egypt Today, German Foreign Office, Florida, India (`news-en-EG-desktop`) | Saudi and Gulf Arabic outlets: Sabq, Okaz, Asharq Al-Awsat (`akhbar-ar-SA-desktop`) | French outlets: Le Monde, Le Figaro, 20 Minutes (`news-fr-FR-desktop`) |
| Top stories when the query is in the other script | «أخبار» still gives the US English stories (`akhbar-en-US-desktop`) | `news` still gives the Arabic stories (`news-ar-EG-desktop`) | «أخبار» switches to Egypt's Arabic edition (`akhbar-en-EG-desktop`) | n/c | «أخبار» still gives the French stories (`akhbar-fr-FR-desktop`) |
| Organic results language | Follows the query: «نجيب محفوظ» gives 5 Arabic pages (`mahfouzar-en-US-desktop`) | Follows the query: `news` gives 5 English pages (`news-ar-EG-desktop`), `weather` English pages (`weather-ar-EG-desktop`) | Follows the query: «مواقيت الصلاة» gives 5 Arabic pages (`salah-en-EG-desktop`) | Follows the query: `weather` gives English pages (`weather-ar-SA-desktop`) | Follows the query: «أخبار» mostly Arabic (`akhbar-fr-FR-desktop`) |
| Tools: language item | None: Any time, All results, Advanced Search (`news-en-US-desktop-tools`) | «أي لغة» (default) or «البحث في الصفحات العربية» (`akhbar-ar-EG-desktop-tools-lang`) | n/c | n/c | "Toutes les langues" (default) or "Recherche dans les pages en Français" (`news-fr-FR-desktop-tools-lang`) |
| Language note on the results page | None seen | None seen | None seen | None seen | "Conseil : Affichez les résultats en français" with a link on language filtering, for the English query `weather` (`weather-fr-FR-desktop`) |
| "Translate this page" beside a result in another language | Yes, beside Arabic results (`tarikh-en-US-desktop`) | «ترجم هذه الصفحة» beside English results (`tarikh-ar-EG-desktop`) | Yes, beside Arabic results (`salah-en-EG-desktop`) | Yes (`weather-ar-SA-desktop`) | "Traduire cette page" (`news-fr-FR-desktop`) |
| Knowledge panel language (person) | English, even for «نجيب محفوظ»: "Naguib Mahfouz(نجيب محفوظ)" (`mahfouzar-en-US-desktop`); for the English name an AI Overview comes first (`mahfouz-en-US-desktop`) | Arabic, even for `Naguib Mahfouz` (`mahfouz-ar-EG-desktop`, `mahfouzar-ar-EG-desktop`) | English (`mahfouz-en-EG-desktop`) | Arabic (`mahfouzar-ar-SA-desktop`) | French, French book titles and Wikipedia (`mahfouz-fr-FR-desktop`) |
| Digits | Western | Mixed: Arabic-Indic in relative times «قبل ٣ ساعات», the date box and panel tiles «١١ ديسمبر ١٩١١»; Western in the facts table «11 ديسمبر 1911», pagination and AI Overviews (`mahfouzar-ar-EG-desktop`, `salah-ar-EG-desktop`) | Western | Arabic-Indic in times and the date box (`akhbar-ar-SA-desktop`, `tarikh-ar-SA-desktop`); an AI Overview on the phone also Arabic-Indic (`salah-ar-SA-phone`) | Western, "11 déc. 1911" (`mahfouz-fr-FR-desktop`) |
| Today's date | Box "Thursday, December 10, 2026, Almont, CO": the address's local day (`date-en-US-desktop`); the Arabic query gets the same English box (`tarikh-en-US-desktop`) | Box «الجمعة ١١ ديسمبر ٢٠٢٦», Arabic-Indic, no place line (`tarikh-ar-EG-desktop`); the English query gets an English AI Overview in UTC, no box (`date-ar-EG-desktop`) | No box; AI Overview "Friday, December 11, 2026" (`date-en-EG-desktop`) | Box «الجمعة ١١ ديسمبر ٢٠٢٦» (`tarikh-ar-SA-desktop`) | No box; AI Overview "vendredi 11 décembre 2026" (`date-fr-FR-desktop`) |
| Hijri date beside the Gregorian one | Never. The Arabic query's "People also ask" asks about the Hijri date (`tarikh-en-US-desktop`) | Never. Related searches on the phone are all Hijri questions (`tarikh-ar-EG-phone`) | Never. "People also ask": "What is the Islamic date calendar?" (`date-en-EG-desktop`) | Never, even in Saudi Arabia; the results below are Hijri sites (`tarikh-ar-SA-desktop`) | Never; a refinement chip "In Hijri" (with "Ramadan") above the answer (`date-fr-FR-desktop`) |
| What time is it | Clock box "6:04:10 PM, (MST), Almont, CO", 12-hour (`time-en-US-desktop`, `time-en-US-phone`) | No box; English AI Overview with UTC and four world cities, asks for a city (`time-ar-EG-desktop`) | No box; AI Overview in UTC (`time-en-EG-desktop`) | No box; English AI Overview in UTC (`time-ar-SA-desktop`) | n/c |
| Prayer times | Box for «مواقيت الصلاة»: Almont, CO, next prayer, Today and 30 days, "Based on: Islamic Society of North America · Change", "Times may vary" (`salah-en-US-desktop`) | No box; Arabic AI Overview with Cairo's times (`salah-ar-EG-desktop`, `salah-ar-EG-phone`) | No box; Arabic AI Overview with Cairo (`salah-en-EG-desktop`) | No box; AI Overview asks for the city (`salah-ar-SA-desktop`); on the phone Riyadh by Umm al-Qura (`salah-ar-SA-phone`) | n/c |
| Weather card and units | No card ("United States · Use precise location"); Fahrenheit in results (`weather-en-US-desktop`, `weather-en-US-phone`) | No card; English AI Overview asks the city and "°C or °F" (`weather-ar-EG-desktop`) | No card; asks the city; one snippet in °F (`weather-en-EG-desktop`) | No card; English AI Overview 14 to 17°C with 57 to 63°F in brackets, Celsius first (`weather-ar-SA-desktop`) | No card; French AI Overview for Paris in °C (`weather-fr-FR-desktop`) |
| Local results (pharmacy) | Map pack around Almont, CO from the address, 12-hour opening times (`pharmacy-en-US-desktop`, `pharmacy-en-US-phone`) | "Can't determine location"; map of all Egypt, Arabic labels (`saydaliya-ar-EG-desktop`, `saydaliya-ar-EG-phone`) | Map pack over Cairo, labels in English and Arabic (`pharmacy-en-EG-desktop`) | Riyadh and Eastern Province pharmacies (`saydaliya-ar-SA-desktop`) | n/c |
| AI Overview | Pharmacy, prayer times, the person; not news, time, date or weather (`pharmacy-en-US-desktop`, `salah-en-US-desktop`) | Time, prayer, weather; in English when the query is English (`time-ar-EG-desktop`, `weather-ar-EG-desktop`) | Time, date, prayer, weather; one showed a stray `<unnamed_list>` (`salah-en-EG-desktop`) | Time, prayer, weather (`time-ar-SA-desktop`) | Weather and date, in French for English queries on the desktop (`weather-fr-FR-desktop`), English on the phone (`weather-fr-FR-phone`) |
| Ads | None on any captured page | None | None | None | None |

**Settings pages** (not signed in): Search settings has two tabs. Privacy & Safety: Search customization (Off with
`pws=0`), SafeSearch ("Blurring on"), Family Link (`prefs-en-US`, `prefs-ar-EG`). Other settings: Language & region,
Dark theme (Device default), Results in a new window (off), Spoken answers (on), Autocomplete with trending searches
(on) (`prefs-other-en-US`, `prefs-other-ar-EG`). Language & region: Display language, Results language filter (the
display language, applied only through "Tools" on a results page) and Results region ("Current Region")
(`prefs-langregion-en-US`, `prefs-langregion-ar-EG`). There is no setting for a calendar, digits, prayer times or
units: each comes from the language, the region and the location.

**In short:** Google separates three things. The interface language (`hl`) sets the words, the direction, the
knowledge panel and the digits. The region (`gl`) and the location set the news edition, local results and the
answers that need a place. The query's own language sets the organic results. Regional answers (prayer times, the
Hijri date) appear only when the query asks, and even then only with a known place; the Hijri date never appears
beside a plain "today's date", not even for `gl=SA`.

## 3. Mapping to Nour

Nour today means the code in `worker/src` on `iiGreenFOXYT/quiet-results`. "Regional PR" means the open `regional` branch,
which adds one Regional / «إقليمي» section to the home's settings (`/home/settings#regional`) with the switches
`hijri`, `prayer`, `caption`, `trending`, `shortcuts`, `currencies` and `digits`, all off by default.

| Behaviour | Nour today | Decision | Reason | Nour setting |
| --- | --- | --- | --- | --- |
| Interface language from `hl`, else the browser | `pickUiLang` (`strings.ts:288`): `hl`, the `nour_hl` cookie, Accept-Language, else Arabic | Do differently | Same order as Google, but a browser that names neither Arabic nor English (French, German) gets Arabic today. International by default means English there. When no `hl`, cookie or Accept-Language decides, the query's script can choose (owner decision 1) | Settings, Language (`/settings`, `nour_hl`); the fallback change is new |
| "Offered in" link to the other language on the home | `top-lang` link in the home's header (`home/page.ts:356`) | Copy (already) | One link, both ways, written in its own language | None (link) |
| Region kept apart from language, shown with its source ("From your IP address · Update location") | The city comes from Cloudflare's placement or the home's City field and shows in the home's hero; the results page names no place | Copy | When an answer uses a place (date, time, prayer times, weather), say which city and where it came from, with a Change link, as Google's footer does. No separate region setting: Nour has one index | Home settings, City (`/home/settings`, `c:` in `nour_home`); the results-page line is new |
| Fallback when the place is unknown: the country's capital, or ask | `placeCity` (`home/cities.ts`): nearest city, else the country's capital, else Cairo | Copy for a known country; do differently for an unknown one | The capital fallback matches Google (Cairo, Riyadh, Paris). Falling back to Cairo for a reader whose country is unknown is a regional default; use no city (UTC, and ask) instead | Home settings, City (automatic) |
| News edition from the setting; a bilingual country has both editions | Home stories in the page language (`newsDigest(env.DB, ctx.lang)`); results-page news by the query | Copy | Stories in the reader's language first is owner decision 1; the english-news task supplies the English half | None |
| Organic results follow the query's language; no filter by default | Filter, Language: Any, Arabic, English (`lang=`; `page.ts:178`) | Copy, with one change | Rank pages in the query's language first and the page language next; keep "Any language" the default. Google hides the language item for English; Nour shows it in both languages, which are equal | Results page Filter (`lang`) |
| "Results language filter" as a saved preference | None | Skip | The filter lives in the address (`lang=`), so it can be bookmarked and shared; a cookie for it adds a hidden state for little gain | None |
| Language note ("Affichez les résultats en français") when the query's language is not the page's | None | Copy, as one quiet line | One link to `lang=<page language>` when both languages have results, so a reader can narrow without opening the filter | New (no setting) |
| "Translate this page" beside results in another language | None | Skip | It sends the reader to a third-party translator, and UI copy never names another engine. Later, Wasl could translate a page on request | None |
| Knowledge panel in the interface language, whatever the query's script | Wikipedia panel from the matched article, with its English title line (`page.ts:427`) | Copy | Show the panel in the page language when that language's article exists, with the other language's title as now | None (follows page language) |
| Digits: Google mixes Arabic-Indic and Western on one Arabic page | Western on both pages (`AR_LOCALE = 'ar-EG-u-nu-latn'`, `strings.ts:10`) | Do differently | One digit system per page. Western by default; Arabic-Indic for every number on the page only when the reader asks | Regional, Arabic-Indic digits (`digits`, Regional PR) |
| Today's date: Gregorian only, in the place's day; Hijri never beside it | Gregorian and Hijri, always in Cairo's day (`instant.ts:309`, called without a time zone from `app.ts`) | Copy | Owner decision 2. Use the reader's time zone (Cloudflare placement or the home's City). A query that names the Hijri date («التاريخ الهجري», "hijri date") still gets it | Regional, Hijri dates (`hijri`, Regional PR) |
| Hijri offered as a refinement ("In Hijri" chip, related searches) | None | Copy | Under a Gregorian-only date answer, one link to «التاريخ الهجري» keeps the regional answer one tap away without putting it in every page | New (no setting) |
| "What time is it": a clock for the known place, else UTC and ask | Answers only "time in <city>" for 40 listed cities (`instant.ts:324`) | Copy | Answer the bare question with the reader's city named and a Change link; when the place is unknown, give UTC and say so | Home settings, City; the answer is new |
| Prayer times: a box only when asked and the place is known, method named with "Change"; never on the home | Home module shown by default (`DEFAULT_PREFS` hides only `picture`); no answer on the results page | Do differently | Owner decision 2: the home module off by default, but a query for prayer times always gets an answer box for the reader's city, naming the method (`prayer.ts`) and the city, with Change links | Regional, Prayer times (`prayer`, Regional PR) for the home; the answer box is new and needs no switch |
| Weather: no card without a precise place; °F in the US, °C elsewhere, °C first in Arabic | Home weather module from the Cloudflare city (MET Norway), °C only | Do differently | Nour does not need a precise place: the city is enough. Units: °F when Cloudflare places the reader in the United States, °C elsewhere, with a choice | New: Units in the home settings |
| Map pack for "near me" queries | None | Skip | No places index, and map tiles and place lookups would leave the free limits and send the reader's place to a third party | None |
| Country doodles on the home | Picture of the day, off by default (`DEFAULT_PREFS`) | Skip | The picture of the day is the home's only art. Its Arabic caption is the regional part | Regional, Arabic caption (`caption`, Regional PR) |
| AI Overview on time, date, weather, prayer and people, sometimes in the wrong language, once with a stray `<unnamed_list>` | None; Wasl answers when asked (planned) | Do differently | Answers written by Wasl only when the reader asks, in the page language, each claim cited. A plain answer box is enough for a date, a time or prayer times | None (Ask Wasl button) |
| "Autocomplete with trending searches" (on) | Suggestions are Wikipedia titles; Rising in the news on the home is counted from headlines, never searches | Do differently | Nour keeps no query log. Rising in the news uses international outlets by default; the Egyptian and Gulf outlets count only with the switch | Regional, Regional trending (`trending`, Regional PR) |
| Home with no shortcuts, only Google's own buttons | Six default shortcuts per language, including Quran.com, Youm7 and Arab News (`shortcuts.ts`) | Do differently | Owner decision 3: an international default set (Wikipedia, OpenStreetMap, Wiktionary, UN News, BBC, Internet Archive in the Regional PR), the previous sets behind a switch | Home settings, Shortcuts; Regional, Regional shortcuts (`shortcuts`, Regional PR) |
| Settings: Language & region page (Display language, Results language filter, Results region) | One Settings page: Language, Theme, Safe search (`page.ts:556`); place, currency and modules in the home's settings | Do differently | Keep one short Settings page and the Regional section; no results region, since Nour has one index for every reader | Settings; Regional section (Regional PR) |
| Arabic on-screen keyboard icon in the Arabic interface | None | Skip | Phones and computers have Arabic keyboards; Nour's folding already reads Franco-Arabic queries typed in Latin letters | None |
| Whole page mirrored in Arabic, including Tools and maps | Page `dir` from the page language; each result carries its own `lang` and `dir` (`page.ts:288`) | Copy (already) | Right-to-left is a language rule, not a regional feature | None |
| English variant by country (British spelling for `gl=EG`) | One English, `en-GB` (`strings.ts:14`) | Skip | One English text to write and check; dates and numbers stay unambiguous | None |
| Country legal links (France: "Info consommateurs") | None | Skip for now | Only matters if Nour is offered in the EU; for the legal review then | None |
| Ads on these queries | Sponsors rules unchanged | Nothing to copy | No ad appeared on any of the 52 captured result pages | None |
