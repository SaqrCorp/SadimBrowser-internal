# R4: Egypt legal setup, money and funding for Saqr Tech

Desk research for Karim Saqr, written 2026-12-18. This is not legal, tax or investment advice: check every point with a licensed Egyptian lawyer and accountant before acting on it.

How to read these notes:

- Each bullet is one fact followed by its source. Unless a bullet says UNVERIFIED, I opened that source on 2026-12-18 (with webfetch, or by downloading the same URL in the research sandbox when webfetch was blocked) and read the stated fact on it.
- UNVERIFIED means I saw the fact only in search results, or the page would not open (403, 404, 429, broken certificate, or script-only content), or the source is a third-party summary I could not check against the original.
- Dates in brackets are the date of the figure or of the page, not the date I read it.
- "My note" marks my own reasoning. It is not a sourced fact.
- Money: EGP is Egyptian pounds. Where a source gives a dollar conversion I keep its own rate.

## 0. Summary of what matters most

- The planned name has a legal problem: California forbids "corporation" in an LLC name outright, and Egypt requires the legal name in Arabic with the company form stated. "Saqr Tech" and "Saqrtech" are already used by a UAE IT company (Al Saqr Technologies LLC, founded 2024, saqrtech.com). See section 1.
- A sole proprietorship (منشأة فردية) is the cheapest registration, but it has no separate legal personality: its income is the owner's personal income, which breaks the standing rule. The rule is only met by a company: a one-person company (EGP 50,000 capital paid in full), an LLC (two or more partners, no statutory minimum capital) or a joint stock company (three founders, EGP 250,000 issued capital). See section 2.
- The Startup Charter was launched on 7 February 2026 (not 2025). Its Startup ID needs a company in an "investment-ready" legal form, under 7 years old. The tax part rests on Law 6 of 2025, in force since 1 March 2025. See section 2.4.
- Egypt's data protection law is now fully enforceable: the executive regulations (Decree 816 of 2025) were issued in November 2025, and the one-year grace period ended on 1 November 2026. Processing personal data needs a licence from the Personal Data Protection Center, even when the fee is waived. See section 4.
- Lemon Squeezy no longer accepts new sellers and shuts down on 31 March 2027. Paddle and Polar can pay sellers in Egypt, but they pay the account holder, so before registration that means personal income. See section 5.
- Egypt joined Horizon Europe on 22 October 2025, which opens EU grants such as the EIC Pre-Accelerator (EUR 500,000 to 1 million per company in the 2027 call) to Egyptian SMEs. NLnet grants (EUR 5,000 to 50,000) are open to individuals with open-source projects such as Sadim and SShield. See section 7.
- Google Summer of Code 2027 asks for a community with 1.5 years of history and at least two mentors, so Sadim and SShield are too young for 2027. Outreachy now costs the community USD 8,000 to 10,000 per intern. See section 8.

## 1. The name "Saqr Technologies Corporation LLC"

### 1.1 California (Corporations Code 17701.08)

- An LLC name must contain "limited liability company", "L.L.C." or "LLC" (section 17701.08(a)) (https://california.public.law/codes/corporations_code_section_17701.08, a mirror of the official text, marked verified Dec. 10, 2026).
- An LLC name "shall not include the words 'bank,' 'trust,' 'trustee,' 'incorporated,' 'inc.,' 'corporation,' or 'corp.'" (section 17701.08(e)) (same source).
- The official page is https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CORP&sectionNum=17701.08. ; it returned 403 to me, so I read the mirror above.
- My note: "Saqr Technologies Corporation LLC" cannot be registered as a California LLC.

### 1.2 Delaware (6 Del. C. 18-102)

- An LLC name must contain "Limited Liability Company", "L.L.C." or "LLC"; may contain a member's or manager's name; must be distinguishable on the state's records; may contain "Company", "Association", "Club", "Foundation", "Fund", "Institute", "Society", "Union", "Syndicate", "Limited", "Public Benefit" or "Trust"; and shall not contain "bank" except in listed cases (https://delcode.delaware.gov/title6/c018/sc01/index.html).
- The statute does not list "Corporation" either as allowed or as banned (same source).
- The Division of Corporations' name-reservation page repeats section 18-102 for LLCs and adds that it "reserves the right to review each name reservation" (https://icis.corp.delaware.gov/ecorp/Disclaimer.aspx).
- UNVERIFIED: secondary guides say Delaware will not accept "Inc.", "Corp.", "Incorporated" or "Corporation" anywhere in an LLC name (https://llcattorney.com/states/de/llc-search-delaware, https://www.bizreport.com/delaware-business-name-search-llc). I found no official Delaware text saying this.
- My note: even where it might pass, "Corporation" plus "LLC" names two legal forms at once; investors and banks will read it as an error.

### 1.3 Egypt: rules for the name

- Companies Law 159 of 1981, Article 4: an LLC has at most 50 partners, cannot raise money by public subscription, cannot issue tradable shares or bonds, and "shall have a special name that may be derived from the object thereof and the address may include a partner(s) name" (GAFI's official English translation: https://gafiadmin.gafi.gov.eg/style-library/ExtractedVirtualLibraries/4084/7866324e43054ac6af847bd23fb4a2f7/CompaniesLaw159_EN/CompaniesLaw159_EN.pdf).
- Same law, Article 4 bis (added by Law 4 of 2018): a single member company's name is derived from its object or its founder's name, and "shall be followed by a phrase indicating that such company is a single member limited liability company" (same source).
- In practice the LLC name is followed by "Limited Liability Company" (شركة ذات مسئولية محدودة) (https://www.oafegypt.com/en/blog/how-to-set-up-llc-egypt, Oct 30, 2026).
- UNVERIFIED: I found no Egyptian legal text fixing the short form «ش.ذ.م.م»; it is the common abbreviation of شركة ذات مسئولية محدودة in practice. Do not confuse it with «ش.م.م», which in Egyptian usage is the short form for an Egyptian joint stock company (UNVERIFIED).
- Arabic is required: Law 115 of 1958 as amended by Law 102 of 1976, Article 3, says names, signatures, words, letters, figures, shop addresses, seals and visible inscriptions belonging to Egyptians must be written in Arabic; a name in a foreign language may be registered beside the Arabic one, on condition that the Arabic is larger and more prominent (French translation by Laval University's CEFAN: https://www.axl.cefan.ulaval.ca/afrique/egypte-loi-arabe-1976.htm; Law 115 itself: https://axl.cefan.ulaval.ca/afrique/egypte-loi-arabe-1958.htm).
- A 2021 draft "Arabic language" law proposed in parliament would replace Law 115 of 1958; I found nothing showing it was enacted (UNVERIFIED) (https://www.vetogate.com/4470234, Nov 25, 2021).
- Incorporation needs a certificate of non-confusion of the company's name (شهادة عدم الالتباس), approved by the commercial register (https://www.legal500.com/intelligence/egypt/corporate-commercial-law/how-to-establish-one-person-company-opc).
- UNVERIFIED: GAFI moved this certificate and trade name reservation online through the Digital Egypt portal (the article body did not load: https://www.arabfinance.com/en/news/newdetails/gafi-rolls-out-digital-service-for-trade-name-reservation-via-digital-egypt-portal).
- One third-party guide gives the name reservation fee as EGP 107 (https://www.deel.com/blog/sole-proprietorship-egypt/, third-party, date not shown).
- My note: in Egypt the legal name would be an Arabic name such as «صقر للتكنولوجيا ش.ذ.م.م» with an English version beside it. An English "Corporation" on an LLC suggests a different form; I found no rule that bans it outright, but GAFI's non-confusion review could refuse it (UNVERIFIED).

### 1.4 Existing companies and marks using the name

- Al Saqr Technologies LLC: "Founded in 2024 · Headquartered in the UAE", IT and IT-enabled services (ERP, CRM, HRMS, van-sales software, web and mobile apps), alliance partners in Saudi Arabia, Oman, Qatar, Bahrain and Kuwait; it uses the domain saqrtech.com and the short name "Saqrtech" (https://saqrtech.com/about-us).
- UNVERIFIED: directory listings place Al Saqr Technologies in Sharjah Publishing City Free Zone (https://www.yellowpages-uae.com/uae/al-saqr-technologies).
- SAQR is also the name of an AI-based social media analytics platform built by the Qatar Computing Research Institute (HBKU), licensed for distribution to ADGS in June 2022 (https://www.gulf-times.com/story/718655/qcri-achieves-new-milestone-with-saqr-technology, Jun 6, 2022).
- Egypt, UNVERIFIED: a security-systems company called «شركة صقر تكنولوجي للأنظمة الأمنية» in 10th of Ramadan City has a Facebook page (https://www.facebook.com/100077125879477).
- UNVERIFIED: "Saqr Technology Solutions", an automation and electrical engineering firm with a French-language site (https://saqrts.com/, returned 403).
- UNVERIFIED: "SAQR AlKhorayef Investment Company", a Saudi family-office platform (https://www.zoominfo.com/c/saqr/482815282).
- United States: not checked. The USPTO search (https://www.uspto.gov/trademarks/search) needs a browser session I could not run, so any US conflict is UNVERIFIED. Egypt's trademark register was not searched either (UNVERIFIED).
- My note: "Saqr Tech" already collides in the Gulf with a software company, in a field close to Wasl's. A trademark search in Egypt, the UAE and the US (classes 9 and 42) is worth doing before paying for registration.

## 2. Registering in Egypt

### 2.1 The legal forms

Sole proprietorship (منشأة فردية)

- Not a company: it is the owner and the activity; no capital; liability is unlimited, so debts can reach personal assets; registering the commercial register and tax card costs about EGP 500 to 1,000 (https://www.babelsoftco.com/how-to-establish-a-company-in-egypt/, Jun 27, 2026, third-party).
- GAFI states "2 Hours E-incorporation for Sole Proprietorship" (https://www.gafi.gov.eg/, read 2026-12-18).
- Since 26 November 2026 a sole proprietorship can convert into any company form while keeping its commercial register number, if debts are settled or creditors consent, a registered valuer and an auditor report, and the activity and address stay the same (Decree 457 of 2026, analysed at https://amr.law/insights/egypt-companies-law-executive-regulations-amendments-decree-457-2026, Nov 27, 2026).
- My note: its income is the owner's personal income, so it does not meet the rule "no income paid to me as a person".

One-person company (شركة الشخص الواحد), Law 4 of 2018

- Capital is wholly owned by one natural or legal person; the founder is liable only up to the capital; the minimum capital is set by the Executive Regulations and must be paid in full at incorporation (Law 159, Article 4 bis, GAFI translation: https://gafiadmin.gafi.gov.eg/style-library/ExtractedVirtualLibraries/4084/7866324e43054ac6af847bd23fb4a2f7/CompaniesLaw159_EN/CompaniesLaw159_EN.pdf).
- The minimum is EGP 50,000, deposited in full in a bank before incorporation (https://www.legal500.com/intelligence/egypt/corporate-commercial-law/how-to-establish-one-person-company-opc, Sadany law firm, undated).
- Conflict: one third-party guide says EGP 1,000 (https://www.deel.com/blog/sole-proprietorship-egypt/). The Decree 457 of 2026 analysis I read lists no change to this minimum (UNVERIFIED that it is unchanged).

Limited liability company (ش.ذ.م.م)

- 2 to 50 partners; liability limited to each partner's share; a licensed auditor audits the annual accounts; registration at GAFI takes about one working day once the file is complete, bank account and tax registration "usually takes a few weeks" (https://www.oafegypt.com/en/blog/how-to-set-up-llc-egypt, Oct 30, 2026).
- No statutory minimum capital: "A limited liability company ... shall have a capital to be specified by the partners in the company's articles of incorporation" (Law 159, Article 116 as amended, GAFI translation, link above).
- A law firm advises about EGP 50,000 anyway, because banks class very low-capital companies as high risk in KYC (https://consortiolawfirm.com/minimum-capital-requirements-egypt-foreign-investors/, 2026).
- A partner selling a stake must first offer it to the other partners (right of recovery) (Law 159, Articles 4 and 118, GAFI translation).
- An LLC cannot issue preferred quotas; this is one reason venture investors put a foreign holding company above the Egyptian one (https://www.legal500.com/guides/chapter/egypt-technology-ma, 2026).
- Conflict: one lawyer's site lists an LLC minimum of EGP 50,000 (https://lawyer-secretary.com/en/company-cost-egypt); that contradicts Article 116 above.

Joint stock company (شركة مساهمة)

- At least three founders, minimum issued capital EGP 250,000, a board of at least three and an auditor (https://consortiolawfirm.com/joint-stock-company-egypt/, reviewed November 2026).
- Cash shares: at least 10% of nominal value paid on subscription, 25% within three months of incorporation, the rest within five years (Decree 457 of 2026 alignment, https://amr.law/insights/egypt-companies-law-executive-regulations-amendments-decree-457-2026).
- A JSC may issue preference shares and adopt an employee share plan (https://www.legal500.com/guides/chapter/egypt-technology-ma).

### 2.2 Cost and time to register (2025 to 2026)

- Statutory incorporation fee: one per mille of issued capital (of paid-up capital for LLCs and one-person companies), at least EGP 100 and at most EGP 1,000; signature authentication on the articles: 0.25% of capital, at most EGP 1,000 (Law 159, GAFI translation, link above). The translation writes "one per mille percent (0.001%)"; one per mille is 0.1%.
- GAFI advertises "1 Business Day to Incorporate Companies" and reports 50,607 companies incorporated in FY 2025/26 (https://www.gafi.gov.eg/, read 2026-12-18).
- The Startup Charter promises incorporation within 24 hours through one electronic window (full charter text: https://fintechgate.net/2026/02/07/%D8%A8%D9%88%D8%A7%D8%A8%D8%A9-fintech-gate-%D9%86%D9%86%D9%81%D8%B1%D8%AF-%D8%A8%D9%86%D8%B4%D8%B1-%D8%A7%D9%84%D9%86%D8%B5-%D8%A7%D9%84%D9%83%D8%A7%D9%85%D9%84-%D9%84%D9%80%D9%85/, Feb 7, 2026).
- Third-party all-in estimates (government fees plus lawyer, excluding capital):
  - LLC: EGP 8,000 to 15,000, 7 to 14 days (https://lawyer-secretary.com/en/company-cost-egypt, mid-2026 exchange rate about 50 EGP per USD).
  - One-person company: government fees about EGP 5,500 to 10,500; LLC from about EGP 6,000 (https://www.babelsoftco.com/how-to-establish-a-company-in-egypt/, Jun 27, 2026).
  - UNVERIFIED: government fees EGP 12,052 plus EGP 4,000 professional fee, EGP 1,000 expenses and EGP 2,000 auditor certificate (https://miaartax.com/establishment-cost, page is script-only).
  - UNVERIFIED: lawyer and chartered accountant package for incorporation plus tax card, EGP 10,000 (https://hqspace.net/ar/government-fees, page is script-only).
- My note: plan on roughly EGP 10,000 to 20,000 one-off plus the capital deposit (EGP 50,000 for a one-person company), and a few weeks before the bank account, tax card and e-invoicing are all working.

### 2.3 Yearly costs once registered

- Owner's own social insurance: business owners in the listed categories insure themselves, choosing a contribution income between EGP 3,000 and 16,700 a month in 2026 and paying 21% of it (https://npiegypt.com/articles/social-insurance/social-insurance-employers-business-owners-egypt, Oct 9, 2026). My arithmetic: EGP 630 to 3,507 a month, at least EGP 7,560 a year.
- Employees: the employee pays 11% and the employer 18.75% of the insurable wage, 29.75% in total (https://www.legal500.com/intelligence/egypt/employment-and-hr/social-insurance-in-egypt).
- From 1 January 2026 the insurable wage runs from EGP 2,700 (up from 2,300) to EGP 16,700 (up from 14,500) a month (National Organization for Social Insurance: https://www.nosi.gov.eg/ar/News/Pages/2025-11-30.aspx, Nov 30, 2025).
- Simplified tax, Law 6 of 2025: in force from 1 March 2025 for businesses with turnover up to EGP 20 million, registered or not, on request to the Tax Authority; income tax becomes 0.4% to 1.5% of turnover (https://www.ey.com/en_gl/technical/tax-alerts/egypt-introduces-tax-incentives-and-benefits-for-small-enterprises).
- Law 6 of 2025 rates by turnover: 0.4% up to EGP 500,000; 0.5% from 500,000 to 2 million; 0.75% from 2 to 3 million; 1% from 3 to 10 million; 1.5% from 10 to 20 million; plus no tax audit for five years and stamp and registration exemptions (https://enterpriseam.com/egypt/2026/10/11/your-guide-to-registering-as-a-freelancer-in-egypt/, Oct 11, 2026).
- VAT: selling apps or software carries the general 14% rate; registration is needed once revenue passes EGP 500,000 (same EnterpriseAM source).
- New company filings under Decree 457 of 2026: approved financial statements within one week of the general assembly, and headcount, investment and branch data within one month of the financial year-end, on a GAFI platform once it launches; existing companies must amend their articles by 26 November 2027 (https://amr.law/insights/egypt-companies-law-executive-regulations-amendments-decree-457-2026).
- An LLC needs a licensed auditor for its annual accounts (https://www.oafegypt.com/en/blog/how-to-set-up-llc-egypt).
- Accountant: UNVERIFIED third-party figures of EGP 3,000 to 5,000 a month for an entry-level accountant (https://en.simengqifu.com/EgyptCompany/11709.html) and EGP 5,000 to 15,000 a year for annual maintenance (https://lawyer-secretary.com/en/company-cost-egypt, figure seen in search results, not on the part of the page I read).
- My note: the fixed floor for a one-owner company is roughly the owner's insurance (at least EGP 7,560 a year) plus accountant and auditor fees, before any salary.

### 2.4 The Startup Charter (ميثاق الشركات الناشئة)

- Date: unveiled in early February 2026 (https://www.clydeco.com/en/insights/2026/02/egypt-launches-first-national-startup-charter, Feb 18, 2026); the launch was on Saturday 7 February 2026 under the Prime Minister (Egypt State Information Service, UNVERIFIED because its certificate failed: https://sis.gov.eg/ar/%D8%A7%D9%84%D9%85%D8%B1%D9%83%D8%B2-%D8%A7%D9%84%D8%A5%D8%B9%D9%84%D8%A7%D9%85%D9%8A/%D8%A7%D9%84%D9%81%D8%B9%D8%A7%D9%84%D9%8A%D8%A7%D8%AA/%D8%A5%D8%B7%D9%84%D8%A7%D9%82-%D9%85%D9%8A%D8%AB%D8%A7%D9%82-%D8%A7%D9%84%D8%B4%D8%B1%D9%83%D8%A7%D8%AA-%D8%A7%D9%84%D9%86%D8%A7%D8%B4%D8%A6%D8%A9-%D9%81%D9%8A-%D9%85%D8%B5%D8%B1/).
- Targets over five years: 5,000 startups supported, USD 1 billion mobilised, 500,000 jobs (Clyde & Co, link above).
- Definition of a startup: incorporated less than 7 years ago, built on technology or intellectual property, with an "investment ready" legal structure, innovative, able to scale, meeting a clear market need (Clyde & Co).
- Startup label: the Startup Classification Certificate (Startup ID) from the MSME Development Agency; fast track in 5 working days for startups nominated by accredited funds, incubators or accelerators, standard track in 14 days; valid 3 years, then renewed every 2 years until the company is 7 years old (https://startup.gov.eg/startupid-eng).
- Listed incentives and measures: the simplified tax of Law 6 of 2025; specialised tax offices for certified startups; a dedicated email channel to labour and social insurance offices; easier import of electronic equipment; liquidation within 90 days; access to government tenders; partial support for staff training costs; exemption from IP filing fees; permission for more than 10% foreign employees (Clyde & Co).
- Clyde & Co describes the incentives as "going to be issued" for qualifying companies, so not all were in force at launch (Clyde & Co).
- Faster registration: incorporation within 24 hours through one electronic window (charter text, https://fintechgate.net/2026/02/07/%D8%A8%D9%88%D8%A7%D8%A8%D8%A9-fintech-gate-%D9%86%D9%86%D9%81%D8%B1%D8%AF-%D8%A8%D9%86%D8%B4%D8%B1-%D8%A7%D9%84%D9%86%D8%B5-%D8%A7%D9%84%D9%83%D8%A7%D9%85%D9%84-%D9%84%D9%80%D9%85/).
- Use so far: 61 startups certified between February and 16 May 2026 (https://www.youm7.com/story/2026/5/16/%D9%86%D8%A7%D8%A6%D8%A8-%D8%B1%D8%A6%D9%8A%D8%B3-%D8%A7%D9%84%D9%88%D8%B2%D8%B1%D8%A7%D8%A1-%D9%84%D9%84%D8%B4%D8%A6%D9%88%D9%86-%D8%A7%D9%84%D8%A7%D9%82%D8%AA%D8%B5%D8%A7%D8%AF%D9%8A%D8%A9-%D9%8A%D8%B4%D8%A7%D8%B1%D9%83-%D9%81%D9%8A-%D8%AA%D9%81%D8%B9%D9%8A%D9%84-%D9%85%D9%8A%D8%AB%D8%A7%D9%82-%D8%A7%D9%84%D8%B4%D8%B1%D9%83%D8%A7%D8%AA/7417645, May 16, 2026).
- Foreign currency: I found no foreign-currency rule for startups in the charter texts I opened (Clyde & Co, the FinTech Gate full text, startup.gov.eg). UNVERIFIED that there is none. The Central Bank of Egypt is a member of the ministerial group behind it (FinTech Gate text).
- A September 2026 analysis argues that currency and repatriation risk is what pushes investors to hold Egyptian startups through DIFC or ADGM companies, and that this question remains open after the charter (https://techscoop.io/government/egypt-startup-charter-currency-not-startup-problem, Sep 3, 2026).
- Is it in force? My note: it is a government policy charter, not a law. The Startup ID process is running, and its tax incentive rests on Law 6 of 2025, which is in force. The Startup ID needs a company in an investment-ready legal form, so it does not help before registration.

## 3. Registering abroad

### 3.1 Delaware through Stripe Atlas

- Atlas forms a Delaware C corporation or LLC for USD 500, including the Delaware filing and state fees and the first year of registered agent service; after the first year the registered agent costs USD 100 a year; Atlas also files the 83(b) election and obtains the tax ID (https://stripe.com/atlas).
- Delaware LLCs pay an annual tax of USD 300 for the prior year, due on or before 1 June, with no annual report (https://corp.delaware.gov/faqs/).
- Delaware corporations pay a USD 50 annual report fee plus franchise tax, due 1 March: minimum USD 175 under the Authorized Shares Method, minimum USD 400 under the Assumed Par Value Capital Method, maximum USD 200,000 (https://corp.delaware.gov/paytaxes/).
- Form 5472: a foreign-owned U.S. disregarded entity (for example a single-member LLC owned by a non-US person) has been treated as a corporation for this reporting since tax years beginning in 2017, and 25% foreign-owned U.S. corporations also file (https://www.irs.gov/instructions/i5472, revision December 2026).
- "A penalty of $25,000 will be assessed on any reporting corporation that fails to file Form 5472 when due and in the manner prescribed", and the penalty also applies for failing to keep the required records (same IRS page).
- The filing is needed when there are reportable transactions with the related party; for a foreign-owned disregarded entity this includes the Part V transactions with its owner (same IRS page). My note: a one-owner LLC usually has some each year (for example the owner paying its fees), so expect to file every year; confirm with a US tax preparer.
- My note on yearly floor: an Atlas LLC costs about USD 100 (agent) plus USD 300 (Delaware) a year plus a Form 5472 filing; an Atlas C corporation about USD 100 plus USD 225 to 450 or more in Delaware fees, plus Form 1120 and possibly Form 5472. Egyptian tax residence and permanent-establishment questions for a foreign company run from Egypt were not researched (UNVERIFIED).

### 3.2 ADGM and DIFC

- ADGM tech start-up licence: USD 1,500 for new registrations and renewals from January 2025 (up from USD 1,000), plus a USD 300 data protection fee (https://www.adgm.com/media/announcements/adgm-reduces-commercial-licence-fees-from-january-2025).
- The tech start-up incentive lasts 3 years, after which companies pay the standard fees of their category (ADGM schedule of fees 2025: https://assets.adgm.com/download/assets/Schedule+of+Fees+2025.pdf/6f25a452823d11ef808c3e0446867bce).
- Standard non-financial (Category B) entity: USD 5,800 total at initial registration, including a USD 4,800 business activity fee and the USD 300 data protection fee (same schedule).
- UNVERIFIED: DIFC's Innovation Licence is "subsidised for a period of 2 to 5 years at USD 1,500 per annum" (https://www.difc.com/business/establish-a-business/innovation-licence, rate-limited with error 429 when I tried).

### 3.3 When investors want a holding company abroad (the "flip")

- Over the past five years, VC-backed Egyptian tech startups have commonly used two tiers: a foreign holding company over an Egyptian operating company, held in Delaware, Cayman, the Netherlands, Mauritius, ADGM, DIFC or other UAE free zones (https://www.legal500.com/guides/chapter/egypt-technology-ma, 2026).
- The holding tier exists because international venture documents are put in place at holding level, an Egyptian LLC cannot issue preferred quotas, and its quota transfers carry the other partners' pre-emption right (same source).
- Employee equity is normally granted at holding level as options or RSUs, with four-year vesting and a one-year cliff (same source).
- MENA startups first structured as ADGM companies "flip" to a Delaware corporation when they raise from US institutional investors (Taylor Wessing: https://vcmena2025.taylorwessing.com/introduction/delaware-flips).
- Y Combinator: no need to incorporate before applying; a company incorporated outside the US, Canada, Singapore or the Cayman Islands must create a parent in one of those places to take part (https://www.ycombinator.com/faq).
- MAGNiTT's research manager names "currency exposure" among the reasons investors stay cautious on Egypt (https://enterpriseam.com/egypt/2026/01/13/egypt-closed-69-vc-transactions-last-year-the-most-among-its-african-peers/, Jan 13, 2026).
- My note: a flip is typically asked for at the first institutional round with foreign money, not at the idea stage; doing it before any investor asks costs money every year.

## 4. Data protection: Law 151 of 2020

- The law was issued at the Presidency on 13 July 2020 (English text: https://www.acc.com/sites/default/files/program-materials/upload/Data%20Protection%20Law%20-%20Egypt%20-%20EN%20-%20MBH.PDF, UNVERIFIED, seen in search results) and published on 15 July 2020 (https://masaar.net/ar/egypt_laws/%D9%82%D8%A7%D9%86%D9%88%D9%86-%D8%AD%D9%85%D8%A7%D9%8A%D8%A9-%D8%A7%D9%84%D8%A8%D9%8A%D8%A7%D9%86%D8%A7%D8%AA-%D8%A7%D9%84%D8%B4%D8%AE%D8%B5%D9%8A%D8%A9/, UNVERIFIED).
- Executive regulations: Ministerial Decision 816 of 2025 started a one-year compliance grace period (https://cms.law/en/are/legal-updates/egypt-s-pdpl-executive-regulations-issued-one-year-compliance-countdown-begins, Jan 13, 2026).
- The regulations were published in Al-Waqa'i' al-Misriyya, Issue 244, Supplement A, on 1 November 2025 (UNVERIFIED, from a translation seen in search results: https://www.thesedonaconference.org/sites/default/files/meeting_paper/7.4%20Egypt%20Personal%20Data%20Protection%20Law%20-%20Executive%20Regulations.pdf).
- The grace period ended and full compliance has been required since 1 November 2026 (https://www.aoshearman.com/en/insights/ao-shearman-on-data/egypt-personal-data-protection-law-grace-period-ends-and-full-compliance-is-required).
- Licences: controllers and processors must hold a licence or permit from the Personal Data Protection Center (PDPC); sensitive data, cross-border transfers, direct electronic marketing and visual surveillance in public places need specific licences or permits (A&O Shearman, link above).
- Review takes 90 working days once an application is complete; fees depend on activity and data volume (CMS, link above).
- A data user must appoint and register an independent, qualified data protection officer; a controller or processor with no establishment in Egypt must appoint a PDPC-approved representative (A&O Shearman).
- Fee caps in the law (Article 26): a licence fee may not exceed EGP 2,000,000 and a permit or accreditation fee EGP 500,000 (English translation of the law: https://eg.andersen.com/wp-content/uploads/2025/06/Law-No.-151-OF-2020.pdf).
- Regulations, Article 19: holders of 1 to 100,000 personal data records are exempt from licence fees; above that, annual fees rise with the number of records (https://chambers.com/articles/a-first-look-at-egypt-s-personal-data-protection-executive-regulations).
- Fees start at about EGP 200 for 101,000 to 200,000 records and reach a cap of about EGP 2 million above 5 million records (https://www.techhiveadvisory.africa/insights/review-of-egypts-executive-regulation-for-the-personal-data-protection-law).
- Regulations, Article 27: a cross-border transfer licence costs 50% of the controller or processor licence fee (Chambers, link above).
- Data subjects pay for requests at a PDPC-set fee capped at EGP 20,000, except breach notifications (A&O Shearman).
- Breaches: 72 hours to notify the Center, then data subjects within 3 working days (TechHive, link above).
- Penalties in the law (Andersen translation, link above):
  - Article 36: processing for gain or to harm the data subject, at least six months' prison and/or EGP 200,000 to 2,000,000.
  - Article 37: unlawfully refusing data subject rights, EGP 100,000 to 1,000,000.
  - Article 40: a data protection officer failing duties, EGP 200,000 to 2,000,000, or EGP 50,000 to 500,000 if by negligence.
  - Article 42: breaking the cross-border transfer rules, at least three months' prison and/or EGP 500,000 to 5,000,000.
  - Article 43: breaking the electronic marketing rules, EGP 200,000 to 2,000,000.
  - Article 45: breaking the licence, permit or accreditation rules, EGP 500,000 to 5,000,000.
- UNVERIFIED and conflicting: an April 2026 client alert gives a licence fee of EGP 50,000 for legal entities and EGP 5,000 for natural persons (https://2713ae74.delivery.rocketcdn.me/wp-content/uploads/2026/04/CA_Egyptian-Personal-Data-Protection-Law.pdf).
- My note: Wasl accounts, Nour sign-ins, Community members and waitlists are personal data stored on Cloudflare outside Egypt, so both a controller licence (fee-free under 100,000 records) and the cross-border transfer rules apply. SaqrCorp/SShield-Extended `AGENTS.md` (section 7) already notes that a PDPL licence is needed before a paid service processes personal data.

## 5. Money without a registered company

### 5.1 Is it legal to take payments as an unregistered person?

- The Tax Authority taxes freelance and online earnings as income from "non-commercial professions" under Part Four of Income Tax Law 91 of 2005, including money from foreign clients when Egypt is the centre of the work (https://enterpriseam.com/egypt/2026/10/11/your-guide-to-registering-as-a-freelancer-in-egypt/, Oct 11, 2026).
- Under Article 25 of the Unified Tax Procedures Law, a person has 30 days from starting work to register with the tax office (same source).
- Individuals can use the Law 6 of 2025 turnover tax (0.4% to 1.5%) if turnover is EGP 20 million or less (same source).
- My note: taking payments without a tax file is not compliant, and taking them with a personal tax file is personal income, which the standing rule forbids. Under the rule, no product should take money before the company exists.

### 5.2 Merchant-of-record services and payouts to Egypt

- Paddle "works with software businesses anywhere in the world" except a list of unsupported countries; Egypt is not on that list (https://www.paddle.com/help/start/intro-to-paddle/which-countries-are-supported-by-paddle).
- Paddle pays out once a month, by the 15th, by wire transfer or Payoneer, with a minimum threshold of USD 100; a USD 15 SWIFT fee may apply in some countries (https://www.paddle.com/help/manage/get-paid/when-and-how-do-i-get-paid).
- Paddle's price is 5% plus 50 cents per checkout transaction (https://www.paddle.com/pricing).
- UNVERIFIED: Paddle does not require a separate legal entity; individuals and sole traders can sell (https://help.boathouse.co/guides/beginners-guide-to-paddle/faq-can-i-sell-via-paddle-as-an-individual, third-party).
- Lemon Squeezy "is no longer accepting new sign-ups and will shut down on March 31, 2027"; existing sellers move to Stripe Managed Payments (https://docs.lemonsqueezy.com/migration/guide).
- Egypt is on Lemon Squeezy's bank payout list, but that no longer matters for new sellers (https://docs.lemonsqueezy.com/help/getting-started/supported-countries).
- Stripe Managed Payments handles sales tax and VAT in more than 80 countries (https://docs.stripe.com/payments/managed-payments); I could not confirm that sellers based in Egypt are eligible (UNVERIFIED).
- Stripe is not available to businesses registered in Egypt (https://www.kashier.io/blog/best-payment-gateways-egypt, checked by its authors on 23 Nov 2026).
- Polar acts as merchant of record and pays out through Stripe Connect Express; Egypt is on its payout country list (https://polar.sh/docs/merchant-of-record/supported-countries).
- UNVERIFIED: Gumroad pays by PayPal where bank payouts are not available, and its PayPal Connect checkout is not offered to creators in Egypt (https://gumroad.com/help/article/13-getting-paid, https://gumroad.com/help/article/275-paypal-connect; both pages are script-only).
- UNVERIFIED: an Egypt-registered PayPal account can receive money and withdraw it to a confirmed Visa card or bank account, with an EGP 125 bank withdrawal fee (https://foundlie.com/blog/paypal-in-egypt-withdrawals-fees-and-limits, https://www.lilachbullock.com/paypal-in-egypt/; PayPal's own Egypt pages returned 403).
- UNVERIFIED: Payoneer accounts registered in Egypt have paid 4% to withdraw into a different currency since 20 January 2026 (https://foundlie.com/blog/payoneer-fees).
- My note: every one of these pays the account holder. Before a company exists the account holder is Karim, so the money is personal income.

### 5.3 Paymob

- Paymob's FAQ, as quoted by a competing gateway, says that without a commercial register and tax card, online service needs a national ID and an active website (https://www.kashier.io/blog/best-payment-gateways-egypt, Nov 2026; Paymob's own FAQ page not found, so the direct wording is UNVERIFIED).
- UNVERIFIED: Paymob's point-of-sale sign-up asked for a commercial registration, tax ID and national ID (text seen in search results for https://paymob.com/en/pos-solution, now 404).
- UNVERIFIED: Paymob's reported card rate is 2.75% plus EGP 3 per payment (https://alexandriaoffices.com/en/guides/online-store-legal-checklist-egypt/).
- My note: Wasl's planned paid plans through Paymob fit the company route only; the national-ID route would put the income in Karim's name.

### 5.4 Grants and prizes paid to an individual

- NLnet accepts applications from individuals as well as organisations (https://nlnet.nl/funding/).
- Anyone can express interest in Google's TPU Research Cloud (https://sites.research.google/trc/faq/).
- Hugging Face offers community GPU grants to owners of Spaces (https://huggingface.co/docs/hub/en/spaces-gpus).
- UNVERIFIED for 2026: in 2006 the Tax Authority instructed a 20% deduction at source from competition prizes, in cash or in kind (https://www.almasryalyoum.com/news/details/2135804).
- My note: compute grants (TPU Research Cloud, Hugging Face GPU time) are in kind, not income. A cash grant to Karim personally would be personal income under the rule.

## 6. Investment in Egypt and MENA

### 6.1 Funding totals

- Egypt 2025 (MAGNiTT): USD 304 million in VC across 69 transactions, down 11% from 2024; 12 VC-backed M&A deals; pre-seed and seed slowed while Series A nearly tripled in value across five deals (https://enterpriseam.com/egypt/2026/01/13/egypt-closed-69-vc-transactions-last-year-the-most-among-its-african-peers/, Jan 13, 2026).
- Same article: the Middle East raised a record USD 3.4 billion in 2025; Saudi Arabia USD 1.7 billion and the UAE USD 1.6 billion; "Investors are being selective, but they are writing larger checks where conviction is higher" (MAGNiTT's Farah El Nahlawi).
- MENA 2025 (Wamda): 647 startups raised USD 7.5 billion, of which USD 4 billion was debt; Egypt third with USD 263 million across 89 deals (https://www.wamda.com/2026/01/record-year-mena-startups-funding-climbs-7-5-billion-n-2025).
- UNVERIFIED: Egypt's planning ministry put Egyptian startup investment at USD 614 million in 2025 (headline seen on Ahram Online, page returned 403: https://english.ahram.org.eg/NewsContentP/3/562024/Business/Egypt-launches-Startup-Charter-to-boost-entreprene.aspx).
- First half of 2026: Wamda counted USD 1.7 billion across 242 rounds in MENA (down 18%), with Egypt at USD 158.9 million across 29 deals (down 11%); MAGNiTT counted USD 1.35 billion across 214 transactions (down 22%), with Egypt at USD 142 million (down 29%) (https://egyvantage.com/capital/egypt-startup-funding-h1-2026, figures as of Aug 4, 2026).

### 6.2 Investors and programmes

Egypt-based

- Flat6Labs Cairo, UNVERIFIED: "EGP 500k up to 750k of cash funding plus our program value, in exchange for 10% stake of equity" (text seen in search results for https://www.flat6labscairo.com/offering/funding/; the site served an image instead of the page).
- F6 Ventures runs "a high-volume, small-check strategy" for early-stage teams (MAGNiTT comment in the EnterpriseAM article above).
- Falak Startups invests in Egyptian startups (https://falakstartups.com/, no amounts on the page). UNVERIFIED: tickets "up to 2,000,000 EGP" (Falak's LinkedIn description, https://www.linkedin.com/company/falakstartups) and 4% to 8% equity under its earlier accelerator model (https://www.openvc.app/fund/Falak%20Startups).
- Cairo Angels: its Cairo Angels Syndicate Fund, a Delaware-based angel fund, invests tickets of USD 100,000 to 250,000 in early-stage startups (https://www.wamda.com/2021/12/cairo-angels-syndicate-fund-announces-close, Dec 2021; old figure).
- Sawari Ventures: Cairo VC investing in early and growth-stage companies in Egypt, Tunisia and Morocco, 19 companies so far, with a small seed allocation and investments through Flat6Labs (https://www.sawariventures.com/). UNVERIFIED: tickets of USD 1 to 3 million (https://lucidityinsights.com/spotlights/sawari-ventures).
- Algebra Ventures: more than USD 825 million invested in its portfolio companies (https://www.algebraventures.com/). UNVERIFIED: seed and Series A tickets of USD 500,000 to 5 million (https://www.pitchwise.se/investors/algebra-ventures).
- A15: Cairo VC that says it invests "in winners early"; joined the NVIDIA VC Alliance on 20 September 2026 (https://www.a15.com/). UNVERIFIED: tickets of USD 100,000 to 1 million (https://lucidityinsights.com/spotlights/a15-egypt-venture-capital).

Regional and global

- Plus VC: 100 to 120 initial investments averaging USD 100,000 at seed, with follow-on up to USD 0.5 million, up to Series A (https://plus.vc/about).
- 500 Global (Sanabil Accelerator by 500 Global): selected startups may receive an equity investment of USD 100,000 or more (https://500.co/founders/mena/seed-accelerator).
- Google for Startups Accelerator Africa: equity-free; the 2026 cohort ran April to June 2026; "best suited for growth-stage revenue generating tech startups", which should use AI or ML (https://startup.google.com/programs/accelerator/africa/).
- Hub71 Access Programme, pre-seed to Series A: AED 250,000 of in-kind incentives and AED 250,000 in cash for equity through a SAFE note; at least one founder is expected to relocate long-term to Abu Dhabi (https://www.hub71.com/program/access-programme).
- Antler MENAP: an initial USD 180,000 via SAFE for 11%, with up to USD 320,000 more in uncapped follow-on; a full-time in-person residency in Dubai (spring) and Riyadh (fall); its page lists solo founders among those it backs (https://www.antler.co/location/menap).
- UNVERIFIED: an older version of Antler's MENAP page said "we typically do not invest in solo founders after the program" (seen in search results, not on the current page).
- Techstars: USD 220,000, made of USD 20,000 for 5% common stock (post-money convertible equity agreement) and USD 200,000 through an uncapped MFN SAFE (https://www.techstars.com/investment-terms).
- Y Combinator: "We regularly accept solo founders", while advising that one-person startups are hard (https://www.ycombinator.com/faq).

### 6.3 What investors check

- Executed IP assignments from founders and key-employee agreements are closing conditions in Egyptian tech deals; code belongs to the company only as far as written assignments or the employer-ownership rule reach (https://www.legal500.com/guides/chapter/egypt-technology-ma, 2026).
- "Undocumented equity promises to early employees are a recurrent finding" in diligence (same source).
- International venture documents are signed at the holding-company level, which is why the cap table usually sits in a Delaware, Cayman, ADGM or DIFC company (same source).
- UNVERIFIED: standard checklists ask for the certificate of incorporation, a capitalization table, founder stock and vesting agreements, and invention assignments from everyone who wrote code (YC: https://www.ycombinator.com/library/3h-series-a-diligence-checklist; Cooley: https://www.cooleygo.com/documents/sample-vc-due-diligence-request-list/; both pages are script-only or downloads).
- Programmes that need a company: Egypt's Startup ID (an "investment-ready" legal form), Hub71 (cash through a SAFE), Antler (investment in "your new company"), NVIDIA Inception and Cloudflare for Startups (incorporation dates), per the pages cited in sections 2.4, 6.2 and 7.
- My note on traction: MAGNiTT's comment that money concentrates in fewer, more mature companies means a pre-seed raise in Egypt needs proof of use, such as weekly active users, retention and early revenue. Saqr Tech's own plans already use 20 weekly Wasl users as a gate (Actopoth waits for it: SaqrCorp/Actopoth `AGENTS.md`, citing SaqrCorp/Wasl `docs/GROWTH_STUDY.md` section 11).

### 6.4 Solo founders

- The share of new US startups with a solo founder rose from 23.7% in 2019 to 36.3% in the first half of 2025; solo-led companies were 30% of startups founded in 2024 but received only 14.7% of cash raised in priced equity rounds that year (https://carta.com/data/solo-founders-report/, Dec 9, 2025).
- Y Combinator and Antler both state that they accept solo founders (links in 6.2).

## 7. Non-dilutive money and credits

### 7.1 Egypt

- TIEC (ITIDA's innovation centre) Start IT incubation: EGP 480,000 of equity-free funding, AI consultancy and mentorship, partner perks and USD 10,000 of AWS credits (https://tiec.gov.eg/English/Announcements/Pages/Start-new-round.aspx).
- Start IT criteria: Egyptian nationality, an ICT project with a prototype or proof of concept, a business plan and an entrepreneurial team; one-year incubation, 0% equity (https://www.for9a.com/en/opportunity/start-it-incubation-program-2026-for-tech-startups-by-tiec). Whether a registered company or a solo founder is accepted: UNVERIFIED.
- ITIDA ITAC Collaborative Funded Projects, Round 41: Preliminary Research Projects are led by university faculty, up to EGP 700,000 if expected to result in a startup and EGP 350,000 otherwise, but PRP applications were "currently unavailable"; product development proposals closed on 29 October 2026 (https://waya.media/egypts-itida-opens-cfp-round-41-with-up-to-usd-98k-for-ict-product-development/, Sep 7, 2026).
- ASRT (Academy of Scientific Research and Technology) graduation-project alliances, "مشروعي بدايتي" 2026: 11 partners and EGP 41 million of total support for university and STEM-school projects (https://www.maspero.eg/science-and-technology/2026/06/07/960748/%D8%A3%D9%83%D8%A7%D8%AF%D9%8A%D9%85%D9%8A%D8%A9-%D8%A7%D9%84%D8%A8%D8%AD%D8%AB-%D8%A7%D9%84%D8%B9%D9%84%D9%85%D9%8A-%D8%AA%D8%B9%D9%84%D9%86-%D9%86%D8%AA%D8%A7%D8%A6%D8%AC-%D9%85%D8%A8%D8%A7%D8%AF%D8%B1%D8%A9-%D8%AA%D8%AD%D8%A7%D9%84%D9%81%D8%A7%D8%AA-%D9%85%D8%B4%D8%B1%D9%88%D8%B9%D8%A7%D8%AA-%D8%A7%D9%84%D8%AA%D8%AE%D8%B1%D8%AC-2026, Jun 7, 2026).
- UNVERIFIED: ASRT's third round of the «معًا» initiative (Nov 2026) funds turning research outputs into commercial products, partly as conditionally repayable funding (https://see-edu.news/2026/11/30/%D8%A3%D9%83%D8%A7%D8%AF%D9%8A%D9%85%D9%8A%D8%A9-%D8%A7%D9%84%D8%A8%D8%AD%D8%AB-%D8%A7%D9%84%D8%B9%D9%84%D9%85%D9%8A-%D8%AA%D8%B7%D9%84%D9%82-%D8%A7%D9%84%D8%AF%D9%88%D8%B1%D8%A9-%D8%A7%D9%84%D8%AB).
- The ITIDA graduation-project grant is in section 8.

### 7.2 EU and other grants open to Egyptians

- Egypt joined Horizon Europe on 22 October 2025; Egyptian entities can apply as beneficiaries on the same terms as member states for all calls funded from 2025 onward, in all pillars (https://research-and-innovation.ec.europa.eu/strategy/strategy-research-and-innovation/europe-world/international-cooperation/association-horizon-europe/egypt_en).
- EIC Pre-Accelerator: for single SMEs established in "widening" countries, which include Egypt once associated; grants of EUR 500,000 to 1 million in the 2027 call (EUR 300,000 to 500,000 in 2025) for deep-tech work from TRL 4 to TRL 6, plus coaching (https://eic.ec.europa.eu/eic-funding-opportunities/eic-pre-accelerator_en).
- UNVERIFIED: the EIC Accelerator is open to start-ups and SMEs in member and associated states and to "individuals intending to launch a SME", who must establish the company before signing (https://eic.ec.europa.eu/eic-funding-opportunities/eic-accelerator_en).
- NLnet: grants of EUR 5,000 to 50,000; "In principle anyone can apply: individuals, research organisations, non-profits, public institutions, companies"; all results must be published under an OSI-approved free and open source licence; deadlines on the 3rd of every odd month, next on 3 January 2027 (https://nlnet.nl/funding/).
- NLnet moved from the Next Generation Internet calls to the EU's "Open Internet Stack" from the 3 November 2026 deadline (https://nlnet.nl/news/2026/20260903-call.html); the NGI Zero Commons Fund's final call closed on 1 June 2026 (https://nlnet.nl/commonsfund/).
- For the old Commons Fund, the EU and Horizon Europe associated countries had priority and others needed a clear European dimension (https://nlnet.nl/commonsfund/eligibility/). Egypt is now associated (link above).
- My note: Sadim and SShield are MPL-2.0 and public, so they fit NLnet; Wasl, Nour and Community are proprietary and do not.

### 7.3 Cloud and compute credits

- Google for Startups Cloud Program, Start tier: USD 2,000 for startups founded in the past 2 years with a working MVP, a clear business model and plans to seek venture funding; the business email must match the website's domain (https://cloud.google.com/startup/faq).
- Microsoft for Startups: a self-service path gives early-stage founders USD 5,000 of Azure credits without a long validation; investor-backed startups have a separate path (https://www.microsoft.com/en-us/startups/blog/build-fast-scale-smart-and-sell-more-microsoft-for-startups-evolves-to-better-serve-the-startup-ecosystem/, July 2025). UNVERIFIED: third parties report a later change to milestones starting at USD 200 (https://www.epifive.com/blog/microsoft-for-startups-founders-hub-benefits).
- AWS Activate Founders, for self-funded startups: starts with USD 1,000 in credits, up to USD 5,000 for selected participants; the Portfolio tier needs an Activate Provider investor (https://aws.amazon.com/startups/credits/).
- NVIDIA Inception: "Your company needs to be incorporated, and you'll need to provide the incorporation date when you apply"; revenue is not required (https://www.nvidia.com/en-us/startups/).
- Cloudflare for Startups, Tier 3: USD 10,000 for bootstrapped or self-funded startups that raised under USD 1 million; conditions include incorporation no more than 10 years ago, a live website and a public social media presence; the USD 100,000 and USD 350,000 tiers need an affiliated investor (https://www.cloudflare.com/startups/).
- TPU Research Cloud: anyone can express interest; invited projects get free Cloud TPU quota, but the VMs and storage around them are billed; participants are expected to share their research through publications, open source code or blog posts (https://sites.research.google/trc/faq/).
- Internal: Saqr Tech's TPU Research Cloud application, sent on 2026-05-24, has had no reply (SaqrCorp/CGS-Research `AGENTS.md`).
- Hugging Face: owners of innovative Spaces can apply for a community GPU grant (https://huggingface.co/docs/hub/en/spaces-gpus).
- Google for Startups Accelerator Africa participants can get free Cloud TPU access (https://startup.google.com/programs/accelerator/africa/).

## 8. Getting people with no budget

### 8.1 Google Summer of Code

- 2027 timeline: mentoring organisations apply from 18 January to 2 February 2027 (18:00 UTC); Google publishes accepted organisations on 18 February; contributors apply from 15 to 30 March 2027 (https://developers.google.com/open-source/gsoc/timeline).
- "Your organization must be an active open source project with a solid community (1.5 years) that has already released software under an OSI-approved license", and must state a clear AI tool usage policy; Google welcomes about 20 new organisations a year (https://opensource.googleblog.com/2026/12/collaborate-code-create-gsoc-2027-is-here.html, Dec 2026).
- Organisations need an active open source project and at least two mentors; contributors must be 18 or older (https://developers.google.com/open-source/gsoc/faq).
- Internal: the SadimBrowser repository became public on 2026-12-11 (SaqrCorp/SadimBrowser-internal `AGENTS.md`); SShield-Extended is public and MPL-2.0 (SaqrCorp/SShield-Extended `AGENTS.md`).
- My note: neither project has 1.5 years of public history, so a 2027 application as a new organisation would very likely fail; 2028 is the realistic target, and contributing mentors to an established umbrella organisation is the only 2027 route (UNVERIFIED that any would take them).

### 8.2 Outreachy

- Interns are paid USD 7,000 for three months; internships run May to August or December to March (https://www.outreachy.org/).
- Outreachy needs donations of at least USD 8,000 to 10,000 per intern a community takes (USD 7,000 for the stipend and USD 1,000 to 3,000 for programme costs) (https://www.outreachy.org/blog/2026-02-06/may-2026-call-for-mentoring-organizations/, Feb 6, 2026).
- Outreachy "is not currently able to fund any internships out of our general activities fund" (https://www.outreachy.org/docs/community/).
- Projects must use an OSI-approved licence that the FSF also lists as free software, or a Creative Commons licence approved for free cultural works (same community guide).
- For the May 2026 cohort, communities had to sign up by 26 February 2026 and mentors submit projects by 19 March 2026 (call above). The May 2027 dates were not published when I looked (UNVERIFIED; expect a similar February deadline).
- My note: Outreachy is not a zero-budget option.

### 8.3 Universities, ITI and DEPI

- ITIDA's ITAC graduation projects support: up to EGP 30,000 per ICT graduation project of senior engineering and computer science students; the last window ran from 25 January to 26 February 2026 (https://waya.media/itida-launches-graduation-projects-support-program-with-egp-30k-funding/, Jan 26, 2026).
- My note: a company usually "sponsors" a graduation project by proposing the problem to a faculty, giving a mentor and data or compute, and letting the students apply for ITAC or ASRT money themselves. I found no Egyptian rule or published process for company sponsorship (UNVERIFIED as a practice).
- ITI's Talent Summit 2026 (August 2026, Smart Village) connected ICT companies with graduates of more than 30 training tracks, including AI, data science and computer vision (https://www.technotime.net/15702, Aug 4, 2026).
- UNVERIFIED: ITI's site says more than 90 industry partners met 2,000+ ITI graduates at the 2026 summit (https://iti.gov.eg/home, script-only page).
- DEPI (Digital Egypt Pioneers Initiative), launched in 2023 by the Ministry of Communications, trains students and graduates; DEPI has seven tracks (including AI and data science and software development) and DEPI Industry six AI-application tracks, with freelancing and soft skills (https://mcit.gov.eg/en/Human_Capacity/MCIT/Digital_Egypt_Pioneers_Initiative).
- UNVERIFIED: whether a company can host DEPI trainees as interns; one university page mentions a six-month internship within DEPI (https://eui.edu.eg/).

### 8.4 Salaries in Egypt (2026)

- Software engineers at Egypt-based employers, net per month: median EGP 27,000 (2,125 survey respondents); juniors EGP 10,000 to 22,000; mid-level (2 to 5 years) EGP 18,000 to 42,000, or 28,000 to 55,000 at top product companies; seniors EGP 35,000 to 70,000 locally and 60,000 to 105,000 at multinationals (https://www.cvpromaker.com/salaries/egypt/software-engineer, updated July 2026).
- The same page cites verified Cairo packages on levels.fyi with a median around EGP 43,500 a month (same source).
- UNVERIFIED: machine learning engineers in Cairo, median total compensation EGP 478,979 a year (https://www.levels.fyi/en-gb/t/software-engineer/title/machine-learning-engineer/locations/cairo-egy, blocked); average EGP 540,237 a year with entry level at EGP 383,437 (https://www.salaryexpert.com/salary/job/machine-learning-engineer/egypt, blocked).
- On top of salary, the employer pays 18.75% social insurance on the insurable wage (capped at EGP 16,700 a month in 2026) (sources in section 2.3).

### 8.5 Equity for a technical co-founder

- Four-year vesting with a one-year cliff is the usual default for founder stock; unvested shares can be repurchased or forfeited if a founder leaves early (https://stripe.com/resources/more/founder-vesting).
- In Egyptian practice, vesting (for example four years with a one-year cliff) is written into the private shareholders' agreement, not the articles (https://ahmedmossa.com/legal-hub/advisory/shareholders-agreement-startups-egypt, June 2026).
- In an Egyptian LLC, a partner's quotas pass to others only after the other partners' right of recovery (Law 159, Articles 4 and 118, GAFI translation: https://gafiadmin.gafi.gov.eg/style-library/ExtractedVirtualLibraries/4084/7866324e43054ac6af847bd23fb4a2f7/CompaniesLaw159_EN/CompaniesLaw159_EN.pdf).
- Employee share plans are regulated for joint stock companies: approved by the extraordinary general meeting and the Financial Regulatory Authority, and may grant free shares, discounted shares or promises to transfer shares later (https://www.legal500.com/guides/chapter/egypt-employee-incentives/).
- VC-backed Egyptian startups usually grant employee equity at the foreign holding company, with four-year vesting and a one-year cliff (https://www.legal500.com/guides/chapter/egypt-technology-ma).
- Undocumented equity promises are a recurrent finding when investors check a company (same source).
- My note: without a company there are no shares to vest. Before registration, a signed founders' agreement can record each person's percentage, the vesting schedule, and an assignment of all code and models to the future company; the shares are issued and start vesting once the company exists. A co-founder joining an LLC becomes a second partner, which also meets the LLC's two-partner minimum.

## 9. What I could not verify

- US and Egyptian trademark registers for "Saqr" (no USPTO or ITDA search was possible from the research sandbox).
- Whether Delaware's Division of Corporations rejects "Corporation" inside an LLC name (secondary guides only).
- An Egyptian legal text for the «ش.ذ.م.م» abbreviation, and whether GAFI would accept an English "Corporation" on an LLC.
- GAFI's current fee schedule and name reservation fee (GAFI's old service pages now return 404); the MiaarTax and HQ Space cost breakdowns (script-only pages).
- Accountant and auditor fees (only low-quality third-party figures).
- Any foreign-currency measure in the Startup Charter, and which charter incentives have implementing decrees.
- DIFC Innovation Licence fee (page rate-limited).
- PayPal, Payoneer and Gumroad terms for Egypt (official pages blocked or script-only); Paymob's own FAQ wording; Stripe Managed Payments eligibility for Egypt.
- Flat6Labs Cairo, Falak, Sawari, Algebra and A15 cheque sizes (company pages do not state them; figures are from third-party databases).
- Machine learning engineer salaries (levels.fyi and SalaryExpert blocked).
- The April 2026 PDPL fee alert (EGP 50,000 or 5,000), the 2006 prize-tax rule, TIEC's company-registration requirement, DEPI internships, and the Outreachy May 2027 dates.
- Egyptian tax residence, permanent establishment and controlled-foreign-company questions for a foreign holding company run from Egypt (not researched).

## 10. Method

- Searches ran through the workspace web search tool on 2026-12-18 in English and Arabic.
- Pages were opened with webfetch; where webfetch was blocked or returned only page chrome, I downloaded the same URL in the research sandbox and read the relevant passages (helper: /tmp/codesmith/strategy-research/pg.py, outside any repository).
- No git repository was changed.

