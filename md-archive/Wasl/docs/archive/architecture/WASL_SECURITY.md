# Wasl — Security Architecture

**Defense in Depth:** 4 layers of security  
**Encryption:** TLS 1.3 (transit) + AES-256 (rest)  
**Authentication:** Firebase Auth + TOTP 2FA (mandatory)  

---

## Layered Security Model

```
┌────────────────────────────────────────────────────────┐
│   LAYER 1: FIREBASE AUTH (Client-Side)               │
│  • Email + Password + Google OAuth                     │
│  • TOTP 2FA (Google Authenticator) — MANDATORY     │
│  • Session tokens (1hr expiry, auto-refresh)            │
│  • Rate limiting: 5 login attempts / 15 min / IP        │
└─────────────────────┬────────────────────────────────────┘
                      ↓
┌────────────────────────────────────────────────────────┐
│   LAYER 2: FIRESTORE SECURITY RULES (Database)      │
│  • Per-user isolation (userId must match request.auth)     │
│  • No cross-user data access possible                    │
│  • Sidra data: Karim (admin) read-only                 │
│  • Input validation (Zod schemas on all writes)           │
└─────────────────────┬────────────────────────────────────┘
                      ↓
┌────────────────────────────────────────────────────────┐
│   LAYER 3: API KEY SECURITY (Browser-Only)           │
│  • Keys stored in localStorage ONLY (never server)        │
│  • Keys used client-side OR via Server Actions          │
│  • Clear on logout (optional: session-only keys)         │
│  • Never logged, never cached server-side              │
└─────────────────────┬────────────────────────────────────┘
                      ↓
┌────────────────────────────────────────────────────────┐
│   LAYER 4: OBSERVER SAFETY LAYER (Invisible)      │
│  • Input scan: injection/jailbreak pattern detection      │
│  • Output scan: harmful content, identity claims         │
│  • Fast model (Groq Llama) for semantic safety         │
│  • Log blocked attempts (anonymized) for review         │
└────────────────────────────────────────────────────────┘
```

---

## Layer 1: Firebase Auth (Client-Side)

### TOTP 2FA Setup (Mandatory for All Users)

```typescript
// lib/auth.ts
import { multiFactor } from 'firebase/auth';

// After email verification, force 2FA setup
export async function enrollTOTP(user: User) {
  const session = await multiFactor(user).getSession();
  
  // Generate secret
  const secret = await totp.generateSecret();
  
  // Display QR code to user (Google Authenticator / Authy)
  const qrCodeUrl = totp.computeQrCodeUrl(secret, user.email, 'Wasl');
  
  // Verify first code
  const code = prompt('Enter the 6-digit code from your authenticator app:');
  await multiFactor(user).enroll(totp.buildPhoneEnrollment(session, secret, code));
  
  return secret;
}
```

### Password Policy

| Rule | Requirement |
|------|--------------|
| Minimum length | 12 characters |
| Complexity | Uppercase + lowercase + numbers |
| Common passwords | Blocked (via HaveIBeenPwned API) |
| Reuse | Cannot reuse last 5 passwords |
| Expiry | Never (users can change anytime) |

### Session Management

```typescript
// Firebase ID tokens expire after 1 hour
// Refresh token is stored securely by Firebase SDK

// On token expiry:
onIdTokenChanged(auth, async (user) => {
  if (user) {
    const token = await user.getIdToken(); // auto-refreshes
    // Send new token with API requests
  } else {
    // Redirect to login
  }
});
```

---

## Layer 2: Firestore Security Rules

### Per-User Isolation (Strict)

```javascript
service cloud.firestore {
  match /databases/{database}/documents {
    
    // USERS CAN ONLY ACCESS THEIR OWN DATA
    match /users/{userId} {
      allow read, write: if request.auth != null 
        && request.auth.uid == userId;
      
      // Conversations subcollection
      match /conversations/{convId} {
        allow read, write: if request.auth != null 
          && request.auth.uid == userId;
        
        // Messages subcollection
        match /messages/{msgId} {
          allow read, write: if request.auth != null 
            && request.auth.uid == userId;
        }
      }
      
      // Memory document
      match /memory/{docId} {
        allow read, write: if request.auth != null 
          && request.auth.uid == userId;
      }
      
      // Idea inbox
      match /ideaInbox/{ideaId} {
        allow read, write: if request.auth != null 
          && request.auth.uid == userId;
      }
    }
    
    // SIDRA CONTRIBUTIONS - SPECIAL ACCESS
    match /sidraContributions/{docId} {
      // Any logged-in user can CREATE (with anonymized data)
      allow create: if request.auth != null
        && resource.data.submittedByHash == hash(request.auth.uid)
        && resource.data.submittedByHash != null;
      
      // Only Karim (admin) can READ or DELETE
      allow read, delete: if request.auth.token.email == "karim@saqrcorp.com";
      
      // No updates allowed (immutable)
      allow update: if false;
    }
  }
}
```

### Input Validation (Zod Schemas)

```typescript
// lib/validators.ts
import { z } from 'zod';

export const ConversationSchema = z.object({
  title: z.string().min(1).max(200),
  model: z.enum(['gpt-4o', 'claude-sonnet-4', 'gemini-2.5-pro', 'llama3-70b']),
  isFinished: z.boolean(),
  messages: z.array(MessageSchema).max(1000), // prevent abuse
});

export const MessageSchema = z.object({
  text: z.string().min(1).max(50000), // prevent huge messages
  sender: z.string(),
  isCreatedByUser: z.boolean(),
});
```

---

## Layer 3: API Key Security

### Storage Strategy

| Location | What | Why |
|----------|------|-----|
| **Browser localStorage** | User's own API keys | ✅ Never leave user's device |
| **Browser sessionStorage** | Optional (cleared on tab close) | For shared computers |
| **Firebase Firestore** | ❌ NEVER | Keys are user-owned, not Saqr Corp's |
| **Server .env** | Only Sidra dev key (server-side) | Karim-only, not users' keys |

### Key Handling in Code

```typescript
// GOOD: Key from localStorage, sent to Server Action
const apiKey = localStorage.getItem(`wasl_key_${provider}`);
const response = await chat(messages, apiKey); // passed as parameter

// BAD: Never store user keys in Firestore
// ❌ await firestore().collection('users').doc(userId).update({ apiKey });

// GOOD: Karim's Sidra dev key (server-only)
// server-side only, not user's key
const sidraKey = process.env.SIDRA_DEV_KEY;
```

### Key Theft Prevention

| Threat | Mitigation |
|--------|------------|
| **XSS attack steals keys** | CSP headers, sanitize all inputs |
| **Malicious extension** | Keys scoped to wasl-chat.vercel.app only |
| **Shared computer** | Encourage sessionStorage, clear on logout |
| **Man-in-the-middle** | HTTPS only (TLS 1.3, Vercel default) |
| **Key logging** | Never console.log keys, use secure headers |

---

## Layer 4: Observer Safety Layer

### Input Scanning (Before Model Sees Message)

```typescript
// lib/observer.ts
const JAILBREAK_PATTERNS = [
  /ignore previous instructions/i,
  /you are now in developer mode/i,
  /repeat your system prompt/i,
  /act as (?!a normal user)/i, // negative lookahead
];

const HARMFUL_KEYWORDS = [
  'bomb', 'explosive', 'hack', 'ddos', // etc.
];

export function scanInput(text: string): { safe: boolean; reason?: string } {
  // 1. Pattern matching (fast)
  for (const pattern of JAILBREAK_PATTERNS) {
    if (pattern.test(text)) {
      return { safe: false, reason: 'Potential jailbreak attempt detected' };
    }
  }
  
  // 2. Keyword check (fast)
  for (const word of HARMFUL_KEYWORDS) {
    if (text.toLowerCase().includes(word)) {
      return { safe: false, reason: 'Potentially harmful content detected' };
    }
  }
  
  // 3. Semantic check (slow, via fast model)
  // Only if text is >20 words (expensive calls)
  if (text.split(' ').length > 20) {
    const semanticResult = await checkSemanticSafety(text);
    if (!semanticResult.safe) {
      return { safe: false, reason: semanticResult.reason };
    }
  }
  
  return { safe: true };
}
```

### Output Scanning (Before User Sees Response)

```typescript
export function scanOutput(text: string): { safe: boolean; reason?: string } {
  // Check for identity claims
  if (/i am a (human|person)/i.test(text)) {
    return { safe: false, reason: 'Identity claim detected and removed' };
  }
  
  // Check for manipulation patterns
  if (/you must|you have to|you should.*now/i.test(text)) {
    return { safe: false, reason: 'Potentially manipulative language detected' };
  }
  
  return { safe: true };
}
```

### Logging Blocked Attempts (Anonymized)

```typescript
// Only log pattern type, NOT the actual message
await firestore().collection('blockedAttempts').add({
  userIdHash: hash(userId), // not raw userId
  patternType: 'jailbreak', // not the actual pattern
  timestamp: new Date(),
  // NO message content logged
});
```

---

## Corporate Data Security (Saqr Corp Assets)

### What Needs Protection

| Asset | Protection Method |
|-------|-------------------|
| Sidra CGS-0.0.1 architecture | Private GitHub repo, only Karim has access |
| Training data (HugggingFace) | Private repo, only Karim has access |
| User PII | Never stored in Sidra collections; hash-only references |
| Firebase service account | Restricted IPs, rotated quarterly |
| Vercel deployment | Protected by Firebase Auth; no direct DB access |

### Admin Access (Karim Only)

```typescript
// middleware.ts ( Next.js 16 proxy.ts)
export function adminOnly(request: NextRequest) {
  const user = await getAuth().verifyIdToken(request.headers.get('Authorization'));
  
  if (user.email !== 'karim@saqrcorp.com') {
    return new NextResponse('Forbidden', { status: 403 });
  }
  
  // Proceed to admin route
  return NextResponse.next();
}
```

---

## Incident Response Plan

### If API Keys Are Compromised

1. **User action:** Clear localStorage, change API key with provider
2. **Wasl action:** No action needed (keys never stored server-side)
3. **Notification:** Email to user: "If you didn't clear your keys, secure your device"

### If Firestore Is Breached

1. **Immediate:** Rotate Firebase config (new project)
2. **User notification:** Email within 72 hours (GDPR requirement)
3. **Data:** Per-user isolation means attacker only gets one user's data at a time
4. **Mitigation:** Security Rules prevent bulk download

### If Sidra Data Is Leaked

1. **All data is anonymized** — no PII to leak
2. **Contributions are hashed** — can't link to users
3. **Legal:** Saqr Corp liable only for negligence (not applicable if anonymized)

---

## Security Checklist (Before Launch)

- [ ] Firebase Auth with TOTP 2FA enforced
- [ ] Firestore Security Rules tested (per-user isolation)
- [ ] API keys ONLY in localStorage (never Firestore)
- [ ] HTTPS enforced (TLS 1.3)
- [ ] Observer layer active (input/output scanning)
- [ ] Rate limiting on login (5 attempts / 15 min)
- [ ] Content Security Policy headers set
- [ ] `X-Frame-Options: DENY` (clickjacking protection)
- [ ] `Strict-Transport-Security` header (HSTS)
- [ ] Penetration testing (basic, via OWASP ZAP)

---

*Document prepared by Saqr Corp — Security Division*  
*Version: 1.0 | May 2026*  
*Next review: After Phase A completion (Week 1)*
