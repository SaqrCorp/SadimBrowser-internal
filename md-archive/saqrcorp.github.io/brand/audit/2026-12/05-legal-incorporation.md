# 5. Legal and incorporation

Audit date: 13 December 2026. Labels and scales: [README](README.md#labels).

This is a research reading, not legal advice. Items marked **[LAWYER]** or **[ACCOUNTANT]** need a qualified Egyptian
professional before anyone acts on them. Laws are cited with their status as found; the full reasoning is in
[D-legal](research/D-legal.md).

## 5.1 Position today

Saqr Tech is not a legal person. Every live product (Wasl, Nour, the Sadim beta, SShield's hosted lists, Saqr Icons,
the website) is operated, in law, by the founder as an individual. The public texts still present "Saqr Tech for
Software and Technology Development, a company based in Cairo" as the contracting party (Wasl Terms, website footer
and JSON-LD, `LICENSE` and `NOTICE` files). (Verified, [D §1](research/D-legal.md#1-summary))

The five exposures that matter most:

| # | Exposure | Why | Label |
| --- | --- | --- | --- |
| 1 | **No data protection licence** | Law 151 of 2020 is fully in force with Decree 816 of 2025; the grace period ended on 31 October 2026 and the regulator's portal is open. Wasl, Nour and four waitlists process personal data abroad with no licence, transfer permit or registered DPO. It cannot be cured properly until an entity exists | Reported law, Verified facts **[LAWYER]** |
| 2 | **Payments before the company exists** | Paymob checkout is built. Selling now makes the founder personally the seller, with tax duties on his own file, under Terms that name a company that does not exist | Opinion **[LAWYER] [ACCOUNTANT]** |
| 3 | **IP sits with the founder, and some may not be protected** | Under Law 82 of 2002 the author is the person who creates the work and a transfer of all future works is void (Art. 153). Much code is written by AI agents; US authorities refuse protection without human authorship and Egypt has no rule yet | Reported **[LAWYER]** |
| 4 | **Names** | Al Saqr Technologies LLC (UAE) holds `saqrtech.com`; "Wasl" is crowded, including an AI customer-service company at `withwasl.com`; "Nour" is generic. Nothing is registered | Verified web search, not a register search |
| 5 | **Licence and terms gaps** | SShield's free-tier conditions on GPL and CC BY-SA lists; Sadim's wireproxy and tor notices; Kaggle and Colab serving; the Kaggle-trained Zaki alpha; Nour's news feeds | Verified |

## 5.2 Checklist before registration and launch

Ranked by likelihood times impact over 12 months. From [D §2](research/D-legal.md#2-pre-registration-checklist-ranked-by-risk).

| # | Action | Who | Before |
| --- | --- | --- | --- |
| 1 | Keep Wasl payments off until the company, its tax card and a Paymob merchant account in its name exist | Founder, lawyer, accountant | Any payment |
| 2 | Replace the company wording with "Saqr Tech, operated by [founder's full name], Cairo, Egypt" in the Wasl Terms and Privacy Policy, website legal pages, footer, JSON-LD `legalName`, `LICENSE` and `NOTICE` files | Founder | Now |
| 3 | Reserve the trade name (non-confusion certificate) and check it against Al Saqr Technologies, Sakhr and other Saqr names | Lawyer | Incorporation |
| 4 | Incorporate on GAFI's portal; confirm the founder is 21 or older | Founder, lawyer | Payments, data licence, programmes |
| 5 | Data protection controller licence, cross-border transfer permit, DPO | Lawyer | As soon as the entity exists |
| 6 | Written, right-by-right IP assignment from the founder to the company with a schedule of repositories and commit hashes (Art. 149) | Lawyer, founder | Fundraising, open weights, any licence grant |
| 7 | File trademarks in the company's name, classes 9 and 42 | Lawyer | Marketing push |
| 8 | Move transactional email off the personal Gmail account to a domain with a processing agreement | Founder | Payments, marketing |
| 9 | Stop serving public models from Kaggle and free Colab (done in Wasl since 2026-12-09; keep it so) | Founder | Now |
| 10 | Decide whether Nour needs a media website licence (Law 180 of 2018) | Lawyer | Nour marketing, sponsored results |
| 11 | Rewrite SShield's `COMMERCIAL.md` so no condition restricts redistribution of GPL and CC BY-SA lists | Founder | Selling a Business tier |
| 12 | Ship wireproxy's Go module licences and settle tor's GPL source offer in Sadim | Founder | Next public Sadim build |
| 13 | Ask MBZUAI for written permission for ArabicMMLU and MadinahQA, or stop using them | Founder, lawyer | Next evaluation run |
| 14 | Written opinion on whether a chat service has a 180-day log duty under Law 175 of 2018 | Lawyer | Payments |
| 15 | Startup Charter classification after incorporation (reported IP fee exemption) | Founder | Trademark filings |
| 16 | Founder service agreement with the company | Lawyer | First co-founder or investor |
| 17 | Move GitHub, Hugging Face, Cloudflare, Google Cloud and domains under company-owned logins | Founder | After incorporation |
| 18 | VAT registration at EGP 500,000 of sales in 12 months; e-invoice and e-receipt duties | Accountant | First revenue |
| 19 | Elect the simplified small-enterprise tax regime under Law 6 of 2025, if eligible | Accountant | First tax return |
| 20 | Region policy for Sadim's VPN handler and Tor window (lawful-use terms, no Gulf marketing) | Founder, foreign counsel | Marketing Sadim in the Gulf |

## 5.3 Entity

From [D §3](research/D-legal.md#3-entity-recommendation-and-trade-offs).

| Form | Owners | Minimum capital | Fit |
| --- | --- | --- | --- |
| Sole proprietorship | The founder | None stated | Unlimited personal liability; IP and contracts stay personal. Not recommended |
| **One Person Company** | One person | EGP 1,000, fully paid | **Recommended now by the research.** Limited liability; can hold licences, IP, a tax card and a Paymob account |
| LLC | 2 to 50 partners | No statutory minimum in current practice **[LAWYER]** | When a co-founder joins; quota transfers are restricted, awkward for option pools |
| Joint stock company | At least 3 (2 in some forms) | EGP 250,000 issued, 10% paid | When raising equity locally: share classes, a board, ESOP mechanics |
| Foreign holding (Delaware, ADGM) | Investors and founders | Varies | Only when an institutional investor asks |

**Conflict to decide.** The growth plan (decision 4) chose an OPC in January 2027; `BUSINESS_FEASIBILITY_2026-12.md`
(2026-12-11, the owner's later instruction) removes every one-person form and requires an LLC with at least two
partners ([C §2](research/C-economics.md#2-the-companys-economic-assumptions-checked), A13). The legal research
favours the OPC now and conversion when a second owner joins. Waiting for a partner delays every item in 5.2 that needs
an entity, the data licence first. Decision in [10](10-founder-decision-brief.md).

Trade-offs of an OPC: an auditor is required for the annual accounts; corporate tax at 22.5% unless Law 6 of 2025
applies; an OPC cannot have employee shareholders, so an ESOP needs a change of form first
([AE §5.6](research/AE-strategy-benchmarks.md#56-hiring-and-compensation-in-egypt)).

**Founder capacity.** Majority in Egypt is 21 (Civil Code Art. 44). Under 21, the founder cannot incorporate or manage a
company alone without a guardian or court permission **[LAWYER]**. The audit does not know the founder's age and lists
it as a question.

**GAFI steps** ([D §3.5](research/D-legal.md#35-gafi-online-incorporation-steps-time-and-cost)): non-confusion
certificate; capital account and deposit; registered auditor; GAFI e-portal filing and e-signature; commercial
register, tax card, e-invoice and e-receipt, social insurance. GAFI states one business day to incorporate. Fees are
small; a lawyer's fee is the main cost **[LAWYER: quote]**.

**Vesting** ([D §3.6](research/D-legal.md#36-founder-agreements-and-vesting)): nothing to vest with one founder. When a
co-founder joins, put vesting in a shareholders' agreement, since filed articles are public and standard. Any
co-founder who contributed code before incorporation signs the same assignment as the founder.

## 5.4 Intellectual property plan

From [D §6](research/D-legal.md#6-who-owns-the-ip-today-and-the-ip-plan).

**Today.** Copyright belongs to the founder personally, to the extent the work has a human author. The `LICENSE` and
`NOTICE` holder lines name a company that does not exist; fix them to the founder's name now and to the company after
assignment. Accounts are personal contracts (`saqrcorp@gmail.com`, the `KarimSaqr` Hugging Face user, three Cloudflare
accounts, the GitHub organisation). No human contributor besides the founder was found; the founder must confirm that
every commit identity (`iiGreenFOXYT`, `KarimSaqr`, `KarimYossry`) is his.

**Plan.**

1. Incorporate.
2. One assignment deed listing each economic right, for the whole term, worldwide, every purpose, with a schedule of
   works (repositories with commit hashes, Hugging Face repositories, brand files, icons) and recorded consideration.
3. Future works through a founder service agreement plus a short confirmatory assignment each quarter or release, since
   Art. 153 voids a transfer of all future works **[LAWYER]**.
4. Trademarks in the company's name.
5. Accounts moved to company-owned logins.
6. Trade secrets: CGS and Sidra stay private; confidentiality clauses in every contract.
7. Open releases (MPL, MIT, CC BY, Apache weights) issued in the company's name after assignment.

## 5.5 Trademarks

From [D §7](research/D-legal.md#7-trademark-clearance-the-five-names). Web and store searches only; a trademark agent
must search the Egyptian, WIPO, UAE and Saudi registers before filing.

| Order | Name | Conflicts found | Strength | Advice |
| --- | --- | --- | --- | --- |
| 1 | Saqr Tech / صقر تك | Al Saqr Technologies LLC (UAE) holds `saqrtech.com`; Saqr Technology Solutions; a Saudi family office | Medium in Egypt, weak in the UAE | Word marks in both scripts plus the falcon mark, classes 9 and 42, Egypt first |
| 2 | Wasl / وصل | Dubai's wasl group, several apps, an AI customer-service company at `withwasl.com` | Weak | Composite with the character logo, ideally "Wasl by Saqr" |
| 3 | Sadim / سديم | Sadim Digital Solutions; a Sadeem startup studio | Medium | Word and mark, classes 9 and 42 |
| 4 | SShield | Many "Shield" security marks | Medium | Word and badge; see [07](07-brand-communications.md) on renaming or folding it |
| 5 | Nour / نور | Countless uses, including an Arabic e-library with AI search | Very weak | Logo plus word only in combination |

Use "TM", never ®, until registration. Get the Startup Charter certificate first if it waives filing fees.

## 5.6 Licence compliance

From [D §8](research/D-legal.md#8-licence-compliance-table-per-repository). High and Medium items only.

| Repository | Issue | Risk | Fix |
| --- | --- | --- | --- |
| Wasl | Public answers served from Kaggle and Colab notebooks | High (stopped 2026-12-09) | Keep it off for the public |
| Wasl | Llama and Gemma acceptable-use terms must flow down to users | Medium | Confirm Wasl's AUP includes them |
| Sadim | tor built with GPL; source offer needed | Medium | Ship Tor's licence files and a link to the exact source |
| Sadim | wireproxy's Go modules shipped without their licence and NOTICE texts | Medium | Add them to about:license |
| Sadim | Visual Studio and Windows SDK files in CI | Medium | Record the Visual Studio Community acceptance and the runtime redistribution basis |
| SShield and Sadim | `COMMERCIAL.md` adds conditions on GPL-3.0 and CC BY-SA 3.0 lists | Medium | Conditions apply to Saqr Tech's servers, never to copying the lists |
| Nour | News feeds: only some terms reviewed | Medium | Review the rest; headline and link only where terms are silent; add a takedown contact |
| Nour | Common Crawl index (planned) | Medium | Stays unpublished until a lawyer reads the terms |
| ZakiPipeline | Training data share-alike question for open weights | Medium | Data card per source before any release |
| ZakiPipeline | Alpha trained on Kaggle (personal, non-commercial terms) | Medium | Treat as research; do not release or sell without advice |
| ZakiPipeline, CGS, D-MoE | ArabicMMLU and MadinahQA (CC BY-NC 4.0) | Medium | Written permission from MBZUAI, or stop |
| saqrcorp.github.io | MIT `LICENSE` would cover brand files if the repository goes public | Medium at open-sourcing | Exclude names, logos and brand files; fix the holder line |

Also from [B3](research/B3-research-programs.md#0-summary-of-findings): TWLM's Arabic tool-calling data comes from a
GPT-4o-generated dataset, which conflicts with the no-distillation rule and with OpenAI's output terms for a model that
competes; resolve before any TWLM release. (Verified source, Opinion on effect)

## 5.7 Data protection gaps

From [D §10](research/D-legal.md#10-data-protection-compliance-gaps), against Law 151 of 2020 and Decree 816 of 2025.

| Severity | Gaps |
| --- | --- |
| High | P1 no controller licence; P2 no transfer permit and no separate transfer consent; P5 sensitive data likely in chats and memories, children's data in kids accounts (kids accounts should wait for the parent's acceptance) |
| Medium | P3 no DPO; P4 processors without written terms (Gmail, Kaggle, Colab); P6 bundled consent; P7 no record of processing per product; P8 breach procedure only for Wasl; P9 possible 180-day log duty; P10 no privacy notice on several product sites; P12 Saudi residents |
| Low | P11 no record of which Terms version an account accepted (add before payments); P13 EU users; P14 minimisation items already in Wasl's risk register |

Wasl's own risk register is good work; two facts in it are stale (the portal is now open and the grace period has
ended). Re-rank R1 and R2 as current exposure.

## 5.8 Third-party accounts

From [D §11](research/D-legal.md#11-third-party-account-terms).

| Account | Risk | Fix |
| --- | --- | --- |
| `saqrcorp@gmail.com` (contact, SMTP, Firebase, Colab) | One suspension stops sign-in codes and every waitlist; no processing agreement; 500 emails a day | A domain, a business mailbox or an email API with a processing agreement; Firebase under a company Cloud project |
| Colab | High if used for public serving | Training only; one account, never two |
| Kaggle | High for any company use | Stop all company use |
| Cloudflare (three accounts) | Low to Medium: the agreement forbids splitting to get around usage limits | Document each account's product purpose; state product separation, not quota, as the reason |
| Paymob | High if used before incorporation | Company merchant account only |

## 5.9 Questions for professionals

The full lists are in [D §12](research/D-legal.md#12-questions-for-an-egyptian-lawyer) (23 questions for a lawyer) and
[D §13](research/D-legal.md#13-questions-for-an-egyptian-accountant) (10 for an accountant). Bring those two sections
to the first meeting; the five that block everything else are: whether an individual can file for the data licence
before incorporation; the OPC procedure and the conversion path; the IP assignment wording under Arts. 149 and 153;
the media licence question for Nour; and the Law 175 log duty.
