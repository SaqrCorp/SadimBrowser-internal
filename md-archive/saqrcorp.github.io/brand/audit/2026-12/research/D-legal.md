# D. Legal, regulatory and intellectual property

Institutional audit of Saqr Tech, December 2026. Division D. Research only: no repository was changed except this file.

> **Not legal advice.** This report was written by an AI research agent, not a lawyer or accountant. It sorts what
> the primary texts and dated law-firm notes say from what is interpretation. Every line marked **[LAWYER]** needs an
> Egyptian lawyer; **[ACCOUNTANT]** needs an Egyptian accountant or tax adviser; **[FOREIGN COUNSEL]** needs counsel in
> the named country. Interpretation is labelled "Reading:"; it is never law. Statuses were checked on 13 December 2026
> unless a different date is given. Where a primary text could not be opened, the secondary source is named.

Status words used: **in force** (enacted and applies today), **enacted, not yet applicable**, **draft** (not law),
**soft law** (policy or guideline, not binding), **reported** (only a secondary source was read).

## Contents

1. Summary
2. Pre-registration checklist, ranked by risk
3. Entity recommendation and trade-offs
4. Egypt: the legal framework, topic by topic
5. International exposure
6. Who owns the IP today, and the IP plan
7. Trademark clearance: the five names
8. Licence compliance table, per repository
9. Repository audit: findings beyond licences
10. Data protection compliance gaps
11. Third-party account terms (Google, Kaggle, Colab, Cloudflare)
12. Questions for an Egyptian lawyer
13. Questions for an Egyptian accountant
14. Sources

## 1. Summary

Saqr Tech is not a legal person. Every product that is live (Wasl, Nour, the Sadim public beta, SShield's hosted
lists, Saqr Icons, the website) is operated, in law, by the founder as an individual. Yet the public texts present
"Saqr Tech for Software and Technology Development, a company based in Cairo" as the contracting party (Wasl Terms,
website footer and JSON-LD, the MIT `LICENSE`, SShield `NOTICE`), Wasl is built to take money through Paymob, and the
Personal Data Protection Law's grace period ended on 31 October 2026 with the regulator's licensing portal open.

The five findings that matter most:

1. **Data protection licence (Egypt).** Law 151 of 2020 is fully in force since its Executive Regulations (Decree 816
   of 2025, published 1 November 2025). The one-year grace period expired on 31 October 2026 and the PDPC portal opened
   in October 2026 (Baker McKenzie, October 2026). Wasl, Nour and the waitlists process personal data today, store it
   abroad, and have no licence, no transfer permit and no registered DPO. This is the highest legal exposure, and it
   cannot be cured properly until there is an entity to hold the licence. **[LAWYER]**
2. **Taking payments before the company exists.** Paymob checkout is built and the owner chose to launch with cards and
   wallets. Selling before incorporation makes the founder personally the seller, with income tax, possible VAT and
   e-receipt duties on his own tax file, while the Terms name a company that does not exist. Do not switch payments on
   before the One Person Company, tax card and Paymob merchant account are in the company's name. **[LAWYER] [ACCOUNTANT]**
3. **IP sits with the founder, and part of it may not be protected at all.** Under Law 82 of 2002 the author is "the
   person who creates the work" and any disposal of all future works is void (Article 153). Much of the code is
   written by AI agents; the US Copyright Office (January 2025) and the D.C. Circuit (Thaler, March 2025) refuse
   protection for material without human authorship, and Egypt has no rule yet. The company needs a written,
   right-by-right assignment from the founder (Article 149) and should lean on trade secrets, contracts and trademarks.
4. **Names.** "Saqr Tech" is used by a UAE company, Al Saqr Technologies LLC, which holds `saqrtech.com`. "Wasl" is
   crowded (Dubai's wasl real-estate group, bill-pay apps, an AI customer-service company at `withwasl.com`). "Nour" is
   generic. "Sadim" and "Sadeem" are used by other technology businesses. Nothing is registered. File the house mark and
   Wasl first, as composite marks with logos, after a professional search. **[LAWYER]**
5. **Licence and terms issues in the repositories** are mostly well handled, with specific gaps: SShield's free-tier
   conditions (badge, no resale) may be "further restrictions" on GPL-3.0 and CC BY-SA lists; Sadim ships wireproxy's
   Go dependencies without their licence texts and tor with a GPL source-offer question; Wasl serves public beta models
   from Kaggle and Colab, whose terms forbid that; Zaki's alpha was trained on Kaggle, whose terms are personal and
   non-commercial; Nour republishes news summaries from feeds whose reuse terms are mostly unreviewed and may need a
   media website licence.

Recommendation on entity: register a **One Person Company** (Law 159 of 1981 as amended by Law 4 of 2018) now, convert
to an LLC or joint stock company when a co-founder or investor joins, and add a foreign holding company (Delaware or
ADGM) only when an institutional investor asks for it. Section 3 gives the trade-offs.

## 2. Pre-registration checklist, ranked by risk

Ranked by likelihood times impact over the next 12 months. "Before" means before the step named in the last column.

| # | Action | Why (law, status) | Risk if skipped | Who | Before |
| --- | --- | --- | --- | --- | --- |
| 1 | Keep Wasl payments switched off until the OPC, its tax card and a Paymob merchant account in the company's name exist | Commercial Register Law 34 of 1976 (in force); Income Tax Law 91 of 2005 (in force); VAT Law 67 of 2016 Art. 16 (in force); founders' personal liability for pre-incorporation acts **[LAWYER: article]** | Personal liability, unreported income, a contract with a non-existent party | Founder, lawyer, accountant | Any payment |
| 2 | Stop describing an unregistered company as existing: change "Saqr Tech for Software and Technology Development, a company based in Cairo" to "Saqr Tech, operated by [founder's full name], Cairo, Egypt" in the Wasl Terms and Privacy Policy, website legal pages, footer, JSON-LD `legalName`, `LICENSE` files and `NOTICE` files, until registration | Consumer Protection Law 181 of 2018 (in force) bars misleading information about the supplier **[LAWYER: confirm the article and whether it reaches free services]** | Misleading-identity complaint; the name may not be granted by the registry | Founder | Now |
| 3 | Reserve the trade name (non-confusion certificate through GAFI and the commercial registry) and check it against "Al Saqr Technologies", "Sakhr" and other "Saqr" names | Commercial Register Law 34 of 1976; GAFI e-services (in force) | The chosen legal name refused after it is printed everywhere | Lawyer | Incorporation |
| 4 | Incorporate the One Person Company on GAFI's portal; confirm the founder is 21 or older | Law 159 of 1981 as amended by Law 4 of 2018 (in force); Civil Code Art. 44, majority at 21 (in force) | No entity to hold licences, contracts, IP or payments | Founder, lawyer | Payments, PDPC licence, programmes |
| 5 | Apply to the PDPC for a controller licence and a cross-border transfer permit; appoint and register a DPO | Law 151 of 2020; Decree 816 of 2025 (in force; grace period ended 31 Oct 2026) | Fines (reported EGP 500,000 to 5,000,000 for unlicensed processing; transfers carry prison) | Lawyer | Now (as soon as the entity exists) |
| 6 | Sign a written IP assignment from the founder to the company, listing each economic right, its extent, purpose, duration and place, with a schedule of repositories and commit hashes | Law 82 of 2002 Arts. 149 and 153 (in force) | Company owns nothing it sells or licenses; investors and programmes will ask | Lawyer, founder | Fundraising, open-weight release, any licence grant |
| 7 | File trademarks in the company's name: SAQR TECH and صقر تك with the mark, then WASL / وصل (composite), in classes 9 and 42 at least | Law 82 of 2002 Book Two (in force); Egyptian IP Authority, Law 163 of 2023 (in force) | Loss of the names to an earlier filer; rebrand cost | Lawyer | Marketing push |
| 8 | Move transactional email off the personal Gmail account (waitlists for four products and sign-in codes) to a domain with a processing agreement | Law 151 of 2020 (processor contracts **[LAWYER]**); Gmail limits 500 a day; Google consumer terms | One account suspension stops sign-in and every waitlist; no DPA | Founder | Payments, marketing |
| 9 | Stop serving public beta models from Kaggle and free Colab | Kaggle Terms ("internal, personal, non-commercial use"); Colab FAQ (no "web service offerings") | Account bans, breach of contract; Kaggle and Colab are processors with no DPA | Founder | Now |
| 10 | Decide whether Nour needs a Supreme Council for Media Regulation website licence (it shows news headlines and summaries, with sponsored results) | Law 180 of 2018 Art. 59 and SCMR Decree 26 of 2020 (in force); EGP 50,000 website fee (reported) | Blocking, fines; the rules also ask for a mirror server in Egypt (reported) | Lawyer | Nour marketing, sponsored results |
| 11 | Fix SShield's COMMERCIAL.md so that no condition restricts redistribution of GPL-3.0 and CC BY-SA lists | GPL-3.0 s. 7 and s. 10; CC BY-SA 3.0 s. 4(a) | Licence termination for the lists; reputational | Founder | Selling Business tier |
| 12 | Ship the licence texts of wireproxy's Go modules and settle tor's GPL source offer in Sadim | MIT, BSD-3-Clause, Apache-2.0 notice conditions; GPL-3.0 s. 6 | Non-compliant public binaries | Founder | Next public Sadim build |
| 13 | Ask MBZUAI for written permission, or keep ArabicMMLU and MadinahQA out of all work, until a reading of "NonCommercial" is obtained | CC BY-NC 4.0 s. 1(i) | Licence breach in a commercial company | Founder, lawyer | Next evaluation run |
| 14 | Get a written opinion on whether an AI chat service is a "service provider" with a 180-day log duty | Law 175 of 2018 Art. 2 (in force) | Criminal exposure for managers if the duty applies | Lawyer | Payments |
| 15 | Register for the Startup Charter classification certificate after incorporation (reported benefits include exemption from IP filing fees) | Startup Charter, launched 7 Feb 2026 (soft law and government programme) | Paying fees that could be waived | Founder | Trademark filings |
| 16 | Choose and sign a founder service agreement with the company (role, IP in works made for the company, confidentiality); write vesting into it and the future shareholders' agreement | Law 14 of 2025 (in force, if an employment relation); Law 82 of 2002 | Future co-founders or investors cannot rely on ownership | Lawyer | First co-founder or investor |
| 17 | Move GitHub org, Hugging Face org, Cloudflare accounts, Google Cloud/TRC project and domains under company-owned logins | Contract terms of each provider | Assets tied to one person's personal accounts | Founder | After incorporation |
| 18 | Register for VAT if taxable sales reach EGP 500,000 in 12 months; check e-invoice and e-receipt duties | VAT Law 67 of 2016 Art. 16; ETA e-receipt decisions (in force) | Penalties and back tax | Accountant | First revenue |
| 19 | Elect the simplified tax regime for small enterprises, if eligible | Law 6 of 2025 (in force from 1 March 2025, per EY) | Higher tax and full audits | Accountant | First tax return |
| 20 | Adopt a region policy for Sadim's VPN handler and Tor window (no marketing in Saudi Arabia and the UAE, lawful-use terms) | Telecom Law 10 of 2003 Art. 64 (in force); UAE Decree-Law 34 of 2021 Art. 10 (in force); Saudi rules (reported) | Store removal, user exposure | Founder, foreign counsel | Marketing Sadim in the Gulf |

## 3. Entity recommendation and trade-offs

### 3.1 The options

| Form | Law, status | Owners | Minimum capital | Liability | Fit for Saqr Tech |
| --- | --- | --- | --- | --- | --- |
| Sole proprietorship (منشأة فردية) | Commercial Register Law 34 of 1976 (in force) | The founder | None stated (Deel guide, secondary) | Unlimited: the founder's own assets | Cheap, but no separation of assets, no shares to vest or sell, IP and contracts stay personal. Not recommended |
| One Person Company (OPC, شركة الشخص الواحد) | Law 159 of 1981 as amended by Law 4 of 2018 (in force) | One natural or legal person | EGP 1,000, fully paid (GAFI e-services page) | Limited to the company's capital | **Recommended now.** One founder, limited liability, a legal person that can hold licences, IP, a tax card and a Paymob account |
| Limited liability company (LLC, ذات مسؤولية محدودة) | Law 159 of 1981 (in force) | 2 to 50 partners | No statutory minimum in current practice (PwC/ITIDA guide, secondary) **[LAWYER]** | Limited | When a co-founder joins. Quota transfers are restricted (pre-emption), awkward for option pools |
| Joint stock company (JSC, S.A.E.) | Law 159 of 1981 (in force) | At least 3 shareholders (2 under some forms) **[LAWYER]** | Issued capital EGP 250,000, 10% paid at incorporation (PwC Doing Business guide on ITIDA's site; Consortio, Nov 2026) | Limited | When raising equity locally: share classes, a board, ESOP mechanics, easier transfers |
| Foreign holding (Delaware C-Corp, ADGM or DIFC company, Cayman) over an Egyptian subsidiary | Foreign law; the Egyptian subsidiary stays under Law 159 (in force) | Investors and founders hold the foreign parent | Varies | Limited | Only when an institutional investor requires it. Legal 500 (Egypt Technology M&A guide, 2026) describes the two-tier structure common for VC-backed Egyptian start-ups: a foreign holding plus an Egyptian operating company |

### 3.2 Why Egyptian start-ups use a foreign holding

Reported reasons (Legal 500 Egypt Technology M&A guide 2026; Taylor Wessing, MENA VC 2025, "Delaware flips"): foreign
investors know Delaware or English-law (ADGM, DIFC) company law and courts; preferred shares, SAFEs, convertible notes
and option plans are standard there; exits and US listings need a US or offshore parent; and foreign-currency proceeds
stay outside Egypt's exchange controls. Costs: a flip later costs tens of thousands of dollars in legal fees, may
trigger tax on the share exchange **[ACCOUNTANT]**, needs the IP moved to (or licensed from) the parent, and adds annual
filings in two countries. ADGM and DIFC entities may also require a UAE-registered agent and office. Reading: none of
those reasons applies to Saqr Tech in 2027 (no equity raise planned, `brand/GROWTH_PLAN.md` decision 3: "Take no equity
money in 2027").

### 3.3 Recommendation

1. **Now: One Person Company**, as the growth plan already decided (decision 4, January 2027). It costs little, gives
   limited liability, and is the entity every programme the plan names requires (NVIDIA Inception: "My startup isn't
   incorporated yet. Can I still apply? No.", quoted in `GROWTH_PLAN.md` §8.2).
2. **Keep the IP in the Egyptian company** at first. If a holding is added later, decide then whether to assign the IP
   up or license it; record the choice before any open-weight release so that the licensor is clear.
3. **When a second owner joins: convert** to an LLC (simple) or a JSC (if share options or several investors are
   expected). An OPC cannot have a second owner without converting (Legal Fence and ECPA guides, secondary)
   **[LAWYER: procedure and cost]**.
4. **Only if an investor asks: flip** to Delaware or ADGM.

Trade-offs to accept with an OPC: an auditor is required for the annual accounts (AZG and Sidebrief guides,
secondary) **[ACCOUNTANT: cost]**; corporate income tax at 22.5% instead of personal rates, unless Law 6 of 2025 applies;
the company's name must pass the non-confusion check.

### 3.4 Founder capacity

The Civil Code sets majority at 21 (Law 131 of 1948, Art. 44, in force; cited by Musawah's 2022 overview). If the
founder is under 21, he cannot incorporate or manage a company alone without a guardian or court permission
**[LAWYER]**. The brand file asks agents never to mention "the founder's age" (`brand/SAQR_TECH.md`); the audit does not
know it and lists it as a question.

### 3.5 GAFI online incorporation: steps, time and cost

Source: GAFI e-services pages (gafi.gov.eg, read 13 December 2026) and Consortio (27 September 2025).

1. Apply for the non-confusion certificate for the trade name through the Digital Egypt platform (linked from GAFI's
   incorporation service page).
2. Open a capital account and deposit the capital (EGP 1,000 for an OPC); get the bank certificate.
3. Appoint a registered auditor (an official extract from the register of accountants is filed; AZG guide).
4. On GAFI's e-portal: enter the company data, upload documents, pay by card and e-sign. GAFI completes the remaining
   steps and delivers documents to the investor's workspace, the Investor Service Center or Egypt Post.
5. Commercial register entry, tax card at the Egyptian Tax Authority (ETA), then ETA e-invoice and e-receipt
   registration and social insurance registration.

Time: GAFI states "1 Business Day to Incorporate Companies" and "2 Hours E-incorporation for Sole Proprietorship"
(GAFI incorporation procedures PDF). Cost (secondary, verify): authentication fee 0.25% of paid-in capital capped at
EGP 10,000 (Consortio); GAFI's page lists a fee of 0.001% of issued capital (minimum EGP 100, maximum EGP 1,000) and Bar
Association endorsement of the contract; commercial register entry fees are small. A lawyer's fee for an OPC is the
main cost **[LAWYER: quote]**. Security clearance applies to some activities and to foreign founders (Sidebrief,
2026); confirm whether software and AI activities need it **[LAWYER]**.

### 3.6 Founder agreements and vesting

- With one founder there is nothing to vest against. What matters now is a **founder service agreement** between the
  founder and the company (role, pay or none, confidentiality, ownership of works made for the company) and the IP
  assignment (section 6).
- When a co-founder joins, put vesting in a **shareholders' agreement**: Egyptian practice uses contractual clauses
  that tie share transfers to time or milestones, since the articles filed at the registry are public and standard
  (Ahmed Moussa Law Firm, Legal Hub; Andersen Egypt, "Shareholders' Agreements Under Egyptian Law", 2026; Mondaq,
  2026: "founder vesting provisions are also increasingly common"). Reading: enforceability of reverse vesting
  (buy-back of unvested shares) against an Egyptian LLC quota holder depends on transfer formalities and pre-emption
  rights **[LAWYER]**.
- Co-founders who contribute code before the company exists must sign the same right-by-right assignment as the
  founder.

## 4. Egypt: the legal framework, topic by topic

Each block gives jurisdiction, instrument, status and source, then what it means for Saqr Tech ("Reading:" marks
interpretation).

### 4.1 Intellectual property: Law 82 of 2002

| Point | Instrument and article | Status | Source |
| --- | --- | --- | --- |
| Software is protected by copyright | Law 82 of 2002, Book Three (Art. 140 lists computer programs among protected works) | In force | WIPO Lex 22066; Legal 500 Egypt TMT 2025 ("The IP Law classifies software as a copyright") |
| Author is "the person who creates the work" | Art. 138(3) | In force | WIPO Lex 1301; AGIP country page |
| Transfer of economic rights must be in writing, naming each right, its extent, purpose, duration and place | Art. 149 | In force | WIPO Lex 1301; Wikisource English text |
| "Any disposal by the author of his future intellectual production shall be considered as null and void" | Art. 153 | In force | WIPO Lex 22066 and 1301; Andersen translation (2025) |
| Moral rights cannot be assigned | Art. 143 and 145 **[LAWYER: confirm numbering]** | In force | WIPO Lex text |
| Patents exclude "mathematical methods, programs" (computer programs as such) | Art. 2(2) | In force | JPO English translation; IGBS commentary |
| Employer owns inventions made by an employee within the employment | Art. 7 (inventions); for copyright the position for programs is argued by practitioners (Shura Law Firm) **[LAWYER]** | In force | Andersen translation; Shura Law Firm note |
| Trademarks: registration, 10-year terms, renewable | Book Two | In force | EU IP Helpdesk Egypt fiche |
| Egyptian Intellectual Property Authority (EIPA/EAIP) centralises the IP offices, including the Trademark Office | Law 163 of 2023 (published 6 August 2023) | In force | WIPO Lex 22398; Spoor & Fisher note |
| Egypt is in the Madrid System | Madrid Protocol | In force | WIPO Madrid fees page; IGBS |

Practice notes (secondary, verify with an agent): national filing fee EGP 3,420 per class and renewal EGP 3,150 per
class in 2026 (IPcrossark fee reference); formal examination 2 to 4 months, substantive examination 6 to 12 months,
publication and an opposition window (2 months per the EU IP Helpdesk fiche, 3 months per IGBS), certificate overall
12 to 24 months (IGBS 2026; Legal 500 developments note).

Reading: software ideas, models and algorithms cannot be patented in Egypt as such. A model architecture (CGS) is
protected in practice by keeping it secret (trade secret and confidentiality) and by publishing papers on Saqr Tech's
own terms. Book One also protects "undisclosed information" **[LAWYER: conditions]**.

### 4.2 AI-generated code and content

| Jurisdiction | Position | Status | Source |
| --- | --- | --- | --- |
| Egypt | No AI-specific copyright rule. The author is "the person who creates the work" (Art. 138); scholarship reads this as a natural person; protection needs a creative imprint | Statute in force; application to AI unsettled | Law 82 of 2002; AJEE journal article on AI innovations (2025) |
| United States | Copyright Office, *Copyright and Artificial Intelligence, Part 2: Copyrightability*, 29 January 2025: prompts alone do not make the user the author; human selection, arrangement and modification of AI output, and human-written parts, can be protected; AI assistance does not bar protection | Agency guidance | copyright.gov/ai |
| United States | *Thaler v. Perlmutter*, No. 23-5233 (D.C. Cir., 18 March 2025): the Copyright Act requires a human author | Binding precedent in that circuit | cadc.uscourts.gov opinion |

Reading for Saqr Tech: the repositories' changelogs show most commits by AI agents ([code]smith, zai, mavis). The parts
a human designed, chose, arranged and edited are the founder's; machine-only output may belong to nobody. Consequences:
(a) the company's assets are the founder's human contributions, the selection and arrangement of the codebase, the
trademarks, the trade secrets (closed CGS and Sidra work, configs, data pipelines) and the contracts; (b) keep design
documents, decision records and review history (`AGENTS.md`, `CHANGELOG.md`, `.agents/memory/`), which show human
authorship; (c) licences that Saqr Tech grants (MPL, MIT, CC BY) still work for what is protected, and cost nothing for
what is not.

### 4.3 Employment: Labour Law No. 14 of 2025

- **Status:** enacted 3 May 2025, in force 1 September 2025; it replaces Labour Law 12 of 2003 (EY tax alert, 2025;
  Lexology, 2025; Andersen Egypt, 2025; SH&P, shandpartners.com). Labour court provisions apply from 1 October 2025 (EY).
- Recognises remote, part-time and flexible work; probation at most 3 months and once per employer (Lexology/Youssry
  Saleh 2026; Employsome interview, 2026).
- Contractor or employee: reclassification looks at supervision, periodic pay and subordination; a reclassified
  contractor brings labour and social insurance claims (Employsome, 2026, secondary).
- Reading: when Saqr Tech hires, a freelance "contractor" who works fixed hours under the founder's direction for
  monthly pay is likely an employee. Every contract (employee or contractor) needs: an IP clause that transfers rights
  in works made for Saqr Tech, written to Article 149's standard and renewed per deliverable to avoid Article 153;
  confidentiality; return of materials; open-source and AI-tool rules. **[LAWYER: template under Law 14 of 2025]**

### 4.4 Tax

| Point | Instrument | Status | Source |
| --- | --- | --- | --- |
| Corporate income tax 22.5% of net profit | Income Tax Law 91 of 2005, as amended by Law 96 of 2015 | In force | ECPA; PwC guide; WIPO Lex 19870 |
| VAT 14%; registration once taxable and exempt sales reach EGP 500,000 in 12 months, within 30 days | VAT Law 67 of 2016, Art. 16 (amended by Law 206 of 2020) | In force | ETA English translation (updated 15 Jan 2023) |
| Non-resident providers of digital services to Egyptian consumers register under a simplified regime and charge VAT | Law 3 of 2022 amending Law 67 of 2016; ETA guide (March 2023) | In force | eta.gov.eg digital-service guide; EY |
| E-invoicing (B2B) and e-receipts (B2C) by phases listed by the ETA; e.g. a phase from 15 September 2025 (Decision 281 of 2025) | ETA decisions | In force, phased | KPMG (July 2025); Sovos; dddinvoices (Decision 361 of 2025) |
| Simplified regime for enterprises with turnover up to EGP 20m: turnover-based tax, simplified returns, deferred audits, dividend exemption | Law 6 of 2025, effective 1 March 2025 | In force | EY tax alert (2025); Mondaq (2025); M. Nasser Law |
| MSMEDA incentives: definitions, stamp-tax and fee exemptions on incorporation contracts, 2% customs rate, incentive programmes | Law 152 of 2020 | In force | Lexology (2020); Shalakany; OECD SME Policy in Egypt (2025) |
| Startup Charter: Startup Classification Certificate, dedicated tax offices, reported IP filing fee exemption and foreign-staff quota above 10% | Government programme launched 7 February 2026 | Programme (not a statute) | sis.gov.eg; MPED; Clyde & Co (February 2026) |
| A temporary tax card (8 months) can be requested from 29 July 2026 but cannot issue e-invoices or receipts | ETA practice | Reported | EnterpriseAM (11 October 2026) |

Reading: Saqr Tech is Egyptian, so the non-resident simplified VAT regime does not apply to it; it applies to foreign
providers Saqr Tech buys from (Groq, Cloudflare) when they sell to Egyptian consumers, and Saqr Tech's own B2B
purchases of foreign services may fall under the reverse charge **[ACCOUNTANT]**. Wasl's Terms say "Saqr Tech is not
registered for value added tax" and add no VAT: true only while turnover is below EGP 500,000 and only for a taxpayer
who exists; the founder selling personally must still report income. **[ACCOUNTANT]**

### 4.5 Personal data: Law 151 of 2020 and Decree 816 of 2025

| Point | Instrument | Status | Source |
| --- | --- | --- | --- |
| The law | Law 151 of 2020 on the Protection of Personal Data | In force | Andersen English translation |
| Executive Regulations | Minister of Communications Decree 816 of 2025, Official Gazette No. 244 (Supplement A), 1 November 2025, effective 2 November 2025 | In force | Consortio translation; Sedona Conference copy; Kennedys (March 2026) |
| Grace period | One year from the Regulations; expired 31 October 2026 | Expired | Baker McKenzie / Helmy, Hamza & Partners (October 2026); Amereller (28 April 2026) |
| PDPC licensing portal | Launched October 2026; profiles need Digital Egypt authentication tied to an Egyptian national ID; foreign controllers act through a local representative | Live | Baker McKenzie (October 2026). An earlier secondary note (Recording Law, 10 September 2026) said no launch had been announced |
| Licence before processing; DPO appointed and registered with the PDPC; records of processing; breach notice to the PDPC within 72 hours and to data subjects within 3 working days | Law 151 Arts. 4, 7, 8 and the Regulations **[LAWYER: article numbers]** | In force | Chambers (2025/26); ICLG 2026; Shalakany ER note (December 2025); Andersen breach note |
| Transfers abroad only to countries with equal protection and with a PDPC permit; consent for each transfer reported in the Regulations | Law 151 Art. 14; Regulations Art. 16 (reported) | In force | Andersen translation; Wasl `docs/legal/RISK_REGISTER.md` R2 |
| Sensitive data includes health, religion, political views, finances, biometric data and all data of children | Law 151 Art. 1 and 12 | In force | Andersen translation |
| Fees waived below 100,000 records; the licence is still required | Regulations | In force (reported) | Recording Law; Wasl risk register R1 |

### 4.6 Cybercrime: Law 175 of 2018

- Art. 2 requires "service providers" to keep information system logs for 180 continuous days (user identity data,
  content and traffic data under their control), keep them confidential, and hand them over on a judicial order. In
  force since 2018 (Andersen translation; cybercrime-fr.org translation).
- Art. 14 punishes access to blocked sites by circumvention, as Andersen Egypt reads it ("Are VPNs Legal in Egypt?").
  Other secondary commentaries read it more narrowly (aethovpn, vpnfin, 2026); the text should be read by a lawyer.
- Reading: whether Wasl, Nour or Sadim's update and crash servers are "service providers" is the open question already
  in Wasl's risk register (R10). Wasl deliberately keeps no IP logs; if the duty applies, the cheapest compliant design
  is the one R10 proposes. **[LAWYER]**

### 4.7 Telecommunications and encryption: Law 10 of 2003

- Art. 64: telecom operators, providers, their employees and users may not use telecom encryption equipment without
  written consent from the NTRA, the Armed Forces and national security bodies. In force (NTRA translation at
  tra.gov.eg; Privacy International; AFTE, 2021).
- Reading: Art. 64 was written for network equipment. Whether a browser that runs the user's own WireGuard file
  (wireproxy) or bundles tor is "encryption equipment" for "telecommunication services" is unclear; ordinary TLS in every
  browser would fall under the same words. Saqr Tech does not operate VPN servers or Tor relays, which lowers exposure.
  **[LAWYER]**

### 4.8 Press and media: Law 180 of 2018

- Personal accounts, blogs and websites with 5,000 or more followers can be treated as media outlets (BBC, 2018;
  Article 19 analysis, 2018; Freedom House). In force since 28 August 2018 (WIPO Lex 19960).
- Art. 59: no media outlet "or electronic site" may be established, operated or advertised before an SCMR licence
  (Article 19). SCMR Decree 26 of 2020 sets the framework; the website fee is EGP 50,000 (Lexology, 2020; Masaar guide).
  Masaar reports that the licensing rules require a copy of the site's servers in a secure facility in Egypt, and that
  "any website that provides journalistic, media, or advertising content to the public in Egypt is required to obtain a
  license", with purely personal sites exempt.
- Reading: Saqr Tech's company site and product sites are not news outlets. **Nour** aggregates news headlines and
  summaries from about 36 outlets, ranks "top stories" and plans sponsored results; it is the product most likely to be
  treated as an "electronic site" offering journalistic or advertising content. Wasl's Spotlight sponsored cards add an
  advertising element. Company social accounts above 5,000 followers are within the law's scope. **[LAWYER]**

### 4.9 Artificial intelligence

| Instrument | Status | Source |
| --- | --- | --- |
| Egypt National AI Strategy, Second Edition (2025 to 2030), launched January 2025 by the National Council for AI | Soft law (policy) | ai.gov.eg PDF (dated 16 January 2025); MCIT |
| Egyptian Charter for Responsible AI (2023) | Soft law | Regulations.AI overview; Oxford LegalMind (July 2026) |
| The Council restructured and renamed National Council for Artificial Intelligence, Quantum Computing and Emerging Technologies (Official Gazette Issue 3 bis "b", 18 January 2026) | In force (organisational decree) | Legal 500 Egypt AI guide 2026 |
| Draft AI law prepared with the House of Representatives' Communications and IT Committee; on Parliament's agenda; risk-based, inspired by the EU AI Act | **Draft**, not law | Legal 500 Egypt AI guide 2026; Oxford LegalMind (July 2026: "no dedicated AI statute in force"); OECD.AI via Regulations.AI (draft as of 8 September 2026) |

Reading: there is no binding Egyptian AI statute. Saqr Tech's existing practices (labelling AI answers, naming the model,
"can make mistakes" notices, no training on chats without a tick) match what drafts in the region ask for.

### 4.10 Consumer protection: Law 181 of 2018

- Law 181 of 2018 (published 13 September 2018) and Executive Regulations by Prime Minister's Decree 822 of 2019. In
  force (WIPO Lex 19866; Consortio translation).
- Distance contracts: pre-contract information, and a right to withdraw within 14 days without reasons (Shalakany,
  executive regulations note; Consortio translation). Misleading advertising is prohibited; clauses that remove the
  supplier's liability are void (Wasl risk register R16, R20, R27).
- Reading: Wasl's Refunds section already gives 14 days and refunds the whole days left, which looks aligned; the
  lawyer should confirm whether a pro-rata refund satisfies a 14-day withdrawal right for a digital subscription that
  has started. **[LAWYER]**

### 4.11 E-payments

- Central Bank and Banking Sector Law 194 of 2020; CBE rules for licensing payment system operators and payment
  service providers; CBE regulations for technical payment aggregators and payment facilitators. In force
  (cbe.org.eg circulars).
- Paymob states it was "the first fintech company to receive the Central Bank of Egypt's (CBE) Payments Facilitator
  license in 2018" (Paymob vendor page on WooCommerce; Crowdfund Insider, January 2025). Reported, from Paymob.
- Reading: Saqr Tech does not need a CBE licence to accept payments through a licensed facilitator. It needs a merchant
  agreement; merchant onboarding normally asks for a commercial register and tax card. Paymob's onboarding documents
  for individuals versus companies are UNVERIFIED (`GROWTH_PLAN.md` §8). Do not route company sales through a personal
  merchant account. **[LAWYER]**

### 4.12 Electronic contracts

- Law 15 of 2004 on E-signature (and ITIDA's establishment) gives electronic writing and signatures legal effect, with
  technical conditions in its regulations (WIPO Lex 13546; Mondaq, 2026; DocuSign legality page). In force.
- Reading: click-through acceptance of the Terms is likely valid as a contract, but proof matters: keep the version of
  the Terms each account accepted and when (a search of Wasl's server and core code found no field recording the accepted version; see section 10).
  **[LAWYER]**

## 5. International exposure

| Jurisdiction | Instrument | Status | What it means for Saqr Tech | Source |
| --- | --- | --- | --- | --- |
| EU | AI Act, Regulation (EU) 2024/1689, Art. 50: tell people they are talking to an AI; mark synthetic output machine-readably | Art. 50 applies from 2 August 2026 | Wasl, Nour's Ask Wasl and the website assistant are chat systems reachable from the EU. Already labelled; machine-readable marking of generated text is the open item | AI Act Service Desk timeline |
| EU | Digital Omnibus on AI, Regulation (EU) 2026/1744 of 8 July 2026 | In force (27 July 2026, per aiacto) | Delays the high-risk regime; systems placed on the market before 2 August 2026 have until 2 December 2026 to comply with Art. 50(2) marking | EUR-Lex 2026/1744; artificialintelligenceact.eu; Usercentrics; Jones Walker |
| EU | AI Act general-purpose AI model duties (Art. 53: technical documentation, copyright policy, training-data summary; lighter for open-source models) | Applies since 2 August 2025 | Relevant only if a Zaki or TWLM model counts as a general-purpose AI model. Reading: the Commission's GPAI guidelines (July 2025) use an indicative training-compute threshold of 10^23 FLOP **[verify against the guidelines]**; Zaki 500M at about 13 billion tokens (200,000 steps of 65,536 tokens, `alpha/PROVENANCE.md`) is roughly 4 x 10^19 FLOP, far below it. Still publish a training-data summary with any open weights | AI Act; Commission guidelines (to be re-read) |
| EU | GDPR Art. 3(2) (offering services to people in the EU) and Art. 27 (EU representative) | In force | Low today (not marketed to the EU); revisit if EU users become a real share | gdpr-info.eu; Wasl risk register R17 |
| Saudi Arabia | Personal Data Protection Law; fully enforceable 14 September 2024; SDAIA transfer regulation with standard contractual clauses | In force | Reaches controllers abroad processing residents' data; registration with SDAIA's national register may apply **[FOREIGN COUNSEL]** | Clyde & Co (September 2024); SDAIA guidance; CMS |
| UAE | Federal Decree-Law 45 of 2021 (PDPL), in force 2 January 2022 | In force; Executive Regulations **not issued** as of September 2026 | Obligations exist, procedures and penalties wait for the regulations | uaelegislation.gov.ae; ITSEC (23 September 2026); business-ciso (September 2026) |
| UAE | Federal Decree-Law 34 of 2021 on Countering Rumours and Cybercrimes, Art. 10: circumventing an IP address to commit or conceal a crime; temporary imprisonment and AED 500,000 to 2,000,000 (amended 2024, reported) | In force | VPN and Tor use is not itself banned; criminal use is. Sadim's features are lawful tools; marketing them as a way around blocks is not advisable | ADGM copy of the Decree-Law; Leaders Advocates |
| Saudi Arabia | Anti-Cyber Crime Law (Royal Decree M/17, 2007); Telecommunications and IT Act Art. 24 (December 2022) reported to prohibit bypassing the national filter | In force (Art. 24 reported only) | Do not market the VPN handler or Tor window in Saudi Arabia until Saudi counsel reads Art. 24 **[FOREIGN COUNSEL]** | saudilifeguide.com (2026, secondary); vpnksa.com (29 October 2026, secondary) |

## 6. Who owns the IP today, and the IP plan

### 6.1 Today

- **Copyright in the code, documents, designs and icons** belongs to the founder personally, to the extent it has a
  human author (Law 82 Art. 138). A company that does not exist owns nothing, whatever the `LICENSE` and `NOTICE` files
  say ("Copyright (c) 2026 Saqr Tech for Software and Technology Development" in saqrcorp.github.io and SShield;
  "Copyright (c) 2026 Saqr Tech" in Saqr Icons). Reading: those notices are inaccurate but probably harmless; the
  licences they carry are still granted by the person who holds the rights, if he adopts them. Fix the holder line to
  the founder's name now, and to the company after the assignment.
- **Third-party contributors:** none found besides AI agents; confirm no human contributor (including the
  `iiGreenFOXYT` account, which appears in branch names) is someone other than the founder **[founder]**.
- **Accounts and assets** sit in personal or ad hoc accounts: the `saqrcorp@gmail.com` Google account (email, Colab,
  Firebase), the Hugging Face `KarimSaqr` user (`KarimSaqr/Sidra-300m`), Cloudflare accounts (workers.dev subdomains `sqr`, `nourengine`,
  `sshield`), GitHub organisation `SaqrCorp`. These are contracts between the provider and the person who signed up.
- **Trademarks:** none registered (Wasl risk register R25; no filing found).
- **Model weights:** whether weights are copyright works is unsettled everywhere; treat them as trade secrets until
  released and as licensed material after.

### 6.2 The plan

1. **Incorporate** (section 3).
2. **Founder to company assignment.** One written deed, signed by the founder for himself and for the company, that:
   lists each economic right transferred (reproduction, adaptation and translation, distribution, rental, communication
   to the public and making available, and the right to license others), for the whole term, worldwide, for every
   purpose, as Art. 149 requires; attaches a schedule of works (each repository with a commit hash and date; Hugging
   Face repositories; the brand files; the icon set); assigns the founder's rights in third-party licences he accepted;
   includes the founder's consent not to exercise moral rights against ordinary use and modification, so far as the
   law allows (moral rights stay with him); and records consideration (shares, a nominal sum, or both)
   **[LAWYER]**. No registration is required for copyright; keep the signed original.
3. **Future works.** Because Art. 153 voids a transfer of "future intellectual production", do not rely on a single
   clause covering everything the founder will ever write. Use a founder service agreement under which works made for
   the company belong to it, and sign a short confirmatory assignment with a new schedule each quarter or each release
   **[LAWYER: the right mechanism]**.
4. **Trademarks** in the company's name (section 7). If one is filed before incorporation in the founder's name, record
   its assignment to the company at the IP Authority afterwards.
5. **Accounts:** move each account to a company-owned login or transfer it (GitHub organisation ownership, Hugging Face
   organisation, Cloudflare account ownership, Google Cloud project and billing, domains). Paid accounts should bill the
   company.
6. **Trade secrets:** keep CGS and Sidra code, checkpoints and data private, as the repositories already require; add
   confidentiality clauses to every contract; mark private repositories as confidential.
7. **Open releases** (MPL, MIT, CC BY, Apache weights): issue them in the company's name after the assignment, so that
   the licensor of record holds the rights.

## 7. Trademark clearance: the five names

Method: open web and app-store searches on 13 December 2026. This is **not** a register search: the Egyptian register
(EIPA), WIPO's Global Brand Database, the UAE and Saudi registers must be searched by a trademark agent before filing
**[LAWYER]**. Classes to consider: 9 (downloadable software, the browser, apps), 42 (SaaS, AI services, search engine
services), 35 (advertising, if Spotlight and sponsored results are sold), 38 (only if a telecom-like service is
offered; Sadim's VPN handler does not need it while Saqr Tech runs no servers) **[LAWYER]**.

| Name | Conflicts found (web, not registers) | Strength | Advice |
| --- | --- | --- | --- |
| **Saqr Tech / صقر تك** | Al Saqr Technologies LLC, a UAE business-software company "founded in 2024", owns `saqrtech.com` and the LinkedIn page `saqrtechllc`; Saqr Technology Solutions (`saqrts.com`, industrial automation); SAQR AlKhorayef Investment (Saudi family office); a GitHub "saqr" local brand. صقر ("falcon") is a common word and name | Medium in Egypt, weak in the UAE | File SAQR TECH word and صقر تك word plus the falcon mark in classes 9 and 42 in Egypt first. Expect an objection risk in the UAE; search there before a Madrid extension. Avoid `saqrtech.com`-style confusion in domains; the site lives on `saqrtech.sqr.workers.dev` today |
| **Wasl / وصل** | wasl (Dubai real-estate group, several apps on the stores, government-linked); "Wasl" bill-pay app (App Store id1369163778); WASL workforce app (Iraq); Wasl delivery app (Palestine); **Wasl, "AI customer infrastructure" at `withwasl.com`** (same field); a Wasl WhatsApp AI bot app on Salla (Saudi) | Weak: a common Arabic word ("connection, arrival"), crowded in the region and in AI | File a composite: the Wasl character logo plus "Wasl" and «وصل», ideally with the house mark ("Wasl by Saqr"). Ask the agent about the Dubai group's marks and `withwasl.com` in class 42 before any Gulf expansion |
| **Nour / نور** | Noor Book (Arabic e-library with an AI book search engine); countless "Nour/Noor" businesses | Very weak: one of the most common Arabic words and names | Register the Nour mark (logo) plus the word only in combination; do not expect exclusive rights in the word alone |
| **Sadim / سديم** | Sadim Digital Solutions (`sadimdigital.com`, "technology and digital products company"); Sadeem (سديم) startup studio (GitHub, likely Egyptian); SADIM ride-hailing app (Algeria); sdm Apps "Steed Browser" (different name) | Medium | File SADIM and سديم with the mark in class 9 (browser) and 42. The Sadeem studio and Sadim Digital overlap class 42; agent search needed |
| **SShield** | ShieldApps "Shield Antivirus" and "Privacy Shield" apps; many "Shield" security marks | Medium: "SShield" is distinctive as spelled, but "shield" is descriptive in security | File SSHIELD (word) and the SShield badge in classes 9 and 42. Do not register "Secured by SShield" until the badge policy is reviewed |

Other notes:

- Sub-brand "Talon Interactions" and model names (Zaki, Sidra, CGS, TinyWorkLM) were not searched; Sakhr Software
  (صخر, Kuwait) is a different word but close in sound to صقر for some speakers **[LAWYER: worth an opinion]**.
- The Startup Charter reportedly exempts classified start-ups from IP filing fees (Clyde & Co, February 2026): get the
  certificate before filing if the timing allows.
- Order: (1) SAQR TECH and صقر تك with the mark; (2) WASL composite (live, about to sell); (3) SADIM (public beta);
  (4) SSHIELD; (5) NOUR logo. Then Madrid designations for Saudi Arabia and the UAE when Gulf users justify it.
- Until registration, use "TM" (not ®) if a mark symbol is wanted.

## 8. Licence compliance table, per repository

Risk: **High** (likely breach or claim now), **Medium** (a real gap that needs work or a reading), **Low** (tidy-up).

| Repository | Item | Issue | Risk | Fix |
| --- | --- | --- | --- | --- |
| SaqrCorp/Wasl (private, `UNLICENSED`) | Copyright line and licensing doc | `docs/legal/WASL_LEGAL_LICENSING.md` still says "Saqr Corp for Software and Technology Development", "legal@saqrcorp.com", "dpo@saqrcorp.com", "Base Fork: LibreChat", Firestore regions, OFAC blocking and `wasl-chat.vercel.app`; none matches the code or the current Terms | Low (internal) | Archive it under `docs/archive/` with a note, or rewrite it from the current Terms |
| Wasl | Third-party dependencies | `docs/DEPENDENCIES.md` exists; not re-audited here | Low | Generate an SBOM and a licence report (`npm ls`, license-checker) before selling or distributing the desktop app |
| Wasl | Live data sources, Brave, Groq, Workers AI models (Llama Guard, Gemma) | Each source's terms are listed in `docs/DEPLOYMENT.md`; model licences (Llama, Gemma) carry acceptable-use flow-downs that apply to a service built on them | Medium | Confirm that Wasl's AUP includes the Llama and Gemma prohibited-use terms; keep a table of model licences and the provider terms for paid use |
| Wasl | Kaggle and Colab beta stream | Public answers served from notebooks; Kaggle limits use to "internal, personal, non-commercial"; Colab's FAQ restricts "web service offerings not related to interactive compute". Wasl's own `docs/DEPLOYMENT.md` already says so | High | Turn the beta stream off for the public, or move it to a host whose terms allow serving |
| SaqrCorp/SadimBrowser (public, MPL-2.0; public beta downloads) | MPL-2.0 source availability | Binaries are built from the public repository plus Mozilla's signed tarball, so Section 3.2's source offer is met if each release names the exact commit and upstream version | Low | Put the commit, `upstream.txt` version and a source link in every release note and in about:license |
| Sadim | Mozilla trademarks | `brand.ftl` says "Sadim is based on Mozilla Firefox source code. Saqr Tech and Sadim are not officially associated with Mozilla"; `scripts/check-names.sh` blocks Firefox and Mozilla names; the user agent keeps `Firefox/` for site compatibility; macOS `Assets.car` and `dsstore` are still Mozilla's (internal repo note) | Low | Keep the checks; replace the remaining Mozilla assets before any macOS build. Mozilla's policy forbids using its marks in a product name and in modified distributions (mozilla.org trademark and distribution policies) |
| Sadim | tor expert bundle (Tor Browser 16.0.4, tor 0.4.9.18) | Tor is BSD-3-Clause, but this build reports it is "covered by the GNU General Public License" (built with `--enable-gpl`); GPL-3.0 s. 6 then requires corresponding source or a written offer when conveying the binary; OpenSSL Apache-2.0 and libevent BSD notices | Medium | Ship the Tor Project's licence files (the repo lays them out) and add a written source offer or a link to the exact Tor source release; record it in about:license |
| Sadim | wireproxy (ISC) and its Go modules (wireguard-go MIT, gVisor Apache-2.0, golang.org/x BSD-3-Clause, go-socks5 MIT) | Only wireproxy's ISC text is shipped; the modules are named in about:license but their licence texts are not (`docs/DEPENDENCIES.md` marks it `[CONFIRM]`) | Medium | Add each module's licence and NOTICE text (Apache-2.0 requires NOTICE files) to `licenses/sadim-licenses.html` |
| Sadim | Visual Studio and Windows SDK files fetched by Mozilla's `get_vs.py` in CI | Microsoft's licensing whitepaper (April 2025) lets a user without a VS licence use the Build Tools to compile OSI-licensed open-source components their software depends on; Sadim itself being MPL-2.0 may or may not be such a "component". Firefox packages also ship the MSVC runtime DLLs, which are redistributable under Visual Studio's distributable-code terms for licensed users | Medium | The founder accepts the Visual Studio Community licence (free for individuals and small organisations that are not "enterprises"; confirm the current Community terms) and records it in `docs/DEPENDENCIES.md`; get the runtime DLLs' redistribution basis written down **[LAWYER, low priority]** |
| Sadim | Filter lists in SShield bundles | Same as SShield-Extended below | Medium | As below |
| Sadim | Saqr Icons (CC BY 4.0 with ISC and MIT), IBM Plex Sans Arabic (OFL-1.1), adhan (MIT), Fontsource faces (OFL) | Attribution files present per `docs/DEPENDENCIES.md` | Low | Keep `docs/ICON-LICENSES.md` and about:license in step |
| Sadim | `extensions/wasl/` from twlm-playground (Apache-2.0 with NOTICE) | Licensed by the founder to himself; fine | Low | After incorporation, the company is the licensor |
| SaqrCorp/SShield-Extended (public, MPL-2.0) | EasyList, EasyPrivacy (GPL-3.0-or-later, dual CC BY-SA 3.0), Liste AR (CC BY-SA 3.0), uAssets lists and uBlock resources (GPL-3.0), Phishing.Database (MIT) | Lists ship as separate data files with their licences in `NOTICE` and `sources.json`: good. But `COMMERCIAL.md`'s free terms require the "Secured by SShield" badge and forbid reselling "the hosted lists as your own feed". Applied to the lists themselves, these are added conditions on redistribution: GPL-3.0 treats non-permissive additional terms as "further restrictions" that recipients may remove (s. 7, s. 10), and CC BY-SA 3.0 s. 4(a) forbids terms that restrict the licensed rights | Medium | Rewrite: the conditions apply to use of Saqr Tech's servers (rate, identification, availability, badge as a condition of the free hosted service), never to copying the lists; state that each list may be redistributed under its own licence, from the bundle, by anyone. Sell the Business tier as service, speed, SLA and support |
| SShield-Extended | uBlock resources (scriptlets) are GPL-3.0 code injected into pages by an MPL-2.0 engine | Aggregation of separate works is allowed; source must be available for conveyed GPL code. `NOTICE` names the tagged uBlock checkout per bundle | Low | Keep the tag in each manifest; add a link to the exact source in the bundle |
| SShield-Extended | `TRADEMARK.md`, `COMMERCIAL.md` drafts; copyright holder "Saqr Tech for Software and Technology Development" | Holder does not exist yet; mark unregistered | Low | Holder to founder now; company later; file SSHIELD |
| SaqrCorp/icons.saqrtech.github.io (public) | Lucide-derived icons relicensed | ISC permits use, modification and distribution "for any purpose" if the notice is kept; `LICENSE-LUCIDE` keeps Lucide's ISC and Feather's MIT notices; Saqr Tech's modifications are CC BY 4.0; code is MIT. This layering is permitted. Package metadata says `MIT AND CC-BY-4.0 AND ISC` | Low | Compare `LICENSE-LUCIDE` byte for byte with Lucide's current upstream `LICENSE` (its copyright line should be the upstream text, not a rewritten one); change "Copyright (c) 2026 Saqr Tech" in `NOTICE` to the founder until the assignment |
| SaqrCorp/NourSearch (private; live since 2026-12-11) | Wikipedia text (CC BY-SA 4.0) | Attribution and licence link on each page with Wikipedia text and in the panel: meets CC BY-SA 4.0 s. 3(a)(1) | Low | Keep; when shards are redistributed (GitHub releases of `wiki-ar-*`), include the licence and attribution file in the archive |
| NourSearch | Wikimedia Commons pictures | Free licences only (CC0, PD, CC BY, CC BY-SA, GFDL) with credit, per `commons.ts` | Low | Keep the credit line visible next to each picture |
| NourSearch | News feeds (36) | Stores headline, a 300-character summary, link and date. Only the feeds with a `terms` entry were reviewed; the rest are UNVERIFIED (`sources/feeds.json`); four outlets that ask for permission were left out. Egyptian exceptions for news reuse are narrow **[LAWYER]** | Medium | Review the remaining outlets' terms; prefer showing the headline and link only where terms are silent; drop any outlet that objects; add a takedown contact |
| NourSearch | Common Crawl (planned `web-ar`) | Common Crawl's Terms of Use (last updated 7 March 2024): a limited licence to the service; crawled content is copyrighted by others; Common Crawl "strongly recommends" legal advice before any use, including commercial use | Medium | Keep the rule that `web-ar` stays unpublished until a lawyer reads it; store only title, a short summary and the link; honour robots.txt and removal requests |
| NourSearch | Ask Wasl on Workers AI (Gemma) | Gemma's terms of use include a prohibited-use policy that a service must pass on | Low | Link the prohibited uses from Nour's terms |
| NourSearch | Licence of Nour's own code | Not chosen (`[CONFIRM]`) | Low | Keep private or choose; no third-party copyleft found in its dependencies list **[not re-audited]** |
| SaqrCorp/ZakiPipeline (private) | Training data | FineWeb-Edu, FineWeb2 (ODC-By 1.0, plus Common Crawl terms); Arabic Wikipedia (CC BY-SA 4.0); MADLAD flagged; Stack-Edu per-file licences | Medium | Before open weights: publish a data card naming each source and licence; get a reading on whether CC BY-SA 4.0 text in pretraining makes weights a share-alike adaptation (unsettled; most open models release under Apache-2.0 regardless) **[LAWYER]** |
| ZakiPipeline | Alpha trained on Kaggle | Kaggle's terms: "internal, personal, non-commercial use". The alpha is a company model intended for open release (decision D12 moves it off Kaggle) | Medium | Treat the alpha's checkpoints as research; do not release or sell them without advice, or retrain the released model on Colab/TRC **[LAWYER]** |
| ZakiPipeline, CGS-Research, D-MoE-Research | ArabicMMLU and MadinahQA (CC BY-NC 4.0) | Used internally only, scores never published. CC BY-NC 4.0 defines NonCommercial as "not primarily intended for or directed towards commercial advantage". Evaluating a model a company will release or sell is arguably commercial even if internal | Medium | Email MBZUAI for written permission for internal evaluation by Saqr Tech, or stop using them; keep the internal-only rule either way |
| ZakiPipeline | Planned open weights (Apache-2.0 recommended) | No licence chosen; licensor must hold the rights | Low | Release from the company after the assignment; include the data card and an acceptable-use note |
| SaqrCorp/CGS-Research (private) | Cosmopedia v2 (synthetic, generated with Mixtral, released under ODC-By as part of SmolLM-Corpus) | Kept as the one third-party synthetic source; Mixtral is Apache-2.0, so no output restriction is known **[verify the dataset card]** | Low | Keep the dataset card version in `docs/ROADMAP.md` §11.5 |
| CGS-Research | Legacy files and `KarimSaqr/Sidra-300m` | Closed; personal Hugging Face account | Low | Move to a company-owned private organisation after incorporation |
| SaqrCorp/saqrcorp.github.io (private) | `LICENSE` (MIT, holder "Saqr Tech for Software and Technology Development") | Private repository, so the MIT grant has no practical effect today; the holder does not exist; MIT would also cover the brand files and copy if the repo goes public, unless excluded | Low now, Medium at open-sourcing | Before going public: holder to the founder or the company after assignment; add a notice that names, logos and brand files are not licensed; untrack `brand/*.jpg|png` originals as `AGENTS.md` §7.15 suggests |
| saqrcorp.github.io | Fonts (Inter, Space Grotesk, Cairo via Fontsource, OFL), Saqr Icons (CC BY 4.0 and ISC) | Recorded in `docs/DEPENDENCIES.md` and `docs/ICON-LICENSES.md` | Low | Keep |

## 9. Repository audit: findings beyond licences

### 9.1 SaqrCorp/Wasl

What was read: `apps/web/src/features/legal/content/*.en.md` (Terms, Privacy Policy, AUP, drafts "pending legal
review"), `docs/legal/RISK_REGISTER.md` (last reviewed 7 December 2026), `docs/legal/WASL_LEGAL_LICENSING.md`,
`docs/SECURITY.md`, `server/src/waitlist/*`, `docs/DEPLOYMENT.md` (Waitlists, Paymob, beta stream).

- **The existing risk register is good work** and matches this audit's reading of Law 151, Law 175, Law 181, the
  GDPR and the Gulf laws. Two of its facts are now stale: R1 says the PDPC portal was not open "as of September 2026";
  Baker McKenzie reports it opened in October 2026, and the grace period has ended. Re-rank R1 and R2 as current,
  not future, exposure.
- **Contracting party.** The Terms open: "an agreement between you and Saqr Tech for Software and Technology
  Development ... a company based in Cairo, Egypt", with Egyptian law and Cairo courts. No such company exists. Reading:
  until it does, the founder is the party, and the text misdescribes him. Use the founder's name with the trade name.
- **Payments.** Paymob checkout, plans in EGP, refunds and a "No VAT is added" clause are built; the payments switch is
  off by default and the owner decided to launch with cards and wallets (`docs/DEPLOYMENT.md`, 2026-12-09). Keep it off
  until checklist items 1 to 4.
- **Gmail SMTP sender** (`server/src/waitlist/config.ts`): every waitlist email for Wasl Plus, SShield, Sadim and Nour,
  the weekly summary, and (per `docs/DEPLOYMENT.md`) email codes when that sender is chosen, go from
  `saqrcorp@gmail.com` over SMTP with an app password, capped under Gmail's 500 a day. Issues: (a) a consumer Google
  account has no data processing addendum (Google's Cloud DPA covers Workspace and Cloud customers); (b) Wasl acts for
  the other apps' waitlists, so Saqr Tech as one controller collects addresses on four sites and sends from one inbox,
  which the Privacy Policy discloses for Wasl but each product's site must also disclose; (c) the SShield and Sadim
  waitlists use confirmation and leave links (double opt-in), which is good practice and helps under Law 151's rules on
  electronic marketing (Art. 17, per the risk register) **[LAWYER]**; (d) one suspension of that account stops sign-in
  codes and all waitlists. Fix: a company domain, Workspace or an email API with a DPA (Resend and Cloudflare Email are
  already supported), SPF, DKIM and DMARC.
- **Guest chat** keeps chats in the browser and counters per address and session on the server; guests cannot turn off
  anonymous usage data and are not asked their age (risk register R4, R24). The website's "Ask Wasl" panel starts guest
  sessions with Turnstile and `sessionStorage` (site `AGENTS.md` §7.22).
- **Data stored** (Privacy Policy, "What we keep"): account email, name, password hash or Firebase link, chats, projects,
  memories, settings, personalization, ratings and shared conversations, Plus waitlist entries, usage counts, contact
  messages, rate-limit counters with email and network addresses for about a day; D1 in Cloudflare outside Egypt;
  processors Cloudflare, Groq, Google (Firebase), Brave, Resend or Gmail, Paymob, push services.
- **Kids accounts** (children's data is sensitive data under Law 151 in every case): a child can chat before the parent
  accepts (risk register R4). This should wait for the parent's acceptance until a lawyer says otherwise.
- **Beta stream on Kaggle and Colab** serves public users (section 8): stop it.
- **Spotlight sponsored cards** (R27): advertising law exposure grows when a paid campaign runs; keep only house cards
  until a sponsor agreement is reviewed.
- **No recorded acceptance version:** a search of `server/src` and `packages/core/src` found no field recording which
  version of the Terms an account accepted. Add one before payments (evidence under Law 15 of 2004 and consumer law).

### 9.2 SaqrCorp/SadimBrowser (public; public beta downloads at sadimbrowser.sqr.workers.dev)

- Licence items are in section 8. Engineering hygiene is strong: signed upstream source, pinned hashes, a name checker,
  locked add-on signing, telemetry compiled out, crash reports opt-in with no minidump.
- **Tor window and VPN handler:** legal in principle in Egypt, the UAE and Saudi Arabia as tools; exposure comes from
  use to reach blocked content (Egypt Law 175 Art. 14 as read by Andersen; UAE Art. 10 for criminal purposes; Saudi
  Art. 24 as reported) and from the encryption clause of Egypt's Telecom Law Art. 64 (section 4.7). Saqr Tech runs no
  relays or VPN servers. Recommendations: lawful-use wording in Sadim's terms and first-run text; no marketing that
  promises access to blocked sites; a build or locale switch able to hide both features where a lawyer advises;
  ship no bridges that are themselves blocked by a regulator's order **[LAWYER] [FOREIGN COUNSEL]**.
- **Sponsored shortcut** (built and off): advertising rules as Wasl's Spotlight.
- **Safe Browsing:** correctly off until Google's commercial terms are accepted; the release gate requires SShield's own
  phishing list or a Google agreement.
- **App distribution:** unsigned Windows builds; SignPath's free signing for OSI projects needs a signing identity,
  usually an organisation. Incorporation helps here too.

### 9.3 SaqrCorp/SShield-Extended (public)

- Section 8 covers the list licences and `COMMERCIAL.md`. `TRADEMARK.md` is a sensible draft. The paid tiers promise a
  "data processing addendum" (Business, Enterprise): that requires the PDPC licence and an entity first; the repository
  already notes "Egypt's PDPL licence is needed before a paid" offer.
- The waitlist Worker stores emails with tokens and a keyed hash of the network, deleted within two hours: good
  minimisation.

### 9.4 SaqrCorp/icons.saqrtech.github.io (public)

- Licensing is correct in structure (section 8). The question asked, "Lucide ISC derived icons relicensed CC BY 4.0?":
  yes, permitted, because ISC allows modification and distribution for any purpose on condition the notice travels,
  and the NOTICE keeps Lucide and Feather notices with the artwork. Users must comply with both CC BY 4.0 (attribution)
  and ISC (notice); the README says so.

### 9.5 SaqrCorp/NourSearch (private code; live service at search.nourengine.workers.dev)

- Licences: section 8. Media law: section 4.8 (the largest open question for Nour).
- **Separate Cloudflare account.** Nour runs on its own account, decided because "Cloudflare's free limits are per
  account" (Nour `AGENTS.md` §7). Cloudflare's Self-Serve Subscription Agreement prohibits use "intended to circumvent
  Service-specific usage limits, quotas" (archived copy). Cloudflare announced in 2026 that users can self-serve up to
  five additional free accounts (Cloudflare Connect 2026 session transcript). Reading: separate accounts per product are
  allowed; splitting a product to multiply free quotas is the risk. Nour and Wasl are separate products, so the
  exposure is low, but the stated reason should be product separation, not quota. **[read the current agreement]**
- **Sponsored results** (`SPONSORS` variable, off): advertising law and SCMR licensing if turned on.
- **NourBot** honours robots.txt (RFC 9309) and identifies itself with a contact: good practice.

### 9.6 SaqrCorp/ZakiPipeline and SaqrCorp/CGS-Research (private, documents and records only)

- Licences and the Kaggle alpha: section 8. The model-weight boundary (Zaki may be open; Sidra and CGS never) is a
  trade-secret strategy and is consistent with the IP plan.
- **TPU Research Cloud:** a Google programme with its own terms (research, publications expected) **[read TRC terms
  before commercial use of TRC-trained weights]**.
- **Colab:** "one Colab account, never several" is already a rule; the account is the founder's consumer Google account.
  Training a company model in a personal free Colab session is allowed by the Colab terms as far as found (no
  non-commercial clause was found in the Colab Additional Terms, last modified 13 August 2026, whose text could not be
  read in full) **[verify]**; the FAQ's restrictions on web serving still apply.

### 9.7 SaqrCorp/saqrcorp.github.io (private; site live at saqrtech.sqr.workers.dev)

- `src/pages/en/legal/privacy.astro`: "Saqr Tech for Software and Technology Development is based in Cairo, Egypt, and
  Egyptian law governs this policy." Footer: "© {year} Saqr Tech for Software and Technology Development". JSON-LD
  `legalName` in `src/lib/seo.ts`. The site's own `AGENTS.md` §7.16 already flags that the legal name is "not
  verifiable from the repository". Reading: until registration, `legalName` should be omitted or replaced by the
  founder's name, and the footer should read "© 2026 Saqr Tech".
- MIT `LICENSE` while private: section 8.
- The privacy page says Wasl's own policy "is in legal review and not published yet": accurate.

## 10. Data protection compliance gaps

Against Law 151 of 2020 and Decree 816 of 2025 (Egypt, in force), with the Gulf and EU where they add something.

| # | Gap | Products | Requirement (status) | Severity | Fix |
| --- | --- | --- | --- | --- | --- |
| P1 | No PDPC controller licence | Wasl, Nour (Ask Wasl turns, rate limits, addresses), waitlists on four sites, Sadim crash intake (when enabled), website assistant | Licence before processing; grace period ended 31 Oct 2026 (in force) | High | Incorporate, then file on the PDPC portal (Digital Egypt login). Ask whether an individual can file in the meantime **[LAWYER]** |
| P2 | No cross-border transfer permit; no separate transfer consent | All: Cloudflare D1, Workers and Analytics outside Egypt; Groq (US); Google | Law 151 Art. 14; Regulations Art. 16 (in force; consent rule reported) | High | Permit with the licence; add the separate, unticked, Arabic-first transfer consent the risk register (R2, R12) describes; consider D1 EU jurisdiction |
| P3 | No DPO appointed or registered | Company-wide | Regulations (in force); DPO registry status in December 2026 unknown | Medium | Name the founder as interim privacy lead; appoint a qualified or outsourced DPO once the registry accepts them |
| P4 | Processors without written terms | Gmail (consumer), Kaggle, Colab; Groq zero-retention setting not evidenced; Firebase DPA acceptance not evidenced | Controller must bind processors in writing **[LAWYER: article]** | Medium | Accept Cloudflare, Google Cloud (Firebase), Resend and Groq terms in the consoles and keep copies; drop Gmail, Kaggle and Colab as processors |
| P5 | Sensitive data likely in chats and memories; children's data in kids accounts | Wasl | Sensitive data needs explicit consent and a licence that covers it (in force) | High | Lawyer's answer on whether a general chat service needs the sensitive-data licence; kids accounts wait for the parent's acceptance |
| P6 | Consent design | Wasl sign-up line bundles age, Terms and Privacy Policy; guests not asked age | PDPC consent guideline (soft law, published by the regulator) | Medium | Separate consents where consent is the basis; core service rests on contract |
| P7 | Records of processing and data map | All products | Required (in force) | Medium | The Wasl Privacy Policy and risk register are a good base; write one record per product (Nour, Sadim, SShield, website) |
| P8 | Breach procedure | All | 72 hours to PDPC; 3 working days to people (in force) | Medium | Wasl's runbook exists; extend it to the other products and test it once |
| P9 | Possible 180-day log duty | Wasl, Nour | Law 175 Art. 2 (in force; scope unclear) | Medium | Lawyer's opinion; the minimal design is in risk register R10 |
| P10 | Privacy notices for every product site with a waitlist or form | SShield site, Sadim site, Nour site, website assistant | Notice duty (in force) | Medium | Each site's privacy text names Saqr Tech (the founder until registration), what it stores, the Gmail or email provider, retention and rights |
| P11 | Acceptance and consent records | Wasl | Evidence (Law 15 of 2004; consumer law) | Low | Store terms version and time per account; consent events for transfer and training |
| P12 | Saudi residents | Wasl, Nour | Saudi PDPL (enforceable since 14 Sept 2024); SDAIA transfer rules | Medium once Saudi users are significant | Track Gulf share; Saudi counsel before marketing there |
| P13 | EU users | Wasl | GDPR Art. 3(2), 27; AI Act Art. 50 | Low | Do not target the EU; keep rights for everyone; add machine-readable AI marking where feasible |
| P14 | Chat search query in URL logs; usage data on by default for guests; automatic memory of sensitive facts | Wasl | Data minimisation (in force) | Low | Hand-offs already in the risk register (R22 to R24) |

## 11. Third-party account terms

| Account | What it is used for | Term that matters | Risk | Fix |
| --- | --- | --- | --- | --- |
| Google consumer account `saqrcorp@gmail.com` | Contact address on every legal page, SMTP for waitlists and codes, Firebase project, Colab | Gmail limits: 500 emails a day, 500 recipients per message (Gmail Help, "Limits for sending & getting mail"); bulk-sender rules (authentication, one-click unsubscribe, complaints under 0.3%) apply from 5,000 a day to Gmail users (Gmail Help, sender guidelines FAQ, 2024); no DPA for consumer Gmail | Medium | A domain and a business mailbox; move Firebase to a Cloud project owned by the company; keep Gmail for nothing operational |
| One Colab account | Training Zaki, CGS ablations; Wasl beta notebooks | Colab Additional Terms (last modified 13 August 2026); FAQ restricts web serving, multiple accounts to get around limits, and other abuse | Medium (High for public serving) | Training only; never public serving; never a second account |
| Kaggle | Zaki alpha (moved off), Wasl beta notebooks | "You will only use the Services for your own internal, personal, non-commercial use" (kaggle.com/terms) | High for serving | Stop all company use, as the owner already decided for training |
| Cloudflare (accounts on `sqr`, `nourengine`, `sshield` workers.dev subdomains) | Hosting everything | Self-Serve Subscription Agreement: no use intended to circumvent usage limits; Cloudflare allows self-serve creation of up to five additional free accounts (2026) | Low to Medium | Document each account's product purpose; put all accounts under one company organisation login; read the current agreement |
| Google Cloud / TRC | TPU research | TRC programme terms; billing guard | Low | Company billing account after incorporation |
| GitHub organisation `SaqrCorp` | All code | GitHub terms; Blacksmith runners | Low | Organisation owners: founder's account plus a company recovery account |
| Hugging Face (`SaqrCorp` organisation, `KarimSaqr` user) | Models and data | Hub terms; model licences | Low | Move private weights to the organisation |
| Paymob (planned) | Payments | Merchant agreement (not read) | High if used before incorporation | Company merchant account only |

## 12. Questions for an Egyptian lawyer

Entity and liability

1. Confirm that a One Person Company is right for a single founder who plans a later equity round; cost, time and
   documents; whether software and AI activities need a security clearance; auditor obligations.
2. Is the founder personally liable for contracts and data processing done under the name "Saqr Tech" before
   incorporation? Which article? Can the new company ratify them?
3. Is the trade name "Saqr Tech for Software and Technology Development" (and صقر تك) available, given "Al Saqr
   Technologies" (UAE) and other "Saqr" names? Which alternatives are safer?
4. If the founder is under 21, what is the route (guardian, court permission, a family member as owner)?
5. Can the founder lawfully keep operating free products (Wasl, Nour, Sadim, SShield lists) as an individual until
   incorporation, and what must the public texts say meanwhile?

Data protection

6. Can an individual (not a company) apply for a PDPC licence? If not, what should be done between now and
   incorporation: pause sign-ups, pause guest chat, or continue with a documented plan?
7. Which licences does Wasl need: controller, cross-border transfer, sensitive data (user-volunteered health, religion,
   finance), children's data for kids accounts? Fees below 100,000 records?
8. Is consent required for each transfer abroad, and does Cloudflare D1 in EU jurisdiction count as adequate?
9. DPO: can the founder be the DPO? Is the PDPC registry and exam open?
10. Are the waitlists (double opt-in emails about product launches) "electronic direct marketing" under Art. 17?
11. Does Law 175 of 2018 Art. 2 (180-day logs) apply to Wasl, Nour or Sadim's update and crash servers?

Payments, consumers, media

12. Paymob: what documents for a company merchant account, and is a pro-rata refund within 14 days enough under Law
    181 of 2018 for a started digital subscription?
13. Does Nour (news headlines and summaries, top stories, planned sponsored results) need an SCMR website licence and a
    mirror server in Egypt? Does Wasl's Spotlight make Wasl an "advertising" site? Do company social accounts above
    5,000 followers create duties?
14. Which news reuse exceptions in Law 82 of 2002 cover a 300-character summary with a link, and how strong are feed
    terms against them?

Intellectual property

15. Draft the founder-to-company assignment to satisfy Art. 149 without falling foul of Art. 153 for future works; can
    a service agreement give the company works made in the job, for software?
16. Is AI-assisted code protected in Egypt, and how should authorship evidence be kept?
17. Trademark search and filing strategy for SAQR TECH, صقر تك, WASL / وصل, SADIM / سديم, SSHIELD, NOUR; classes;
    Startup Charter fee exemption; Madrid designations for Saudi Arabia and the UAE.
18. CC BY-NC 4.0 evaluation sets used internally by a commercial company: allowed?
19. Do CC BY-SA 4.0 texts in pretraining data affect the licence of released weights?
20. Is a model trained on Kaggle under personal, non-commercial terms safe to release or use commercially?

Security features

21. Does Telecom Law 10 of 2003 Art. 64 reach a browser that runs the user's own WireGuard configuration or bundles
    tor? Does Law 175 Art. 14 create any exposure for the publisher of such a browser?
22. Is there a duty to remove or geo-restrict the Tor window or VPN handler on a regulator's request, and what is the
    process?

Employment

23. Template employment and contractor agreements under Law 14 of 2025 with IP, confidentiality and AI-tool clauses;
    when does a contractor become an employee?

## 13. Questions for an Egyptian accountant

1. OPC set-up costs, the annual audit cost, and bookkeeping obligations in the first year.
2. Does the company qualify for Law 6 of 2025's simplified regime from its first year, and should it elect it? Which
   tax rate applies at Wasl's expected turnover?
3. VAT: when must the company register (EGP 500,000 threshold), and is it worth registering voluntarily to recover
   input VAT on foreign services (Cloudflare, Groq, GitHub, Blacksmith)? How is the reverse charge on imported services
   handled?
4. E-invoice and e-receipt: when does a small digital-subscription company enter the ETA's phases; can Paymob receipts
   be linked to the e-receipt system?
5. Income already earned by the founder from any Saqr Tech activity before incorporation (none known): how to declare.
6. Withholding tax on payments to foreign providers and on any future contractors.
7. Startup Charter classification certificate and MSMEDA (Law 152 of 2020) incentives: which are in force and how to
   apply.
8. How to account for the IP assignment from the founder (share capital in kind, a nominal price, or a licence) and its
   tax effect.
9. Foreign-currency billing (Cloudflare, Groq in USD) from an Egyptian company card: limits and documentation.
10. If a foreign holding company is added later, the tax cost of the share exchange and of moving IP.

## 14. Sources

Read or searched on 13 December 2026. Primary texts first, then regulators, then law-firm notes with their dates.

Egyptian primary texts and official pages

- Law 159 of 1981 as amended by Law 4 of 2018 (GAFI English text): https://gafiadmin.gafi.gov.eg/style-library/ExtractedVirtualLibraries/4084/7866324e43054ac6af847bd23fb4a2f7/CompaniesLaw159_EN/CompaniesLaw159_EN.pdf
- GAFI company incorporation services (OPC capital EGP 1,000; fees; non-confusion certificate): https://www.gafi.gov.eg/English/eServices/Pages/DepartmentService.aspx?DSID=7
- GAFI electronic incorporation: https://gafi.gov.eg/en/contenttemplate/ca1b9d8b-76d1-46dc-a677-eb4ba5ccaae3
- GAFI incorporation procedures (1 business day; 2 hours for sole proprietorship): https://gafi.gov.eg/English/Documents/Companies%20Incorporation%20Procedures.pdf
- Commercial Register Law 34 of 1976 (WIPO Lex): https://www.wipo.int/wipolex/en/legislation/details/8339 ; ITDA commercial registry legislation: http://www.itda.gov.eg/en/sgl-en.html
- Civil Code, Law 131 of 1948 (Andersen translation): https://eg.andersen.com/wp-content/uploads/2025/07/Law-no-131-of-1948.pdf ; Art. 44 cited in Musawah overview (2022): https://campaignforjustice.musawah.org/wp-content/uploads/2023/05/Egypt-Overview-Table-2022-1-1.pdf
- Law 82 of 2002 on IP (WIPO Lex): https://www.wipo.int/wipolex/en/legislation/details/22066 and https://www.wipo.int/wipolex/en/legislation/details/1301 ; JPO English translation: https://www.jpo.go.jp/e/system/laws/gaikoku/document/index/egypt-e_chiteki_zaisan.pdf ; Andersen translation (2025): https://eg.andersen.com/wp-content/uploads/2025/10/Law-No.-82-of-2002.pdf
- Law 163 of 2023 establishing the Egyptian IP Authority (WIPO Lex): https://www.wipo.int/wipolex/en/legislation/details/22398
- Labour Law 14 of 2025 (Andersen translation): https://eg.andersen.com/wp-content/uploads/2025/05/Translation-of-Labor-law-No.-14-of-2025.pdf
- Income Tax Law 91 of 2005 (WIPO Lex): https://www.wipo.int/wipolex/en/legislation/details/19870
- VAT Law 67 of 2016 (ETA translation, updated 15 January 2023): https://www.eta.gov.eg/sites/default/files/2024-02/Law-english-no.67-2016.pdf.pdf
- ETA VAT guide for digital services by non-residents (Law 3 of 2022): https://www.eta.gov.eg/sites/default/files/2023-03/digital-service-guide-english.pdf ; https://eta.gov.eg/en/content/digital-service-gd
- Law 152 of 2020 on MSMEs (InforMEA): https://www.informea.org/en/content/legislation/law-no-152-2020-promulgating-micro-small-and-medium-enterprises-development-law
- Law 151 of 2020 (Andersen translation): https://eg.andersen.com/wp-content/uploads/2025/06/Law-No.-151-OF-2020.pdf
- Decree 816 of 2025, Executive Regulations (English, Sedona Conference copy): https://www.thesedonaconference.org/sites/default/files/meeting_paper/7.4%20Egypt%20Personal%20Data%20Protection%20Law%20-%20Executive%20Regulations.pdf ; Consortio translation: https://consortiolawfirm.com/egypt-data-protection-law-executive-regulations-2025-english/
- PDPC consent guideline: https://pdpc.gov.eg/assets/pdf-data/Guidelines/DSConsent.pdf
- Law 175 of 2018 (Andersen translation): https://eg.andersen.com/wp-content/uploads/2025/06/Law-No.-175-of-2018-Concerning-Information-Technology-Crimes.pdf
- Law 10 of 2003 (NTRA translation): https://www.tra.gov.eg/en/rules/law-no-10-of-2003/
- Law 180 of 2018 (WIPO Lex): https://www.wipo.int/wipolex/en/legislation/details/19960
- Law 181 of 2018 (WIPO Lex, with Decree 822 of 2019): https://www.wipo.int/wipolex/en/legislation/details/19866 ; Consortio translation: https://consortiolawfirm.com/egyptian-consumer-protection-law-181-2018-english-translation/
- Law 15 of 2004 on E-signature (WIPO Lex): https://www.wipo.int/wipolex/en/legislation/details/13546
- CBE rules for payment service providers: https://www.cbe.org.eg/-/media/project/cbe/page-content/rich-text/payment-system/payment-systems-and-services-oversight/rules-for-licensing-and-registration-of-payment-system-operators.pdf ; CBE payment facilitator regulations: https://www.cbe.org.eg/-/media/project/cbe/listing/circulars/payments-regulations/technical-payment-aggregators-payment-facilitators-regulations_en_pos.pdf
- Egypt National AI Strategy, Second Edition 2025 to 2030: https://ai.gov.eg/SynchedFiles/en/Resources/AIstrategy%20English%2016-1-2025-1.pdf ; MCIT: https://mcit.gov.eg/en/Media_Center/Latest_News/News/68186
- Startup Charter (State Information Service, 7 February 2026): https://sis.gov.eg/en/media-center/news/egypt-launches-1st-national-startup-charter/ ; MPED: https://www.mped.gov.eg/singlenews?id=6973&lang=en

Law-firm and professional notes (dated where the note gives a date)

- EY, Labour Law 14 of 2025 (2025): https://www.ey.com/en_gl/technical/tax-alerts/egypt-enacts-new-labor-law-with-changes-affecting-employers-beginning-1-september-2025
- Andersen Egypt, Labour Law 14 of 2025 (2025): https://eg.andersen.com/egypts-labour-law-14-2025/
- EY, Law 6 of 2025 tax incentives (2025): https://www.ey.com/en_gl/technical/tax-alerts/egypt-introduces-tax-incentives-and-benefits-for-small-enterprises
- Mondaq, Law 6 of 2025 (2025): https://www.mondaq.com/tax-authorities/1791346/new-tax-incentives-in-law-no-6-of-2025-for-small-businesses
- EY, VAT on non-resident digital services: https://www.ey.com/en_gl/technical/tax-alerts/egypt-introduces-vat-guidelines-for-nonresident-providers-of-rem
- KPMG, e-receipts from 15 September 2025 (July 2025): https://kpmg.com/us/en/taxnewsflash/news/2025/07/tnf-egypt-new-taxpayers-required-to-comply-with-mandate-to-issue-electronic-receipts-for-b2c-transactions.html
- Sovos, ETA Decision 281 of 2025: https://sovos.com/regulatory-updates/global-vat/egypt-tax-authority-extends-e-receipt-obligations-for-b2c-transactions/
- EnterpriseAM, freelancer registration (11 October 2026): https://enterpriseam.com/egypt/2026/10/11/your-guide-to-registering-as-a-freelancer-in-egypt/
- Baker McKenzie / Helmy, Hamza & Partners, PDPL update (October 2026): https://www.bakermckenzie.com/en/insight/publications/2026/10/egypt-personal-data-protection-law-update
- Kennedys, PDPL compliance countdown (March 2026): https://www.kennedyslaw.com/en/thought-leadership/article/2026/egypt-s-personal-data-protection-law-the-compliance-countdown-has-begun/
- Amereller, client alert (28 April 2026): https://amereller.com/publication/the-egyptian-personal-data-protection-regime-what-you-need-to-know-ahead-of-31-october-2026/
- Shalakany, Executive Regulations note (December 2025): https://shalakany.com/wp-content/uploads/2025/12/New-Executive-Regulations-for-Egypts-Personal-Data-Protection-Law-.pdf
- Chambers, first look at the Regulations: https://chambers.com/articles/a-first-look-at-egypt-s-personal-data-protection-executive-regulations
- ICLG Data Protection 2026, Egypt: https://iclg.com/practice-areas/data-protection-laws-and-regulations/egypt/
- Recording Law, PDPL summary (status as of 10 September 2026): https://www.recordinglaw.com/world-laws/world-data-privacy-laws/egypt-data-privacy-laws/
- Andersen Egypt, "Are VPNs Legal in Egypt?": https://eg.andersen.com/are-vpns-legal-in-egypt/
- Masaar, website licensing guide: https://masaar.net/en/what-website-owners-need-to-know/
- Lexology, SCMR website licensing (Decree 26 of 2020): https://www.lexology.com/library/detail.aspx?g=a755279c-38df-4c13-9bae-24241535b6a6
- Article 19, analysis of Law 180 of 2018 (November 2018): https://www.article19.org/wp-content/uploads/2019/03/Egypt-Law-analysis-Final-Nov-2018.pdf
- Shalakany, consumer protection regulations: https://shalakany.com/new-consumer-protection-law-executive-regulations/
- Legal 500 Country Comparative Guides 2026, Egypt Artificial Intelligence: https://www.legal500.com/guides/chapter/egypt-artificial-intelligence/
- Legal 500, Egypt Technology M&A (holding structures): https://www.legal500.com/guides/chapter/egypt-technology-ma
- Legal 500 Egypt TMT 2025 (ADSERO-Ragy): https://www.legal500.com/guides/wp-content/uploads/sites/1/2025/08/Egypt-TMT.pdf
- Taylor Wessing, MENA VC 2025, Delaware flips: https://vcmena2025.taylorwessing.com/introduction/delaware-flips
- Andersen Egypt, shareholders' agreements (2026): https://eg.andersen.com/shareholders-agreements-egyptian-law/
- Mondaq, shareholders' agreements under Egyptian law (2026): https://www.mondaq.com/shareholders/1796330/shareholders-agreements-under-egyptian-law
- Consortio, GAFI incorporation steps (27 September 2025): https://consortiolawfirm.com/gafi-company-incorporation-egypt/
- Consortio, joint stock companies (November 2026): https://consortiolawfirm.com/joint-stock-company-egypt/
- PwC Doing Business in Egypt (on ITIDA's site): https://itida.gov.eg/English/Reports/Lists/Reports/Attachments/10/egypt-tax-and-legal-doing-business-guide.pdf
- Clyde & Co, Startup Charter (February 2026): https://www.clydeco.com/en/insights/2026/02/egypt-launches-first-national-startup-charter
- Shura Law Firm, who owns the code: https://shuralawfirm.com/en/who-owns-the-code-the-agreement-every-developer-working-for-your-company-should-sign/
- Employsome, Egypt labour law interview (2026): https://employsome.com/blog/egypt-labour-law-interview/
- EU IP Helpdesk, Egypt IP fiche: https://intellectual-property-helpdesk.ec.europa.eu/document/download/c7b97359-deac-45cc-abc4-6eda5174d11a_en?filename=IP+Country+Fiche_EGYPT_.pdf
- IGBS, trademark registration in Egypt (2026): https://ig-bs.com/articles/how-to-register-trademark-egypt
- IPcrossark, 2026 Egyptian fee reference: https://www.ipcrossark.com/fr/news_detail/355.html

International

- EU AI Act timeline (Commission AI Act Service Desk): https://ai-act-service-desk.ec.europa.eu/en/ai-act/timeline/timeline-implementation-eu-ai-act
- Regulation (EU) 2026/1744 (Digital Omnibus on AI): https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng ; explainer: https://artificialintelligenceact.eu/ai-act-explorer/digital-omnibus/
- Jones Walker, Article 50 still applies (2026): https://www.joneswalker.com/en/insights/blogs/ai-law-blog/yes-august-2-still-matters-the-eu-approved-a-high-risk-ai-delay-but-most-trans.html
- GDPR Art. 27: https://gdpr-info.eu/art-27-gdpr/
- Clyde & Co, Saudi PDPL enforceable (September 2024): https://www.clydeco.com/en/insights/2024/09/saudi-arabia-s-personal-data-protection-law-become
- SDAIA transfer regulation: https://sdaia.gov.sa/Documents/RegulationonPersonalDataEN.pdf
- UAE Federal Decree-Law 45 of 2021: https://uaelegislation.gov.ae/en/legislations/1972/download ; status of its regulations (ITSEC, 23 September 2026): https://itsecnow.com/regulators/pdpl-executive-regulations-2026
- UAE Federal Decree-Law 34 of 2021 (ADGM copy): https://assets.adgm.com/download/assets/Federal+DecreeLaw+No+34+of+2021+On+Countering+Rumors+and+Cybercrimes.pdf/7b3c845c864f11ef8ccdca0b2c1f6c13
- Saudi VPN position (secondary): https://saudilifeguide.com/vpn-in-saudi-arabia-legal-guide/ ; https://vpnksa.com/learn/vpn-legality-ksa/
- US Copyright Office, Part 2 Copyrightability (29 January 2025): https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf
- Thaler v. Perlmutter, D.C. Cir. (18 March 2025): https://media.cadc.uscourts.gov/opinions/docs/2025/03/23-5233.pdf

Licences and provider terms

- Mozilla Trademark Guidelines: https://www.mozilla.org/en-US/foundation/trademarks/policy/ ; Distribution Policy: https://www.mozilla.org/en-US/foundation/trademarks/distribution-policy/
- MPL 2.0 and FAQ: https://www.mozilla.org/en-US/MPL/2.0/ ; https://www.mozilla.org/en-US/MPL/2.0/FAQ/
- GPL-3.0: https://www.gnu.org/licenses/gpl-3.0.html
- Visual Studio Licensing Whitepaper (April 2025): https://visualstudio.microsoft.com/wp-content/uploads/2025/04/Visual-Studio-Licensing-Whitepaper-April2025.pdf ; C++ team blog on Build Tools for open source: https://devblogs.microsoft.com/cppblog/updates-to-visual-studio-build-tools-license-for-c-and-cpp-open-source-projects/
- Common Crawl Terms of Use (last updated 7 March 2024): https://commoncrawl.org/terms-of-use
- Kaggle Terms of Use: https://www.kaggle.com/terms
- Colab Additional Terms (last modified 13 August 2026): https://research.google.com/colaboratory/tos_v6.html ; Colab FAQ (restricted activities): https://research.google.com/colaboratory/faq.html
- Gmail sending limits: https://support.google.com/mail/answer/22839 ; sender guidelines FAQ: https://support.google.com/mail/answer/14229414
- Google Cloud Data Processing Addendum: https://cloud.google.com/terms/data-processing-addendum
- Cloudflare Self-Serve Subscription Agreement (archived copy): https://archive.ph/VFeGU ; additional free accounts (Cloudflare Connect 2026): https://www.cloudflare.com/connect/2026/session/how-to-manage-cloudflare-at-scale-without-overwhelm/
- Paymob CBE payment facilitator licence (Paymob statement): https://woocommerce.com/vendor/paymob/

Name searches (web, 13 December 2026)

- Al Saqr Technologies LLC (UAE): https://saqrtech.com/about-us
- wasl apps (Dubai): https://apps.apple.com/us/developer/wasl/id693990084 ; Wasl AI customer infrastructure: https://www.withwasl.com/ ; Wasl bill-pay app: https://apps.apple.com/us/app/wasl-app/id1369163778
- Sadim Digital Solutions: https://sadimdigital.com/en/ ; Sadeem studio: https://github.com/AbdelFatah-Hany-Aliyan/Sadeem
- Noor Book: https://www.noor-book.com/en
- ShieldApps: https://shieldapps.com/

Repository files read (SaqrCorp, read-only)

- Wasl: `apps/web/src/features/legal/content/{terms,privacy,acceptable-use}.en.md`, `docs/legal/RISK_REGISTER.md`, `docs/legal/WASL_LEGAL_LICENSING.md`, `docs/SECURITY.md`, `docs/DEPLOYMENT.md`, `server/src/waitlist/config.ts`, `server/src/waitlist/run.ts`, `package.json`
- SadimBrowser and SadimBrowser-internal: `README.md`, `docs/DEPENDENCIES.md`, `docs/ARCHITECTURE.md`, `branding/sadim/locales/*/brand.ftl`, `components/tor/tor-bundle.txt`, `vpn/wireproxy.json`
- SShield-Extended: `NOTICE`, `sources.json`, `TRADEMARK.md`, `COMMERCIAL.md`, `README.md`, `AGENTS.md`
- icons.saqrtech.github.io: `NOTICE`, `LICENSE-LUCIDE`, `LICENSE-CC-BY-4.0`, `README.md`, `packages/*/package.json`
- NourSearch: `AGENTS.md`, `sources/feeds.json`, `.agents/memory/common-crawl-index.md`, `worker/src/page.ts`, `worker/src/strings.ts`
- ZakiPipeline: `AGENTS.md`, `docs/RESEARCH.md`, `docs/ROADMAP.md`
- CGS-Research: `AGENTS.md`, `docs/ROADMAP.md` §11, `docs/EVAL.md`
- saqrcorp.github.io: `LICENSE`, `src/pages/en/legal/privacy.astro`, `src/lib/seo.ts`, `src/i18n/en.ts`, `brand/SAQR_TECH.md`, `brand/GROWTH_PLAN.md`, `AGENTS.md`
- Repository visibility checked with `gh repo view`: public are SadimBrowser, SShield-Extended and icons.saqrtech.github.io; the others are private.
