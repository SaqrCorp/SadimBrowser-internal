# F. Brand, product design, UX and communications

Division F of the December 2026 institutional audit of Saqr Tech. Research only: no product repository was edited and nothing was posted to GitHub.

**Date of the work:** 2026-12-13, between about 13:20 and 13:50 Cairo time.
**Labels:** every finding is marked **Verified** (seen in a live page, a screenshot, a measurement or a file, with its location) or **Opinion** (the auditor's judgement). Severity is **Critical**, **High**, **Medium** or **Low**.
**Method in one paragraph:** the brand documents were read in three repositories (list in section 1). Every live surface was opened with Playwright 1.61.1 Chromium at 1280 x 800 and 390 x 844, in English and Arabic, light scheme, with a separate run without JavaScript. Page weight is the sum of `encodedDataLength` from the Chrome DevTools Protocol for every request until network idle. Accessibility was checked with axe-core 4 injected into each page (rule sets `wcag2a`, `wcag2aa`, `wcag21aa`, `best-practice`), plus a read of `lang`, `dir`, titles and headings from the DOM. Comparator pages were fetched on the same day and are quoted with links. The raw captures (97 PNG files and `results.json`) are in the empty sandbox at `/tmp/codesmith/audit-shots/`; the eight images copied into this repository are in `brand/audit/2026-12/img/`.

---

## 0. Summary for the owner

1. **The products look and read better than the company does.** Wasl's landing page, Nour's results page and SShield's page are careful, honest and specific. The company layer around them (a Gmail contact address, four `*.workers.dev` hosts, a registered-sounding legal name for an entity that is not registered yet, principles that promise hardware repairability) is what a careful reader will doubt first. (Opinion, built on Verified items in section 2.)
2. **The stated architecture is "endorsed brands, one visual system". The practice is a house of brands.** Six live surfaces use four type stacks, two Arabic faces, three primary-button colours, five corner-radius systems and six different 404 pages; one product (Sadim) bans the parent's colours by test. (Verified, section 3.)
3. **A customer meets 9 product or programme names on the live sites; the organisation carries about 17.** Six is the most a one-founder company can make memorable. (Count Verified, ceiling Opinion, section 4.)
4. **Recommendation: a tighter endorsed model.** Three flagship names (Wasl, Nour, Sadim), everything else descriptive under "Saqr", one token set with a per-product accent, one type stack in both scripts. (Opinion, sections 4 and 6.)
5. **Top fixes** are ranked in section 7. The first three cost little and remove the claims most likely to be checked.

![The six live surfaces at 1280 x 800, English, light](../img/f1-ecosystem-heroes-1280.jpg)

*Figure 1. Hero of each live surface, 1280 x 800, 2026-12-13. `img/f1-ecosystem-heroes-1280.jpg`; sources `/tmp/codesmith/audit-shots/{saqr-en-home,wasl-welcome-en,nour-home-en,sshield-en,sadim-en,icons-en}-d.png`.*

---

## 1. What was read

| Document | Repository | Notes |
|---|---|---|
| `brand/SAQR_TECH.md` | SaqrCorp/saqrcorp.github.io (branch `iiGreenFOXYT/institutional-audit`, not changed) | Source of truth; says it wins on conflict |
| `brand/WEBSITE_TONE.md`, `brand/WEBSITE_CONTENT.md`, `brand/marketing/PLAN.md` | same | Read in full |
| `brand/GROWTH_PLAN.md` | same | Skimmed; sections 9 (branding) and 13 (founder decisions) read in full |
| `docs/VOICE.md`, `docs/UI_PRINCIPLES.md`, `SAQR_AGENT_INSTRUCTIONS.md`, `apps/web/src/styles/tokens.css` | SaqrCorp/Wasl | Voice first 120 lines, UI principles headings and audits, agent instructions in full |
| `docs/design/SYSTEM.md`, `docs/design/IDENTITY.md`, `.agents/memory/no-saqr-colours.md`, `tests/identity/test_identity.py` | SaqrCorp/SadimBrowser-internal | IDENTITY sections 6 to 9 in full |
| `AGENTS.md` of every repository in the workspace | all | Used for the name count and for product facts |

### 1.1 Contradictions inside the brand system (Verified)

These are places where two binding documents say opposite things. Each one lets an agent or a contributor ship either version and be "right".

| # | Topic | One document says | Another says |
|---|---|---|---|
| C1 | Taglines | `SAQR_TECH.md` §1: "Flat statements, no taglines" | The live home hero is "See further." / «نرى أبعد.», which is also the `<title>` (`Saqr Tech | See further`) |
| C2 | Motion | `AGENTS.md` §4.4 (site): "No decorative motion ... Do not reintroduce entrance animations"; `WEBSITE_CONTENT.md` §3.1: "no animation beyond a quiet fade" | `WEBSITE_TONE.md` Layout: "headings rise in word by word, sections fade up in sequence ... one line field that answers the pointer". The live site follows the second |
| C3 | One visual system | `SAQR_TECH.md` §4 and `GROWTH_PLAN.md` §9.2 rule 7: "All share one visual system"; `SAQR_AGENT_INSTRUCTIONS.md` §2.1: "Stick strictly to the Saqr Tech identity standard palette" | Sadim `.agents/memory/no-saqr-colours.md`: "No Saqr Tech colour in a product", enforced by `tests/identity/` |
| C4 | Sadim colours | Sadim `docs/design/SYSTEM.md` intro: "Colours stay Wasl's" | Sadim `docs/design/IDENTITY.md` §6: gold and Saqr ink "are gone from everything Sadim draws" |
| C5 | Naming languages | `SAQR_TECH.md` §1: "Public copy never names languages" | Sadim site: "It runs on Windows and Linux, in Arabic and English", a section titled "Arabic and English throughout"; Sadim also says "Nour is the default search engine, in Arabic and English" |
| C6 | Products shown | `SAQR_TECH.md` §1 (2026-12-13): products page carries "Wasl, Nour, and Sadim in public beta" | Live `/en/products/` shows Wasl and Nour only; Sadim has a live site that no Saqr surface links |
| C7 | Domains | `SAQR_TECH.md` §4 table still lists Formatix as Live and OrinOS under Systems | Neither exists on any public surface; `AGENTS.md` §7.1 of the site repository records the drift |
| C8 | Plans on the site | `WEBSITE_TONE.md` rule 4: "No plans, target dates or roadmap on the site" | `GROWTH_PLAN.md` §13 decision 17 publishes target dates; Wasl's landing shows a "Planned price: EGP 199 a month" |
| C9 | Short definition | `SAQR_TECH.md` §1 (2026-12-12): "Saqr Tech is a technology company. It works in artificial intelligence, software, web security and design." | `SAQR_AGENT_INSTRUCTIONS.md` §1.1 (copied into every repository): "an independent technology company and research institution ... builds language models, software, and operating systems" |
| C10 | Principles | `SAQR_TECH.md` §3: five principles, including "Built to last" | `SAQR_AGENT_INSTRUCTIONS.md` §1.3: four principles, no "Built to last" |
| C11 | Voice | `SAQR_TECH.md` §6: "Voice: presence ... sure of itself" | Wasl `docs/VOICE.md`: "a knowledgeable friend ... never performs"; `WEBSITE_TONE.md`: "Say what exists today" |

C9 and C10 matter most: `SAQR_AGENT_INSTRUCTIONS.md` is copied into ten repositories, so every agent in the organisation is briefed with the older definition. (Opinion.)

---

## 2. Findings per surface

Page weight below is desktop, light, first visit, measured 2026-12-13. "Req" is the number of finished network requests.

| Surface | URL | Weight | Req | `lang` / `dir` | axe violations | Works without JS |
|---|---|---|---|---|---|---|
| Company home EN | saqrtech.sqr.workers.dev/en/ | 131 KB | 8 | en / ltr | 0 | Yes |
| Company home AR | /ar/ | 114 KB | 10 | ar / rtl | 0 | Yes |
| Company products | /en/products/ | 154 KB | 8 | en / ltr | 0 | Yes |
| Wasl app | wasl.sqr.workers.dev/ | 728 KB | 58 | en / ltr | 0 | No |
| Wasl landing | /welcome | 727 KB | 58 | en / ltr | 1 rule, 10 nodes (colour contrast) | No: blank page |
| Wasl status | /status | 721 KB | 59 | en / ltr | 0 | No |
| Nour home AR | search.nourengine.workers.dev/ | 362 KB (photo) | 19 | ar / rtl | 0 | Yes |
| Nour results «القاهرة» | /search?q=القاهرة | 354 KB (news images) | 23 | ar / rtl | 0 | Yes |
| Nour results "python" EN | /search?q=python&hl=en | 110 KB | 10 | en / ltr | 0 | Yes |
| Nour chat | /chat | 164 KB | 12 | ar / rtl | 0 | not tested |
| SShield | secure.sshield.workers.dev | 121 KB | 8 | en / ltr | 1 rule (duplicate nav landmark) | Yes (static) |
| Sadim | sadimbrowser.sqr.workers.dev/en/ | 404 KB | 15 | en / ltr | 0 | not tested |
| Saqr Icons | icons.sqr.workers.dev | 407 KB | 10 | en / ltr | 1 rule, 3 nodes (scrollable code not focusable) | No: empty `<div id="app">` |

All Verified (`/tmp/codesmith/audit-shots/results.json`). Positive, and worth saying plainly: `lang` and `dir` are right on every page that has an Arabic version, no page scrolls sideways at 390 px, and axe finds nothing on most pages. (Verified.)

### 2.1 Company site, saqrtech.sqr.workers.dev

| # | Finding | Label | Severity |
|---|---|---|---|
| S1 | **Contact is `saqrcorp@gmail.com`** on every page, in the footer and the company page, and in Wasl's and SShield's footers. A Gmail address under the old company name is the single strongest "hobby project" signal on the site. | Verified | High |
| S2 | **Footer: "© 2026 Saqr Tech for Software and Technology Development"** (AR «صقر تك لتطوير البرمجيات والتقنية»). `GROWTH_PLAN.md` §13 decision 4 plans to register a One Person Company by January 2027 and decision 18 says not to mention it until final. A legal-form name implies a registered entity; the site repository's own `AGENTS.md` §7.16 says this "must be confirmed with the founder before the site goes live". Wasl's draft terms (`apps/web/src/features/legal/content/terms.en.md` line 7) call it "a company based in Cairo". Division D (legal) should own the remedy; from a communications view, use "Saqr Tech" alone until registration. | Verified | High |
| S3 | **Principle "Built to last: Hardware is designed to be repaired, and documented so people can repair it."** No hardware exists (`SAQR_TECH.md` §4: hardware is "research only, with no active slot"). This breaks the proof rule in `SAQR_TECH.md` §5 ("Any product benefit: allowed when the product is live"). | Verified | High |
| S4 | **Principle "Open research: We publish our methods and what we learn, failures included."** One report is public (*Sidra CGS: Architecture Overview*, 2026-05-01). It describes a problem and a design direction and contains no result or failure. `SAQR_TECH.md` §5 allows "We publish our research" only when at least two reports are public. | Verified | High |
| S5 | **The CGS page says Fitra is "an ethical prior trained into the model itself"** and that "Each part has a test it must pass". `SAQR_TECH.md` §7 says Sidra "has not been trained"; CGS-Research's `AGENTS.md` says "No v6 code, data or model exists, and no result has been produced". Present tense describes a plan as a fact. `SAQR_TECH.md` §3 also keeps Fitra off public pages. | Verified | High |
| S6 | **The research report title leads with Sidra** ("Sidra CGS: Architecture Overview") and is listed on `/en/research/` and the home page's news and research area, while `SAQR_TECH.md` §7 says Sidra is "named once, on the CGS page". | Verified | Low |
| S7 | **"What we do" mixes kinds:** Artificial intelligence, *Products*, Web security, Design. "Products" is not an area of work; Wasl and Nour are filed under it while SShield (also a product) is under Web security and Saqr Icons under Design. The footer files SShield and Saqr Icons under "Open source", a third scheme. | Verified | Medium |
| S8 | **Sadim is missing** from the products page, the footer and "More from Saqr Tech", although it has a public download page with a signed beta and `SAQR_TECH.md` §1 lists it. A visitor who finds Sadim first cannot reach the company from its home page except through the "Wasl in the sidebar" copy. | Verified | Medium |
| S9 | **Secondary button labelled only "Nour"** next to "Try Nour" on `/en/products/` (Wasl's says "About Wasl"); same in Arabic («جرّب نور» / «نور»). | Verified | Low |
| S10 | **Product pictures are stale and out of place.** The Wasl screenshot reads "Wednesday 9 December"; the Nour screenshot shows weather for "Phoenix" and an older search box ("Search, or start with ? to ask Wasl") that the live Nour no longer has (live: separate Search and Ask Wasl buttons). A Phoenix forecast on a Cairo company's site tells a reader the picture was made by a machine in the US. | Verified | Low |
| S11 | **Mixed digits in one Arabic page:** dates in Arabic-Indic («١٢ ديسمبر ٢٠٢٦») and counts in Western digits («2,055 أيقونة») on `/ar/` and `/ar/products/`. | Verified | Medium |
| S12 | **Scroll-reveal hides content until it is scrolled into view.** A full-page capture without scrolling shows blank white bands where "What we do", Research and News should be (raw capture `saqr-en-home-d-full.png`). Readers see it; print, some screen-capture and some crawlers that render without scrolling do not. With JavaScript off, everything shows (`saqr-en-home-d-nojs-full.png`), so the `.js` rule is respected. | Verified | Low |
| S13 | **The hero spends the first screen on one word pair.** At 390 x 844 the Arabic hero is the headline, one line and a decorative line field that fills the rest of the viewport; nothing a visitor can use is above the fold. | Verified (capture `saqr-ar-home-m.png`); judgement Opinion | Low |
| S14 | **The 404 is good:** HTTP 404, bilingual, links to four sections, same frame as the site. | Verified | (positive) |

![Company home, full page after scrolling](../img/f3-saqr-home-en-full.jpg)

*Figure 2. Company home, English, 1280 wide, after scrolling so every reveal has run. `img/f3-saqr-home-en-full.jpg`; source `saqr-en-home-d-scrolled.png`. (The header appearing mid-page is the sticky header captured in a full-page shot.)*

![Company products page, full page](../img/f4-saqr-products-en-full.jpg)

*Figure 3. Products page: two products, the "Nour" button (S9), the Phoenix weather in the Nour picture (S10), no Sadim (S8). `img/f4-saqr-products-en-full.jpg`.*

### 2.2 Wasl, wasl.sqr.workers.dev

| # | Finding | Label | Severity |
|---|---|---|---|
| W1 | **The landing page is the strongest piece of writing in the ecosystem.** It names what Wasl does in verbs, shows one worked example, lists privacy facts ("Your chats are not used to train models, except a conversation you share"), names the third-party models that answer, and states limits. It matches the Microsoft guide's "Get to the point fast. Start with the key takeaway." | Verified (copy); Opinion (judgement) | (positive) |
| W2 | **`/welcome` renders a blank page without JavaScript** (`wasl-welcome-d-nojs.png`). The HTML is 1.8 KB with only the head. Marketing, pricing and FAQ text is invisible to anything that does not run a 700 KB React bundle. | Verified | Medium |
| W3 | **The public pages carry the whole app:** `/welcome` 727 KB in 58 requests, `/status` 721 KB in 59. Nour's own budget for a page is "HTML plus CSS under 50 KB" (NourSearch `AGENTS.md` §5). A status page in particular should load when the app does not. | Verified | Medium |
| W4 | **Soft 404:** `/zzz-nope` returns HTTP 200 and lands on the chat home ("Good afternoon"). A mistyped shared link looks like a working page. | Verified | Low |
| W5 | **axe: colour contrast fails on 10 nodes of `/welcome`** (first: `.site-section__sub` under "What Wasl does"). | Verified | Low |
| W6 | **"Planned price: EGP 199 a month"** and five planned limits on the public landing page. Honest, but it contradicts `WEBSITE_TONE.md` rule 4 and puts a price beside a product whose terms are not published (the company site's terms say "Wasl's own terms are in legal review and not published yet"). | Verified | Medium |
| W7 | **The accent can be changed to teal or blue** in Settings (`tokens.css` lines 418 to 445 override every `--gold` token). Users choose; the brand colour of the flagship becomes optional inside it. | Verified; impact Opinion | Low |
| W8 | **Arabic is native and well set:** the worked example's user line is Egyptian («رتّبلي يوم الخميس ... أكلّم ماما») and the answer is فصحى, which is how people actually write to assistants; times use «ص/م»; Plex Arabic at a larger size. | Verified | (positive) |
| W9 | **Status page names its parts in user terms**, shows 90 days with words beside colours and states the date data starts. A good institutional signal at this stage. | Verified | (positive) |

### 2.3 Nour, search.nourengine.workers.dev

| # | Finding | Label | Severity |
|---|---|---|---|
| N1 | **An English query in the English interface returns Arabic results only.** `/search?q=python&hl=en` says "Showing results in Arabic" and lists Arabic Wikipedia pages, the fourth being «أصلة (جنس)» (the snake genus). The company site describes Nour without qualification as "A search engine for Wikipedia and the news". NourSearch `AGENTS.md` §7 records the gap: "0% of the English queries' top 10 was in English". | Verified | High |
| N2 | **Empty state is honest and useful:** "No results for 'xqzvbnmplkwq'. Nour's index does not cover this search. What Nour reads", then other ways to search and "Open this question in Wasl". The "More ways" block wraps into two ragged columns at 390 px. | Verified | Low (layout) |
| N3 | **Wasl appears under Nour's mark.** `/chat` puts Nour's monochrome mark beside the word «وصل» in the header, in Nour's black and white, with none of Wasl's gold, character or rounded panels. The same assistant now has three faces: Wasl's app, Nour's chat, Sadim's sidebar panel. | Verified | Medium |
| N4 | **Three submit controls in one search box** on the home page: "Search" / «ابحث», "Ask Wasl" / «اسأل وصل» and a magnifier button. At 390 px they crowd the field (Figure 8). | Verified; judgement Opinion | Low |
| N5 | **Defaults to Arabic for every visitor** (`<html lang="ar">` at `/` regardless of `Accept-Language: en-US`); English needs `?hl=en`. Consistent with "Arabic first", but an English visitor from a shared link lands in a language they may not read. | Verified | Low |
| N6 | **Works fully without JavaScript**, results and knowledge panel included; source attribution (CC BY-SA 4.0) shown on the panel. This is the best-built surface for robustness. | Verified | (positive) |
| N7 | The news count on the site and Nour's own copy is "37 outlets"; `sources/feeds.json` in SaqrCorp/NourSearch holds 36 feeds (checked 2026-12-13). Reconcile before quoting. | Verified | Low |

![Nour, English interface, query "python"](../img/f5-nour-python-english-ui.jpg)

*Figure 4. Nour with the English interface: "Showing results in Arabic". `img/f5-nour-python-english-ui.jpg`; source `nour-q-python-en-d.png`.*

![Nour chat: Wasl under Nour's mark](../img/f6-nour-chat-wasl-under-nour-mark.jpg)

*Figure 5. Nour's `/chat`: the header reads Nour's mark plus «وصل». `img/f6-nour-chat-wasl-under-nour-mark.jpg`.*

### 2.4 SShield, secure.sshield.workers.dev

| # | Finding | Label | Severity |
|---|---|---|---|
| H1 | **Copy is specific and checkable:** "lists rebuilt every six hours and signed with Ed25519. No address you visit is sent anywhere to be checked." plus counts read from a signed manifest, with the date. The best example of the proof rule in practice. | Verified | (positive) |
| H2 | **The primary button is gold** ("Read the code"). `WEBSITE_TONE.md` Layout: "Primary buttons are ink". Saqr Icons does the same; the company site and Wasl use ink. | Verified | Low |
| H3 | **The mark is a gold "S" shield; Sadim's mark is a violet "S".** Two S-shaped marks for two privacy products that ship together. In Sadim's own product picture the SShield badge sits gold on a black disc in the address bar (Figure 6), inside a browser whose rules ban Saqr gold. The exact hex was not sampled from the source art; the colour is visibly gold. | Verified (visual) | Medium |
| H4 | **The name "SShield"** reads as a typo, is spelled "SadimShield" in Sadim's code (`components/sadimshield/`) and "SShield-Extended" in its repository, and sits close to the browser feature "Brave Shields" that the same audience knows. | Verified (spellings); Opinion (risk) | Medium |
| H5 | axe: two `nav` landmarks without distinct names. | Verified | Low |
| H6 | 404 is bilingual and calm; the English button "Go to the SShield page" carries a left arrow, which in a left-to-right page reads as "back". | Verified | Low |

### 2.5 Sadim, sadimbrowser.sqr.workers.dev

| # | Finding | Label | Severity |
|---|---|---|---|
| D1 | **The site breaks its own repository's rule:** SadimBrowser-internal `AGENTS.md` §3 (`site/` row) says "no Saqr colour, pills, gradients or shadows". The live page has a pill badge ("Beta for Windows and Linux"), pill buttons (Download, theme, language) and a shadowed product frame. `IDENTITY.md` bans "pills and badges" for the chrome too. | Verified | Low |
| D2 | **Names the languages** twice in the hero area and once as a section title (C5). | Verified | Low |
| D3 | **The root URL serves a bare bilingual stub with `class="not-found"`** and `noindex`, then a script routes to `/en/` or `/ar/`. Without JavaScript the home is two links. | Verified | Low |
| D4 | **Version, date and platform beside the download** ("Beta, version 153.9.0.1b1 · 13 December 2026 · Linux, 64-bit") and a caption under the pictures ("Pictures from a test build of Sadim on Linux, December 2026"). Exactly what a beta page should do. | Verified | (positive) |
| D5 | **Arabic uses Western digits** («13 ديسمبر 2026»), Wasl uses Arabic-Indic («١٣ ديسمبر»), the company site mixes both (S11). | Verified | Medium (ecosystem) |
| D6 | Arabic labels are wrapped in directional isolates (`⁨SShield⁩`, `⁦153.9.0.1b1⁩`), so Latin names do not jump in right-to-left lines. Careful work. | Verified | (positive) |

![Sadim hero with the gold SShield badge in the address bar](../img/f7-sadim-pill-badge-gold-sshield.jpg)

*Figure 6. Sadim's page: pill badge and pill buttons (D1); inset, enlarged from the same capture, the gold SShield badge in Sadim's address bar (H3). `img/f7-sadim-pill-badge-gold-sshield.jpg`.*

### 2.6 Saqr Icons, icons.sqr.workers.dev

| # | Finding | Label | Severity |
|---|---|---|---|
| I1 | **The 404 is unstyled browser default**: Times New Roman, blue link, no frame (Figure 7). It is the only surface with no designed error page. | Verified | Medium |
| I2 | **Arabic has no address.** A visitor with an Arabic browser gets English; the «العربية» toggle switches the page in place (lang, dir and «٢٬٠٥٥ أيقونة» correct) but the URL stays `/`, so the Arabic page cannot be linked, shared or indexed. Every other surface has `/ar/` or `?hl=ar`. | Verified | Medium |
| I3 | **Uppercase gold eyebrows** ("SAQR ICONS", "GET STARTED", "CATALOGUE"). `WEBSITE_TONE.md`: "Labels are sentence case, not uppercase"; Wasl's `UI_PRINCIPLES` audits removed "uppercase eyebrows". | Verified | Low |
| I4 | **Dark hero with square buttons and a large gold falcon**, the only dark-first surface; the falcon is the company mark, so the tool looks like the company home. | Verified; Opinion on effect | Low |
| I5 | The page is a client-rendered app: the HTML body is an empty `<div id="app">`. A catalogue of 2,055 named icons is invisible to search engines and to readers without JavaScript. | Verified | Low |
| I6 | axe: three code blocks that scroll sideways cannot be reached by keyboard. | Verified | Low |

![Six 404 pages](../img/f2-six-404-pages.jpg)

*Figure 7. One mistyped address on each surface: six different answers, one of them an HTTP 200 redirect (Wasl) and one unstyled (Icons). `img/f2-six-404-pages.jpg`.*

### 2.7 Arabic and right-to-left across the ecosystem

![Arabic at 390 x 844](../img/f8-mobile-arabic-390.jpg)

*Figure 8. Arabic, 390 x 844, light. Icons stays English at load. `img/f8-mobile-arabic-390.jpg`.*

| Item | Company | Wasl | Nour | SShield | Sadim | Icons |
|---|---|---|---|---|---|---|
| Arabic face | Cairo | IBM Plex Sans Arabic | IBM Plex Sans Arabic | IBM Plex Sans Arabic | IBM Plex Sans Arabic | Inter fallback (no Arabic face loaded at first paint) |
| Latin face | Inter + Space Grotesk | Sora | Sora | Inter | Sora | Inter + Space Grotesk |
| Digits in Arabic | mixed | Arabic-Indic | Western | Western | Western | Arabic-Indic |
| Arabic address | `/ar/` | `?lang=ar` | `?hl=ar` (default) | `/ar/` | `/ar/` | none |
| Layout mirrors | yes | yes | yes | yes | yes | yes, after toggle |

All Verified from computed styles and captures. Arabic copy reads as written, not translated, on every surface checked (Opinion of a reader of both languages; a native editor's pass is still `[CONFIRM]` in several repositories). The weak points are system-level: two Arabic faces, three digit behaviours and five ways to ask for Arabic.

---

## 3. Consistency across the ecosystem (Verified unless marked)

| Dimension | Company | Wasl | Nour | SShield | Sadim | Icons | Distinct values |
|---|---|---|---|---|---|---|---|
| Primary button | ink, 6 px radius | ink pill | black, 8 to 12 px | gold, 6 px | steel `#3a5a7a` pill | gold, square | 4 colours, 4 radii |
| Mark | gold falcon + raster wordmark | "Wasl." wordmark, gold square, eye character | monochrome N-shape | gold S shield | violet S | gold falcon (company mark) | 5 marks, 2 S-shapes |
| Hero ground | white, gold line field | white | photo in rounded card | white | white | ink | 3 |
| Eyebrow style | gold rule + sentence case | none | none | gold rule + sentence case | pill badge | uppercase gold | 4 |
| "More from" footer | product columns | "Saqr Tech, Nour, SShield" | "Saqr Tech · Wasl · SShield" | 4 links | none seen | "Saqr Tech" in nav | 3 different sets |
| 404 | designed, HTTP 404 | redirect, HTTP 200 | designed, HTTP 404 | designed, HTTP 404 | minimal, HTTP 404 | browser default, HTTP 404 | 6 patterns |
| Host | `sqr.workers.dev` | `sqr.workers.dev` | `nourengine.workers.dev` | `sshield.workers.dev` | `sqr.workers.dev` | `sqr.workers.dev` | 3 accounts, 0 owned domains |

**Shared and working:** Saqr Icons outline icons everywhere (24 grid, 1.75 stroke) give the family one recognisable hand; plain-text "More from Saqr Tech" links follow the owner's 2026-12-12 rule; status, version and date sit beside products on most surfaces. (Verified.)

**Assessment (Opinion):** a visitor moving from the company site to Wasl to Sadim would not guess the three come from one maker without reading the footer. That is acceptable for a house of brands with budgets per brand; it is the wrong outcome for an endorsed model whose stated purpose is that "the endorsement carries trust" (`GROWTH_PLAN.md` §9.1).

---

## 4. Brand architecture

### 4.1 The names a customer must learn

**On live public surfaces (Verified, 2026-12-13):**

| # | Name | Where a visitor meets it | Kind |
|---|---|---|---|
| 1 | Saqr Tech / صقر تك | everywhere | company |
| 2 | Wasl / وصل | company site, Nour, Sadim, own site | product |
| 3 | Nour / نور | company site, Wasl, Sadim, own site | product |
| 4 | SShield | company site, Sadim, own site | open-source tool |
| 5 | Saqr Icons / أيقونات صقر | company site, own site | open-source tool |
| 6 | Sadim / سديم | own site (unlinked from the company site) | product (beta) |
| 7 | CGS | company research pages | research programme |
| 8 | TinyWorkLM (also "TWLM") | company research pages | research programme |
| 9 | Sidra / سدرة | CGS page and the report title | planned model |

Plus feature names a visitor also reads: Wasl Plus, Planner, Fitra, "Ask Wasl", Sponsored/Spotlight.

**Inside the organisation (Verified from `AGENTS.md` files and brand docs):** Zaki (Zaki Alpha, Zaki-Chat, Zaki 500M; a mark exists in Sadim's `docs/design/Branding.svg` row 2), Actopoth / أكتوبوث (with an octopus mascot and 19 states), D-MoE, TWLM Playground, OrinOS, Formatix, Talon Interactions, SadimShield (code name), plus version labels v1 to v6.

**Total distinct product, programme and model names: about 17.** For comparison, Kagi carries seven product names but six of them are "Kagi" plus a common noun (Kagi Assistant, Kagi Mail, Kagi Translate, Kagi News, Kagi Summarize, Kagi Maps); only Orion Browser has its own name ([kagi.com](https://kagi.com/about), fetched 2026-12-13). Brave names its browser features the same way: "Brave Search", "Brave Shields", "Brave Talk", "Brave Leo AI Premium" ([brave.com/about](https://brave.com/about/)). Hugging Face uses one master name: "Hugging Face PRO", "HuggingChat" ([huggingface.co/brand](https://huggingface.co/brand)). (Verified.)

The cost of renaming is visible at Mistral: its own timeline lists "June 4, 2025: Mistral Code. (later Vibe)" and "February 6, 2025: Le Chat (new)", with the app now called Vibe ([mistral.ai/about](https://mistral.ai/about)). `GROWTH_PLAN.md` §9.1 already cites this and concludes "names should be settled before launch". (Verified.)

### 4.2 Which model is Saqr actually running

| Model | Definition | Saqr today |
|---|---|---|
| Monolithic (branded house) | One name and one look; products are descriptors | Saqr Icons only |
| Endorsed | Product names, one shared system, "by Saqr Tech" | Wasl (gold, signed "Wasl, by Saqr Tech") |
| House of brands | Each brand its own name, mark, colour and voice | Sadim (own colours enforced by test), Nour (own mark, monochrome), SShield (own mark), Actopoth (own mascot) |

The written decision is endorsed (`GROWTH_PLAN.md` §13 decision 12, 2026-12-09). Two days later Sadim's owner decision ("Saqr Tech's palette belongs to the company, and each product takes its colours from its own mark, so Sadim is not read as a Saqr Tech page", 2026-12-11) moved one product to house of brands. Nothing has reconciled the two. (Verified.)

### 4.3 Recommendation: a tight endorsed model ("Saqr system, three names")

**Recommendation (Opinion):** keep the endorsed model and make it real, with these rules:

1. **Three flagship names, no more until one of them has measured traction:** Wasl, Nour, Sadim. They pass `GROWTH_PLAN.md` §9.2 rule 2 (one Arabic-rooted word that reads in both scripts) and each has a live, usable product.
2. **Everything else is descriptive under Saqr or under a flagship.** "Saqr Icons" already works.
3. **One system, one accent per flagship.** Shared neutrals, type, spacing, radius, motion, icons and page patterns; each flagship owns one accent and its mark. Gold belongs to the company and Wasl. This keeps the owner's intent for Sadim (it should not read as the company page) without a second design system.
4. **The endorsement appears where trust is decided** (`GROWTH_PLAN.md` §9.1): sign-in, download, payment, the footer of every product, the About dialog.

**Why not monolithic (Opinion):** Wasl, Nour and Sadim already have users, links and Arabic meanings; "Saqr Search" loses «ابحث على نور». Every product failure would land on the company name, which `GROWTH_PLAN.md` §9.1 already weighed.
**Why not house of brands (Opinion):** each brand needs its own audience, channel and budget. The marketing plan (`brand/marketing/PLAN.md` §4 Q4, accepted) chose "one Saqr Tech account per platform, products as series". A house of brands contradicts that decision and a zero budget. An endorser that is unknown lends little (`PLAN.md` §1.14 citing THEORY §2.4), which argues for concentrating, not splitting.

### 4.4 Names to keep, rename or keep internal

| Name | Recommendation | Reason | Label |
|---|---|---|---|
| Saqr Tech | Keep | Company | Opinion |
| Wasl | Keep, flagship | Live, owns the gold | Opinion |
| Nour | Keep, flagship | Live | Opinion |
| Sadim | Keep, flagship; list it on the company site now | Public beta with a signed build | Opinion |
| Saqr Icons | Keep | Descriptive, already endorsed | Opinion |
| SShield | Rename descriptively, or fold into Sadim publicly ("Sadim's blocker") and publish the lists as "Saqr block lists" | Double-S reads as a typo, two S marks collide, close to "Brave Shields"; three spellings in use | Opinion |
| CGS | Keep on research pages only | Programme name, not a product | Opinion |
| TinyWorkLM | Keep as a research and model line; drop "TWLM" from public copy | One name per thing | Opinion |
| Sidra | Internal until a model exists; retitle the report "CGS: Architecture Overview" | `SAQR_TECH.md` §7 | Opinion |
| Fitra | Internal | `SAQR_TECH.md` §3 | Opinion |
| Zaki, D-MoE, OrinOS, Formatix, Talon Interactions | Internal; delete Formatix and OrinOS from `SAQR_TECH.md` §4's product table | No shipped artifact (`GROWTH_PLAN.md` §9.2 rule 1) | Opinion |
| Actopoth | Internal code name. If it ships, ship it as a Wasl mode (for example "Wasl tasks") unless it earns its own audience; keep the octopus as an in-product character, not a sixth brand | A sixth consumer brand for the same assistant audience; it already reuses Wasl's UI and harness | Opinion |
| TWLM Playground | Internal tool, or "TinyWorkLM Playground" if released | Descriptive | Opinion |
| Wasl Plus | Keep | §9.2 rule 5 | Opinion |

Result: **six public names** (Saqr Tech, Wasl, Nour, Sadim, Saqr Icons, plus one research umbrella, "Saqr Research", inside which CGS and TinyWorkLM are programme titles a general visitor does not need to learn).

---

## 5. Writing standard and tone guide for Saqr's maturity

### 5.1 The problem with "presence" today (Opinion)

`SAQR_TECH.md` §6 sets a "presence" voice: "sure of itself ... The product is the argument." That is the voice of a company whose products already argue for it. Saqr has one beta assistant, one search engine whose English is not yet indexed, one beta browser and one report with no results. At this stage, confidence is earned by **precision about status and limits**, which Saqr's best pages already do (SShield, Wasl's landing, Sadim's download line). Presence copy is where the overstatements appear: "See further.", "Hardware is designed to be repaired", "We publish ... failures included".

GOV.UK states the reason for plain language even with expert readers: "Plain English is mandatory for all of GOV.UK ... the more educated the person and the more specialist their knowledge, the greater their preference for plain English" ([GOV.UK, Use clear language](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/), fetched 2026-12-13). Microsoft: "Get to the point fast. Start with the key takeaway." ([Microsoft Writing Style Guide](https://learn.microsoft.com/en-us/style-guide/brand-voice-above-all-simple-human)). Anthropic's company page states governance with names: "Our Board of Directors is elected by stockholders and our Long-Term Benefit Trust", followed by the list of directors ([anthropic.com/company](https://www.anthropic.com/company)). Mistral's about page is a dated list ("June 5, 2023: First employee. June 13, 2023: Seed round.") ([mistral.ai/about](https://mistral.ai/about)). Brave's about page gives counts with units ("120+ million monthly-active users (MAU) worldwide") and a dated timeline ([brave.com/about](https://brave.com/about/)). Not every comparator is a model: Brave's same page uses "world-class engineering" and "the world's first digital advertising platform", and Hugging Face's brand bio says "at the heart of the AI revolution" ([huggingface.co/brand](https://huggingface.co/brand)). Saqr's banned-word list is stricter than both, which is right. (Quotes Verified; the lesson is Opinion. Nothing here recommends copying any of these brands.)

### 5.2 The standard: "status before story"

Ten rules. They replace nothing in the proof rule; they make it operational.

1. **Status first.** Every product mention carries its state the first time it appears: Beta, Live, Planned, Research. A page about something planned says "planned" in its first sentence.
2. **Present tense only for what runs today.** Plans use "will", "is planned", or a date. ("Fitra is planned as an ethical prior" not "Fitra, an ethical prior trained into the model".)
3. **One claim, one proof, one click.** A claim links to the artifact (a page, a manifest, a report, a release). If there is nothing to link, cut the claim.
4. **Numbers with their date and source.** "168,026 rules, from the signed manifest of 13 December 2026." Reconcile every number with its repository before it is published (N7).
5. **State the limit beside the benefit.** "Searches Arabic Wikipedia and 36 news feeds. English results are limited." This is option 5 of the accepted marketing plan ("limits stated as plain facts").
6. **No slogans on institutional pages.** A product may have a line; the company home leads with what exists (Wasl, Nour, Sadim, research) in one sentence each. Resolve C1 one way.
7. **Name the maker and how to reach it properly.** A company address on an owned domain, a postal city on legal pages, a named founder on About (`GROWTH_PLAN.md` decision 15 already allows it).
8. **One definition everywhere.** The `SAQR_TECH.md` §1 short form, copied verbatim into `SAQR_AGENT_INSTRUCTIONS.md` (C9) and every footer.
9. **Write each language from the idea; set numbers and names by one rule.** One digit system per locale across all products (section 6.4); Latin product names in Arabic wrapped in isolates, as Sadim does.
10. **Interface text stays plain.** Wasl's `docs/VOICE.md` already is the standard for errors and states; adopt it for every product rather than writing a voice per product.

### 5.3 Tone by surface

| Surface | Tone | English example (from or for the live sites) | Arabic example |
|---|---|---|---|
| Company home | Factual, short | "Saqr Tech builds Wasl, an AI assistant in open beta, and Nour, a search engine." | «صقر تك تبني وصل، مساعدًا ذكيًا في نسخة تجريبية مفتوحة، ونور، محرّك بحث.» |
| Product landing | Concrete, verb first, limits stated | Wasl's current hero and privacy block (keep) | Wasl's current Arabic (keep) |
| Download page | Version, date, platform, what is missing | Sadim's current line (keep) | Sadim's current line (keep) |
| Research | Plain, labelled verified / planned | "CGS asks whether ... No model has been trained yet." | «يطرح CGS سؤالًا ... ولم يُدرَّب أي نموذج بعد.» |
| Principles | Commitments that can be checked today | "A product collects what it needs and says what it collects." (keep); drop hardware until hardware exists | |
| Errors and empty states | Wasl `VOICE.md` | Nour's "Nour's index does not cover this search." (keep) | «فهرس نور لا يغطي هذا البحث.» |
| Legal | Exact, dated | Name the entity only once it exists | |
| Social and news | Dated release notes | "12 December 2026. Nour is open: Wikipedia and 36 news feeds, no account." | |

### 5.4 Before and after, from live copy

| Live copy | Problem | Rewrite (EN) | Label |
|---|---|---|---|
| "See further." (home hero and title) | Tagline; says nothing a visitor can use | "Wasl, Nour and Sadim. Research on how models keep learning." | Opinion |
| "Built to last. Hardware is designed to be repaired ..." | No hardware | Remove until a hardware product ships | Verified problem |
| "We publish our methods and what we learn, failures included." | One report, no results | "We publish our research as reports. The first, an architecture overview, is out; results follow when runs finish." | Verified problem |
| "Fitra, an ethical prior trained into the model itself" | Nothing trained | "a planned ethical prior, to be trained into the model" | Verified problem |
| "A search engine for Wikipedia and the news." | English gap unstated | "A search engine for Arabic Wikipedia and 36 news feeds." | Verified problem |
| "It runs on Windows and Linux, in Arabic and English." | Breaks C5 | "It runs on Windows and Linux. Tabs go on top or in a sidebar ..." | Verified problem |
| "© 2026 Saqr Tech for Software and Technology Development" | Unregistered entity | "© 2026 Saqr Tech" | Verified problem |

---

## 6. Design system consolidation

### 6.1 Shared tokens

**Recommendation (Opinion):** one package, `@saqr/tokens` (CSS custom properties plus a JSON export), vendored by pinned commit the way Saqr Icons already is (`scripts/sync-icons.mjs` exists in Wasl, Nour and Sadim; Verified). Contents:

| Layer | Shared by all | Per product |
|---|---|---|
| Neutrals | ink `#14171D`, slate `#535B68`, white, the derived surface ramp, with the contrast table already measured in the site's `AGENTS.md` §4.8 | none |
| Accent | none | `--accent`, `--accent-text`, `--on-accent`, `--focus`: gold for Saqr Tech and Wasl, Nour's monochrome plus one accent, Sadim's violet and steel (values and contrasts already in Sadim `IDENTITY.md` §6) |
| Space | 4 px grid | density only |
| Radius | one scale: 4, 8, 12, 16, 24, full | each product picks its control radius from the scale (Wasl rounded, Sadim follows Firefox) |
| Motion | the Sadim rules (open and close 150 to 250 ms, colour 100 ms, instant under reduced motion) | none |
| Buttons | primary is ink (or white on dark); accent is never the primary fill on marketing pages | none |
| Page patterns | 404, empty state, error notice, "More from Saqr Tech" footer, beta notice | copy |

This resolves C3 and C4 without asking Sadim to wear gold: Sadim keeps its accent; it shares everything else. (Opinion.)

### 6.2 One type stack in both scripts

**Recommendation (Opinion):** `"Sora", "IBM Plex Sans Arabic", system-ui, sans-serif` everywhere, with Plex Arabic's `size-adjust: 130%` and the overrides Sadim measured (`IDENTITY.md` §7: Latin x-height 6.94 px and Arabic letter body 6.93 px at 13 px). Retire Inter, Space Grotesk and Cairo from the company site, SShield and Saqr Icons; keep JetBrains Mono for code. Reasons: three of six surfaces already use this stack; it is the only pairing in the ecosystem with a measured Arabic to Latin size match; it removes two families from the company site's font payload. Apple's guidance supports balancing scripts deliberately: "Arabic or Hebrew text can appear too small when next to uppercased Latin text ... increase the RTL font size by about 2 points" ([Apple HIG, Right to left](https://developer.apple.com/design/human-interface-guidelines/right-to-left)). (Quote Verified; choice Opinion.)

### 6.3 One icon set

Already true for interface icons: Saqr Icons on every surface checked (Verified). Two gaps: SShield's site was not confirmed to load from the set, and no product mark follows a shared construction (two S marks, H3). Recommend one mark brief for all products (grid, stroke, corner and the one-accent rule) before any new mark is drawn, Actopoth's included. (Opinion.)

### 6.4 Digits, language switching and addresses

- **Digits (Verified problem; choice Opinion):** pick one rule for the ecosystem. Apple notes that "Arabic text might use either Western or Eastern Arabic numerals. The use ... varies among countries and regions" ([Apple HIG](https://developer.apple.com/design/human-interface-guidelines/right-to-left)). With a MENA-wide audience (decision 22) that includes the Maghreb, the defensible default is Western digits in Arabic interfaces with an Arabic-Indic setting, which is what Sadim already decided (`.agents/memory/international-defaults.md`). Wasl's `ar-EG` default and the company site's mixed pages then change. If the owner prefers Arabic-Indic, apply it everywhere instead; the defect is the mixture, not either choice.
- **Language addresses:** `/en/` and `/ar/` on every site; `?hl=` and `?lang=` redirect to them. Icons gains an `/ar/` route.
- **Language toggle:** same label and icon everywhere (most already use the translate icon and the other language's name).

### 6.5 Hosting identity

Four products on three `workers.dev` accounts and a Gmail contact are not a design problem but read as one. One owned domain with product subdomains, and role addresses on it, is the cheapest credibility fix available. Cost was not checked here (UNVERIFIED); the zero-budget rule in `GROWTH_PLAN.md` §10.3 would need an exception. (Opinion.)

---

## 7. Top 10 fixes, ranked

Ranked by credibility gained per hour of work. Effort is the auditor's estimate.

| Rank | Fix | Findings | Severity | Effort | Label |
|---|---|---|---|---|---|
| 1 | **Remove unsupported claims:** the hardware principle, "failures included", Fitra in the present tense, "Sidra" in the report title; add "English results are limited" to Nour's line | S3, S4, S5, S6, N1 | High | 1 hour, copy only | Verified problems |
| 2 | **Stop using the legal-form name** in footers, the MIT licence holder and Wasl's draft terms until the company is registered; say "Saqr Tech" | S2 | High | 1 hour; Division D to confirm | Verified problem |
| 3 | **Replace `saqrcorp@gmail.com`** with a role address on an owned domain; plan the move off `workers.dev` | S1, 6.5 | High | owner decision plus a day | Verified problem; remedy Opinion |
| 4 | **Settle the portfolio in `SAQR_TECH.md` §4** (three flagships, descriptive tools, internal names), then copy §1 and §3 into `SAQR_AGENT_INSTRUCTIONS.md` so all ten repositories brief agents the same way | C3, C6, C7, C9, C10, section 4 | High | half a day of owner decisions | Opinion |
| 5 | **List Sadim on the company site** (products page, footer, "More from") now that it has a signed public beta | S8, C6 | Medium | 1 hour | Verified gap |
| 6 | **Ship `@saqr/tokens` and the single type stack**; first adopters the company site, SShield and Saqr Icons (the three off-stack surfaces) | section 3, 6.1, 6.2 | Medium | 3 to 5 days | Opinion |
| 7 | **One 404 and empty-state pattern**: HTTP 404 everywhere, Wasl stops redirecting unknown paths, Icons gets a designed page | W4, I1, Figure 7 | Medium | 1 day | Verified problems |
| 8 | **Make public pages work without JavaScript:** prerender Wasl `/welcome`, `/pricing`, `/status` and the Icons catalogue; cut their weight from about 720 KB toward Nour's 50 KB budget | W2, W3, I5 | Medium | 2 to 4 days | Verified problems |
| 9 | **One digit rule and one language-address rule**; remove language naming from Sadim's and Nour's copy (or change the rule in `SAQR_TECH.md` if the owner wants it named) | S11, D2, D5, I2, C5 | Medium | 1 to 2 days | Verified problems |
| 10 | **Small fixes:** "About Nour" button, sentence-case eyebrows on Icons, Sadim's pills and badge vs its own rule, SShield badge colour inside Sadim, Wasl welcome contrast (10 nodes), Icons keyboard access to code blocks, SShield nav landmark names, refresh the two product pictures (date, Phoenix) | S9, S10, I3, D1, H3, W5, I6, H5 | Low | 1 day | Verified problems |

Not ranked but worth an owner decision: whether Wasl's in-app accent choice (teal, blue) stays (W7); whether Nour should follow the browser language at `/` (N5); whether Actopoth ships as its own brand (4.4).

---

## 8. What was not verified

- Dark mode was not captured (the brief asked for light).
- Screen-reader output was not tested; axe-core is an automated subset.
- Lighthouse scores and Core Web Vitals were not measured; page weight is network bytes only.
- Sadim's browser chrome itself (as opposed to its website) was not run; Figure 6's badge is from the site's own product picture.
- The SShield badge's exact hex in Sadim was not sampled from source art.
- Signed-in Wasl screens, the Wasl desktop app and the "Ask Wasl" panel on the company site were not exercised.
- Domain and email costs, trademark collisions for any recommended name, and the registration status of the company (Division D).
- The `[CONFIRM]` native-Arabic review notes in several repositories remain open; this audit read the Arabic but is not that review.

---

## 9. Files produced

| Path | Environment | Content |
|---|---|---|
| `/tmp/codesmith/audit-shots/*.png` | empty_sandbox | 97 captures: `{surface}-{d,m}.png` (viewport), `-d-full.png` (full page, no scroll), `-d-scrolled.png` (full page after scrolling), `-nojs` variants, `crop-sadim-badge.png` |
| `/tmp/codesmith/audit-shots/results.json` | empty_sandbox | per page and viewport: status, bytes, requests, final URL, `lang`, `dir`, title, H1, overflow, fonts, axe violations, console errors |
| `/tmp/codesmith/shoot.mjs`, `scrollshot.mjs` | empty_sandbox | the capture scripts |
| `brand/audit/2026-12/img/f1` to `f8` `*.jpg` | this repository | the eight figures above, JPEG, each under 130 KB |

### Comparator sources (fetched 2026-12-13)

- GOV.UK, Use clear language: https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/
- Microsoft Writing Style Guide, brand voice: https://learn.microsoft.com/en-us/style-guide/brand-voice-above-all-simple-human
- Apple Human Interface Guidelines, Right to left: https://developer.apple.com/design/human-interface-guidelines/right-to-left
- Anthropic, Company: https://www.anthropic.com/company
- Mistral AI, About: https://mistral.ai/about
- Hugging Face, Brand assets: https://huggingface.co/brand
- Kagi, home and product list: https://kagi.com/about
- Brave, About: https://brave.com/about/
- Mozilla Manifesto: https://www.mozilla.org/en-US/about/manifesto/ (its goal "speak to people whether or not they have a technical background" is the right test for Saqr's principles page)
