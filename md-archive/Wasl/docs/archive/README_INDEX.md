# Wasl — Complete File Manifest

**Project:** Wasl (وصل) — Saqr Corp  
**Generated:** May 2026  
**Purpose:** Complete index of all project files and their purposes  

> **Removed 2026-12-05.** `assets/MD/` (the plans this index calls the master spec, superseded by
> `docs/ARCHITECTURE.md`), `assets/design-real-inspirations-images/` (UI reference screenshots) and
> `docs/legal/WASL_LEGAL_LICENSING copy.md` (a byte-identical duplicate) are gone from the tree; recover them
> from git history (`git show fd7e9fd:<path>`). `CGS-0.0.1_Project.md` and `basic-how-to-sidra.txt` moved to
> `docs/archive/sidra/`.

---

## Root Directory#

```
E:\karim\coding\Wasl\
├── README.md                           # Project name only: "Wasl"
├── CGS-0.0.1_Project.md              # Sidra architecture spec (1249 lines)
├── assets\
│   ├── MD\
│   │   ├── Wasl_Project_Document.md      # Master spec (430 lines) ★
│   │   ├── IMPLEMENTATION_PLAN.md        # 12-phase plan (309 lines) ★
│   │   ├── CLAUDE.md                    # Points to AGENTS.md
│   │   ├── AGENTS.md                    # Next.js 16 breaking changes warning
│   │   └── another-instru.md             # LibreChat fork instructions (156 lines) ★
│   ├── Brand\
│   │   ├── WaslLogoLight-Transpernt.png   # Logo for light backgrounds
│   │   ├── WaslLogoDark-Transperant.png   # Logo for dark backgrounds
│   │   ├── WaslIcon-White.png           # Small icon (white)
│   │   └── WaslIcon-Dark.png           # Small icon (dark)
│   └── design-real-inspirations-images\
│       ├── Capture.PNG                     # UI reference
│       ├── image.png                       # UI reference
│       ├── image copy.png                  # UI reference
│       ├── image copy 2.png                # UI reference
│       ├── ... (31 total images)              # DeepSeek, Kimi, ChatGPT, Claude, Qwen
│       └── OG-DESIGN.png                 # Official Wasl design
├── docs\
│   ├── README_INDEX.md                   # ★ MASTER INDEX (this file's pointer)
│   ├── WSL_PROJECT_OVERVIEW.md           # ★ Master overview (vision, stack, phases)
│   ├── WSL_DESIGN_SYSTEM.md             # ★ Design system (colors, fonts, layout)
│   ├── PROJECT_STRUCTURE.md              # ★ Project structure + vibe coding scripts
│   ├── VIBE_CODING_PROMPTS.md          # ★ Vibe coding prompt templates
│   ├── SAQR_CORP_ECOSYSTEM.md           # ★ Complete org + research pipeline
│   ├── planning\
│   │   ├── WSL_FORK_PLAN.md            # ★ LibreChat fork strategy
│   │   └── WSL_IMPLEMENTATION_ROADMAP.md   # ★ Week-by-week tasks (10 weeks)
│   ├── architecture\
│   │   ├── WSL_TECHNICAL_ARCHITECTURE.md # ★ Next.js 16 + Firebase + Firestore
│   │   └── WSL_SECURITY.md               # ★ 4-layer security model
│   ├── deployment\
│   │   └── WSL_DEPLOYMENT.md            # ★ Vercel + Firebase zero-cost deploy
│   ├── business\
│   │   ├── WSL_BUSINESS_MODEL.md         # ★ Revenue streams, tiers, projections
│   │   └── WSL_SIDRA_PIPELINE.md       # ★ Opt-in data → Sidra training
│   └── legal\
│       └── WSL_LEGAL_LICENSING.md       # ★ PROPRIETARY (not open source)
└── wasl-librechat\                      # ★ CLONE HERE (Phase A)
    ├── (fork LibreChat here)
    └── (follow Phase A instructions)
```

---

## Document Descriptions#

### Root Files#

| File | Lines | Purpose | Star Rating |
|------|-------|---------|------------|
| `README.md` | 1 | Project name only | ⭐ |
| `CGS-0.0.1_Project.md` | ~1249 | Sidra CGS-0.0.1 architecture spec | ⭐⭐⭐⭐⭐ |
| `assets/MD/Wasl_Project_Document.md` | 430 | **MASTER SPEC** — all requirements | ⭐⭐⭐⭐⭐ |
| `assets/MD/IMPLEMENTATION_PLAN.md` | 309 | 12-phase implementation plan | ⭐⭐⭐⭐ |
| `assets/MD/another-instru.md` | 156 | LibreChat fork instructions + Wasl specs | ⭐⭐⭐⭐ |
| `assets/MD/CLAUDE.md` | 1 | Points to AGENTS.md | ⭐ |
| `assets/MD/AGENTS.md` | 5 | Next.js 16 breaking changes warning | ⭐⭐⭐ |

### Docs/ (Master Documentation)#

| File | Purpose | Star Rating |
|------|---------|------------|
| `docs/README_INDEX.md` | Master index (this file) | ⭐⭐⭐⭐⭐ |
| `docs/WSL_PROJECT_OVERVIEW.md` | Vision, stack, business model, security | ⭐⭐⭐⭐⭐ |
| `docs/WSL_DESIGN_SYSTEM.md` | Colors, fonts, layout, components | ⭐⭐⭐⭐⭐ |
| `docs/PROJECT_STRUCTURE.md` | Project structure + vibe coding scripts | ⭐⭐⭐⭐ |
| `docs/VIBE_CODING_PROMPTS.md` | Prompt templates for Claude/GPT/Groq | ⭐⭐⭐⭐⭐ |
| `docs/SAQR_CORP_ECOSYSTEM.md` | Complete org + research pipeline | ⭐⭐⭐⭐⭐ |

### Docs/Planning/#

| File | Purpose | Week |
|------|---------|------|
| `docs/planning/WSL_FORK_PLAN.md` | LibreChat fork strategy | Week 1 |
| `docs/planning/WSL_IMPLEMENTATION_ROADMAP.md` | Week-by-week tasks | Weeks 1-10 |

### Docs/Architecture/#

| File | Purpose | Phase |
|------|---------|-------|
| `docs/architecture/WSL_TECHNICAL_ARCHITECTURE.md` | Next.js 16 + Firebase + Firestore | Phase B |
| `docs/architecture/WSL_SECURITY.md` | 4-layer security model | Phase E |

### Docs/Deployment/#

| File | Purpose | Phase |
|------|---------|-------|
| `docs/deployment/WSL_DEPLOYMENT.md` | Vercel + Firebase zero-cost | Phase E |

### Docs/Business/#

| File | Purpose | Year |
|------|---------|------|
| `docs/business/WSL_BUSINESS_MODEL.md` | Revenue streams, tiers | Year 1-3 |
| `docs/business/WSL_SIDRA_PIPELINE.md` | Opt-in data → Sidra training | Year 1-3 |

### Docs/Legal/#

| File | Purpose | Critical |
|------|---------|----------|
| `docs/legal/WSL_LEGAL_LICENSING.md` | **PROPRIETARY** (not open source) | ✅ YES |

---

## Project Phases & Required Reading#

### Phase A: Fork & Run LibreChat (Week 1)#

**MUST READ:**
1. `assets/MD/another-instru.md` — fork instructions
2. `assets/MD/IMPLEMENTATION_PLAN.md` — 12-phase plan
3. `docs/planning/WSL_FORK_PLAN.md` — detailed fork strategy

**DO:**
```bash
git clone https://github.com/YOUR_USERNAME/LibreChat.git wasl-librechat
cd wasl-librechat
npm run smart-reinstall
docker compose up -d
```

---

### Phase B: Port MongoDB → Firebase (Weeks 2-3)#

**MUST READ:**
1. `docs/architecture/WSL_TECHNICAL_ARCHITECTURE.md` — Firestore schema
2. `docs/architecture/WSL_SECURITY.md` — Security Rules
3. `assets/MD/AGENTS.md` — Next.js 16 breaking changes

**KEY FILES TO STUDY:**
- `packages/data-schemas/src/schema/`
- `api/models/Conversation.js`
- `api/models/Message.js`

---

### Phase C: Wasl Design System (Weeks 4-5)#

**MUST READ:**
1. `docs/WSL_DESIGN_SYSTEM.md` — colors, fonts, layout
2. `assets/design-real-inspirations-images/` — 31 reference images

**APPLY:**
- Colors: `#FAFAF8`, `#F4F3EE`, `#C8955A`, `#2C2C2A`
- Fonts: Lora (headers), DM Sans (UI)
- Layout: 3-column (sidebar 240px / main / right 220px)

---

### Phase D: Wasl Features (Weeks 6-8)#

**MUST READ:**
1. `assets/MD/Wasl_Project_Document.md` — FR-01 to FR-23
2. `docs/business/WSL_SIDRA_PIPELINE.md` — memory extraction

**IMPLEMENT:**
- Memory system (post-session extraction)
- Session stitching (TF-IDF similarity)
- Unfinished threads widget
- Suggested prompts (bold title + subtitle)

---

### Phase E: Security + Deploy (Weeks 9-10)#

**MUST READ:**
1. `docs/architecture/WSL_SECURITY.md` — 4-layer security
2. `docs/deployment/WSL_DEPLOYMENT.md` — Vercel deployment
3. `docs/legal/WSL_LEGAL_LICENSING.md` — PROPRIETARY license

**IMPLEMENT:**
- TOTP 2FA (mandatory)
- Firebase Security Rules (per-user isolation)
- Observer safety layer
- Deploy to Vercel (wasl-chat.vercel.app)

---

## Vibe Coding References#

### Model Selection (Quick Guide)#

| Task | Model | Prompt Template |
|------|-------|------------------|
| Architecture & Complex Logic | Claude Sonnet 4.5 | `docs/VIBE_CODING_PROMPTS.md` → Template 1 |
| Boilerplate & Quick Scripts | GPT-4o | `docs/VIBE_CODING_PROMPTS.md` → Template 2 |
| Research Summaries | Gemini 2.5 Pro | `docs/VIBE_CODING_PROMPTS.md` → Template 4 |
| Synthetic Data (High-Volume) | Groq Llama 3 70B | `docs/VIBE_CODING_PROMPTS.md` → Template 3 |

### Rules (Never Break!)#

- ❌ Never blindly copy — understand every line
- ❌ Always test immediately (ESLint, TypeScript, unit tests)
- ❌ Ask for explanations — "Explain this code"
- ❌ Feed back errors — iterate
- ❌ Document changes — update MD files, commit
- ❌ Log experiments — wandb for everything

---

## Quick Navigation#

### By Priority (Read First)#

1. ⭐⭐⭐⭐⭐ `assets/MD/Wasl_Project_Document.md` — Master spec
2. ⭐⭐⭐⭐⭐ `docs/WSL_PROJECT_OVERVIEW.md` — Master overview
3. ⭐⭐⭐⭐⭐ `docs/SAQR_CORP_ECOSYSTEM.md` — Complete org + research
4. ⭐⭐⭐⭐⭐ `CGS-0.0.1_Project.md` — Sidra architecture

### By Role#

| I'm... | Read These |
|---------|-------------|
| **Founder (Karim)** | `docs/SAQR_CORP_ECOSYSTEM.md`, `docs/business/*`, `docs/legal/*` |
| **Developer (Karim)** | `docs/planning/*`, `docs/architecture/*`, `docs/VIBE_CODING_PROMPTS.md` |
| **Designer (Karim)** | `docs/WSL_DESIGN_SYSTEM.md`, `assets/design-real-inspirations-images/` |
| **Security (Karim)** | `docs/architecture/WSL_SECURITY.md`, `docs/legal/WSL_LEGAL_LICENSING.md` |
| **DevOps (Karim)** | `docs/deployment/WSL_DEPLOYMENT.md` |

---

## GitHub Repositories#

| Repo | Purpose | Visibility |
|-------|---------|-------------|
| `github.com/YOUR_USERNAME/LibreChat` (fork) | Wasl development (private) | **PRIVATE** (Saqr Corp) |
| `github.com/SaqrCorp/sidra-training-v1` | Training data (HuggingFace) | **PRIVATE** (initially) |
| `github.com/SaqrCorp/wasl-website` (future) | wasl.ai website + blog | Public (for blog posts) |

---

## Environment Variables#

### Firebase Config (Vercel)#

```bash
# In Vercel → Project Settings → Environment Variables
NEXT_PUBLIC_FIREBASE_API_KEY=AIza...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=wasl-chat-XXXX.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=wasl-chat-XXXX
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=wasl-chat-XXXX.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123...
NEXT_PUBLIC_FIREBASE_APP_ID=1:123...

# Optional: Sidra dev endpoint (Karim-only)
SIDRA_DEV_ENDPOINT=http://localhost:8000/v1
SIDRA_DEV_KEY=sk-...
```

---

## Checklist Before Starting Phase A#

- [ ] Read `assets/MD/Wasl_Project_Document.md` (430 lines) — understand ALL requirements
- [ ] Read `docs/SAQR_CORP_ECOSYSTEM.md` — understand the full vision
- [ ] Read `docs/planning/WSL_FORK_PLAN.md` — understand fork strategy
- [ ] Read `docs/VIBE_CODING_PROMPTS.md` — understand how to use models
- [ ] Read `assets/MD/AGENTS.md` — Next.js 16 breaking changes warning
- [ ] Create GitHub fork of LibreChat
- [ ] Clone fork to `E:\karim\coding\Wasl\wasl-librechat\`
- [ ] Install dependencies: `npm run smart-reinstall`
- [ ] Configure `.env` with MongoDB Atlas free tier
- [ ] Run: `docker compose up -d`
- [ ] Verify: LibreChat running at `http://localhost:3090/`

---

*Document prepared by Saqr Corp — Documentation Division*  
*Version: 1.0 | May 2026*  
*Next review: After Phase A completion (Week 1)*  
*Contact: karim@saqrcorp.com*
