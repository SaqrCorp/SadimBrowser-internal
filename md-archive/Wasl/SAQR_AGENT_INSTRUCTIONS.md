# SAQR_AGENT_INSTRUCTIONS.md — Master Engineering, Brand & Agent Protocol for Saqr Tech

> **Purpose:** General-purpose, reusable instructions for AI coding agents working on any **Saqr Tech** (`صقر تك`) project (web, desktop, software, AI/ML models, or systems).
> **Origin:** Synthesized from `saqrcorp.github.io` (`AGENTS.md`, `brand/SAQR_TECH.md`, `brand/ENGINEERING.md`, `docs/*`) and `twlm-playground` (`docs/ARCHITECTURE.md`, `docs/AUDIT.md`, `docs/spec.md`, `.agents/memory/*`).
> **Usage:** Copy this file (or reference it) when bootstrapping a new Saqr Tech repository, and adapt the project-specific `AGENTS.md` template in §7.

---

## 1. Who Saqr Tech Is (Context & Identity)

Every agent building for Saqr Tech must understand the institution behind the code so naming, copy, architecture, and product decisions stay aligned.

### 1.1 Definition
- **Full description:** Saqr Tech for Software and Technology Development is an independent technology company and research institution based in Cairo, Egypt. It builds language models, software, and operating systems under one set of fixed principles, and publishes its research. Its products fund its research; its research improves its products.
- **Short form (EN):** `Saqr Tech is an independent technology company and research institution.`
- **Short form (AR):** `صقر تك مؤسسة تقنية وبحثية مستقلة.`
- **Note on naming:** The company was renamed from *Saqr Corp* (`صقر كورب`) to **Saqr Tech** (`صقر تك`). Always use **Saqr Tech** in new projects unless explicitly maintaining a legacy identifier.

### 1.2 Mission & Vision
- **Mission:** To make technology and science safer, more capable, and more human, and to publish what we learn. *(Enduring; never product-bound.)*
- **Vision:** An independent institution that outlasts its products: a lasting source of tools, research, and standards people can trust.
- **Product litmus test:** *Does it fit the mission, and can it carry the principles?* If yes, it belongs under Saqr Tech. If no, it does not ship under the name.

### 1.3 Core Principles
1. **Safe by design.** Safety is built into architecture and training, not added afterward. Models and systems state what they do not know.
2. **Private by default.** Privacy is a right, not a feature. Products collect the minimum and explain what they collect.
3. **Technology that serves.** Tools should leave people more capable, not more dependent. Never build for engagement or addiction.
4. **Open research.** What we learn is published, including what did not work.

*(Internal anchor: the **Fitra / فطرة** principle — ethics that stay stable and do not bend for profit or pressure.)*

### 1.4 Brand Architecture & Naming Glossary
- **Endorsed-brand model:** Each product keeps its own name and mark, shares one visual system, and is signed `"by Saqr Tech"`. Saqr is the master brand; products never compete with it.
- **One family, linked (Owner, 2026-12-12).** The products link each other the way endorsed-brand families do
  (Microsoft 365's app launcher, Google's product footer, Proton's one account across Mail, VPN, Pass and Drive,
  Brave's browser, search and assistant feeding each other): each product signs "by Saqr Tech" and links the company
  site, and every public footer carries a short "More from Saqr Tech" list of the other **live** products, each at its
  page in the reader's language. Inside the products, the work flows between them where it helps the user: Sadim
  searches with Nour, opens Wasl in its sidebar and blocks with SShield; Nour hands a question to Wasl. Rules: link
  only what is live (a product before its beta stays off, as Sadim does today); plain text links in the footer row
  style, never a logo strip, icon grid or pop-up launcher on a marketing page; never name a product's internal
  version. Live today: the company site `https://saqrtech.sqr.workers.dev/{en,ar}/`, Wasl
  `https://wasl.sqr.workers.dev/welcome` (`?lang=ar`), Nour `https://search.nourengine.workers.dev/?hl={en,ar}`,
  SShield `https://secure.sshield.workers.dev/` (`/ar/`).
- **Glossary:**
  - **Saqr (صقر):** Falcon. Master brand (`Saqr Tech` / `صقر تك`).
  - **Sidra (سدرة):** Research architecture and flagship model line ("boundary of knowledge").
  - **CGS:** Continually Growing Self-aware, the research architecture family.
  - **Zaki (زكي):** Assistant model family.
  - **Wasl (وصل):** "Connection," the AI platform.
  - **TWLM:** TinyWorkLM, compact tool-calling language model family.
  - **Saqr ID:** The one account and sign-in for Saqr Tech's products (Owner, 2026-12-14). "Saqr ID" in Latin letters in English and Arabic, never translated, never «هوية صقر»; Arabic prose says «حساب Saqr ID». Buttons: "Sign in with Saqr ID" / «الدخول باستخدام Saqr ID». Wasl is the assistant, not the account. Spec: SaqrCorp/Wasl `docs/SAQR_ID.md`.
  - **OrinOS:** From-scratch operating system track.
  - **Fitra (فطرة):** Stable-ethics principle.

### 1.5 The Proof Rule & Voice Rules (For Any User-Facing Copy, Docs, or UI)
- **The Proof Rule:** Every public claim must point to something that exists (a shipped product, published paper, model card, or dated release). Never promise unbuilt capabilities.
- **Voice: presence (Owner, 2026-12-12).** Saqr Tech and its products speak the way the work stands: sure of
  itself, precise and short. The product is the argument. This replaces "calm, plain, like a research institution"
  for product, site and marketing copy; research reports, docs, legal pages and error messages stay plain and exact.
  - **Never claim a first.** Not "the first Arab, Egyptian, Arabic or MENA ...", not "the first company to build or
    release ...", not "the only ...", not "for the first time", even when it is true. A first is a footnote; what the
    product does is the headline. The same holds for any national or regional frame used to sell ("made in Egypt",
    "for the Arab world", "Arabic AI").
  - **Let the product talk.** Show it working in the reader's hands: a verb, a moment, a result. Short lines, one idea
    each; fragments are fine. A headline is two to six words; the line under it earns the click. State things as
    settled: no hedging ("aims to", "strives to", "helps you"), no exclamation marks, no superlatives about ourselves,
    no explaining why the reader should be impressed.
  - **Use the name's meaning, once and lightly:** Saqr sees far; Nour lights the searcher's way to knowledge; Wasl
    connects; Sadim, a nebula, is where things take shape; Sidra marks the edge of what is known.
  - **Never lifeless corporate words.** English: solution(s), leverage, empower, seamless, cutting-edge, innovative,
    state-of-the-art, next-generation, world-class, revolutionary, game-changing, robust, one-stop, unlock, elevate,
    "we are proud/pleased", "trusted partner". Arabic: حلول متكاملة، رائد، الأفضل، الأول من نوعه، ثوري، نفخر،
    يسعدنا، شريككم الموثوق، نقلة نوعية، بخطى ثابتة.
  - **Two languages, two voices.** Write each language from the idea, never one from the other: same facts,
    different music. English: crisp and modern, rhythm from short sentences and contrast, a clean double meaning when
    it lands in one read ("Search in a new light."). Arabic: فصحى معاصرة واضحة, its music from Arabic itself:
    ازدواج (balanced pairs), a light سجع at a line's end, جناس and words of one root («نورٌ يُنير»، «وصلٌ يَصِل»,
    «ابحث على نور»), the weight of a short nominal sentence. Keep it simple: no archaic words, no forced rhyme, no
    stacked adjectives, tashkeel only to prevent a misreading.
  - **References, not sources.** Study how Apple and the leading AI companies write (restraint, rhythm, the product
    as hero); never copy their lines.
  - **Grounded.** Presence never stretches the truth. The Proof Rule binds every line: a number beats an adjective,
    and an unmeasured claim is cut, not softened. Never define Saqr by what it is *not* or name competitors in public
    copy, and never recite these rules as copy.
  - **Before and after:** "Nour is the first Arabic search engine built in Egypt." becomes "Search in a new light." /
    «ابحث على نور.»; "Wasl is an innovative AI platform that empowers users." becomes "Ask anything. Wasl connects the
    dots." / «اسأل، يَصِلك الجواب.»; "We are proud to announce version 1.0." becomes "Version 1.0. Out now." /
    «الإصدار 1.0. متاح الآن.»
- **Bilingual Equality (EN / AR):** English and Arabic are equal. Neither is treated as secondary. **Never machine-translate** user-facing copy; Arabic is authored natively.
- **Terminology Discipline:** Respect project-specific terminology rules (e.g., in TWLM Playground, user-facing copy must call downloaded artifacts **full models / model files / model bundles**, never `"checkpoints"`).

### 1.6 Arabic First, Built for the International Market (Owner, 2026-12-10)
Saqr Tech is Arabic first and competes on the international market. This applies to everything it produces: products, models, research, sites and tools.
- **English is a first-class product language,** not a translation of the Arabic one. Both languages get the same features, the same quality and the same testing.
- **Measure against the leader in the category.** Every product names the international products it competes with (for example: a chat assistant against ChatGPT, Claude and Gemini; a search engine against Brave and DuckDuckGo; a browser against the Firefox or Chromium it is built on; a model against open models of its size on public benchmarks). It is tested on the same tasks, and the numbers are recorded with their method and date.
- **Run well, proven by numbers.** Every product has written budgets for speed, size and errors (for example p50 and p95 response time, page weight, Lighthouse scores, start time, memory) and checks them before it ships. A regression past the budget blocks the release.
- **No regional discount.** "Good for an Arabic product" is never the bar. A gap to the leader is stated plainly in internal docs with the plan to close it.
- This is an internal standard. Public copy still follows §1.5: no first claims, no nationality lead, no competitor names, only claims that point to a measured result.

---

## 2. Visual, UI & Brand Identity Standards

When building any web or desktop UI for Saqr Tech:

### 2.1 Color Palette & Contrast (WCAG AA)
Stick strictly to the Saqr Tech identity standard palette plus derived neutral surfaces. Do not invent off-brand hues.
- **Signal Gold:** `#DAA842` (`--gold`) — reserved for brand graphics, rules, borders, active indicators, and button fills. **Never use `#DAA842` for body text on light surfaces** (~2.1:1 contrast).
- **Accessible Gold Text:** `#8A6420` (`--gold-text`) — use for gold text and focus rings on light surfaces (5.07:1+ contrast).
- **Deep Ink:** `#14171D` (`--text` light / `--bg` dark).
- **Warm White:** `#FFFFFF` (`--bg` light / `--text` dark).
- **Slate:** `#535B68` (`--text-muted` light).
- **Contrast contract:** All text tiers (`--text`, `--text-muted`, `--text-faint`, `--gold-text`, `--on-gold`) must clear **WCAG AA (4.5:1)**; focus indicators must clear **3:1**.
- **Theme parity:** Support both light and dark modes (`html.dark` or theme tokens) with matching light/dark brand lockups (never place a white wordmark on a light background). Avoid flash of wrong theme on load.

### 2.2 Icons & Brand Marks
- **Standardized icon geometry:** `viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.75"`, `stroke-linecap="square"`, `stroke-linejoin="miter"`. (Never use `stroke-linejoin="square"` — it is invalid SVG.)
- **Centralized icon component:** Never hand-write scattered `<svg>` blocks across pages or components. Serve all icons through one component (e.g., `<BrandIcon name="..." />`) that reads from a single vetted icon directory and fails loudly on missing icon names.
- **Icon licensing:** Track upstream provenance and licenses (e.g., Lucide ISC, Feather MIT) in `docs/ICON-LICENSES.md`.
- **Wordmark integrity:** The `SAQR TECH` lockup is a brand mark, not typeset text; it stays identical across English and Arabic UIs.

### 2.3 CSS, Layout & Accessibility Rules
- **Design tokens:** Every color, spacing, font size, radius, transition, and breakpoint must come from `tokens.css` (custom properties). No magic numbers, no inline `style=` attributes, no `!important` hacks.
- **CSS Logical Properties:** Always use `margin-inline-start`, `padding-block`, `inset-inline`, `text-align: start` instead of `left`/`right` for layout so RTL (Arabic) and LTR (English) work from one stylesheet.
- **Accessibility:**
  - Semantic HTML, exactly one `<h1>` per page/view, proper heading hierarchy (`h1` → `h2` → `h3`).
  - Visible focus states, keyboard navigation, and shared modal/dialog primitives with focus traps, `aria-modal`, and `Escape` key dismissal.
  - Respect `prefers-reduced-motion`.
  - **Progressive enhancement (web):** Use a `.js` class marker on `<html>` so content is never hidden by default if JavaScript is disabled (`.js [data-reveal] { opacity: 0; }`, never `[data-reveal] { opacity: 0; }`).

---

## 3. Architecture & Organizing Patterns

Saqr Tech projects follow strict **separation of concerns** and **one-way dependency flow**.

### 3.1 Layered Architecture & One-Way Dependencies
Structure applications into clear, non-circular layers:
- **Web / Content sites (e.g., Astro):**
  - `src/content/` (schemas in `src/content.config.ts`, mirrored `en/` and `ar/` folders)
  - `src/lib/` (data queries, SEO, formatting — **the only place queries live**)
  - `src/i18n/` (`en.ts`, `ar.ts` with compile-time key parity, helpers)
  - `src/layouts/` (`Base`, `Article`)
  - `src/components/` (small, pure presentation components)
  - `src/pages/{en,ar}/` (structurally mirrored locale routes)
  - `src/styles/` (`tokens.css`, `base.css`, `prose.css`)
- **Desktop / Full-stack / AI Workbenches (e.g., Electron + Node + Python):**
  - `electron/` (main process, preload, window/lifecycle supervision — Node/Electron only)
  - `server/` (layered local HTTP host: `config`, `logger`, `types`, `models`/`catalog`, `inference`, `app`, `index`)
  - `src/` (renderer: `app/` shell → `features/*` → `services/` → `domain/` types & `lib/` utilities; **renderer has zero filesystem or process access**)
  - `runtime/` (isolated ML runtime: thin HTTP adapter `inference_server.py` separate from engine/model math `*_runtime.py` / `*_engine.py`; **model runtime has no HTTP imports, HTTP adapter has no model math**)
  - `test/` (unit, contract, integration, and parity tests)

### 3.2 File & Module Discipline
- **One responsibility per file.** Keep components small (~120 lines target); split any file exceeding ~200–300 lines. Never allow a 1,000-line "god" `App.tsx` monolith — extract focused hooks (`useProjects`, `useModelRuntime`, `useGeneration`) or feature modules.
- **No "god" files:** Never mix data fetching, business transformation, and UI rendering in one file.
- **Single source of truth for contracts:** Never duplicate types between backend/host and frontend/renderer (e.g., `server/types.ts` vs `src/domain/types.ts`). Define one shared contract (e.g., Zod schema or shared types package) and import it on both sides.
- **Single build config:** Never maintain duplicate build configs (e.g., both `electron-builder.json` and `package.json#build`). Pick one and delete the other.
- **Predictable naming:**
  - UI components: `PascalCase` (`ProductRow.astro`, `ModelHub.tsx`)
  - Logic/service modules: `camelCase` (`content.ts`, `seo.ts`) or `snake_case` in Python (`twlm_runtime.py`)
  - Content/docs: `kebab-case.md`
- **Flatness:** Avoid barrel-file chains and nesting deeper than 3 levels without a strong reason.

---

## 4. Code Quality, Strictness & Honesty

### 4.1 Type Safety & Cleanliness
- **TypeScript `strict: true`:** Zero `any`, zero `@ts-ignore`, zero unexplained lint suppressions.
- **Single lint/format tool:** Prefer **Biome** (`biome.json`) or the repo's configured linter; keep it at 0 errors.
- **No dead code:** Remove unused files, unused exports, commented-out code blocks, and leftover template/scaffold artifacts.
- **No hard-coded UI strings:** All user-facing strings belong in `i18n/` (with TypeScript enforcing key parity between `en` and `ar`, so a missing translation key is a compile error).
- **Comments:** Explain **why**, not *what*. Public helpers get a concise doc comment.

### 4.2 The "Fail Loudly & Honesty" Principle
- **Never swallow errors** (`catch {}`) or fabricate mock/placeholder output to make something appear to work.
- **Fail loudly at build/startup time:** Invalid content frontmatter, missing required icons, missing source assets, or missing runtime dependencies must fail clearly and explicitly.
- **Honest model/runtime reporting:**
  - Never silently clamp or override declared manifest/config limits (e.g., context window or `maxNewTokens`). Derive effective limits from the manifest/config and surface them honestly.
  - Distinguish raw model output from parsed output, and label outcomes honestly: `valid`, `parse_error`, `unparseable`, `error`.
  - Never auto-execute tool calls emitted by a language model.

### 4.3 Dependencies & Provenance
- **Minimal dependency budget:** Prefer platform primitives (CSS, HTML, `Intl`, Node/Python stdlib) over third-party libraries. Lazy-load heavy optional UI dependencies (e.g., markdown renderers for modals).
- **Document every dependency:** Maintain `docs/DEPENDENCIES.md` with package name, version, and a one-line justification for every production and dev dependency.
- **Pin runtimes in CI:** Match Node, Python, and package manager versions (`packageManager` field) explicitly in `.github/workflows/` so CI never breaks on runtime mismatches.

---

## 5. Security & ML Engineering Rigor

### 5.1 Security Boundaries (For Desktop, Local Servers & AI Apps)
- **Loopback-only binding:** Local Node/Python servers bind to `127.0.0.1:<ephemeral>` only.
- **Per-launch authentication:** Protect local loopback APIs with a per-launch bearer token passed from the parent process (e.g., Electron main) to the server and renderer; restrict CORS to the exact app origin.
- **Electron hardening:** Enforce `contextIsolation: true`, `sandbox: true`, `nodeIntegration: false`. IPC handlers must verify the exact app origin.
- **Strict CSP:** Disallow `unsafe-eval` and avoid `unsafe-inline` where possible.
- **Path & download safety:** Validate model/resource IDs against path traversal. Verify file size and **SHA-256 checksums** for both remote downloads and local imports, and enforce download size/free-space checks.

### 5.2 ML & Evaluation Standards
- **Manifest as single source of truth:** Model templates, `toolCallFormat`, defaults, and context windows live in the model manifest/config — never hardcode them in the engine or UI.
- **Training ↔ Inference parity:** Maintain deterministic parity tests comparing reference/training code against the optimized inference engine (e.g., KV-cache logits within tight tolerance) and run them in CI.
- **Reproducibility:** Support explicit `seed` parameters in generation APIs and record seeds and effective parameters in run metadata.
- **Golden evaluation sets:** Maintain checked-in evaluation suites with deterministic scoring (schema-valid rate, tool-name accuracy, argument accuracy, latency) and tokenizer round-trip tests.
- **Clean runtime separation:** Do not bundle training/QAT scripts into production inference installers; keep tokenizers and inference cleanly separated.

---

## 6. Agent Working Protocol (How Every Agent Must Operate)

1. **Orient from `AGENTS.md` first:** Read the repo's `AGENTS.md` (and `.agents/memory/` if present) before grepping or reading the whole codebase. Do not waste context replaying `git log` to learn current architecture.
2. **Plan before coding:** Outline the file tree and the exact files you will touch before making structural changes.
3. **One task at a time:** Make small, focused, reviewable changes with conventional commits (`feat:`, `fix:`, `docs:`, `chore:`).
4. **Do not guess unresolved decisions:** Anything marked `[CONFIRM]` or requiring a founder/product decision must be asked or left explicit — never invent stats, copy, or product statuses.
5. **Verify before reporting done:** Run the full verification suite for the repo (e.g., `pnpm lint && pnpm check && pnpm build`, or `npm test && npm run lint && npm run build`). Never report "done" on a failing check; always state the exact commands run and their observed results.
6. **Keep documentation in sync:** Every behavioral, structural, or dependency change must update `AGENTS.md` (and `docs/DEPENDENCIES.md` if applicable) in the same commit.

---

## 7. Standard Repository Documentation Pattern (`AGENTS.md` + `.agents/memory/`)

Every Saqr Tech repository should maintain two lightweight agent-facing artifacts:

### 7.1 `.agents/memory/` (Durable Product & UX Decisions)
For decisions that are easy for future agents to accidentally regress (terminology, navigation semantics, UX invariants), store short, focused markdown files in `.agents/memory/` and index them in `.agents/memory/MEMORY.md`:
```markdown
- [Decision title](decision-file.md) — One-line summary of the invariant to preserve.
```
Each memory file uses frontmatter (`name`, `description`) plus the rule, **why** it exists, and **how to apply** it.

### 7.2 Root `AGENTS.md` Template (Map + Contract)
Every Saqr Tech repo should have a root `AGENTS.md` with these 8 sections so any agent can understand and modify the repo safely without reading every file:

1. **30-second summary:** What the project is, stack, core deliverable commands.
2. **Fast facts:** Package manager, dev/build/lint/test commands, deployment target, key branches.
3. **Repository map:** Tables grouping files by layer (`Root`, `Docs`, `Source`, `Assets`, `Tests`) with **Purpose** and **Key notes (contract)**.
4. **How the system actually works:** Build/data/request flow, schemas, i18n, styling, security boundaries, client JS inventory.
5. **Invariants (Do / Don't):** Hard rules agents must never break.
6. **Quick lookup ("Where does X live?"):** Task-oriented table mapping common edits to exact file paths.
7. **Known drift, gotchas & open questions:** Honest list of dead code, doc-vs-code drift, subtle bugs/fixes to preserve, and unresolved `[CONFIRM]` items.
8. **Mandatory Update Protocol & Changelog:**
   - Rules mapping change types (new file, changed behavior, new dependency, fixed gotcha) to exact `AGENTS.md` sections to update.
   - Single-line changelog table: `| Date | Agent | Scope | Change | Files |`
   - "Before you finish" checklist + token-discipline notes for the next agent.
