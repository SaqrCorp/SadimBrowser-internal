# Wasl — Technical Architecture

**Stack:** Next.js 16 (App Router) + Firebase (Auth + Firestore) + Vercel AI SDK v6  
**Fork Base:** LibreChat (MIT License, heavily modified)  
**Deployment:** Vercel (frontend + Server Actions, zero-cost)

---

## High-Level Architecture

```
┌────────────────────────────────────────────────────────┐
│                        USER BROWSER                      │
│  • Next.js 16 App (Vercel)                          │
│  • Firebase Auth (email + Google + TOTP 2FA)         │
│  • API keys in localStorage (never leave browser)        │
│  • Wasl UI (3-column: sidebar, chat, right panel)    │
└─────────────────────┬────────────────────────────────────┘
                      ↓ (HTTPS)
┌────────────────────────────────────────────────────────┐
│                   VERCEL EDGE (Server Actions)               │
│  • Next.js 16 Server Actions (no separate backend)       │
│  • proxy.ts (network boundary, replaces middleware)        │
│  • Streaming via Vercel AI SDK v6 (streamText)         │
│  • Rate limiting per IP/user                           │
└─────────────────────┬────────────────────────────────────┘
                      ↓
┌────────────────────────────────────────────────────────┐
│                     FIREBASE CLOUD                       │
│  • Firestore DB (1GB free, real-time, offline)          │
│  • Firebase Auth (10k MAU free)                        │
│  • Security Rules (per-user isolation)                   │
│  • Storage (5GB free, for file uploads)                │
└────────────────────────────────────────────────────────┘
```

---

## Next.js 16 Breaking Changes (Read BEFORE Coding)

| Change | Impact | Fix |
|--------|--------|-----|
| `middleware.ts` → `proxy.ts` | File renamed | Rename to `proxy.ts` |
| Async Request APIs | `cookies()`, `headers()`, `params` must be `await`ed | `const cookie = await cookies()` |
| `next/links` removed | Link behavior | Use standard `<a>` or `next/link` |
| Turbopack default | Bundler change | No action needed (better) |
| `images.domains` deprecated | Image config | Use `images.remotePatterns` |

Read docs: `node_modules/next/dist/docs/` before writing code.

---

## Project Structure (After Fork Modification)

```
wasl/
├── app/                          # Next.js 16 App Router
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   └── verify-2fa/page.tsx
│   ├── (chat)/
│   │   ├── chat/[[...id]]/page.tsx      # Dynamic chat routes
│   │   └── layout.tsx
│   ├── settings/page.tsx                 # Settings (API Keys, Memory, etc.)
│   ├── memory/page.tsx                  # "What Wasl knows about you"
│   ├── therapy/page.tsx                 # Therapy mode (separate route)
│   ├── actions/                        # Server Actions
│   │   ├── chat.ts                    # Streaming chat action
│   │   ├── auth.ts                    # Auth Server Actions
│   │   └── memory.ts                 # Memory extraction action
│   ├── api/keys/route.ts              # API key validation endpoint
│   ├── proxy.ts                       # Next.js 16 network boundary
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── chat/                          # MessageList, MessageBubble, Input, StopButton
│   ├── sidebar/                       # Sidebar, ConvList, ThreadsWidget, UserProfile
│   ├── settings/                      # SettingsModal with tabs
│   ├── memory/                        # MemoryProfile, MemoryEditor
│   ├── ui/                            # Shared: Button, Modal, Dropdown (shadcn/ui)
│   └── therapy/                       # Therapy mode UI
├── lib/
│   ├── firebase.ts                    # Firebase init + Firestore helpers
│   ├── models.ts                      # Provider routing (OpenAI, Anthropic, etc.)
│   ├── memory.ts                      # Memory extraction + injection
│   ├── observer.ts                    # Input/output safety scanning
│   └── stitching.ts                  # Semantic similarity for session stitching
├── hooks/                             # useChat, useMemory, useThreads, useAuth
├── types/                             # All TypeScript interfaces
├── locales/                           # en.json, ar.json (i18n)
└── public/
    ├── fonts/                         # Lora, DM Sans
    └── images/                        # Wasl logo, icons
```

---

## Data Flow: Chat Message

```
User types message
    ↓
Client: useChat hook (Vercel AI SDK)
    ↓
Server Action: actions/chat.ts
    ↓
1. Observer layer scans input (injection/jailbreak)
    ↓
2. Memory injection: fetch user profile → inject as system prompt
    ↓
3. Route to selected model (OpenAI, Anthropic, Groq, etc.)
    ↓
4. streamText() → streaming response
    ↓
5. Observer layer scans output (harmful content?)
    ↓
6. Stream tokens to client (real-time rendering)
    ↓
7. On completion: save conversation to Firestore
    ↓
8. Post-session: extract memory → update Firestore profile
```

---

## Firebase Firestore Schema

```typescript
// users/{uid}
interface UserProfile {
  displayName: string;
  email: string;
  role: 'user' | 'admin';
  isFoundingContributor: boolean;
  sidraOptIn: boolean;
  createdAt: Date;
}

// users/{uid}/memory
interface MemoryProfile {
  projects: string[];
  preferences: string[];
  goals: string[];
  skills: string[];
  context: string[];
  updatedAt: Date;
}

// users/{uid}/conversations/{convId}
interface Conversation {
  conversationId: string;
  title: string;
  messages: Message[];
  endpoint: string;
  model: string;
  isFinished: boolean;
  summary?: string;
  topics?: string[];
  lastMessageAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

// users/{uid}/conversations/{convId}/messages/{msgId}
interface Message {
  messageId: string;
  conversationId: string;
  text: string;
  sender: 'User' | string; // string = model name
  isCreatedByUser: boolean;
  tokenCount?: number;
  createdAt: Date;
}

// users/{uid}/ideaInbox/{ideaId}
interface Idea {
  text: string;
  processed: boolean;
  linkedIdeas: string[];
  createdAt: Date;
}

// sidraContributions/{docId}  (Karim-only read)
interface SidraContribution {
  anonymizedText: string;
  structureData: {
    turns: number;
    topics: string[];
    qualityScore: number;
  };
  submittedByHash: string; // hash(userId), not raw
  reviewedBy?: string; // Karim's email
  approved: boolean;
  createdAt: Date;
}
```

---

## Firebase Security Rules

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
      
      match /memory {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
    
    // Sidra contributions - any user can create, only Karim can read
    match /sidraContributions/{docId} {
      allow create: if request.auth != null 
        && resource.data.submittedByHash == hash(request.auth.uid);
      allow read, delete: if request.auth.token.email == "karim@saqrcorp.com";
    }
  }
}
```

---

## Server Action: Chat (Example)

```typescript
// app/actions/chat.ts
'use server';

import { streamText } from 'ai';
import { openai } from '@ai-sdk/openai';
import { anthropic } from '@ai-sdk/anthropic';
import { firestore } from '@/lib/firebase';
import { getModelConfig } from '@/lib/models';

export async function chat(messages: UIMessage[], userId: string, modelProvider: string) {
  // 1. Fetch user memory for injection
  const memoryDoc = await firestore()
    .collection('users').doc(userId)
    .collection('memory').doc('profile')
    .get();
  
  const memory = memoryDoc.exists ? memoryDoc.data() : null;
  const systemPrompt = buildSystemPrompt(memory);

  // 2. Get model config
  const { model, apiKey } = getModelConfig(modelProvider);

  // 3. Stream response
  const result = streamText({
    model: model,
    system: systemPrompt,
    messages: await convertToModelMessages(messages),
    headers: {
      Authorization: `Bearer ${apiKey}`, // key from localStorage, passed by client
    },
  });

  return result.toUIMessageStreamResponse();
}
```

---

## Model Provider Routing

```typescript
// lib/models.ts
export function getModelConfig(provider: string, apiKey: string) {
  const configs = {
    'openai': {
      model: openai('gpt-4o'),
      key: apiKey,
    },
    'anthropic': {
      model: anthropic('claude-sonnet-4-20250514'),
      key: apiKey,
    },
    'groq': {
      model: groq('llama3-70b-8192'),
      key: apiKey,
    },
    'google': {
      model: google('gemini-2.5-pro'),
      key: apiKey,
    },
    'sidra-dev': {
      model: custom('http://localhost:8000/v1'),
      key: process.env.SIDRA_DEV_KEY, // server-side only, Karim-only
    },
  };

  return configs[provider];
}
```

---

## Component Hierarchy

```
app/layout.tsx
├── components/Sidebar/
│   ├── Logo (و - Lora font)
│   ├── NewChatButton
│   ├── ConversationList
│   ├── ThreadsWidget (unfinished threads)
│   └── UserProfile (avatar, name, settings link)
│
├── app/chat/[[...id]]/page.tsx
│   ├── components/chat/ChatView
│   │   ├── Header (model selector pill, memory toggle)
│   │   ├── MessageList
│   │   │   ├── MessageBubble (user - dark bg, Wasl - white bg)
│   │   │   └── StreamingIndicator
│   │   └── MessageInput (rounded, warm shadow)
│   │       ├── FileUploadButton
│   │       ├── IdeaCaptureButton (+ button)
│   │       └── SendButton
│   └── components/chat/StopRetryBar (stop/retry/edit)
│
├── components/RightPanel/
│   ├── MemoryTags (active memory indicators)
│   ├── IdeaInbox (unprocessed ideas)
│   └── Integrations (Notion, Drive - Phase 1 basic)
│
└── components/Settings/
    ├── GeneralTab
    ├── ApiKeysTab (add/test/remove keys)
    ├── MemoryTab (view/edit/export)
    └── AboutTab (Founding Contributor badge)
```

---

*Document prepared by Saqr Corp — Engineering Division*  
*Version: 1.0 | May 2026*
