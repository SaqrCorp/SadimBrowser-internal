# Wasl — Vibe Coding Prompt Templates

**Project:** Wasl (وصل) — Saqr Corp  
**Base:** LibreChat fork (MIT license, heavily modified)  
**Purpose:** Accelerate development with external models (Claude, GPT-4, Groq)  

---

## Rules (DO NOT BREAK!)

1. **Never blindly copy** — understand every line the model generates
2. **Always test immediately** — run linter, type checker, unit tests
3. **Ask for explanations** — "Explain this code" — learn, don't just use
4. **Feed back errors** — "This gave error X, fix it" — iterate
5. **Document changes** — update MD files, commit with clear messages
6. **Respect model limits** — don't burn through API quota on trivial tasks
7. **Use free tiers first** — Groq, Together AI free credits before paying
8. **Log experiments** — wandb even for code experiments (what prompt worked?)

---

## Model Selection Guide#

| Task | Best Model | Why |
|------|-------------|-----|
| **Architecture & Complex Logic** | Claude Sonnet 4.5 | Best at understanding existing codebases, explaining reasoning |
| **Boilerplate & Quick Scripts** | GPT-4o | Fast, good at pattern matching, great for generating structures |
| **Research Summaries & Documentation** | Gemini 2.5 Pro | Long-context, good for summarizing papers |
| **High-Volume Synthetic Data** | Groq Llama 3 70B | Fast inference (cheap), generous free tier |

---

## Prompt Templates#

### Template 1: Architecture Implementation (Claude Sonnet 4.5)

```
I'm building {projectName}. Here's the context:

CURRENT FILE ({filename}):
```typescript
{existingCode}
```

TASK: {taskDescription}

REQUIREMENTS:
- Use TypeScript strict mode
- Follow existing code conventions (see above)
- Include JSDoc comments for all functions
- Handle errors explicitly (try/catch with proper logging)
- Return ONLY the code, no explanation (unless I ask)

CONTEXT FILES:
{relevantFilePaths.map(f => `\`${f}\`: ${readFile(f)}\n\`\`\`\`typescript\n`).join('\n')}
```

**Why Claude for this:** Best at understanding existing codebases, explaining reasoning, following conventions.

---

### Template 2: Boilerplate Generation (GPT-4o)

```
Generate a {language} {componentType} for {projectName}.

SPECIFICATIONS:
{specifications}

EXAMPLE FROM CODEBASE:
```typescript
{similarExistingCode}
```

OUTPUT: Complete code with TypeScript types, no placeholders. Include:
- Proper imports
- TypeScript interfaces
- Error handling
- Basic JSDoc comments
```

**Why GPT-4o for this:** Fast, good at pattern matching, great for generating repetitive structures.

---

### Template 3: Synthetic Data Generation (Groq Llama 3 70B)

```
Generate {count} examples of {taskType} in Arabic.

FORMAT: JSONL (one example per line)
QUALITY: Textbook-grade, diverse, accurate
DIALECTS: Include Egyptian, Gulf, Levantine, Darija
DIFFICULTY: Mix of easy, medium, hard

EXAMPLE:
{exampleOutput}

TOPICS TO COVER:
- {topic1}
- {topic2}
- {topic3}
```

**Why Groq for this:** Fast inference (cheap), generous free tier, good for high-volume generation.

---

### Template 4: Research Summary (Gemini 2.5 Pro)

```
Summarize this research paper for our blog (wasl.ai/blog).

PAPER TITLE: {paperTitle}
PAPER CONTENT:
{paperContent}

BLOG POST STRUCTURE:
1. Hook (why this matters for Saqr Corp)
2. Key findings (3-5 bullet points)
3. How this applies to CGS-0.0.1 architecture
4. Surprises or limitations
5. Next steps for our team

TONE: Professional but accessible, Arabic-first where appropriate.
LENGTH: ~800 words.
```

**Why Gemini for this:** Long-context (1M+ tokens), good for summarizing papers.

---

## Code Review Process#

```
1. MODEL GENERATES CODE
   ↓
2. HUMAN REVIEW (understand every line!)
   ├── Does this follow existing conventions?
   ├── Are there any security issues?
   ├── Are errors handled properly?
   └── Is TypeScript strict mode followed?
   ↓
3. IMMEDIATE TESTING
   ├── Run ESLint: `npm run lint`
   ├── Run type checker: `tsc --noEmit`
   ├── Run unit tests: `npm test`
   └── Manual testing in browser
   ↓
4. ITERATION (if errors)
   ├── Feed error message back to model
   ├── "This gave error X, fix it"
   └── Repeat from step 2
   ↓
5. DOCUMENT & COMMIT
   ├── Update relevant MD files
   ├── `git add .`
   ├── `git commit -m "feat: description"`
   └── `git push origin wasl-phase-a`
```

---

## Experiment Logging (wandb)#

Even for code experiments, log what worked:

```python
import wandb

wandb.init(
    project="wasl-vibe-coding",
    name="exp-001-claude-sidebar-v1",
    config={
        "model": "claude-sonnet-4-20250514",
        "task": "Build Sidebar component",
        "prompt_tokens": 1200,
        "response_tokens": 800,
        "iterations": 2,
        "success": True,
    }
)

# Log outcome
wandb.log({
    "code_lines": 150,
    "errors_found": 0,
    "time_spent_minutes": 25,
})

wandb.finish()
```

---

## Common Prompts for Wasl#

### Understanding LibreChat Codebase#

```
I'm studying the LibreChat codebase (forked for Wasl project).

FILE: {filePath}
```typescript
{fileContent}
```

Explain:
1. What does this file do?
2. What are the key functions/classes?
3. What dependencies does it use?
4. How would I modify this for Wasl (Firebase instead of MongoDB)?
5. Are there any security concerns?

Keep explanation concise (max 200 words).
```

---

### Porting MongoDB to Firestore#

```
I need to port this MongoDB/Mongoose code to Firestore (Firebase).

ORIGINAL (MongoDB):
```typescript
{originalCode}
```

TASK:
1. Convert to Firestore SDK syntax
2. Change `.find()` → `.get()`
3. Change `.updateOne()` → `.update()` with `{ merge: true }`
4. Add proper TypeScript types for Firestore
5. Handle errors with try/catch

OUTPUT: Complete converted code with comments explaining changes.
```

---

### Next.js 16 Breaking Changes#

```
I'm migrating code to Next.js 16. Here's the file:

FILE: {filePath}
```typescript
{fileContent}
```

FIX THESE BREAKING CHANGES:
1. `middleware.ts` → rename to `proxy.ts`
2. `cookies()`, `headers()`, `params` must be `await`ed
3. Remove any `next/links` imports
4. Use `images.remotePatterns` instead of `images.domains`

OUTPUT: Fixed code with comments on what changed.
```

---

## Groq Synthetic Data Examples#

### For Memory Extraction Training#

```
Generate 50 examples of user conversations with extracted memory facts.

FORMAT: JSONL
EXAMPLE:
{"conversation": "User: My name is Ahmed, I'm working on a MENA AI project.\nWasl: That's great Ahmed! Tell me more about your project.", "extracted": {"name": "Ahmed", "projects": ["MENA AI project"], "goals": [], "skills": [], "context": "Starting a MENA AI project"}}

GUIDELINES:
- Mix of English and Arabic (Egyptian, Gulf dialects)
- Include various facts: names, projects, goals, preferences
- Some examples should have NO extractable facts (test edge cases)
- Keep conversations realistic (2-5 turns each)
```

---

## Session Stitching Similarity#

```
I need to implement TF-IDF similarity for session stitching in Wasl.

TASK: Write a TypeScript function that:
1. Takes a new message (string) and an array of past conversation summaries
2. Calculates TF-IDF vectors for all texts
3. Computes cosine similarity between new message and each past summary
4. Returns the best match if similarity > 0.6, otherwise null

CONSTRAINTS:
- No external libraries (implement TF-IDF manually)
- Max 100 lines of code
- Include JSDoc comments
- Handle edge cases (empty inputs, single word queries)

OUTPUT: Complete TypeScript function with examples.
```

---

## Research Paper Writing (LaTeX)#

```
I'm writing a research paper for NeurIPS about our CGS-0.0.1 architecture.

SECTION: {sectionName}
CURRENT DRAFT:
{sectionContent}

IMPROVE:
1. Academic tone (NeurIPS standard)
2. Clear hypothesis statement
3. Proper citation format (use \cite{})
4. Include "Surprising Findings" subsection
5. Keep under 500 words for this section

CONTEXT: CGS-0.0.1 is a 500M parameter model with Mamba SSM + TTT layers + scratchpad memory.
```

---

## Checklist After Each Vibe Coding Session#

- [ ] Understood every line of generated code
- [ ] Ran ESLint (`npm run lint`) — 0 errors
- [ ] Ran type checker (`tsc --noEmit`) — 0 errors
- [ ] Wrote unit test for new functionality
- [ ] Tested manually in browser
- [ ] Fed back any errors to model (if any)
- [ ] Updated relevant MD files (what changed, why)
- [ ] Committed with clear message: `git commit -m "feat: ..."`
- [ ] Logged experiment to wandb (model, tokens, outcome)
- [ ] Pushed to GitHub: `git push origin wasl-phase-a`

---

*Document prepared by Saqr Corp — Engineering Division*  
*Version: 1.0 | May 2026*  
*Next review: After each vibe coding session*
