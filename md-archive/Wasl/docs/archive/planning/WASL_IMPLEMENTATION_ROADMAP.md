# Wasl — Implementation Roadmap

**Total Duration:** 10 weeks (Phase 1 MVP)  
**Team Size:** 1 (Karim, solo developer)  
**Budget:** $0 (zero budget)  

---

## Phase A: Fork & Run LibreChat (Week 1)

### Goal

Get LibreChat fork running locally with MongoDB Atlas. Understand the codebase.

### Tasks

| Day | Task | Deliverable |
|-----|------|-------------|
| 1 | Fork LibreChat, clone locally | Fork on GitHub, repo cloned |
| 2 | Install dependencies, configure .env | `npm run smart-reinstall` succeeds |
| 3 | Set up MongoDB Atlas (free tier) | MONGO_URI configured |
| 4 | Run with Docker | `docker compose up -d` works |
| 5 | Test all features | Chat, multi-model, memory, settings |
| 6-7 | Read key files (see below) | Codebase understanding documented |

### Key Files to Study

```
1. packages/data-schemas/src/schema/     ← Data models (port to Firestore later)
2. api/models/Conversation.js                ← Conversation CRUD
3. api/models/Message.js                   ← Message CRUD
4. client/src/components/chat/                ← Chat UI
5. client/src/components/Settings/             ← Settings UI
6. librechat.yaml                           ← Model config format
7. api/server/routes/                        ← API endpoints (replace with Server Actions)
```

**Deliverable:** LibreChat running locally, all features working.

---

## Phase B: Port MongoDB → Firebase Firestore (Weeks 2-3)

### Goal

Replace MongoDB with Firebase Firestore. Keep same data structure.

### Tasks

| Day | Task | Deliverable |
|-----|------|-------------|
| 8-9 | Create Firebase project, enable Auth + Firestore | Firebase configured |
| 10 | Port Conversation model → `users/{uid}/conversations/` | Conversation CRUD works |
| 11 | Port Message model → subcollection | Message CRUD works |
| 12 | Port User model → Firebase Auth | Auth works (email + Google) |
| 13 | Set Firestore Security Rules (per-user isolation) | Security rules tested |
| 14 | Test: signup, chat, refresh → data persists | Full flow working |

### Firestore Schema (Ported)

```
users/{uid}
  ├── profile: {displayName, email, role}
  ├── conversations/{convId}: {title, messages[], model}
  ├── memory: {projects[], preferences[], goals[]}
  └── ideaInbox/{ideaId}: {text, processed}
```

**Deliverable:** Wasl fork running with Firebase (no MongoDB).

---

## Phase C: Wasl Design System (Weeks 4-5)

### Goal

Strip LibreChat branding. Apply Wasl design: colors, fonts, 3-column layout.

### Design Specifications

| Element | LibreChat (Remove) | Wasl (Apply) |
|---------|--------------------|---------------|
| **Logo** | LibreChat logo | Wasl circular "و" (Lora font) |
| **Colors** | Blue theme | BG: `#FAFAF8`, Accent: `#C8955A` |
| **Fonts** | System fonts | Headers: Lora, UI: DM Sans |
| **Layout** | 2-column | 3-column (sidebar 240px / main / right 220px) |
| **Message bubbles** | Simple | User: `#2C2C2A` bg, Wasl: white + border |

### Tasks

| Day | Task | Deliverable |
|-----|------|-------------|
| 15-16 | Strip all LibreChat branding/assets | No LibreChat references left |
| 17 | Apply Wasl colors + fonts | `globals.css` updated |
| 18 | Build 3-column layout | Sidebar, main chat, right panel |
| 19 | Style message bubbles (Wasl style) | Chat UI matches design spec |
| 20-21 | Build settings modal (tabs: General, API Keys, Memory, About) | Settings UI working |

**Deliverable:** Wasl-branded UI (colors, fonts, layout).

---

## Phase D: Wasl Unique Features (Weeks 6-8)

### Goal

Implement Wasl-differentiating features: memory system, session stitching, threads widget.

### 1. Memory System (Wasl-Spec, Not LibreChat's)

```typescript
// After each conversation ends:
// 1. Call Claude via Groq (fast, cheap) to extract facts
const extracted = await fetch('https://api.groq.com/...', {
  body: JSON.stringify({
    model: 'llama3-70b',
    messages: [{
      role: 'user',
      content: `Extract key facts: ${conversationMessages}
                Return JSON: {projects, preferences, goals, skills, context}`
    }]
  })
});

// 2. Merge into Firestore profile (upsert)
await firestore().collection('users').doc(userId).update({
  memory: mergeNewFacts(extracted, existing)
});

// 3. On new conversation: inject memory as system prompt
const userProfile = await firestore().collection('users').doc(userId).get();
const systemPrompt = `You are Wasl. [Memory] ${formatMemory(userProfile.memory)}`;
```

### 2. Session Stitching

```typescript
// On new conversation start:
const pastConversations = await firestore()
  .collection(`users/${userId}/conversations`)
  .where('isFinished', '==', true)
  .orderBy('updatedAt', 'desc')
  .limit(10)
  .get();

// TF-IDF similarity (lightweight, no embeddings cost)
const similarity = calculateTFIDF(newMessage, pastConversations);
if (similarity > 0.6) {
  showBanner(`You were working on ${pastConv.title} on ${date}. Continue?`);
}
```

### 3. Unfinished Threads Widget (Sidebar)

```typescript
// After each message, update Firestore:
await conversationRef.update({
  lastMessageAt: Date.now(),
  isFinished: detectConversationEnd(messages) // Claude check
});

// Sidebar query:
const unfinished = await firestore()
  .collection(`users/${userId}/conversations`)
  .where('isFinished', '==', false)
  .orderBy('lastMessageAt', 'desc')
  .limit(5)
  .get();
```

### Tasks (Weeks 6-8)

| Week | Task | Deliverable |
|------|------|-------------|
| 6 | Memory extraction (post-session) + profile page | "What Wasl knows about you" page |
| 7 | Session stitching + amber banner | Banner shows on similar topics |
| 8 | Unfinished threads widget + idea capture | Sidebar widget + floating "+" button |

**Deliverable:** Full Wasl feature set (memory, stitching, threads).

---

## Phase E: Security + Therapy Mode + Deploy (Weeks 9-10)

### Goal

Add Observer safety layer, therapy mode, 2FA, and deploy to Vercel.

### Tasks

| Day | Task | Deliverable |
|-----|------|-------------|
| 22-23 | Observer layer (input/output scanning) | Jailbreak/injection blocked |
| 24 | Therapy mode route (/therapy) | Separate UI, soft palette, safety banner |
| 25-26 | TOTP 2FA setup (Firebase Auth) | Mandatory 2FA for all users |
| 27 | Firebase Security Rules (final) | Production-ready security |
| 28 | Deploy to Vercel | Live at wasl-chat.vercel.app |
| 29-30 | End-to-end testing + bug fixes | Stable MVP |

**Deliverable:** Live Wasl MVP at wasl-chat.vercel.app.

---

## Phase 2: Scale & Monetize (Months 3-6)

### Post-MVP Features

| Feature | Month | Purpose |
|---------|--------|---------|
| **Wasl Pro subscription** ($14.99/mo) | Month 3 | Revenue stream |
| **Founding Contributor badge** | Month 3 | Sidra data incentive |
| **Arabic RTL + dialects** | Month 4 | MENA-first moat |
| **Contextual ads** (free tier) | Month 5 | Revenue stream (100k+ MAU) |
| **Enterprise seats** ($180/seat/year) | Month 6 | B2B revenue |
| **Sidra dev endpoint** (Karim-only) | Month 6 | Native model testing |

---

## Phase 3: Native App + Sidra (Year 2)

### Mobile App (Tauri/React Native)

| Platform | Timeline | Features |
|----------|----------|----------|
| Android | Q1 2027 | Same as web + push notifications |
| iOS | Q2 2027 | App Store + offline mode |
| Desktop | Q3 2027 | Windows, macOS, Linux |

### Sidra Integration (CGS-0.0.1)

| Month | Milestone |
|--------|-----------|
| 12-16 | Phase 0-1: Foundation + Component validation (50M) |
| 16-20 | Phase 2-3: Assembly + Scale to 500M params |
| 20-24 | Phase 4: On-device deployment (4-bit quantization) |
| 24+ | Sidra enters Wasl as native model option |

---

## Risk Management

### Identified Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| **Over-scope for solo dev** | High | Strict Phase 1 feature lock. Build 8%, not 100%. |
| **API key security breach** | High | Keys NEVER stored server-side. localStorage only. |
| **Firebase free tier limits** | Medium | Monitor usage. Upgrade only when needed. |
| **Emergency detection false positives** | High | Conservative threshold. Human-in-loop for Phase 1. |
| **Memory privacy if breached** | Medium | Firebase Security Rules per-user. User can wipe anytime. |
| **Next.js 16 breaking changes** | Medium | Read `node_modules/next/dist/docs/` before coding. |
| **Sidra training data insufficient** | Medium | Supplement with synthetic data (Groq free tier). |

---

## Weekly Status Reports (Template)

```
Week X Status Report
─────────────────────

Completed:
- [x] Task 1
- [x] Task 2

In Progress:
- [ ] Task 3 (50% done)

Blocked:
- Issue: Description

Next Week:
- Task 4
- Task 5

Metrics:
- Hours worked: X
- Lines of code: Y
- Bugs found/fixed: Z
```

---

## Success Criteria (Phase 1 MVP)

- [ ] User can have a complete conversation with streaming, stop/retry
- [ ] Memory is actually saved to Firestore and injected in next session
- [ ] Session stitching detects related conversations and offers to continue
- [ ] Unfinished threads appear in sidebar and are clickable
- [ ] Idea capture works end-to-end (capture → organize → link)
- [ ] Clarification popup appears for ambiguous messages
- [ ] Safety layer blocks harmful content gracefully
- [ ] Therapy mode is distinct, safe, and helpful
- [ ] UI is accessible (WCAG AA), responsive, and adaptive
- [ ] Arabic/RTL works perfectly
- [ ] All features are FUNCTIONAL, not mockups
- [ ] App deployed and live at wasl-chat.vercel.app

---

*Document prepared by Saqr Corp — Project Management*  
*Version: 1.0 | May 2026*  
*Next review: Weekly during Phase A-E*
