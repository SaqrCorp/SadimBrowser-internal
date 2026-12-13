# 7. Brand and communications

Audit date: 13 December 2026. Labels and scales: [README](README.md#labels).

Every live surface was opened at 1280 x 800 and 390 x 844, in English and Arabic, with and without JavaScript, and
checked with axe-core. Method, raw numbers and the full finding lists are in [F](research/F-brand-ux.md).

## 7.1 Summary

| # | Finding | Label | Source |
| --- | --- | --- | --- |
| 1 | The products look and read better than the company does. Wasl's landing page, Nour's results page and SShield's page are careful and specific; the company layer around them (a Gmail contact, four `workers.dev` hosts, a legal-form name for an entity that is not registered, a principle about repairable hardware) is what a careful reader doubts first | Opinion on Verified items | [F §0](research/F-brand-ux.md#0-summary-for-the-owner) |
| 2 | The written architecture is endorsed brands with one visual system. The practice is a house of brands: four type stacks, two Arabic faces, four primary-button colours, five marks and six different 404 pages; Sadim bans the parent's colours by test | Verified | [F §3](research/F-brand-ux.md#3-consistency-across-the-ecosystem-verified-unless-marked) |
| 3 | A customer meets 9 product or programme names on the live sites; the organisation carries about 17. Six is the most a one-founder company can make memorable | Count Verified, ceiling Opinion | [F §4.1](research/F-brand-ux.md#41-the-names-a-customer-must-learn) |
| 4 | Recommendation: a tighter endorsed model. Three flagship names (Wasl, Nour, Sadim), everything else descriptive, one token set with one accent per flagship, one type stack in both scripts | Opinion | [F §4.3](research/F-brand-ux.md#43-recommendation-a-tight-endorsed-model-saqr-system-three-names) |

![The six live surfaces at 1280 x 800, English, light](img/f1-ecosystem-heroes-1280.jpg)

*Figure 1. Hero of each live surface, 13 December 2026.*

What works and should be kept: `lang` and `dir` are right on every page with an Arabic version; no page scrolls
sideways at 390 px; axe finds nothing on most pages; Nour works fully without JavaScript; Wasl's landing page and status
page, SShield's signed counts and Sadim's version line beside the download are the proof rule in practice; Arabic reads
as written, not translated. (Verified, [F §2](research/F-brand-ux.md#2-findings-per-surface))

## 7.2 Contradictions inside the brand system

Two binding documents that say opposite things let an agent ship either version and be right. From
[F §1.1](research/F-brand-ux.md#11-contradictions-inside-the-brand-system-verified). All Verified.

| # | Topic | One document | The other |
| --- | --- | --- | --- |
| C1 | Taglines | `SAQR_TECH.md` §1: no taglines | Live home hero and title: "See further." |
| C2 | Motion | Site `AGENTS.md` §4.4: no decorative motion | `WEBSITE_TONE.md`: headings rise word by word; the live site follows this |
| C3 | One visual system | `SAQR_TECH.md` §4, growth plan §9.2 | Sadim's `no-saqr-colours.md`, enforced by tests |
| C4 | Sadim colours | Sadim `SYSTEM.md`: "Colours stay Wasl's" | Sadim `IDENTITY.md` §6: gold and Saqr ink are gone |
| C5 | Naming languages | `SAQR_TECH.md` §1: public copy never names languages | Sadim's and Nour's pages name them |
| C6 | Products shown | `SAQR_TECH.md` §1 lists Sadim in public beta | The products page showed Wasl and Nour only |
| C7 | Domains | `SAQR_TECH.md` §4 lists Formatix as live and OrinOS | Neither exists on any surface |
| C8 | Plans on the site | `WEBSITE_TONE.md` rule 4: no plans or dates | Growth plan decision 17 publishes dates; Wasl shows a planned price |
| C9 | Short definition | `SAQR_TECH.md` §1 (2026-12-12) | `SAQR_AGENT_INSTRUCTIONS.md` §1.1: "research institution ... operating systems" |
| C10 | Principles | `SAQR_TECH.md` §3: five, with "Built to last" | `SAQR_AGENT_INSTRUCTIONS.md` §1.3: four |
| C11 | Voice | `SAQR_TECH.md` §6: "presence ... sure of itself" | Wasl `VOICE.md`: "never performs"; `WEBSITE_TONE.md`: "Say what exists today" |

C9 and C10 matter most: `SAQR_AGENT_INSTRUCTIONS.md` is copied into ten repositories, so every agent is briefed with
the older definition. (Opinion)

## 7.3 Findings that a reader checks first

From [F §2](research/F-brand-ux.md#2-findings-per-surface). High and Medium only; the full lists carry the Low items.

| # | Surface | Finding | Severity |
| --- | --- | --- | --- |
| S1 | Company | Contact is `saqrcorp@gmail.com` on every page and in Wasl's and SShield's footers | High |
| S2 | Company | Footer "© 2026 Saqr Tech for Software and Technology Development" for an entity that is not registered; see [05](05-legal-incorporation.md#51-position-today) | High |
| S3 | Company | Principle "Built to last: hardware is designed to be repaired"; no hardware exists | High |
| S4 | Company | "We publish ... failures included"; one report is public and it has no results | High |
| S5 | Company | Fitra described as "trained into the model itself"; nothing is trained | High |
| N1 | Nour | An English query in the English interface returns Arabic results only, while the company site says "A search engine for Wikipedia and the news" | High |
| S7 | Company | "What we do" mixes areas and a "Products" heading; the footer uses a third scheme | Medium |
| S8 | Company | Sadim missing from the products page, footer and "More from" | Medium |
| S11, D5 | Company, Sadim, Wasl | Three digit behaviours across the ecosystem, two on one Arabic page | Medium |
| W2, W3 | Wasl | `/welcome` is blank without JavaScript; public pages weigh about 720 KB in 58 requests | Medium |
| W6 | Wasl | "Planned price: EGP 199 a month" on a page whose terms are not published | Medium |
| N3 | Nour | Wasl appears under Nour's mark in `/chat`: the same assistant has three faces | Medium |
| H3, H4 | SShield | A gold S shield beside Sadim's violet S; "SShield" reads as a typo and has three spellings | Medium |
| I1, I2 | Saqr Icons | Unstyled browser 404; Arabic has no address that can be linked | Medium |

![Company products page](img/f4-saqr-products-en-full.jpg)

*Figure 2. Products page: two products, a button labelled only "Nour", Phoenix weather in the Nour picture, no Sadim.*

![Nour, English interface, query "python"](img/f5-nour-python-english-ui.jpg)

*Figure 3. Nour with the English interface: "Showing results in Arabic".*

![Nour chat: Wasl under Nour's mark](img/f6-nour-chat-wasl-under-nour-mark.jpg)

*Figure 4. Nour's `/chat`: Nour's mark beside «وصل».*

![Sadim hero with the gold SShield badge](img/f7-sadim-pill-badge-gold-sshield.jpg)

*Figure 5. Sadim's page: pill badge and buttons against its own rule; inset, the gold SShield badge in the address bar.*

## 7.4 Consistency across the ecosystem

From [F §3](research/F-brand-ux.md#3-consistency-across-the-ecosystem-verified-unless-marked) and
[F §2.7](research/F-brand-ux.md#27-arabic-and-right-to-left-across-the-ecosystem). All Verified.

| Dimension | Company | Wasl | Nour | SShield | Sadim | Icons | Distinct |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Primary button | ink, 6 px | ink pill | black, 8 to 12 px | gold, 6 px | steel pill | gold, square | 4 colours, 4 radii |
| Mark | gold falcon | wordmark and character | monochrome N | gold S shield | violet S | gold falcon | 5 marks |
| 404 | designed, 404 | redirect, 200 | designed, 404 | designed, 404 | minimal, 404 | browser default | 6 patterns |
| Arabic face | Cairo | Plex Arabic | Plex Arabic | Plex Arabic | Plex Arabic | none at first paint | 2 |
| Digits in Arabic | mixed | Arabic-Indic | Western | Western | Western | Arabic-Indic | 3 |
| Arabic address | `/ar/` | `?lang=ar` | `?hl=ar` | `/ar/` | `/ar/` | none | 5 ways |
| Host | `sqr` | `sqr` | `nourengine` | `sshield` | `sqr` | `sqr` | 3 accounts, 0 owned domains |

Saqr Icons on every surface gives the family one recognisable hand. Beyond that, a visitor moving from the company
site to Wasl to Sadim would not guess one maker without reading the footer. (Opinion)

![Six 404 pages](img/f2-six-404-pages.jpg)

*Figure 6. One mistyped address on each surface: six answers, one an HTTP 200 redirect (Wasl), one unstyled (Icons).*

![Arabic at 390 x 844](img/f8-mobile-arabic-390.jpg)

*Figure 7. Arabic at 390 x 844. Icons stays English at load.*

## 7.5 Brand architecture

The growth plan's decision 12 (2026-12-09) chose an endorsed model. Two days later Sadim's owner decision moved one
product to its own colours. Nothing reconciled the two. (Verified,
[F §4.2](research/F-brand-ux.md#42-which-model-is-saqr-actually-running))

**Recommendation** (Opinion, [F §4.3](research/F-brand-ux.md#43-recommendation-a-tight-endorsed-model-saqr-system-three-names)):

1. Three flagship names, no more until one has measured traction: Wasl, Nour, Sadim.
2. Everything else descriptive under Saqr or a flagship ("Saqr Icons" already works).
3. One system, one accent per flagship. Gold belongs to the company and Wasl; Sadim keeps violet and steel and shares
   everything else.
4. The endorsement appears where trust is decided: sign-in, download, payment, every product footer, the About dialog.

A house of brands needs an audience, channel and budget per brand, which contradicts the accepted marketing plan (one
Saqr Tech account per platform) and a zero budget. Monolithic naming would lose the Arabic meanings the three names
already carry. (Opinion)

**Names** ([F §4.4](research/F-brand-ux.md#44-names-to-keep-rename-or-keep-internal), Opinion):

| Name | Recommendation |
| --- | --- |
| Saqr Tech, Wasl, Nour, Sadim, Saqr Icons, Wasl Plus | Keep |
| SShield | Rename descriptively, or fold into Sadim publicly ("Sadim's blocker") and publish the lists as "Saqr block lists" |
| CGS, TinyWorkLM | Research pages only, under one "Saqr Research" umbrella; drop "TWLM" from public copy |
| Sidra, Fitra | Internal; retitle the report "CGS: Architecture Overview" |
| Zaki, D-MoE, OrinOS, Formatix, Talon Interactions | Internal; delete Formatix and OrinOS from `SAQR_TECH.md` §4 |
| Actopoth | Internal code name; if it ships, as a Wasl mode, with the octopus as an in-product character |
| TWLM Playground | Internal tool, or "TinyWorkLM Playground" if released |

Result: six public names. Settle them before launch; renaming later costs links and recognition.

## 7.6 Writing standard: status before story

The "presence" voice in `SAQR_TECH.md` §6 suits a company whose products already argue for it. At this stage
confidence comes from precision about status and limits, which the best pages already show. From
[F §5.2](research/F-brand-ux.md#52-the-standard-status-before-story) (Opinion):

1. Status first: Beta, Live, Planned or Research on first mention.
2. Present tense only for what runs today.
3. One claim, one proof, one click; if nothing can be linked, cut the claim.
4. Numbers with their date and source, reconciled with the repository (Nour's "37 outlets" against 36 feeds).
5. State the limit beside the benefit.
6. No slogans on institutional pages; resolve C1.
7. Name the maker properly: an owned-domain address, a city on legal pages, the named founder on About (growth plan
   decision 15 allows it).
8. One definition everywhere, copied into `SAQR_AGENT_INSTRUCTIONS.md`.
9. Write each language from the idea; one digit rule and isolates around Latin names.
10. Interface text follows Wasl's `VOICE.md` for every product.

**Before and after** ([F §5.4](research/F-brand-ux.md#54-before-and-after-from-live-copy)):

| Live copy | Rewrite |
| --- | --- |
| "See further." | "Wasl, Nour and Sadim. Research on how models keep learning." |
| "Built to last. Hardware is designed to be repaired ..." | Remove until a hardware product ships |
| "We publish our methods and what we learn, failures included." | "We publish our research as reports. The first, an architecture overview, is out; results follow when runs finish." |
| "Fitra, an ethical prior trained into the model itself" | "a planned ethical prior, to be trained into the model" |
| "A search engine for Wikipedia and the news." | "A search engine for Arabic Wikipedia and 36 news feeds." |
| "© 2026 Saqr Tech for Software and Technology Development" | "© 2026 Saqr Tech" |

## 7.7 Design system

From [F §6](research/F-brand-ux.md#6-design-system-consolidation). Opinion.

| Item | Recommendation |
| --- | --- |
| Tokens | One `@saqr/tokens` package vendored by pinned commit, as Saqr Icons already is: shared neutrals, 4 px grid, one radius scale (4, 8, 12, 16, 24, full), Sadim's motion rules, ink primary buttons, shared 404 and empty-state patterns; per-product accent only |
| Type | `"Sora", "IBM Plex Sans Arabic", system-ui, sans-serif` everywhere, with Plex Arabic at `size-adjust: 130%` as Sadim measured; retire Inter, Space Grotesk and Cairo; keep JetBrains Mono for code |
| Marks | One mark brief (grid, stroke, corners, one accent) before any new mark is drawn |
| Digits | Western digits in Arabic interfaces with an Arabic-Indic setting, as Sadim decided; or Arabic-Indic everywhere. The defect is the mixture |
| Addresses | `/en/` and `/ar/` on every site; `?hl=` and `?lang=` redirect to them |
| Hosting | One owned domain with product subdomains and role addresses; cost not checked, and it needs an exception to the zero-budget rule |

## 7.8 Top 10 fixes

Ranked by credibility gained per hour. From [F §7](research/F-brand-ux.md#7-top-10-fixes-ranked).

| Rank | Fix | Severity | Effort (Estimate) |
| --- | --- | --- | --- |
| 1 | Remove unsupported claims: the hardware principle, "failures included", Fitra in the present tense, Sidra in the report title; add "English results are limited" to Nour's line | High | 1 hour |
| 2 | Stop using the legal-form name in footers, the MIT holder line and Wasl's draft terms until registration | High | 1 hour |
| 3 | Replace `saqrcorp@gmail.com` with a role address on an owned domain; plan the move off `workers.dev` | High | Owner decision plus a day |
| 4 | Settle the portfolio in `SAQR_TECH.md` §4, then copy §1 and §3 into `SAQR_AGENT_INSTRUCTIONS.md` | High | Half a day of decisions |
| 5 | List Sadim on the company site if it stays in public beta (see [10](10-founder-decision-brief.md)) | Medium | 1 hour |
| 6 | Ship `@saqr/tokens` and the single type stack; first on the company site, SShield and Saqr Icons | Medium | 3 to 5 days |
| 7 | One 404 pattern: HTTP 404 everywhere, Wasl stops redirecting unknown paths, Icons gets a designed page | Medium | 1 day |
| 8 | Public pages without JavaScript: prerender Wasl `/welcome`, `/pricing`, `/status` and the Icons catalogue | Medium | 2 to 4 days |
| 9 | One digit rule and one language-address rule; resolve C5 one way | Medium | 1 to 2 days |
| 10 | Small fixes: "About Nour" button, sentence-case eyebrows on Icons, Sadim's pills, the SShield badge colour, Wasl welcome contrast, Icons keyboard access, SShield landmark names, fresh product pictures | Low | 1 day |

Not verified: dark mode, screen-reader output, Lighthouse scores, Sadim's browser chrome itself, signed-in Wasl
screens, domain costs. ([F §8](research/F-brand-ux.md))
