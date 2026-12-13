# WEBSITE_CONTENT.md — Saqr Tech Official Website

**Depends on:** `SAQR_TECH.md` (definitions, voice, proof rule). Visual rules live in `src/styles/tokens.css` and `AGENTS.md` §4.4 and §4.8.
**Status:** Draft v0.1 · `[CONFIRM]` = founder decision needed.

---

## 0. Rules for the implementing agent

1. Use the copy in this file **verbatim**. Do not invent headlines, taglines, stats, testimonials, or logos.
2. Do not add sections, pages, or CTAs not listed here.
3. Anything marked `[CONFIRM]` must not be filled with guesses. Render nothing for it and list it in a `TODO.md`.
4. No placeholder lorem ipsum in shipped output.
5. English and Arabic are built together. Arabic is its own authored copy where provided; where marked `[AR: author natively]`, leave a clearly flagged empty slot. **Never machine-translate.**
6. Launch languages: **English + Arabic only.** Build i18n so more can be added later.
7. Every page shows date/version where specified. Status labels exactly as written.

---

## 1. Goals of the site

1. Say clearly what Saqr Tech is, in the first screen.
2. Show real work: research, models, software, systems.
3. State principles plainly.
4. Look like an institution that will still exist in ten years: sober, current, dated, archived.

Audiences (in priority): researchers and engineers; users and families; partners, press, and funders; future team members.

---

## 2. Sitemap

Primary nav (6 max): **Research · Products · Principles · Company · Journal**, plus language switch (`EN | عربي`).

```
/                      Home
/research              Research index
/research/[slug]       Report / paper page
/products              Products index
/products/[slug]       Product page (wasl, formatix, zaki, twlm, orinos, sidra)
/principles            Principles
/company               About
/company/contact       Contact
/journal               Updates (dated posts, release notes)
/legal/privacy, /legal/terms
```

Not at launch: Careers, Team, Governance (add when real), parked ambitions (see SAQR_TECH.md §4).

---

## 3. Homepage

### 3.1 Hero
Text only. No stock image, no animation beyond a quiet fade.

**Headline (recommended):**
- EN: `Technology and science, built in the right direction.`
- AR: `تقنية وعلم، يُبنيان في الاتجاه الصحيح.`

Alternates `[CONFIRM one]`:
- EN: `Technology that serves people.` / AR: `تقنية في خدمة الإنسان.`
- EN: `Models, software, and systems you can trust.` / AR: `نماذج وبرمجيات وأنظمة تستحق الثقة.`

**Subline:**
- EN: `Saqr Tech is an independent technology company and research institution. We build language models, software, and operating systems, and we publish our research.`
- AR: `صقر تك مؤسسة تقنية وبحثية مستقلة. نبني نماذج لغوية وبرمجيات وأنظمة تشغيل، وننشر أبحاثنا.`

**Links (text links, not big buttons):** `Read our research →` / `اقرأ أبحاثنا ←` · `Our principles →` / `مبادئنا ←`

### 3.2 What we build
Four rows (not cards). Each: domain name, one sentence, items with status label.

| Domain | EN sentence | Items |
|---|---|---|
| Research | `Original architectures for language models that keep learning.` | Sidra / CGS — Active research |
| Models | `Compact and general models trained from scratch.` | Zaki Alpha — In development · TinyWorkLM — In development `[CONFIRM]` |
| Software | `Tools that respect attention and privacy.` | Wasl — In development · Formatix — Live · TWLM Playground — In development `[CONFIRM]` |
| Systems | `An operating system designed around the user.` | OrinOS — In development `[CONFIRM]` |

`[AR: author natively]` for the four sentences.

### 3.3 Research
Heading: `Research` / `الأبحاث`. List the 3 latest items: title, date, type, one-line summary, link.
Published: *Sidra CGS: Architecture Overview* (v1.0, 2026-05-01). CGS has no public release version; do not number it. Further candidates `[CONFIRM publishable]`: *Technical Validation Report, CGS v6*; *Egypt AI Policy Paper* (2025).
Footer link: `All research →`

### 3.4 Principles
Heading: `Principles` / `المبادئ`. Four short statements (exact copy):

- **Safe by design.** `Safety is built into architecture and training, not added afterward.`
- **Private by default.** `Privacy is a right, not a feature.`
- **Technology that serves.** `Tools should leave people more capable, not more dependent.`
- **Open research.** `We publish what we learn, including what did not work.`

Link: `Read the full principles →`
`[AR: author natively]`

### 3.5 Company
- EN: `Saqr Tech is based in Cairo, Egypt, and works in English and Arabic. Our products fund our research, and our research improves our products.`
- AR: `يقع مقر صقر تك في القاهرة، مصر، ونعمل بالعربية والإنجليزية. تموّل منتجاتنا أبحاثنا، وتُحسّن أبحاثنا منتجاتنا.`

Link: `About Saqr Tech →`

### 3.6 Journal
Latest 3 dated entries (release notes, research posts, product updates). If fewer than 3 exist at launch, show what exists. **Do not pad.**

### 3.7 Footer
Columns: Research · Products · Company · Legal. Language switch. Line: `© 2026 Saqr Tech for Software and Technology Development · Cairo, Egypt`. One contact email `[CONFIRM]`.

---

## 4. Inner pages (content outline)

### /research
Intro (EN): `Our research is published openly. Each report is versioned and dated.` Filterable list by type (Technical report, Paper, Policy). Each report page: title, version, date, abstract, PDF link, authors/department, citation block.

### /products
Grouped by domain (same as 3.2). Each product page, fixed template:
1. Name and one-sentence definition (what it is, first sentence)
2. Status label and last updated date
3. What it does (3–5 short lines)
4. How it handles data (always present: what is collected, what is not)
5. Technical notes or link to report
6. Links: download / try / repository `[CONFIRM per product]`

Product definitions (reuse, do not embellish):
- **Sidra / CGS:** original architecture combining state-space models with test-time adaptation and persistent memory; research phase.
- **Zaki Alpha:** model family trained from scratch with Instruct, Coder, and Business variants.
- **TinyWorkLM:** compact tool-calling model for taking actions on a user's behalf.
- **Wasl:** personal AI environment: bring your own model, with memory the user owns and controls.
- **Formatix:** browser-based file conversion that processes files on the user's device.
- **OrinOS:** operating system built from scratch on the Linux kernel, desktop and ARM "Pocket" editions.
`[CONFIRM each definition is accurate and current]`

### /principles
Long form, 600–900 words, plain prose. Sections: the four principles expanded; Fitra (stable ethics, short explanation); alignment with the Pro-Human AI Declaration (link to humanstatement.org); how principles are applied in products (3 concrete examples that already exist). Governance paragraph uses the proof-rule wording from SAQR_TECH.md §5 until a council exists.

### /company
Sections: Who we are (reuse definition); What we do; How we are funded (products fund research; independent, no outside control); Where we are (Cairo, Egypt; EN/AR); Name (Saqr = falcon); optional short founder note `[CONFIRM yes/no]`. No timeline of hype, no "mission to revolutionize".

### /company/contact
One email, one press contact `[CONFIRM]`. No form at launch.

### /journal
Dated posts. Template: title, date, category (Release / Research / Company), body. RSS feed.

---

## 5. Content do/don't (summary of SAQR_TECH.md §6)

- No "first / only / revolutionary / world-class".
- No nationality in headlines. Location only in About and footer.
- No "not X" definitions. No competitor names.
- Always: dates, versions, status labels.
- No claim without a shipped or published artifact behind it.

---

## 6. Technical notes for the agent

- Stack in use: Astro 5 static output + TypeScript, content in Markdown collections, deployed as static assets on Cloudflare Workers. See `ENGINEERING.md`. Pages are editable by committing Markdown, without code.
- RTL and LTR are both first-class: logical CSS properties, no hard-coded left/right.
- Each page has its own `<title>`, description, `hreflang` EN/AR, canonical, OpenGraph.
- Research and journal pages must be crawlable static HTML.
- Performance: no heavy JS, no autoplay media, images only when they carry information (diagrams).

---

## 7. Launch checklist

- [ ] Hero headline chosen
- [ ] Product statuses and definitions confirmed
- [ ] 2+ research reports cleared for public release
- [ ] Arabic copy authored natively for all `[AR]` slots
- [ ] Privacy Policy and Terms (EN/AR) in place
- [ ] Contact email set
- [ ] Governance wording decided (council exists or not)
