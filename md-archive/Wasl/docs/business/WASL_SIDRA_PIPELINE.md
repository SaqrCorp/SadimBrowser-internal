# Wasl → Sidra Data Pipeline

**Purpose:** Collect high-quality conversational data to train Sidra (CGS-0.0.1)  
**Method:** Opt-in only, anonymized, reviewed by Karim  
**Target:** 3-5B tokens for 500M parameter model

---

## Pipeline Overview

```
Wasl User (opt-in to Sidra data collection)
    ↓
Conversation happens → User sends messages, Wasl responds
    ↓
Conversation ends (user clicks "Finish" or detects end)
    ↓
Observer Layer: Check quality (clarity, coherence, topic diversity)
    ↓
Anonymization: Strip PII (names → [USER], emails → [EMAIL], etc.)
    ↓
Firestore: sidraContributions/{docId}
    ├── anonymizedText: "User asked about [TOPIC]..."
    ├── structureData: { turns: 10, topics: ['coding', 'AI'], qualityScore: 0.85 }
    ├── submittedByHash: hash(userId)  ← NOT raw email
    └── approved: false
    ↓
Karim Reviews in Firebase Console
    ↓ (approve)
Export to JSONL → HuggingFace Hub (private: SaqrCorp/sidra-training-v1)
    ↓
Combine with Synthetic Data (Groq/Together AI free tiers)
    ↓
Train Sidra CGS-0.0.1 (3-5B tokens, 500M params)
    ↓
Sidra becomes Wasl's native model → Unique selling point
```

---

## What Gets Collected (Opt-In Only)

### Data Types

| Data Type | What It Is | Used For | Stored In |
|-----------|-------------|----------|-------------|
| **Conversation structure** | Turn counts, topic categories, message lengths | Training data diversity | `sidraContributions` |
| **Quality signals** | Observer layer scores (clarity, coherence, grammar) | Filter good examples | `sidraContributions` |
| **Anonymized interactions** | Full conversation with PII replaced | Core training corpus | Exported to HuggingFace |
| **Feedback ratings** | Thumbs up/down + categories (Inaccurate, etc.) | RLHF signal for Sidra | `sidraFeedback` |

### What is NEVER Collected

- ❌ Personal identifying information (names, emails, phone numbers)
- ❌ Raw conversations without anonymization
- ❌ Data from users who haven't opted in
- ❌ API keys or authentication credentials
- ❌ Therapy mode conversations (separate, never used for training)

---

## Opt-In Flow (User Experience)

### 1. Settings → Privacy → Sidra Data Contribution

```
┌─────────────────────────────────────────┐
│  Sidra Data Contribution                  │
│                                          │
│  Help build the first Arab LLM!           │
│                                          │
│  ☑ I agree to contribute my              │
│    anonymized conversations to train      │
│    Sidra (Saqr Corp's flagship LLM)      │
│                                          │
│  What happens:                           │
│  • Conversations are anonymized           │
│    (names, emails replaced with tags)     │
│  • Only Karim (admin) reviews data       │
│  • You can withdraw consent anytime       │
│  • Data retained for 5 years max         │
│                                          │
│  [Toggle: OFF]  →  [Toggle: ON]       │
│                                          │
│  More info: [Privacy Policy]             │
└─────────────────────────────────────────┘
```

### 2. After Opt-In: Conversations Are Anonymized

```typescript
// lib/anonymize.ts
export function anonymizeConversation(messages: Message[], userId: string) {
  let text = messages.map(m => `${m.sender}: ${m.text}`).join('\n');
  
  // Replace PII
  text = text.replace(/karim/gi, '[USER]'); // replace names
  text = text.replace(/[\w.-]+@[\w.-]+\.\w{2,}/gi, '[EMAIL]'); // emails
  text = text.replace(/\+?[\d\s-]{10,}/g, '[PHONE]'); // phone numbers
  text = text.replace(/https?:\/\/\S+/gi, '[URL]'); // URLs
  
  return {
    anonymizedText: text,
    submittedByHash: hash(userId), // one-way hash, not reversible
    structureData: {
      turns: messages.length,
      topics: extractTopics(messages),
      qualityScore: calculateQuality(messages),
    },
  };
}
```

---

## Data Storage in Firestore

### Schema

```typescript
// sidraContributions/{docId}
interface SidraContribution {
  // Anonymized data
  anonymizedText: string; // full conversation, PII stripped
  structureData: {
    turns: number; // message count
    topics: string[]; // ['coding', 'AI', 'arabic']
    qualityScore: number; // 0.0 to 1.0
  };
  
  // Metadata (hashed, not raw)
  submittedByHash: string; // SHA-256 hash of userId
  submittedAt: Date;
  
  // Review status
  reviewedBy?: string; // Karim's email (only if reviewed)
  approved: boolean; // false until Karim approves
  rejectionReason?: string; // if rejected, why
  
  createdAt: Date;
}
```

### Security Rules (Karim-Only Read)

```javascript
match /sidraContributions/{docId} {
  // Any logged-in user can CREATE (with anonymized data)
  allow create: if request.auth != null 
    && resource.data.submittedByHash == hash(request.auth.uid)
    && resource.data.submittedByHash != null;
  
  // Only Karim can READ or DELETE
  allow read, delete: if request.auth.token.email == "karim@saqrcorp.com";
  
  // No updates allowed (immutable)
  allow update: if false;
}
```

---

## Karim's Review Process

### Step 1: View Pending Contributions

```bash
# In Firebase Console → Firestore → sidraContributions collection
# Filter: approved == false
# Sort by: submittedAt (newest first)

# Stats to check:
# - Total pending: X
# - Quality score avg: 0.XX
# - Topics diversity: coding, AI, arabic, etc.
```

### Step 2: Approve or Reject

```typescript
// lib/admin.ts (Karim-only Server Action)
'use server';

export async function reviewContribution(
  docId: string,
  approved: boolean,
  rejectionReason?: string
) {
  // Verify Karim
  const user = await getCurrentUser();
  if (user.email !== 'karim@saqrcorp.com') {
    throw new Error('Unauthorized');
  }
  
  await firestore()
    .collection('sidraContributions')
    .doc(docId)
    .update({
      approved,
      reviewedBy: user.email,
      rejectionReason: rejectionReason || null,
      reviewedAt: new Date(),
    });
}
```

### Step 3: Export Approved Data to HuggingFace

```typescript
// Run manually when enough data accumulated (e.g., 1000 contributions)

// 1. Fetch all approved contributions
const approved = await firestore()
  .collection('sidraContributions')
  .where('approved', '==', true)
  .get();

// 2. Convert to JSONL format
const jsonl = approved.docs.map(doc => ({
  text: doc.data().anonymizedText,
  metadata: doc.data().structureData,
})).map(obj => JSON.stringify(obj)).join('\n');

// 3. Upload to HuggingFace (private repo)
// Use HuggingFace API or manual upload
// Repo: SaqrCorp/sidra-training-v1 (private)
```

---

## Synthetic Data Generation (Supplemental)

### Why Add Synthetic Data?

- **Diversity:** Real user data is biased toward certain topics
- **Volume:** Need 3-5B tokens, users may not provide enough
- **Quality:** Synthetic data can target specific weaknesses

### Free Tiers for Synthetic Generation

| Provider | Free Tier | Use Case |
|-----------|----------|---------|
| **Groq** | Llama 3 70B, fast inference | Reasoning chains, tool use examples |
| **Together AI** | Multiple models, free credits | Self-correction examples |
| **OpenRouter** | Mixed models, free tier | Diverse Arabic text generation |

### Synthetic Data Types

```typescript
// From docs/archive/sidra/CGS-0.0.1_Project.md, Section 10.2:

| Category | Purpose | Amount | Source |
|----------|---------|--------|--------|
| Arabic textbook-quality | Core Arabic foundation | 1B tokens | Hindawi books + synthetic |
| Arabic conversational | Natural dialogue flow | 500M tokens | Filtered web + synthetic |
| Reasoning chains | Teach scratchpad/thinking | 500M tokens | Synthetic via Groq |
| Tool use examples | Teach native ports | 300M tokens | Synthetic |
| Self-correction | Teach critic network | 300M tokens | Synthetic |
| Uncertainty examples | Teach honesty | 200M tokens | Synthetic |
```

---

## Training Timeline (Parallel to Wasl)

| Timeline | Milestone | Funding Source |
|----------|-----------|----------------|
| **Now (Phase A)** | Fork LibreChat, get running | Karim's time ($0) |
| **Month 1-2** | Phase 0: Foundation (spec complete) | Karim's time ($0) |
| **Month 2-4** | Phase 1: Component validation (50M scale) | Kaggle 2×T4 (free) |
| **Month 4-5** | Phase 2: Assembly at 100M params | Kaggle + synthetic data |
| **Month 5-8** | Phase 3: Scale to 500M params | Kaggle + HuggingFace storage |
| **Month 8-10** | Phase 4: On-device deployment | Karim's workstation |
| **Month 10+** | Sidra enters Wasl as native model | Funded by Wasl Pro revenue |

---

## Data Quality Filtering

### Before Training: Filter Out Bad Data

```python
# filters.py (run before training)

filters = {
  "min_length": 100,              # No very short snippets
  "max_repetition_ratio": 0.3,    # Remove repetitive content
  "min_quality_score": 0.6,       # Only high-quality from Observer layer
  "language_confidence": 0.9,     # Strong Arabic/English ID
  "no_personal_data": True,       # Double-check anonymization
  "no_harmful_content": True,     # Safety filter
}
```

### Quality Metrics (Target for Training Data)

| Metric | Target | How to Measure |
|--------|--------|----------------|
| **Average message length** | 50-500 tokens | Automated |
| **Topic diversity** | 20+ categories | Automated |
| **Grammar correctness** | 95%+ | Automated (language tool) |
| **Reasoning complexity** | 3+ steps per example | Sampled human review |
| **Arabic dialect coverage** | 4+ dialects | Automated detection |

---

## Legal & Ethical Safeguards

### User Rights

- ✅ **Opt-in only** — no data without explicit consent
- ✅ **Withdraw anytime** — toggle off → no future data used
- ✅ **Anonymized** — PII replaced before storage
- ✅ **Hashed IDs** — can't link data to specific user
- ✅ **5-year max retention** — auto-delete after (per Sidra policy)

### Karim's Responsibilities

- ✅ **Review all data** before training use
- ✅ **Reject low-quality** contributions
- ✅ **Maintain privacy** — no raw PII in training set
- ✅ **Document sources** for audit trail
- ✅ **Comply with GDPR** — handle deletion requests

---

## Success Metrics

| Metric | Phase 1 Target | Phase 2 Target | Phase 3 Target |
|--------|----------------|----------------|----------------|
| Opt-in rate | 10% of users | 20% of users | 30% of users |
| Contributions/month | 50 | 2,000 | 20,000 |
| Approved tokens | 0 | 500M | 3B+ |
| Founding Contributors | 50 | 2,000 | 20,000 |
| Sidra model quality | N/A | Benchmarks set | Competitive with 500M transformers |

---

*Document prepared by Saqr Corp — Research Division*  
*Version: 1.0 | May 2026*  
*Next review: After Phase 1 MVP launch*
