# Wasl (وصل) — Project Overview

**Project Name:** Wasl (وصل — "Connection")  
**Version:** 1.0 — Pre-Development (Phase 1 Planning Complete)  
**Prepared By:** Karim — Saqr Corp for Software and Technology Development  
**Date:** May 2026  
**Status:** Planning Complete — Ready for Phase A Implementation  
**Organization:** Saqr Corp  
**License:** Proprietary — All Rights Reserved (NOT open source)  

---

## Executive Summary

Wasl is a personal AI environment — not just a chat interface. It is a warm, adaptive platform that learns who the user is across every session, every model, and every device, and organizes itself around the user's actual needs. It is model-agnostic (users bring their own API keys or connect local LLMs), privacy-respecting by design, and built on the principle that AI should empower humans — not addict, manipulate, or exploit them.

Wasl is the first product by **Saqr Corp** and serves as the long-term data and community foundation for **Qzaki** (Saqr Corp's first public LLM) and eventually **Sidra** (Saqr Corp's flagship Arabic-native LLM).

---

## Project Vision

```
Wasl attracts users → builds quality data → feeds Qzaki improvement
        ↓
Qzaki becomes Wasl's native model → community grows
        ↓
Sidra is born → MENA's first global flagship LLM
        ↓
Saqr Corp becomes a serious global tech institution
```

---

## Platform Strategy

| Phase | Platform | Status |
|-------|----------|--------|
| Phase 1 | Web Application | **IN PROGRESS** |
| Phase 2 | Cross-platform Native App (Android, iOS, Desktop) | PLANNED |
| Phase 3 | On-device AI with Sidra | PLANNED |

---

## Core Technology Stack

| Layer | Technology | Purpose |
|-------|--------------|---------|
| **Base Fork** | LibreChat (MIT license, heavily modified) | Stable foundation, proven codebase |
| **Frontend** | React (TypeScript) + Next.js 16 App Router | Modern, performant UI |
| **Backend** | Next.js Server Actions (no separate backend) | Zero-cost deployment |
| **Database** | Firebase Firestore | Real-time, offline, free tier |
| **Auth** | Firebase Auth + TOTP 2FA (mandatory) | Secure, 2FA enforced |
| **AI Layer** | Vercel AI SDK v6 + Multiple Providers | Streaming, multi-model |
| **Deployment** | Vercel (frontend + Server Actions) | Free tier, zero-cost hosting |
| **Memory** | Firestore + AI extraction | Persistent, user-owned |
| **Languages** | Arabic (primary), English (secondary) | RTL-native, culturally aware |

---

## Business Model

### Revenue Streams (Hybrid Stack)

| Stream | Target | Price | % of Revenue (at scale) |
|--------|--------|-------|----------------------|
| **Wasl Pro** | Power users, 10h+/month | $14.99/month | 40% |
| **Enterprise Seats** | B2B, dev teams, MENA companies | $180/seat/year | 35% |
| **Contextual Ads** | Free tier (opt-in only) | CPM-based | 20% |
| **Usage Credits** | Heavy API users | $5–$50 top-up packs | 5% |

### Why $14.99 Pro (Not $20)?

- ChatGPT anchored consumer AI at $20/mo — this is the ceiling
- Pricing below $20 captures price-sensitive users who want more than free but won't pay $20
- RevenueCat data: hybrid models outperform pure subscription

---

## Competitive Advantages (Moats)

### 1. Memory Moat (They Forget, Wasl Remembers)

| Competitor | Memory Approach | Limitation |
|-------------|----------------|-------------|
| ChatGPT | Session-only (rolled out 2024, limited) | Forgets between sessions |
| Claude | No persistent cross-session memory by design | Stateless |
| Gemini | Tied to Google account, not portable | Western-centric |
| **Wasl** | **Memory is THE core feature, user-owned, exportable** | **Unique advantage** |

### 2. MENA-First Moat (They're Western, Wasl is Native)

- All major AI products are US/EU-centric
- Arabic dialect support (Egyptian, Gulf, Levantine, Darija) — **zero competition**
- Cultural context built in, not translated
- **First-mover advantage in Arab world AI**

### 3. Ethical Moat (They Optimize Engagement, Wasl Optimizes Wellbeing)

- Pro-Human AI Declaration compliance
- No addiction design, no notification spam
- Fitra ethics layer — honest about limits
- **Users tired of manipulative AI will switch**

### 4. Model-Agnostic Moat (They Lock You In, Wasl Sets You Free)

- Bring your own API keys — Wasl is the environment, not the model
- Switch from Claude → Qzaki → Sidra with zero data loss
- **Users control their AI stack**

### 5. Sidra Native Moat (They Have Closed Models, Wasl Has Roadmap to Local)

- CGS-0.0.1 architecture designed for on-device deployment
- After Phase 3: Wasl + Sidra running locally = zero cloud costs
- **No other chat app has a path to fully local deployment**

---

## Development Phasing

### Phase A: Fork & Run LibreChat (Week 1)

```bash
# 1. Fork on GitHub
open "https://github.com/danny-avila/LibreChat/fork"

# 2. Clone your fork
git clone https://github.com/YOUR_USERNAME/LibreChat.git wasl-librechat
cd wasl-librechat

# 3. Install dependencies
npm run smart-reinstall

# 4. Configure .env (MongoDB Atlas free tier)
# MONGO_URI=mongodb+srv://... (Atlas free: 512MB)

# 5. Run with Docker (easiest)
docker compose up -d

# OR run locally:
npm run backend:dev    # :3080
npm run frontend:dev  # :3090
```

**Deliverable:** LibreChat running locally with MongoDB Atlas, all features working.

---

### Phase B: Port MongoDB → Firebase Firestore (Weeks 2-3)

**Why Firebase > MongoDB for Wasl:**

| Factor | MongoDB Atlas | Firebase Spark (Free) |
|--------|-----------------|----------------------|
| **Cost** | 512MB free (tight) | 1GB Firestore + 10k MAU free |
| **Real-time** | Polling required | `onSnapshot` built-in |
| **Offline** | Not built-in | Offline persistence native |
| **Auth** | Must build from scratch | Firebase Auth (2FA, OAuth) built-in |
| **Security** | ACL setup required | Security Rules (per-user isolation) |

**Files to modify:**

- `packages/data-schemas/src/schema/` → Port to Firestore collections
- `api/models/` → Replace CRUD with Firestore SDK calls
- `client/` → Add Firebase SDK, remove MongoDB connection code

**Firestore Schema:**

```
users/{uid}
  ├── profile: {displayName, email, isFoundingContributor, sidraOptIn}
  ├── memory: {projects[], preferences[], goals[], skills[], context[]}
  ├── conversations/{convId}: {title, messages[], summary, isFinished}
  └── ideaInbox/{ideaId}: {text, processed, linkedIdeas[]}

sidraContributions/{docId}     ← Anonymous, reviewed before use
  ├── conversationStructure: {turns, topics[], qualityScore}
  ├── anonymizedText: string
  ├── submittedByHash: string
  └── approved: boolean (Karim-only review)
```

---

### Phase C: Wasl Design System (Weeks 4-5)

**Strip LibreChat branding completely:**

- Replace logo → Wasl circular "و" (Lora font)
- Color overhaul:
  ```css
  --bg-primary: #FAFAF8;      /* Warm off-white */
  --bg-sidebar: #F4F3EE;      /* Warmer sidebar */
  --accent: #C8955A;           /* Warm amber */
  --text-primary: #2C2C2A;     /* Dark charcoal */
  --surface: #FFFFFF;           /* White surfaces */
  --border: 0.5px solid #E8E6E1; /* Subtle borders */
  ```
- Typography:
  - Headers/Logo: **Lora** (serif, Google Fonts)
  - UI text: **DM Sans** (weights 300/400/500)
- Layout: 3-column (LibreChat is 2-column)
  ```
  [Sidebar 240px] | [Main Chat flex] | [Right Panel 220px]
  ```

**LibreChat files to heavily modify:**

- `client/src/components/Sidebar/` → Wasl sidebar (unfinished threads widget)
- `client/src/components/Message/` → Wasl message bubbles (Lora feel)
- `client/src/components/Input/` → Wasl input (rounded, warm shadow)
- `client/src/pages/Settings/` → Wasl settings (General, API Keys, Memory, About tabs)

---

### Phase D: Wasl Unique Features (Weeks 6-8)

**1. Memory System (Wasl-spec, not LibreChat's)**

```typescript
// After each conversation ends:
// 1. Call Claude via Groq (fast, cheap):
const memoryExtraction = await fetch('https://api.groq.com/...', {
  body: JSON.stringify({
    model: 'llama3-70b',
    messages: [{
      role: 'user',
      content: `Extract key facts about this user:
                ${conversationMessages}
                Return JSON: {projects, preferences, goals, skills, context}`
    }]
  })
});

// 2. Merge into Firestore profile (upsert, not overwrite)
await firestore().collection('users').doc(userId).update({
  memory: mergeNewFacts(extracted, existing)
});

// 3. On new conversation: inject memory as system prompt
const userProfile = await firestore().collection('users').doc(userId).get();
const systemPrompt = `You are Wasl. [Memory] ${formatMemory(userProfile.memory)}`;
```

**2. Session Stitching**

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

**3. Unfinished Threads Widget (Sidebar)**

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

**4. Sidra CGS-0.0.1 Dev Endpoint (Karim-only)**

```typescript
// lib/models.ts
export const SIDRA_DEV_ENDPOINT = 'http://localhost:8000/v1'; // Karim's local

if (selectedModel === 'sidra-dev') {
  if (user.email !== 'karim@saqrcorp.com') {
    throw new Error('Sidra is in development. Contact admin.');
  }
  return { endpoint: SIDRA_DEV_ENDPOINT, key: process.env.SIDRA_DEV_KEY };
}
```

---

## Security Architecture

### Layered Security Model

```
┌─────────────────────────────────────────────────┐
│   1. FIREBASE AUTH (client-side)                  │
│    • Email+Password + Google OAuth              │
│    • TOTP 2FA (mandatory for all users)        │
│    • Session tokens (1hr expiry, auto-refresh)  │
└──────────────────┬──────────────────────────────┘
                   ↓
┌─────────────────────────────────────────────────┐
│   2. FIRESTORE SECURITY RULES (database)      │
│    • Per-user isolation (userId match)            │
│    • No cross-user data access                   │
│    • Sidra data: Karim-read-only                │
└──────────────────┬──────────────────────────────┘
                   ↓
┌─────────────────────────────────────────────────┐
│   3. API KEY SECURITY (browser-only)              │
│    • Keys stored in localStorage ONLY             │
│    • Never sent to Wasl server                  │
│    • Used client-side OR via Server Actions     │
│    • Clear on logout                            │
└──────────────────┬──────────────────────────────┘
                   ↓
┌─────────────────────────────────────────────────┐
│   4. OBSERVER SAFETY LAYER (invisible)         │
│    • Input scan: injection/jailbreak patterns    │
│    • Output scan: harmful content, identity      │
│    • Fast model (Groq Llama) for semantic check │
│    • Log blocked attempts (anonymized)          │
└─────────────────────────────────────────────────┘
```

### Firebase Security Rules (Per-User Isolation)

```javascript
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only access their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      
      match /conversations/{convId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
      
      match /ideaInbox/{ideaId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
    
    // Sidra contributions — only Karim (admin) can read
    match /sidraContributions/{docId} {
      allow create: if request.auth != null && resource.data.submittedBy == hash(request.auth.uid);
      allow read, delete: if request.auth.token.email == "karim@saqrcorp.com";
    }
  }
}
```

---

## Sidra Data Pipeline (Wasl Users → Sidra Training)

```
Wasl User (opt-in)
    ↓
Conversation ends
    ↓
Observer layer: check quality, anonymize (strip PII)
    ↓
Firestore: sidraContributions/{docId}
    ├── anonymizedText: "[USER] asked about [TOPIC]..."
    ├── structureData: {turns, topics, qualityScore}
    ├── submittedByHash: hash(userId)  ← not raw email
    └── approved: false
    ↓
Karim reviews in Firebase Console
    ↓ (approve)
Export to JSONL → HuggingFace Hub (private: SaqrCorp/sidra-training-v1)
    ↓
Combine with synthetic data (Groq free tier)
    ↓
Train CGS-0.0.1 (3-5B tokens, 500M params)
```

### What Gets Collected (Opt-In Only)

| Data Type | What It Is | Used For | Stored In |
|-----------|-------------|----------|-------------|
| Conversation structure | Topic categories, turn counts | Training data diversity | `sidraContributions` |
| Quality signals | Observer layer scores | Filter good examples | `sidraContributions` |
| Anonymized interactions | Stripped of PII | Core training corpus | Exported to HuggingFace |
| Feedback ratings | Thumbs up/down + categories | RLHF signal | `sidraFeedback` |

### What is NEVER Collected

- Personal identifying information (names, emails, phone numbers)
- Raw conversations without anonymization
- Data from users who haven't opted in
- API keys or authentication credentials

---

## Deployment Architecture (Zero Budget)

```
WASL CHAT (Frontend + Server Actions)     FIREBASE CLOUD
─────────────────────────────────────     ──────────────────────
Vercel (free tier)                         Firebase (Spark free)
• Next.js 16 app                              • Firestore DB (1GB free)
• Server Actions (no separate backend)           • Firebase Auth (10k MAU free)
• Custom domain: wasl-chat.vercel.app            • Storage (5GB free)
• 100GB bandwidth/month free                    • Hosting (optional)

NO SEPARATE BACKEND SERVER!
Server Actions = backend-in-frontend
All data in Firebase
```

**Why this is $0/month:**

- Vercel: free tier (hobby) → Next.js hosting, Server Actions
- Firebase Spark: free → Auth, Firestore, Storage
- User-owned API keys → no Wasl inference costs
- Only cost: Domain name (~$12/year, optional)

---

## Legal & Licensing

### Copyright Notice

```
Wasl (وصل) — All Rights Reserved
Copyright © 2026 Saqr Corp for Software and Technology Development

This software is the proprietary property of Saqr Corp.
Unauthorized copying, distribution, modification, or use of this software,
via any medium, is strictly prohibited.

For licensing inquiries: legal@saqrcorp.com
```

### License Type: **PROPRIETARY — NOT OPEN SOURCE**

| Aspect | Open Source (MIT, Apache) | Wasl (Proprietary) |
|--------|---------------------------|-------------------|
| **Source code** | Public, free to copy | Private, Saqr Corp owned |
| **Modification** | Anyone can modify | Only Karim (Saqr Corp) |
| **Distribution** | Free to share | No sharing allowed |
| **Forking** | Anyone can fork | No forking allowed |
| **LibreChat fork** | MIT license allows modification + closed re-licensing | ✅ Permitted under MIT (with attribution) |

### LibreChat (MIT License) Compliance

LibreChat is licensed under **MIT License** (https://github.com/danny-avila/LibreChat/blob/main/LICENSE).

MIT License allows:

- ✅ **Modification** — We CAN modify LibreChat code
- ✅ **Proprietary re-licensing** — We CAN re-license modified code as proprietary
- ✅ **Commercial use** — We CAN sell Wasl Pro subscriptions
- ✅ **No code sharing required** — We do NOT need to open-source Wasl

**Required attribution (in code comments):**

```typescript
/**
 * Based on LibreChat (https://github.com/danny-avila/LibreChat)
 * Modified by Saqr Corp for Wasl project
 * Original License: MIT
 * Modifications Copyright © 2026 Saqr Corp
 */
```

### Data Privacy & GDPR Compliance

- **Opt-in only** for Sidra data collection
- **Right to erasure:** Users can wipe all data anytime
- **Data portability:** Memory export as JSON, conversations as Markdown
- **Transparent disclosure:** All collection documented in Privacy Policy
- **Zero data retention:** Enterprise users can request zero data storage

---

## Success Metrics

| Metric | Phase 1 Target | Phase 2 Target | Phase 3 Target |
|--------|----------------|----------------|----------------|
| Monthly Active Users | 500 | 10,000 | 200,000 |
| Pro Subscribers | 0 | 500 | 10,000 |
| Founding Contributors (Sidra opt-in) | 50 | 2,000 | 20,000 |
| Revenue (ARR) | $0 | $90k | $3M |
| Sidra Training Tokens Collected | 0 | 500M | 3B+ |
| Enterprise Customers | 0 | 5 | 100+ |

---

## Immediate Next Steps (Phase A)

### Today (Fork & Setup):

```bash
# 1. Fork LibreChat on GitHub
# Go to: https://github.com/danny-avila/LibreChat/fork
# Click "Fork" → Select your account

# 2. Clone your fork locally
git clone https://github.com/YOUR_USERNAME/LibreChat.git wasl
cd wasl

# 3. Create .env from example
cp .env.example .env

# 4. Edit .env:
# - Set MONGO_URI (MongoDB Atlas free tier)
# - Set Google OAuth credentials
# - Set other required vars

# 5. Install dependencies
npm run smart-reinstall

# 6. Run with Docker (simplest for Phase A)
docker compose up -d

# OR run locally:
npm run backend:dev    # http://localhost:3080
npm run frontend:dev  # http://localhost:3090
```

### Days 2-3 (Understand the Codebase):

Read these files in order:

1. `packages/data-schemas/src/schema/` — data models
2. `api/models/Conversation.js` — conversation CRUD
3. `api/models/Message.js` — message CRUD
4. `client/src/components/Chat/` — chat UI
5. `librechat.yaml` — model configuration
6. `api/server/routes/` — API endpoints

### Day 4 (Document Differences):

Create `WASL_FORK_PLAN.md` listing:

- Which LibreChat files to keep as-is
- Which to modify (Firebase port)
- Which to delete (branding, plugins, artifacts)
- Which to add (Wasl memory, stitching, Sidra)

---

## Contact & Organization

**Saqr Corp for Software and Technology Development**  
Founder: Karim (Giza, Egypt)  
Email: karim@saqrcorp.com  
Website: *(coming soon — wasl-chat.vercel.app)*  

**Project Repository:** *(private — Saqr Corp GitHub)*  
**Documentation:** `E:\karim\coding\Wasl\docs\`  

---

*Document prepared by Saqr Corp — Product Division*  
*Founder: Karim*  
*Version: 1.0 | May 2026*  
*Next review: After Phase A completion (Week 1)*
