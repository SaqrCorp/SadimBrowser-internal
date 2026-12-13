# Wasl — Business Model & Monetization

**Organization:** Saqr Corp for Software and Technology Development  
**Founder:** Karim (Giza, Egypt)  
**Budget:** $0 (zero budget, solo developer)  
**Target Launch:** Phase 1 MVP — Q2 2026

---

## Revenue Architecture (Hybrid Stack)

```
Phase 1 (0–10k MAU): Zero revenue, data collection
    ↓
Phase 2 (10k–100k MAU): Wasl Pro subscription
    ↓
Phase 3 (100k–1M MAU): Add contextual ads on free tier
    ↓
Phase 4 (1M+ MAU): Enterprise B2B seats + marketplace
```

---

## Revenue Streams

| Stream | Target User | Price Point | % of Revenue (at scale) |
|--------|-------------|--------------|----------------------|
| **Wasl Pro** | Power users, 10h+/month | **$14.99/month** | 40% |
| **Enterprise Seats** | B2B, dev teams, MENA companies | **$180/seat/year** | 35% |
| **Contextual Ads** | Free tier users (opt-in only) | CPM-based (privacy-first) | 20% |
| **Usage Credits** | Heavy API users | $5–$50 top-up packs | 5% |

---

## Why $14.99 Pro (Not $20)?

- ChatGPT anchored consumer AI at **$20/month** — this is the ceiling
- Pricing below $20 captures price-sensitive users who want more than free but won't pay $20
- RevenueCat data: **hybrid models** (subscription + usage caps) outperform pure subscription
- Claude Pro at $20, ChatGPT Plus at $20 → Wasl Pro at **$14.99 = better value perception**

---

## Subscription Tiers

### Free Tier

| Feature | Limit |
|--------|-------|
| Messages/day | 50 messages |
| Memory | ❌ Disabled |
| Models | GPT-4o mini, Gemini Flash only |
| Ads | Optional contextual (opt-in, user gets $2 credit/month) |
| Support | Community only |

### Wasl Pro ($14.99/month)

| Feature | Limit |
|--------|-------|
| Messages/day | **Unlimited** |
| Memory | ✅ Full (view/edit/export) |
| Models | **All providers** (OpenAI, Anthropic, Groq, etc.) |
| Ads | ❌ None (ad-free) |
| Session Stitching | ✅ Enabled |
| Unfinished Threads | ✅ Enabled |
| Idea Capture | ✅ Enabled |
| Support | Priority email |

### Enterprise ($180/seat/year)

| Feature | Limit |
|--------|-------|
| Everything in Pro | ✅ Included |
| Team management | ✅ Up to 100 seats |
| API key management | ✅ Centralized billing |
| Data retention | ✅ 7-year (compliance) |
| Custom models | ✅ Bring your own endpoint |
| SLA | ✅ 99.9% uptime guarantee |
| Support | ✅ Dedicated account manager |

---

## Contextual Ads (Free Tier Only)

### How It Works

```
User on Free Tier
    ↓
Sends commercial intent query (e.g., "best laptop for coding")
    ↓
Wasl detects intent (not sent to LLM)
    ↓
Shows 1 relevant sponsored suggestion (clearly labeled "Sponsored")
    ↓
User clicks → Wasl earns CPM (Cost Per Mille)
    ↓
LLM still answers the question (ad is supplemental)
```

### Privacy Safeguards

- ✅ **Opt-in only** — users must enable to get $2 credit/month
- ✅ **No conversation content** sent to advertisers
- ✅ **Intent only** — only commercial queries trigger ads
- ✅ **Clearly labeled** — "Sponsored" tag on all ads
- ✅ **User control** — can disable anytime

### Revenue Projections

| MAU | Opt-in Rate | Avg CPM | Monthly Ad Revenue |
|-----|--------------|----------|-------------------|
| 10,000 | 20% | $2.00 | $40 |
| 100,000 | 25% | $2.50 | $625 |
| 1,000,000 | 30% | $3.00 | $9,000 |

---

## Sidra Data Flywheel (The Real Gold Mine)

```
Wasl Free Users (opt-in to Sidra data collection)
    ↓
Quality conversations anonymized
    ↓
Firestore: sidraContributions collection
    ↓
Karim reviews → approves → exports to HuggingFace
    ↓
Train Sidra (CGS-0.0.1 at 500M params)
    ↓
Sidra becomes Wasl's native model
    ↓
Unique differentiator → more users → more data
    ↓
Saqr Corp becomes serious global tech institution
```

### Data Contribution Tiers

| Tier | What They Get | What Saqr Corp Gets |
|------|----------------|--------------------------|
| **User (opt-in)** | Founding Contributor badge, early Sidra access | Anonymized conversations |
| **Founding Contributor** | Above + vote on features, exclusive Discord | Higher-quality data (power users) |
| **Enterprise** | Custom data handling | Bulk data, higher volume |

---

## Competitive Moats (How Wasl Wins)

### 1. Memory Moat (They Forget, Wasl Remembers)

| Competitor | Memory Approach | Limitation |
|------------|----------------|-------------|
| ChatGPT | Session-only (limited) | Forgets between sessions |
| Claude | No persistent cross-session memory | Stateless |
| Gemini | Tied to Google account | Not portable |
| **Wasl** | **Memory is THE core feature, user-owned, exportable** | **Unique advantage** |

### 2. MENA-First Moat (They're Western, Wasl is Native)

- **Zero competition** in Arabic-native AI chat
- Dialect support: Egyptian, Gulf, Levantine, Darija
- Cultural context built-in, not translated
- **First-mover advantage** in Arab world AI

### 3. Ethical Moat (They Optimize Engagement, Wasl Optimizes Wellbeing)

- Pro-Human AI Declaration compliance
- No addiction design, no notification spam
- Fitra ethics layer — honest about limits
- **Users tired of manipulative AI will switch**

### 4. Model-Agnostic Moat (They Lock You In, Wasl Sets You Free)

- Bring your own API keys — Wasl is the **environment**, not the model
- Switch from Claude → Qzaki → Sidra with **zero data loss**
- **Users control their AI stack**

### 5. Sidra Native Moat (They Have Closed Models, Wasl Has Roadmap to Local)

- CGS-0.0.1 designed for on-device deployment
- After Phase 3: Wasl + Sidra running locally = **zero cloud costs**
- **No other chat app has a path to fully local deployment**

---

## Success Metrics & Projections

### Year 1 (2026) — Phase 1

| Metric | Target |
|--------|--------|
| Monthly Active Users | 500 |
| Pro Subscribers | 0 |
| Founding Contributors | 50 |
| Revenue (ARR) | $0 |
| Sidra Training Tokens | 0 |

### Year 2 (2027) — Phase 2

| Metric | Target |
|--------|--------|
| Monthly Active Users | 10,000 |
| Pro Subscribers | 500 |
| Founding Contributors | 2,000 |
| Revenue (ARR) | $90,000 |
| Sidra Training Tokens | 500M |

### Year 3 (2028) — Phase 3

| Metric | Target |
|--------|--------|
| Monthly Active Users | 200,000 |
| Pro Subscribers | 10,000 |
| Enterprise Customers | 100+ |
| Revenue (ARR) | $3,000,000 |
| Sidra Training Tokens | 3B+ |
| Sidra Model | **Launched** (CGS-0.0.1, 500M params) |

---

## Cost Structure (Zero Budget Reality)

### Monthly Costs

| Item | Cost |
|------|------|
| Vercel (Hobby tier) | $0 (free: 100GB bandwidth) |
| Firebase Spark (free tier) | $0 (1GB Firestore, 10k MAU) |
| Domain name | ~$12/year (~$1/month) |
| User-owned API keys | $0 (users pay their own) |
| **Total** | **~$1/month** |

### When to Upgrade

| Threshold | Upgrade To | Cost |
|------------|------------|------|
| >100GB bandwidth/month | Vercel Pro | $20/month |
| >1GB Firestore / >10k MAU | Firebase Blaze | Pay-as-you-go |
| >512MB MongoDB | MongoDB Atlas | $0 (still free) or $57/month |

---

## Funding Strategy (Bootstrap → Revenue → Scale)

```
Year 1: Bootstrap (Karim's savings, $0 revenue)
    ↓
Year 2: Revenue-funded ($90k ARR from Wasl Pro)
    ↓
Year 3: Sidra launches → venture funding opportunity
    ↓
Year 5: IPO or acquisition target (Saqr Corp = $1B+ valuation)
```

**No VC needed until Sidra launches** — Wasl Pro revenue funds growth.

---

*Document prepared by Saqr Corp — Business Division*  
*Version: 1.0 | May 2026*
