# Content Authoring Guide — Saqr Tech Website

This site is powered by Astro 5 static content collections. You can add or edit articles, research papers, and products simply by pushing standard Markdown (`.md`) files to GitHub.

Every English file needs an Arabic counterpart in the matching `ar/` folder, under the same slug, with `lang: "ar"`. Never machine-translate the Arabic. Products use the same flow under `src/content/products/`; the full frontmatter for all three collections is in `README.md` and `src/content.config.ts`.

---

## 1. Adding a News Post

To publish a release note or an announcement:

1. Create a file inside `src/content/news/en/` (for English) or `src/content/news/ar/` (for Arabic).
   - Example: `src/content/news/en/my-new-post.md`
2. Add minimal frontmatter at the top:
   ```markdown
   ---
   title: "Your Post Title"
   date: 2026-07-01
   category: "Release"   # Options: "Release", "Research", "Company", or custom
   summary: "A one or two sentence summary of the announcement."
   lang: "en"            # "en" or "ar"
   ---

   Write your article in normal GitHub-flavored Markdown.

   ## Section Title
   You can use **bold text**, tables, code blocks, lists, and quotes.
   ```
3. Commit and push to GitHub. The site generates the page at `/en/news/my-new-post/` and lists it on the home page, the News page and the RSS feed.

---

## 2. Adding a Research Report

1. Create a file inside `src/content/research/en/` or `src/content/research/ar/`.
   - Example: `src/content/research/en/uncertainty-bounds-in-twlm.md`
2. Add frontmatter:
   ```markdown
   ---
   title: "Calibrated Uncertainty Bounds in Compact Language Models"
   date: 2026-07-15
   version: "1.0"
   type: "report"        # "report", "paper", or "policy"
   summary: "Evaluating epistemic uncertainty calibration in sub-3B parameter models."
   authors: ["Saqr Tech Research"]
   lang: "en"
   ---

   # Abstract
   Your research paper text here...
   ```
3. Commit and push. It automatically appears under `/en/research/` and has its own dedicated report page.

---

## 3. Supported Markdown Features (GitHub Wiki Style)

- **Tables:** Full-width, crisp borders, and clean typography. Wide tables scroll inside their own frame on small screens.
- **Code Blocks:** Fenced with triple backticks and language tag (e.g. ` ```python ` or ` ```json `). The language is shown in the corner of the block, with a copy button.
- **Blockquotes / Callouts:**
  ```markdown
  > Key finding: Epistemic confidence below 0.85 indicates out-of-distribution inputs.
  ```
- **Math & Formulas:** Plain text Unicode only. LaTeX is not rendered (no KaTeX on the site).
- **Links & Images:** Standard markdown `[Link](url)` and `![Alt](path)`.
