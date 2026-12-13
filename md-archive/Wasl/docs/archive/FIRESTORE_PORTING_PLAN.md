# Firebase Firestore Porting Plan

## Overview
Port LibreChat from MongoDB/Mongoose to Firebase Firestore for Wasl.

## Current State
- **From:** MongoDB with Mongoose ODM
- **To:** Firebase Firestore (NoSQL document database)
- **Scope:** 30+ schema files in `packages/data-schemas/src/schema/`

## Key Differences

| Feature | MongoDB/Mongoose | Firestore |
|---------|------------------|-----------|
| Schema Definition | Mongoose schemas | TypeScript interfaces + Firestore data converters |
| Queries | Mongoose query API | Firestore query API |
| Relationships | Populate/aggregate | Subcollections or manual joins |
| Real-time | Change streams | onSnapshot listeners |
| Transactions | MongoDB sessions | Firestore transactions |

## Firestore Schema Design (Wasl)

### Collections Structure
```
/users/{userId}
  - email: string
  - name: string
  - createdAt: timestamp
  - settings: map
  
/users/{userId}/conversations/{conversationId}
  - title: string
  - model: string
  - createdAt: timestamp
  - updatedAt: timestamp
  
/users/{userId}/conversations/{conversationId}/messages/{messageId}
  - role: 'user' | 'assistant'
  - content: string
  - timestamp: timestamp
  
/users/{userId}/memory/{memoryId}
  - facts: object
  - extractedAt: timestamp
  
/users/{userId}/ideaInbox/{ideaId}
  - content: string
  - createdAt: timestamp
```

## Porting Priority

### Phase 1: Core Models (Week 2)
- [ ] User model → `/users` collection
- [ ] Conversation model → `/users/{userId}/conversations`
- [ ] Message model → `/users/{userId}/conversations/{convId}/messages`
- [ ] Key model → Store in Firestore or localStorage (user-owned)

### Phase 2: Features (Week 3)
- [ ] Memory model → `/users/{userId}/memory`
- [ ] Prompt model → `/users/{userId}/prompts`
- [ ] File model → Firebase Storage + Firestore metadata

### Phase 3: Advanced (Week 4)
- [ ] Session model
- [ ] Token/transaction models
- [ ] Share/model permissions

## Files to Create

1. `lib/firebase/client.ts` - Client-side Firebase SDK
2. `lib/firebase/admin.ts` - Server-side Admin SDK
3. `lib/firebase/converters.ts` - Type converters for TypeScript
4. `lib/firebase/collections/` - Collection service wrappers

## Migration Steps

For each Mongoose model:
1. Define TypeScript interface
2. Create Firestore converter
3. Create service functions (CRUD)
4. Update imports in codebase
5. Test thoroughly

## Environment Variables Needed

```bash
# Client (in .env.local)
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

# Server (in .env)
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
```

## References
- Firestore Docs: https://firebase.google.com/docs/firestore
- LibreChat Schemas: `packages/data-schemas/src/schema/`
- Wasl Architecture: `docs/architecture/WSL_TECHNICAL_ARCHITECTURE.md`
