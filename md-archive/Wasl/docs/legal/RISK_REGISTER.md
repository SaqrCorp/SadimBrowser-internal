# Legal risk register

> **Not legal advice.** This register was written by [code]smith from the code, public law texts and law-firm
> summaries, to help Saqr Tech decide what to do first with no budget. It has not been reviewed by a lawyer. A
> lawyer admitted in Egypt must review it, and the Terms, Privacy Policy and Acceptable Use Policy, before Wasl is
> promoted to the public. Where a line says [CONFIRM], the fact needs checking with a lawyer or the provider.

Last reviewed: 7 December 2026, against branch `iiGreenFOXYT/launch-bundle` (PR #100). Owner: Saqr Tech founders.
Review again before payments are switched on, before any marketing push, and whenever a new data flow, provider or
country of users is added.

## How to read it

- **Likelihood** that the risk turns into a complaint, an order, a fine or a claim in the next 12 months:
  Low, Medium, High.
- **Impact** if it does: Low (an email and a fix), Medium (a regulator letter, a refund, a takedown), High (a fine or
  a forced shutdown of a feature), Severe (criminal exposure for the company or its managers, or harm to a person).
- **Now** is what costs nothing but time (text, settings, small code changes). **Later** is what needs money; rough
  costs are 2026 market guesses in Egyptian pounds or US dollars, to be replaced by real quotes.

## Summary, most severe first

| ID | Risk | Likelihood | Impact | Fixed in this change |
| --- | --- | --- | --- | --- |
| R1 | Processing personal data without a PDPC licence (Egypt, Law 151 of 2020) | High | High | Data map (this file, the Privacy Policy) |
| R2 | Transfers abroad without a PDPC permit and the user's own consent | High | High | Transfers disclosed in the Privacy Policy |
| R3 | Child sexual abuse material: no detection for images, no reporting route | Low | Severe | Procedure below; AUP enforcement section |
| R4 | Minors on the service (18+ by statement only, guests not asked; kids accounts chat before the parent accepts) | Medium | High | Terms and Privacy Policy say how age and kids accounts work |
| R5 | Sensitive data in chats and memories (health, religion, money, children) | High | High | Privacy Policy warns; nothing used for training without a tick |
| R6 | No registered data protection officer | High | Medium | Privacy contact named; plan below |
| R7 | Privacy notice did not match the code (location, guests, tasks, memory, providers) | High | Medium | Yes: Privacy Policy rewritten from the code |
| R8 | Processors without signed data processing terms (Groq, Google, Resend, Kaggle, Colab) | High | Medium | No: free click-through steps listed |
| R9 | Defamation and harmful errors in answers about real people | Medium | High | Terms "Answers can be wrong", correction route |
| R10 | Cybercrime Law 175 of 2018: 180-day log duty may apply | Medium | High | No: question for the lawyer |
| R11 | Safety check fails open, runs alongside the answer, skips scheduled tasks | Medium | Medium | Disclosed in the AUP; code fix handed off |
| R12 | Consent design below the PDPC guideline (bundled, not Arabic-first, no transfer consent) | Medium | Medium | No: UI change handed off |
| R13 | Breach handling: 72 hours to the PDPC, 3 working days to users | Low | High | Runbook below; policy promise |
| R14 | Requests from authorities with no written process | Low | Medium | Policy section and runbook below |
| R15 | Copyright in outputs, uploaded files and shared pages | Medium | Medium | Terms and AUP: ownership, takedown route |
| R16 | Consumer protection once payments are on (Law 181 of 2018) | Low now | Medium | Refunds already written; checklist below |
| R17 | GDPR exposure for visitors in the EU | Low | Medium | Rights offered to everyone |
| R18 | Saudi PDPL and UAE PDPL exposure for Gulf users | Medium | Medium | Rights offered to everyone |
| R19 | EU AI Act transparency (Article 50, from 2 August 2026) | Low | Medium | Terms "Wasl is an AI" section |
| R20 | Unfair-term risk: liability cap and disclaimers against consumers | Medium | Medium | Wording softened to "to the extent the law allows" |
| R21 | Guest chats move into the next account on a shared browser | Medium | Medium | Disclosed; code fix handed off |
| R22 | Chat search text in the URL reaches Cloudflare's request logs | High | Low | Disclosed; code fix handed off |
| R23 | Automatic memory may keep sensitive facts | Medium | Medium | Disclosed; prompt rule handed off |
| R24 | Usage data on by default, guests cannot turn it off | Medium | Low | Disclosed; code fix handed off |
| R25 | Company identity: Gmail contact, unregistered trade mark | Medium | Medium | No: plan below |
| R26 | No insurance | Low | High | No: plan below |
| R27 | Spotlight sponsored cards: advertising law, sponsor claims, targeting | Medium | Medium | Labelled, chosen on the device, disclosed in the Terms and Privacy Policy |

## The risks

### R1. Processing without a PDPC licence

- **Law.** Law 151 of 2020 on the Protection of Personal Data came alive with its Executive Regulations (Decree 816
  of 1 November 2025). The one-year grace period ended on 1 November 2026. Most controllers and processors need a
  licence or permit from the Personal Data Protection Center (PDPC) before processing; processing without one is an
  offence (Article 45, fines of EGP 500,000 to 5,000,000, imposed by the Economic Courts). Below 100,000 records
  the licence fee is waived, but the licence itself is still needed. [CONFIRM] the PDPC portal is open; as of
  September 2026 summaries said it was not.
- **Likelihood High, impact High.** Wasl is an Egyptian company processing account and chat data today.
- **Current control.** None beyond keeping data small.
- **Now.** Use this register and the Privacy Policy as the data map and record of processing (the PDPC asks for
  both). Keep the record count under 100,000 people until the licence is in hand. Watch pdpc.gov.eg for the
  licensing portal and the "Company Journey" questionnaire, and file as a controller as soon as it opens.
- **Later.** Lawyer to prepare and file the controller licence, plus R2's transfer permit and, if R5 calls for it, a
  sensitive-data licence (legal fees roughly EGP 30,000 to 80,000; PDPC fees nil below 100,000 records).

### R2. Transfers abroad

- **Law.** Article 14 forbids transferring personal data abroad unless the destination protects it at least as well
  as Egypt and the PDPC has given a permit. Summaries of the Executive Regulations (Article 16) say the person's
  consent is needed for every transfer, separate from the privacy notice. Unlicensed transfer carries prison of at
  least three months and fines of EGP 500,000 to 5,000,000.
- **Likelihood High, impact High.** Everything Wasl stores sits in Cloudflare D1 outside Egypt; answers come from
  Groq (US), Cloudflare Workers AI and Google machines (Kaggle, Colab); sign-in may go through Google Firebase.
- **Current control.** The Privacy Policy now lists every recipient and says data leaves Egypt.
- **Now.** Ask the sign-in session to add a separate, Arabic-first, unticked consent to "storing and processing my
  data outside Egypt with the providers listed in the Privacy Policy" at sign-up and at the next sign-in for
  existing accounts (R12). Accept each provider's free data processing terms (R8). Consider a D1 jurisdiction
  setting (Cloudflare offers EU jurisdiction for D1; there is no Egypt region) so the lawyer can point to GDPR
  protection as "adequate". [CONFIRM] with the lawyer that GDPR counts.
- **Later.** Cross-border transfer permit with the controller licence (fee 50% of the licence fee; nil below
  100,000 records).

### R3. Child sexual abuse material

- **Law.** Egypt's Child Law (Law 12 of 1996, Article 116 bis (a), amended 2008) makes producing, holding or
  spreading sexual material involving children a crime (at least two years' prison). US law (18 U.S.C. 2258A) only
  binds US providers, but NCMEC's CyberTipline accepts reports from any provider that registers.
- **Likelihood Low, impact Severe.**
- **Current control.** Llama Guard on Workers AI refuses child sexual exploitation in the text of the last message
  (category S4). Images are not checked. Nothing flagged is kept, so there is nothing to report. The AUP has always
  said such content is reported.
- **Now.** Adopt the procedure under "Runbooks". Do not keep flagged text automatically (that would create the
  holding offence); keep only what a human reporter sends. Ask the logic session to run the safety check on image
  descriptions from the image reader too (free, same model). Register as a provider with NCMEC's CyberTipline
  (free) and keep the Egyptian routes at hand: the Public Prosecution's online complaint form, the National Council
  for Childhood and Motherhood child helpline 16000, and EG-CERT.
- **Later.** Hash matching for uploaded images (Microsoft PhotoDNA is free for qualifying services; Thorn Safer is
  paid, roughly USD 10,000+ a year). A trust and safety contractor for reviewing reports.

### R4. Minors

- **Law.** Children's data is sensitive data in Egypt in every case, and needs a guardian's consent and a licence.
  The UAE's Child Digital Safety law (Federal Decree-Law 26 of 2025) asks platforms to verify age, depending on
  their classification. Claude and Wasl are 18+; ChatGPT is 13+ with age prediction and a teen mode.
- **Likelihood Medium, impact High.**
- **Current control.** Sign-up says "you confirm you are 18 or older". Guests see only "By chatting, you agree to
  the Terms and the Privacy Policy", with no age line. No age signal is used.
- **Now.** Terms and Privacy Policy now say that age is confirmed by statement, that guests must be 18 too, and how
  to report a minor (we delete the account and its data). Hand-offs: the sign-in session adds "18 or older" to the
  guest line; the logic session adds a system-prompt rule that when a user says they are under 18, Wasl answers
  safely, reminds them gently that Wasl is for adults and suggests a trusted adult, without asking for proof.
- **Later.** An age-assurance step if a regulator or the app stores ask for it (vendors charge per check, roughly
  USD 0.10 to 1.00).
- **Kids accounts (2026-12-07).** An account can now be a kids account linked to a parent's account (Privacy Policy,
  "Children"; docs/ARCHITECTURE.md, "Kids accounts"): an age section in the hidden prompt, no memory, telemetry,
  Think, link reading, sharing, tasks or API keys, web search only if the parent allows it, and the parent sees counts,
  never chats. Open: a child who asks a parent from the welcome is a kids account at once and can chat before the
  parent accepts, so for that time the guardian's consent the law asks for is missing, and a parent's account is
  trusted to be an adult's by statement only. Question for the lawyer: whether chat must wait for the parent's yes
  (at least under 13), and what the PDPC licence must say about children's data.

### R5. Sensitive data in chats and memories

- **Law.** Health, mental health, religion, political views, finances, biometrics and children's data are sensitive
  under Law 151 (Article 12): a licence and written consent are needed. People tell assistants exactly these things.
- **Likelihood High, impact High.**
- **Current control.** Nothing is used for training unless the person ticks "Share this conversation"; temporary
  chats keep nothing; memory can be turned off; staff do not read chats.
- **Now.** Privacy Policy asks people not to share other people's sensitive data and explains temporary chats. The
  lawyer must answer whether user-volunteered sensitive content in a general chat service needs the sensitive-data
  licence. R23 keeps automatic memory away from sensitive facts.
- **Later.** Sensitive-data licence if the answer is yes.

### R6. Data protection officer

- **Law.** Summaries of the Executive Regulations say every legal entity processing personal data must appoint a
  DPO registered with the PDPC (fine for not doing so EGP 200,000 to 2,000,000). The exam and registry were not
  running as of September 2026.
- **Likelihood High, impact Medium.**
- **Now.** Name one founder as the internal privacy lead, set up a `privacy@` address on a Saqr Tech domain (R25)
  and point the Privacy Policy at it when it exists. Keep a log of rights requests and breaches (a private sheet is
  enough).
- **Later.** An outsourced DPO from a licensed provider once the registry opens (roughly EGP 5,000 to 15,000 a
  month), or train and register an employee.

### R7. Privacy notice drifting from the code

- **Law.** A notice must say truthfully what is collected, why, for how long and who receives it (Law 151, Article
  2; PDPC privacy-notice guideline, Arabic first).
- **Likelihood High, impact Medium.** Before this change the policy left out: the city and country sent with every
  message, guest chat and its address counters, scheduled tasks and push notifications, automatic memory, Google
  Firebase sign-in, Kaggle and Colab by name, Groq writing titles, follow-ups, the welcome and image descriptions,
  the live-data sources, browser dictation, jsDelivr, and rate-limit counters that keep email and network
  addresses for about a day (not an hour).
- **Now.** Fixed: the Privacy Policy is rewritten from the code in both languages. `docs/legal/README.md` now has a
  checklist of code changes that must touch the policy in the same pull request.
- **Later.** Lawyer review of the final text.

### R8. Processors without data processing terms

- **Facts.** Cloudflare's data processing addendum applies to every account automatically. Groq offers zero data
  retention as a console setting and a services agreement; Google offers Firebase and Cloud data processing terms in
  the console; Resend publishes a DPA. Kaggle and Colab are consumer notebook services: no processing terms, and
  their terms may limit serving a public app from them. [CONFIRM] Kaggle's and Colab's terms allow it.
- **Likelihood High, impact Medium.**
- **Now.** Turn on Groq zero data retention (DEPLOYMENT.md already asks) and screenshot the setting; accept Google's
  data processing terms for the Firebase project; accept Resend's DPA; keep copies in a private folder. Keep Beta
  models clearly labelled.
- **Later.** Move beta models to a GPU host with a DPA (roughly USD 0.50 to 2.00 per GPU hour).

### R9. Defamation and harmful errors

- **Law.** Defamation is a crime in Egypt (Penal Code, Articles 302 to 308), and the Cybercrime Law (Articles 25 and
  26) punishes harming reputation or privacy through information technology. In Walters v. OpenAI (Georgia, May
  2025) the court dismissed a defamation claim over a hallucinated answer, partly because OpenAI warned users about
  errors; that is a US ruling and only persuasive.
- **Likelihood Medium, impact High.**
- **Current control.** "Wasl can make mistakes. Check important information." under the composer and on shared
  pages; Terms "Answers can be wrong"; thumbs-down report.
- **Now.** Terms now warn specifically about claims on real people and ask users not to publish them unchecked;
  the Privacy Policy gives a route for people to ask about wrong answers about them; AUP has a takedown route for
  shared links.
- **Later.** Media and professional liability insurance (R26).

### R10. Cybercrime Law log duty

- **Law.** Law 175 of 2018, Article 2, requires "service providers" to keep information system logs for 180 days
  (user identity, traffic data, terminal data) and to hand them to authorities on a court order. The definition of
  service provider is broad. [CONFIRM] with the lawyer whether an AI chat service is one.
- **Likelihood Medium, impact High.**
- **Current control.** Wasl logs no IP addresses and no content; Cloudflare keeps request logs 3 to 7 days.
- **Now.** Nothing to build until the lawyer answers. If yes, the cheapest design is a D1 table of account id,
  hashed IP prefix and time per sign-in, kept 180 days, never content; the Privacy Policy would then gain a line.
- **Later.** Lawyer opinion (part of the review).

### R11. Safety check gaps

- **Facts.** The check runs alongside the model call, so a flagged message may already have reached the model; it
  lets the message through on a timeout, an error or an empty daily allowance; scheduled task runs skip it.
- **Likelihood Medium, impact Medium.**
- **Now.** Disclosed in the AUP. Hand-off to the logic session: check a task's prompt with the safety model when it
  is saved, and refuse to save a flagged one.
- **Later.** A second, paid moderation provider as fallback when Workers AI is out of allowance.

### R12. Consent design

- **Guideline.** The PDPC consent guideline asks for consent that is explicit, specific, separate from the terms,
  in Arabic as the primary language, and given by a clear action. Contract performance needs no consent.
- **Likelihood Medium, impact Medium.**
- **Current control.** One sentence under the sign-up button covers age, Terms and Privacy Policy.
- **Now.** Wasl's core processing rests on contract (running the service). Consent is needed only for transfers
  abroad (R2), sharing conversations for training (already a separate unticked box) and anything optional. Hand-off
  to the sign-in session: a separate unticked transfer consent (R2), and the guest age line (R4).

### R13. Breaches

- **Law.** Notify the PDPC within 72 hours of learning of a breach (immediately if it touches national security),
  and the affected people within three working days of that report, in every case. Law 151, Article 7.
- **Likelihood Low, impact High.**
- **Now.** Follow the runbook below. The Privacy Policy promises it.

### R14. Requests from authorities

- **Likelihood Low, impact Medium.** No written process existed.
- **Now.** Privacy Policy section "Requests from authorities" and the runbook below. Publishing a yearly count of
  requests (as OpenAI does) is a later nicety.

### R15. Copyright

- **Law.** Egypt's Intellectual Property Law (Law 82 of 2002) protects works with a human author's creative
  imprint; machine authorship is not recognised, so a raw answer may not be protected for anyone. Answers can echo
  protected text; users upload files they may not own; shared links publish chats.
- **Likelihood Medium, impact Medium.**
- **Now.** Terms say outputs are the user's to use as far as the law allows and may not be protectable; AUP forbids
  infringement and gives a takedown route with a response time.
- **Later.** Lawyer review of the training clause in Feedback.

### R16. Consumer protection when payments are on

- **Law.** Law 181 of 2018 and its regulations: clear pre-contract information in Arabic, a 14-day right to
  withdraw from distance contracts, invoices, no clauses that remove the supplier's liability.
- **Likelihood Low while payments are off, impact Medium.**
- **Before switching payments on.** Lawyer review of "Plans and payments" and "Refunds"; commercial register and tax
  card in order; e-receipts through the Egyptian Tax Authority's system [CONFIRM]; Paymob merchant agreement read;
  Consumer Protection Agency details (hotline 19588) in the Terms' complaints section (already there).

### R17. GDPR

- **Law.** GDPR applies to a non-EU company that offers services to people in the EU (Article 3(2)), and then
  usually requires an EU representative (Article 27). Wasl is Arabic-first and aimed at the region, so offering to
  the EU is arguable, not clear.
- **Likelihood Low, impact Medium.**
- **Now.** Do not market to EU countries or price in euros. The Privacy Policy gives everyone the same rights and a
  one-month outer limit, which covers GDPR timing.
- **Later.** An EU representative service if EU users become a real share (roughly EUR 1,000 to 2,000 a year).

### R18. Saudi Arabia and the UAE

- **Law.** Saudi Arabia's PDPL reaches entities abroad that process residents' data and has its own transfer rules
  (Regulation on Personal Data Transfer outside the Kingdom, with standard contractual clauses). The UAE's PDPL
  (Federal Decree-Law 45 of 2021) reaches controllers abroad too, but its executive regulations were still not
  issued in late 2026, so its penalties are not yet operative.
- **Likelihood Medium, impact Medium.**
- **Now.** Same rights for everyone (done). Track the Gulf share of users in the anonymous usage data.
- **Later.** Saudi counsel once Saudi users are significant (registration on SDAIA's national register may apply).

### R19. EU AI Act, Article 50

- **Law.** From 2 August 2026, a system that talks to people must make clear it is an AI unless that is obvious,
  and providers of systems that generate text, images, audio or video must mark the output as machine-generated.
- **Likelihood Low, impact Medium.**
- **Now.** Terms "Wasl is an AI" section says every answer is AI-generated and names the model on each answer.
  Hand-off: label shared pages "Written by AI" in their header (the share page already says "Wasl can make
  mistakes").

### R20. Unfair terms against consumers

- **Law.** Consumer law voids clauses that exclude or reduce the supplier's legal liability. The liability cap and
  "as is" wording may not hold against a consumer.
- **Likelihood Medium, impact Medium.**
- **Now.** Kept the cap only "to the extent the law allows" and stated that consumer rights are untouched. Added a
  complaints route that starts with us and names the Consumer Protection Agency.
- **Later.** Lawyer review (part of the main review).

### R21 to R24. Smaller privacy gaps found in the code

- **R21. Guest chats on shared browsers.** Guest chats move into whichever account next signs in on that browser.
  Disclosed. Hand-off to the sign-in session: ask before importing ("Move 3 guest chats into this account?").
- **R22. Search text in URLs.** `GET /api/chats/search?q=` puts what someone searched for in the request URL, which
  Cloudflare's request logs keep for 3 to 7 days. Disclosed. Hand-off to the security session: send the query in a
  POST body.
- **R23. Automatic memory.** On by default, so a model may save a health or family fact without a click. Disclosed
  with the off switch and Undo. Hand-off to the logic session: tell the model not to save sensitive categories
  unless the user asks it to remember them.
- **R24. Usage data for guests.** On by default and guests cannot reach the switch. The records are anonymous.
  Hand-off: honour the browser's Global Privacy Control signal and give guests the switch.

### R25. Company identity

- **Facts.** The contact is a Gmail address; the trade mark "Wasl / وصل" is not known to be registered; the old
  licensing document still says "Saqr Corp".
- **Now.** Use a Saqr Tech domain address for privacy and abuse when one exists and change `CONTACT_EMAIL` in
  `features/legal/routes.ts` and the six Markdown files together. Check the company's commercial register name
  matches "Saqr Tech for Software and Technology Development" exactly. [CONFIRM]
- **Later.** Register the word and logo marks in Egypt in classes 9 and 42 (official fees plus agent roughly EGP
  10,000 to 25,000), later in Saudi Arabia and the UAE.

### R26. Insurance

- **Later.** Cyber liability with media liability cover once revenue exists (roughly USD 1,000 to 3,000 a year for
  a small company).

### R27. Spotlight sponsored cards

- **Facts.** Spotlight (`features/spotlight/`, migration 18) shows Saqr Tech's own sponsored cards on a new chat,
  under an answer and as one row in a plan card. The gateway sends every app in a country and language the same list;
  the app picks on the device from the chat's topic and the user's interests (Personalization, memories, recent
  titles), never from health, religion, news, money worries or children. Only impressions and clicks per card, UTC
  day and place are stored, with no person. Each card says "Sponsored" or "From Wasl" and why it was chosen; a switch
  in Settings, Data turns the matching off; paid plans and admins see none.
- **Law.** Consumer Protection Law 181 of 2018 forbids misleading advertising and makes the advertiser answer for
  its claims; Wasl publishes the card, so it shares the exposure for a false claim. Law 151 of 2020 limits electronic
  direct marketing without consent (Article 17) [CONFIRM] whether an in-app card that uses no contact details counts.
  Saudi Arabia's General Authority for Media Regulation and the UAE Media Council require advertising to be clearly
  marked; the EU's Digital Services Act asks platforms to label ads and say why they were shown (Article 26) and
  bans ads targeted on sensitive data.
- **Likelihood Medium once a paid campaign runs, impact Medium.** Low while only house cards run.
- **Current control.** The "Sponsored" label, "Why am I seeing this?", sensitive topics blocked in code
  (`SENSITIVE_TOPICS`), no per-person record, the Terms' "Sponsored cards" section (the sponsor answers for its
  site and products) and the Privacy Policy's section of the same name.
- **Now.** Check every campaign's claims and landing page before setting it Active, and keep the sponsor's written
  order with the campaign id (`docs/SELLING-SPOTLIGHT.md`). Refuse campaigns for regulated goods (medicines, finance,
  gambling, alcohol, tobacco) until a lawyer has said which need a licence.
- **Later.** A short sponsor agreement reviewed by a lawyer (who answers for claims, takedown, refunds), and, if
  paid campaigns grow, a regulator check in each country targeted.

## Runbooks

### A rights request

- Requests come to the privacy address. Answer within 6 working days (Law 151, Article 32, as summarised) with
  either the result or what is still needed; finish within 30 days. No fee.
- Check identity by having the request come from the account's email, or by a code sent to it. Never send data to a
  different address.
- Most requests are self-service: export (chats, projects, memories), delete chat or account, privacy switches. For
  a full copy, also export settings, personalization, tasks, ratings and shared conversations from D1 by user id.
- Log the request, date and outcome privately.

### A breach

- Contain first: rotate secrets, revoke sessions (`POST /api/auth/sessions/revoke-all` per account, or end every
  session in D1), turn off the affected feature.
- Within 72 hours of learning of it: report to the PDPC through its portal or hotline (nature, data, number of
  people, likely effect, measures).
- Within 3 working days of that report: email every affected person, in Arabic and English, saying what happened,
  what data, what we did and what they should do.
- Keep a private record of every breach, even small ones.

### A request from an authority

- Accept only a written order from a competent Egyptian authority (Public Prosecution, a court, or a body the law
  empowers) addressed to Saqr Tech. Check it with the lawyer.
- Give only what the order names. Wasl holds account details and stored chats; it does not hold IP logs, temporary
  chats or deleted data past the recovery window.
- Tell the person before handing over, unless the order forbids it or someone's life is at risk.
- Foreign requests: ask the authority to go through Egyptian channels (mutual legal assistance).
- In an emergency where someone's life is at risk, the founders may disclose the minimum needed to help and record
  why.

### Child sexual abuse material

- On a report or a sighting: do not download, copy or forward the material. Note the account id, chat or share id,
  time and how it was found.
- Disable the share link and the account at once (admin page), keeping the data in place.
- Report the same day to the Public Prosecution (online complaint) and, when the uploader or victim may be outside
  Egypt, to NCMEC's CyberTipline once registered. Ask the authority how long to preserve the data; delete it only
  when they say so.
- Never tell the account holder why it was closed.

## What frontier chat products do, and what Wasl adopts

The patterns below come from the public terms, policies and help pages of OpenAI (ChatGPT), Anthropic (Claude),
Google (Gemini), Mistral (Le Chat) and Microsoft (Copilot), read on 6 and 7 December 2026. Wasl's texts are written
in its own words; nothing is copied.

| Pattern | Who does it | How Wasl adopts it |
| --- | --- | --- |
| A short summary at the top of the privacy policy | Anthropic, Google, Mistral | "The short version" opens the Privacy Policy |
| Users keep their inputs and get whatever rights exist in outputs; others may get similar outputs | OpenAI, Anthropic, Copilot | Terms "Your content and the answers" |
| Outputs may be wrong even when detailed; check before relying | Anthropic, OpenAI, Copilot | Terms "Answers can be wrong", plus a line on claims about real people |
| Age: 18+ (Claude), 13+ with teen mode and age prediction (ChatGPT) | Anthropic, OpenAI | 18+, confirmed by statement; report route; delete on discovery |
| A request route for wrong information about a person in outputs | OpenAI | Privacy Policy "Your rights and how to use them" |
| Rights answered within a stated time; one month under GDPR | Anthropic, OpenAI | 6 working days to reply, 30 days to finish |
| A usage policy in tiers: never allowed, high-risk use with care, platform rules | Anthropic, OpenAI | AUP: "Never allowed", "Use with care", "Respect the service", "How we enforce these rules" |
| Human review and long retention are disclosed plainly | Google (Gemini) | Wasl has no routine human review; says exactly when staff look and what admins see |
| Training on chats: off unless chosen, with a clear switch | Anthropic, Mistral, OpenAI (setting) | Unchanged: only conversations the user ticks to share |
| A published law-enforcement policy: valid process, narrow disclosure, user notice | OpenAI | Privacy Policy "Requests from authorities" and the runbook above |
| Lawful bases explained per purpose | OpenAI, Mistral, Anthropic | Privacy Policy "Why we may use your data" (Egypt's four bases) |
| A list of subprocessors with what they do | Mistral, Anthropic | Privacy Policy "Services that process data for us" |

## Sources

Frontier products:

- OpenAI Terms of Use (rest of world): https://openai.com/policies/row-terms-of-use/
- OpenAI Usage Policies: https://openai.com/policies/usage-policies/
- OpenAI Privacy Policy: https://openai.com/policies/row-privacy-policy/
- OpenAI law enforcement user data request policy (v.2025-12): https://cdn.openai.com/pdf/openai-law-enforcement-policy-v.2025-12.pdf
- OpenAI, age prediction in ChatGPT: https://help.openai.com/en/articles/12652064-age-prediction-in-chatgpt
- Anthropic Consumer Terms of Service: https://assets.claude.com/399b2834d66aef85393d3c0ebe02a68c58dd59a3.pdf
- Anthropic Privacy Policy: https://assets.claude.com/693a25036936f7e7bf4dd0c299a2e654f14fac01.pdf
- Anthropic, updating the Usage Policy: https://www.anthropic.com/news/updating-our-usage-policy
- Claude age assurance: https://support.claude.com/en/articles/15171100-age-assurance-on-claude
- Gemini Apps Privacy Hub: https://support.google.com/gemini/answer/13594961?hl=en
- Mistral AI Privacy Policy: https://legal.mistral.ai/terms/privacy-policy/
- Microsoft Copilot Terms of Use: https://www.microsoft.com/en-us/microsoft-copilot/for-individuals/termsofuse

Egypt:

- Law 151 of 2020 (English translation, Andersen): https://eg.andersen.com/wp-content/uploads/2025/06/Law-No.-151-OF-2020.pdf
- Executive Regulations, Decree 816 of 2025 (English translation): https://www.thesedonaconference.org/sites/default/files/meeting_paper/7.4%20Egypt%20Personal%20Data%20Protection%20Law%20-%20Executive%20Regulations.pdf
- Kennedys, "the compliance countdown has begun" (March 2026): https://www.kennedyslaw.com/en/thought-leadership/article/2026/egypt-s-personal-data-protection-law-the-compliance-countdown-has-begun/
- Recording Law, Egypt PDPL and the 2025 Executive Regulations (secondary, detailed on fees, DPO, deadlines): https://www.recordinglaw.com/world-laws/world-data-privacy-laws/egypt-data-privacy-laws/
- Andersen, data breach reporting under Law 151: https://eg.andersen.com/data-breach-egypt/
- PDPC data subject consent guideline: https://pdpc.gov.eg/assets/pdf-data/Guidelines/DSConsent.pdf
- Law 175 of 2018 on information technology crimes (English): https://eg.andersen.com/wp-content/uploads/2025/06/Law-No.-175-of-2018-Concerning-Information-Technology-Crimes.pdf
- Law 181 of 2018 on consumer protection (English): https://eg.andersen.com/wp-content/uploads/2025/07/Law-No.-181-of-2018.pdf
- Shalakany, consumer protection executive regulations: https://shalakany.com/new-consumer-protection-law-executive-regulations/
- Consumer Protection Agency contacts: https://cpa.gov.eg/en-us/Contact-Us
- Law 82 of 2002 on intellectual property (WIPO Lex): https://www.wipo.int/wipolex/en/legislation/details/22066
- Legal 500, Egypt artificial intelligence guide: https://www.legal500.com/guides/chapter/egypt-artificial-intelligence/
- EG-CERT, child online protection (Child Law Article 116 bis): https://egcert.eg/child-online-protection/

Other jurisdictions and facts:

- EU AI Act Article 50 FAQ (European Commission): https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act
- EU AI Act Article 50 text: https://artificialintelligenceact.eu/article/50/
- GDPR Article 27: https://gdpr-info.eu/art-27-gdpr/
- Saudi Regulation on Personal Data Transfer outside the Kingdom: https://sdaia.gov.sa/Documents/RegulationonPersonalDataEN.pdf
- UAE Federal Decree-Law 45 of 2021: https://uaelegislation.gov.ae/en/legislations/1972/download
- UAE children's digital safety: https://u.ae/en/information-and-services/social-affairs/Priority-groups/children/Childrens-digital-safety
- 18 U.S.C. 2258A: https://www.law.cornell.edu/uscode/text/18/2258A
- Walters v. OpenAI (Loeb and Loeb summary): https://www.loeb.com/en/insights/publications/2025/05/walters-v-openai-llc
- Cloudflare D1 Time Travel (30 days on Paid, 7 on Free): https://developers.cloudflare.com/d1/reference/time-travel/
- Cloudflare Workers Logs (3 days on Free, 7 on Paid): https://developers.cloudflare.com/workers/observability/logs/workers-logs/
- Groq, your data in GroqCloud: https://console.groq.com/docs/your-data
