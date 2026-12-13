# Session Stitching & Unfinished Threads - Implementation Guide

## Session Stitching (TF-IDF Similarity)

### What it does:
Automatically connects related conversations across sessions using TF-IDF text similarity.

### How it works:
1. **Extract summaries** after each conversation ends
2. **Tokenize** new user message
3. **Calculate TF-IDF vectors** for all past summaries
4. **Find best match** using cosine similarity
5. **If similarity > 0.6** → Suggest continuing that session

### Usage in Chat:
```typescript
import { findRelatedSession } from '@/lib/stitching';

// When user sends a new message
const relatedSession = await findRelatedSession(
  userId,
  currentMessage,
  currentConversationId
);

if (relatedSession) {
  // Show suggestion: "Continue your discussion about X?"
  showStitchingPrompt(relatedSession);
}
```

### Files Created:
- `lib/stitching.ts` — Core TF-IDF logic
- `app/api/stitching/route.ts` — API endpoint (optional)
- `components/chat/StitchingPrompt.tsx` — UI component (optional)

---

## Unfinished Threads Widget

### What it does:
Shows sessions that were interrupted (user started but didn't get complete response).

### How it works:
1. **Track conversation state** — Add `isCompleted` flag to conversations
2. **Mark incomplete** — When user leaves mid-conversation
3. **Show widget** — In sidebar or chat start page
4. **One-click continue** — Jump back to unfinished session

### Usage:
```typescript
import UnfinishedThreads from '@/components/chat/UnfinishedThreads';

// In Sidebar or Chat Page
<UnfinishedThreads />
```

### Files Created:
- `components/chat/UnfinishedThreads.tsx` — Widget component

---

## Next Steps to Complete:

### 1. Update Conversation Model
Add to Firestore conversation document:
```typescript
waslMetadata: {
  summary?: string;        // For session stitching
  isCompleted: boolean;    // For unfinished threads
  isPinned: boolean;
  isArchived: boolean;
  memoryExtracted: boolean;
}
```

### 2. Update After Conversation Ends
In `app/api/chat/route.ts` → `onFinish`:
```typescript
// Update summary
await updateConversationSummary(userId, conversationId, messages);

// Mark as completed
await ConversationService.update(userId, conversationId, {
  'waslMetadata.isCompleted': true,
});
```

### 3. Add UI Components (Optional)
- `components/chat/StitchingPrompt.tsx` — Show when related session found
- Update `components/sidebar/Sidebar.tsx` — Add Unfinished Threads section

---

## Current Status:

✅ **Phase B Complete** — MongoDB → Firebase Firestore port finished

### What's Done:
- [x] Firebase config (client.ts, admin.ts)
- [x] Firestore interfaces & converters
- [x] User, Conversation, Message services
- [x] Memory service (extraction + profile)
- [x] Next.js 16 app structure
- [x] Firebase Auth + TOTP 2FA
- [x] 3-column layout (Sidebar, Chat, RightPanel)
- [x] Session stitching (TF-IDF)
- [x] Unfinished Threads widget

### What's Left for MVP:
- [ ] Create Firebase project for Wasl
- [ ] Set up environment variables (.env.local)
- [ ] Install dependencies: `npm install`
- [ ] Run: `npm run dev`
- [ ] Test: Register, login, chat, memory

---

*Saqr Corp — Engineering Division*  
*Wasl (وصل) — Phase B Complete*  
*Date: May 2026*
