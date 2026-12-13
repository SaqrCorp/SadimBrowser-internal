# Wasl — Deployment Guide

**Platform:** Vercel (frontend + Server Actions)  
**Database:** Firebase Firestore (cloud)  
**Budget:** $0/month (free tiers)  
**Domain:** wasl-chat.vercel.app (or custom domain)

---

## Deployment Architecture (Zero-Cost)

```
WASL CHAT (Frontend)                FIREBASE CLOUD
─────────────────                ──────────────
Vercel (Hobby - Free)            Firebase Spark (Free)
• Next.js 16 app                   • Firestore DB (1GB)
• Server Actions (no backend)         • Auth (10k MAU)
• 100GB bandwidth/month           • Storage (5GB)
• Custom domain support             • Hosting (optional)
• Automatic HTTPS                  • Real-time listeners
• Global CDN                        
NO SEPARATE BACKEND SERVER!
All backend logic = Server Actions (inside Next.js)
```

---

## Step 1: Fork LibreChat & Prepare

```bash
# 1. Fork LibreChat on GitHub
# Go to: https://github.com/danny-avila/LibreChat/fork
# Select your account → Creates private repo

# 2. Clone your fork
git clone https://github.com/YOUR_USERNAME/LibreChat.git wasl
cd wasl

# 3. Create Wasl branch
git checkout -b wasl-phase-a
git push origin wasl-phase-a
```

---

## Step 2: Set Up Firebase (Database + Auth)

### 2.1 Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" → Name: `wasl-chat-XXXX`
3. Disable Google Analytics (optional, saves quota)
4. Create project

### 2.2 Enable Firebase Services

```typescript
// In Firebase Console:
// 1. Authentication → Sign-in method → Enable:
//    ✅ Email/Password
//    ✅ Google
//    ✅ Anonymous (optional, for guests)

// 2. Firestore Database → Create database → Start in test mode (we'll add rules later)
//    Region: Select closest to your users (europe-west1 for MENA)

// 3. Storage → Get started (optional, for file uploads)
```

### 2.3 Get Firebase Config

```javascript
// In Firebase Console → Project Settings → General → Your apps → </> (Web app)
// Copy this config:

const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "wasl-chat-XXXX.firebaseapp.com",
  projectId: "wasl-chat-XXXX",
  storageBucket: "wasl-chat-XXXX.appspot.com",
  messagingSenderId: "123...",
  appId: "1:123...",
};
```

---

## Step 3: Deploy to Vercel

### 3.1 Connect Vercel to GitHub

1. Go to [Vercel](https://vercel.com/)
2. Sign up / Log in with GitHub account
3. Click "New Project" → Import your `wasl` repo
4. Configure project:
   - Framework Preset: **Next.js**
   - Root Directory: `./` (default)
   - Build Command: `npm run build`
   - Output Directory: `.next` (default)

### 3.2 Set Environment Variables

```bash
# In Vercel → Project Settings → Environment Variables

# Firebase config (from step 2.3)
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

### 3.3 Deploy

```bash
# Option A: Deploy via Vercel Dashboard (automatic on push)
git add .
git commit -m "feat: initial Wasl deployment"
git push origin wasl-phase-a

# Option B: Deploy via Vercel CLI
npm i -g vercel
vercel login
vercel --prod
```

**Your app is live at:** `https://wasl-chat-XXXX.vercel.app`

---

## Step 4: Set Up Custom Domain (Optional)

### 4.1 Buy Domain

- Recommended: Namecheap, Google Domains, or Cloudflare
- Cost: ~$12/year for `.com` or `.ai`
- Suggestion: `wasl.ai` or `wasl-chat.com`

### 4.2 Configure in Vercel

1. Vercel Dashboard → Project → Settings → Domains
2. Enter your domain: `wasl.ai`
3. Add DNS records at your domain registrar:
   ```
   Type: A
   Name: @
   Value: 76.76.21.21
   
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```
4. Wait for propagation (up to 48 hours)

---

## Step 5: Set Firebase Security Rules (Production)

```javascript
// In Firebase Console → Firestore Database → Rules
// Paste this (from docs/architecture/WASL_SECURITY.md):

service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      // ... (full rules from security doc)
    }
  }
}
```

**Publish rules** → Test with a dummy account.

---

## Environment Breakdown

### Development (localhost)

```bash
# .env.local
NEXT_PUBLIC_FIREBASE_API_KEY=...
FIREBASE_AUTH_EMULATOR_HOST=localhost:9099
FIRESTORE_EMULATOR_HOST=localhost:8080
```

### Staging (preview deployments)

- Vercel creates preview URLs for every pull request
- URL format: `https://wasl-git-wasl-phase-a-USERNAME.vercel.app`
- Use for testing before merging to `main`

### Production (main branch)

- Auto-deploys when you push to `main`
- URL: `https://wasl-chat-XXXX.vercel.app`
- Custom domain: `https://wasl.ai` (if configured)

---

## Monitoring & Analytics

### Vercel Analytics (Free)

```bash
# Install
npm install @vercel/analytics

# Add to app/layout.tsx
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### Firebase Performance Monitoring

```bash
# Install
npm install firebase perf

# Initialize in lib/firebase.ts
import { getPerformance } from 'firebase/performance';
const perf = getPerformance(app);
```

---

## Scaling Plan (When to Upgrade)

### Current (Free Tier)

| Service | Limit | Cost |
|---------|-------|------|
| Vercel Hobby | 100GB bandwidth/month | $0 |
| Firebase Spark | 1GB Firestore, 10k MAU | $0 |
| **Total** | **~10k users** | **$0/month** |

### Next Level (Paid Tiers)

| Threshold | Upgrade | Cost | What You Get |
|------------|---------|------|----------------|
| >100GB bandwidth | Vercel Pro | $20/month | Unlimited bandwidth |
| >1GB Firestore | Firebase Blaze | Pay-as-you-go | ~$0.18/GB stored |
| >10k MAU | Firebase Blaze | ~$0.015/MAU | Phone auth, etc. |
| >512MB MongoDB | MongoDB Atlas | $57/month | M0 → M2 upgrade |

---

## Rollback Plan

### If Deployment Fails

```bash
# 1. Check Vercel deployment logs
vercel logs

# 2. Rollback to previous version
vercel rollback

# 3. If database corrupted, restore from backup
# Firestore: In Firebase Console → Firestore → Import/Export
```

### If Security Breach Suspected

1. **Immediately:** Rotate Firebase config (new project)
2. **Force logout:** Revoke all refresh tokens
3. **Notify users:** Email within 72 hours (GDPR)
4. **Post-mortem:** Document incident, update security rules

---

## Pre-Launch Checklist

- [ ] Firebase project created (Spark tier)
- [ ] Firebase Auth enabled (Email + Google + TOTP 2FA)
- [ ] Firestore Security Rules set (per-user isolation)
- [ ] Vercel project connected to GitHub repo
- [ ] Environment variables set in Vercel
- [ ] Custom domain configured (optional)
- [ ] HTTPS enforced (automatic on Vercel)
- [ ] Observer safety layer active
- [ ] Tested with dummy accounts (signup, chat, memory)
- [ ] Privacy Policy page created
- [ ] Terms of Service page created
- [ ] Contact email set (karim@saqrcorp.com)

---

*Document prepared by Saqr Corp — DevOps Division*  
*Version: 1.0 | May 2026*  
*Next review: After Phase A completion (Week 1)*
