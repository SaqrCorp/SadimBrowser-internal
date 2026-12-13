# Wasl — LibreChat Fork Plan

**Base Repository:** https://github.com/danny-avila/LibreChat (MIT License)  
**Fork Owner:** Saqr Corp (private repo)  
**Purpose:** Use battle-tested codebase as foundation, then heavily modify  

---

## Why Fork LibreChat (Not From-Scratch)

| Factor | LibreChat Fork | From-Scratch Next.js |
|--------|----------------|----------------------|
| **Maturity** | 3 yrs, 36k stars, 330 contributors | Brand new, bugs unknown |
| **Streaming** | Battle-tested multi-model | Vercel AI SDK v6 (newer) |
| **Auth** | Complete: email, OAuth, 2FA, rate limiting | Build from scratch |
| **API Key Mgmt** | Encrypted in MongoDB + TTL | Build from scratch |
| **Memory System** | Key/value store + agent extraction | Build from scratch |
| **MongoDB** | Native, mature schema | Migrate to Firestore |
| **Time to MVP** | 4-6 weeks | 10-12 weeks |

---

## Fork Strategy

### Step 1: Fork & Clone

```bash
# 1. Fork on GitHub: https://github.com/danny-avila/LibreChat/fork
# Select your account → Creates: github.com/YOUR_USERNAME/LibreChat

# 2. Clone your fork
git clone https://github.com/YOUR_USERNAME/LibreChat.git wasl
cd wasl

# 3. Add upstream for security updates
git remote add upstream https://github.com/danny-avila/LibreChat.git
```

### Step 2: Run Original LibreChat (Verify Fork Works)

```bash
# Install dependencies
npm run smart-reinstall

# Configure .env (use MongoDB Atlas free tier)
cp .env.example .env
# Edit .env: set MONGO_URI to MongoDB Atlas connection string

# Run with Docker (easiest)
docker compose up -d

# OR run locally:
npm run backend:dev    # :3080
npm run frontend:dev  # :3090
```

**Deliverable:** LibreChat running locally, all features working.

---

## Files to Keep / Modify / Delete

### KEEP (As-Is or Minimal Changes)

| File/Dir | Reason |
|----------|--------|
| `packages/data-schemas/` | Schema definitions (port to Firestore later) |
| `packages/data-provider/` | Shared API types (keep, adapt) |
| `client/src/components/chat/` | Chat UI base (restyle) |
| `client/src/components/Sidebar/` | Sidebar base (restyle) |
| `api/models/Conversation.js` | Conversation CRUD logic (port to Firestore) |
| `api/models/Message.js` | Message CRUD logic (port to Firestore) |
| `librechat.yaml` | Config format (adapt to Wasl) |

### MODIFY (Significant Changes)

| File/Dir | Change |
|----------|--------|
| `client/src/components/` | Wasl design system (colors, fonts, layout) |
| `client/src/pages/Settings/` | Wasl settings (API Keys, Memory, About tabs) |
| `api/server/routes/` | Replace Express routes with Next.js Server Actions |
| `packages/data-schemas/src/schema/` | Port MongoDB schemas → Firestore collections |
| `client/src/App/` | Wasl branding, logo, layout (3-column) |
| `librechat.yaml` | Wasl config (model endpoints, memory settings) |

### DELETE (LibreChat-Specific, Not Needed)

| Item | Reason |
|------|--------|
| `plugins/` | Plugin marketplace (not in Phase 1) |
| `api/models/Plugin.js` | Plugin model |
| `client/src/components/Plugins/` | Plugin UI |
| Image generation features | Not in Phase 1 |
| Artifacts panel | Not in Phase 1 |
| MeiliSearch integration | Replace with Firestore search |
| MongoDB-specific code | Replace with Firestore SDK |
| LibreChat branding/assets | Replace with Wasl branding |

---

## Porting Plan: MongoDB → Firebase Firestore

### Schema Mapping

```
LIBRECHAT (MongoDB)                  WSL (Firestore)
─────────────────                ─────────────────
db.conversations                     users/{uid}/conversations/{convId}
  ├── conversationId (UUID)            ├── conversationId
  ├── user (ObjectId ref)               ├── userId (Firebase UID)
  ├── title                           ├── title
  ├── messages (ObjectId[])            ├── messages (subcollection)
  ├── endpoint                        ├── endpoint
  ├── model                           ├── model
  └── tags                            └── tags

db.messages                          users/{uid}/conversations/{convId}/messages/{msgId}
  ├── messageId (UUID)                 ├── messageId
  ├── conversationId                   ├── conversationId
  ├── text                             ├── text
  ├── sender                           ├── sender
  └── isCreatedByUser                  └── isCreatedByUser

db.users                             users/{uid}
  ├── username                         ├── displayName
  ├── email                            ├── email (Firebase Auth)
  ├── password (hash)                  ├── (Firebase Auth handles)
  └── role                             └── role

NEW WSL COLLECTIONS:
users/{uid}/memory                     ← Wasl memory profile
users/{uid}/ideaInbox/{ideaId}         ← Idea capture
sidraContributions/{docId}             ← Anonymous training data
```

### Code Changes Required

```typescript
// BEFORE (LibreChat - Mongoose)
import { Conversation } from '~/db/models';
const conv = await Conversation.findOneAndUpdate(
  { conversationId, user: req.user.id },
  { $set: update },
  { new: true, upsert: true }
);

// AFTER (Wasl - Firestore)
import { firestore } from '@/lib/firebase';
const convRef = firestore().collection(`users/${userId}/conversations`).doc(conversationId);
await convRef.set(update, { merge: true });
const conv = await convRef.get();
```

---

## Phase Timeline

| Phase | Duration | Goal | Deliverable |
|-------|----------|------|-------------|
| **Phase A** | Week 1 | Fork & run LibreChat | Working LibreChat locally |
| **Phase B** | Weeks 2-3 | Port MongoDB → Firestore | Wasl with Firestore backend |
| **Phase C** | Weeks 4-5 | Wasl design system | Wasl-branded UI |
| **Phase D** | Weeks 6-8 | Wasl features (memory, stitching) | Full Phase 1 MVP |
| **Phase E** | Weeks 9-10 | Security + deploy | Live on Vercel |

---

## LibreChat → Wasl Feature Mapping

| LibreChat Feature | Wasl Adaptation |
|-------------------|-------------------|
| Multi-model chat | ✅ Keep (expand provider list) |
| Encrypted API keys (MongoDB) | ✅ Port to Firestore (or keep localStorage per spec) |
| Memory agent (key/value) | ✅ Enhance (post-session extraction) |
| MeiliSearch | ❌ Replace with Firestore full-text search |
| Plugins marketplace | ❌ Delete (not needed) |
| Image generation | ❌ Delete (Phase 1 out of scope) |
| Artifacts panel | ❌ Delete (Phase 1 out of scope) |
| Arabic RTL | ✅ Add (new - not in LibreChat) |
| Session stitching | ✅ Add (new - not in LibreChat) |
| Unfinished threads widget | ✅ Add (new - not in LibreChat) |
| Sidra dev endpoint | ✅ Add (new - Karim-only) |
| Therapy mode | ✅ Add (new - not in LibreChat) |

---

## Commands Reference

```bash
# Fork & setup
git clone https://github.com/YOUR_USERNAME/LibreChat.git wasl
cd wasl
npm run smart-reinstall

# Run (Docker)
docker compose up -d

# Run (local dev)
npm run backend:dev   # :3080
npm run frontend:dev  # :3090

# Sync with upstream (security updates)
git fetch upstream
git merge upstream/main

# Create Wasl branch
git checkout -b wasl-phase-a
git push origin wasl-phase-a
```

---

*Document prepared by Saqr Corp — Engineering Division*  
*Version: 1.0 | May 2026*
