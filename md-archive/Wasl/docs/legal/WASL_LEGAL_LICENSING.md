# Wasl — Legal & Licensing

> The user-facing Terms of Service, Privacy Policy and Acceptable Use Policy now live in
> `apps/web/src/features/legal/content/` and are served at `/terms`, `/privacy` and `/acceptable-use`.
> Where this older document differs from them (age, storage, contacts), those pages win. To change them, see
> `docs/legal/README.md`.

**Copyright:** © 2026 Saqr Corp for Software and Technology Development  
**All Rights Reserved** — NOT open source  
**Base Fork:** LibreChat (MIT License, with attribution)  
**Jurisdiction:** Egypt (MENA region)

---

## Copyright Notice

```
Wasl (وصل) — All Rights Reserved
Copyright © 2026 Saqr Corp for Software and Technology Development

This software is the proprietary property of Saqr Corp.
Unauthorized copying, distribution, modification, or use of this software,
via any medium, is strictly prohibited.

For licensing inquiries: legal@saqrcorp.com
```

---

## License Type: PROPRIETARY (NOT Open Source)

| Aspect | Open Source (MIT, Apache) | Wasl (Proprietary) |
|--------|---------------------------|-------------------|
| **Source code** | Public, free to copy | **Private, Saqr Corp owned** |
| **Modification** | Anyone can modify | **Only Karim (Saqr Corp)** |
| **Distribution** | Free to share | **No sharing allowed** |
| **Forking** | Anyone can fork | **No forking allowed** |
| **LibreChat fork** | MIT allows modification + re-licensing | ✅ Permitted (with attribution) |

### What This Means

- ❌ **No open source release** — Wasl code is private
- ❌ **No forks allowed** — Only Saqr Corp can modify
- ❌ **No redistribution** — Users cannot share the software
- ✅ **LibreChat attribution** — Required in code comments (MIT compliance)
- ✅ **Users can use the service** — via wasl-chat.vercel.app
- ✅ **Sidra will be proprietary too** — Not open sourced

---

## LibreChat (MIT License) Compliance

LibreChat is licensed under **MIT License** (https://github.com/danny-avila/LibreChat/blob/main/LICENSE).

### What MIT License Allows Us to Do

| Permission | Allowed? |
|------------|----------|
| ✅ **Modify the code** | YES — We can heavily customize |
| ✅ **Re-license as proprietary** | YES — MIT allows closed-source re-licensing |
| ✅ **Commercial use** | YES — We can sell Wasl Pro subscriptions |
| ✅ **No code sharing required** | YES — MIT doesn't require open-sourcing derivatives |
| ✅ **Sublicense** | YES — We can license to others |

### Required Attribution (in code comments)

```typescript
/**
 * Based on LibreChat (https://github.com/danny-avila/LibreChat)
 * Original License: MIT
 * Modifications Copyright © 2026 Saqr Corp for Software and Technology Development
 * 
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files, to deal in the Software
 * without restriction... (MIT License text continues)
 */
```

### Where to Place Attribution

- In the main `app/layout.tsx` file header comment
- In any file directly modified from LibreChat
- In the `package.json` (attribution in description)
- On the website footer: "Based on LibreChat (MIT)"

---

## Data Privacy & GDPR Compliance

### What We Collect

| Data Type | Required? | Legal Basis |
|-----------|-----------|--------------|
| Email address | ✅ Required | Contract performance (Art. 6(1)(b) GDPR) |
| Display name | Optional | Consent (Art. 6(1)(a) GDPR) |
| Conversation content | ✅ Required | Contract performance |
| API keys | ✅ Required (stored in browser only) | Legitimate interest |
| Sidra opt-in data | ❌ Optional | Explicit consent (Art. 6(1)(a) GDPR) |

### What We NEVER Collect

- ❌ Personal identifying information in Sidra dataset
- ❌ Raw conversations without anonymization
- ❌ Data from users who haven't opted in
- ❌ API keys to our servers (browser localStorage only)

### User Rights (GDPR Articles)

| Right | How to Exercise |
|------|-------------------|
| **Access (Art. 15)** | Settings → Memory → Export as JSON |
| **Rectification (Art. 16)** | Settings → Memory → Edit inline |
| **Erasure (Art. 17)** | Settings → Memory → Wipe all |
| **Portability (Art. 20)** | Settings → Memory → Export as JSON |
| **Object to processing (Art. 21)** | Settings → Privacy → Opt out of data collection |

---

## Terms of Service (Key Points)

### User Obligations

1. Must be 16+ years old (GDPR compliance)
2. Must not use Wasl for illegal activities
3. Must not attempt to reverse engineer the software
4. Must not share API keys with others
5. Must respect others' intellectual property

### Saqr Corp Liabilities (Limited)

1. **No guarantee of uptime** — "as is" service
2. **No liability for AI hallucinations** — users must verify important info
3. **No liability for data loss** — users responsible for exports
4. **Maximum liability** = amount paid in last 12 months (or $100 if free user)

### Termination

- Saqr Corp can terminate accounts for:
  - Violation of Terms
  - Illegal activity
  - Abuse of the service (e.g., spamming)
- Users can delete accounts anytime: Settings → Account → Delete Account

---

## Sidra Data Collection (Opt-In Only)

### Legal Requirements Met

| Requirement | How We Comply |
|--------------|----------------|
| **Explicit consent** | Checkbox: "I agree to contribute data to Sidra" |
| **Clear disclosure** | "What data is collected" page before opt-in |
| **Right to withdraw** | Toggle off anytime → no future data used |
| **Anonymization** | PII stripped before storage (names → [USER]) |
| **Purpose limitation** | Data used ONLY for Sidra training |
| **Retention limit** | 5 years max, then auto-delete |

### Sidra Contribution Agreement (Click-wrap)

```
By checking this box, you agree:
1. Your anonymized conversations may be used to train Sidra (Saqr Corp's LLM)
2. You retain no ownership rights to the contributed data
3. Saqr Corp may use, modify, and distribute the data freely
4. You can withdraw consent anytime in Settings → Privacy
5. Withdrawal does NOT affect data already used in released models
```

---

## Intellectual Property (IP) Strategy

### What Saqr Corp Owns

| IP Asset | Ownership |
|----------|------------|
| **Wasl codebase** | ✅ Saqr Corp (proprietary) |
| **Wasl brand** (name, logo, "وصل") | ✅ Saqr Corp (trademark pending) |
| **Sidra model** (CGS-0.0.1 architecture) | ✅ Saqr Corp |
| **Sidra training data** (from Wasl users) | ✅ Saqr Corp (via opt-in agreement) |
| **Qzaki model** (intermediate LLM) | ✅ Saqr Corp |

### What Users Own

| User Asset | Ownership |
|-----------|------------|
| **Their conversation content** | ✅ User owns (license to Saqr Corp for service provision) |
| **Their API keys** | ✅ User owns (stored in their browser) |
| **Their memory profile** | ✅ User owns (can export/delete anytime) |

---

## Export Controls & Sanctions

### MENA Region Considerations

- **Egypt:** No specific export controls on AI software (yet)
- **Sanctions check:** Users from OFAC sanctioned countries are **blocked** (Cuba, Iran, North Korea, Syria, Crimea)
- **Data residency:** Firestore data stored in **europe-west1** (EU) or **asia-south1** (Asia) for MENA users

---

## Contact Information

**Legal Inquiries:**  
Email: legal@saqrcorp.com  

**Data Protection Officer (DPO):**  
Email: dpo@saqrcorp.com  

**Saqr Corp Address:**  
[Address in Giza, Egypt — to be filled]  

**Website:** wasl-chat.vercel.app (coming soon)

---

*Document prepared by Saqr Corp — Legal Division*  
*Version: 1.0 | May 2026*  
*Next review: Upon reaching 10k users or Jan 2027*
