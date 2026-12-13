# Wasl Project Structure (Auto-Generated)

Run this script to create the complete Wasl project structure after forking LibreChat.

```bash
# Run this from E:\karim\coding\Wasl after forking LibreChat

# Create Wasl directory structure (for the new Next.js 16 fork)
mkdir -p wasl-librechat/app/{auth/{login,register,verify-2fa},chat/[[...id]],settings,memory,therapy,actions,api/keys}
mkdir -p wasl-librechat/components/{chat,sidebar,settings,memory,ui,therapy,common}
mkdir -p wasl-librechat/lib/{firebase,models,memory,observer,stitching}
mkdir -p wasl-librechat/hooks
mkdir -p wasl-librechat/types
mkdir -p wasl-librechat/locales
mkdir -p wasl-librechat/public/{fonts,images}

# Create placeholder files for key components
touch wasl-librechat/app/layout.tsx
touch wasl-librechat/app/page.tsx
touch wasl-librechat/app/proxy.ts

touch wasl-librechat/app/auth/login/page.tsx
touch wasl-librechat/app/auth/register/page.tsx
touch wasl-librechat/app/auth/verify-2fa/page.tsx

touch wasl-librechat/app/chat/[[...id]]/page.tsx
touch wasl-librechat/app/chat/layout.tsx

touch wasl-librechat/app/settings/page.tsx
touch wasl-librechat/app/memory/page.tsx
touch wasl-librechat/app/therapy/page.tsx

touch wasl-librechat/app/actions/chat.ts
touch wasl-librechat/app/actions/auth.ts
touch wasl-librechat/app/actions/memory.ts
touch wasl-librechat/app/api/keys/route.ts

touch wasl-librechat/lib/firebase.ts
touch wasl-librechat/lib/models.ts
touch wasl-librechat/lib/memory.ts
touch wasl-librechat/lib/observer.ts
touch wasl-librechat/lib/stitching.ts

touch wasl-librechat/hooks/useChat.ts
touch wasl-librechat/hooks/useAuth.ts
touch wasl-librechat/hooks/useMemory.ts
touch wasl-librechat/hooks/useThreads.ts

touch wasl-librechat/types/index.ts

touch wasl-librechat/locales/en.json
touch wasl-librechat/locales/ar.json

echo "Wasl project structure created successfully!"
```

## Post-Fork: LibreChat → Wasl Modification Script

```bash
# After cloning LibreChat fork, run these commands to prepare for Wasl modification

cd wasl-librechat

# Create Wasl branch
git checkout -b wasl-phase-a
git push origin wasl-phase-a

# Remove LibreChat-specific files (to be replaced with Wasl)
echo "Removing LibreChat-specific files..."

# Plugins (not in Phase 1)
rm -rf client/src/components/Plugins
rm -f api/models/Plugin.js

# Image generation (not in Phase 1)
rm -f client/src/components/ImageGen

# Artifacts panel (not in Phase 1)
rm -f client/src/components/Artifacts

# MeiliSearch (replace with Firestore search later)
echo "MeiliSearch integration to be replaced with Firestore"

# Create Wasl brand assets placeholder
mkdir -p public/images/brand
echo "Place WaslLogoLight-Transpernt.png here"
echo "Place WaslLogoDark-Transperant.png here"

# Create .env if not exists
if [ ! -f .env ]; then
  cp .env.example .env
  echo ".env created from .env.example"
fi

echo "Ready for Phase A: Fork & Run LibreChat!"
echo "Next: Install deps with 'npm run smart-reinstall'"
```

## Vibe Coding: Model Selection Guide

```
┌─────────────────────────────────────────────┐
│          VIBE CODING MODEL GUIDE             │
├─────────────────────────────────────────────┤
│ Claude Sonnet 4.5 (Anthropic)              │
│   ✅ Architecture & complex logic           │
│   ✅ Understanding existing codebases       │
│   ✅ Refactoring large files                │
│   ✅ Explaining reasoning                     │
│   💰 Cost: $$$ (use wisely)               │
├─────────────────────────────────────────────┤
│ GPT-4o (OpenAI)                          │
│   ✅ Quick scripts & boilerplate           │
│   ✅ Pattern matching                    │
│   ✅ Generating repetitive structures       │
│   💰 Cost: $$ (good balance)              │
├─────────────────────────────────────────────┤
│ Gemini 2.5 Pro (Google)                  │
│   ✅ Research summaries                   │
│   ✅ Documentation generation              │
│   ✅ Long-context analysis (1M+ tokens)    │
│   💰 Cost: $$ (generous free tier)       │
├─────────────────────────────────────────────┤
│ Groq Llama 3 70B (Groq)                   │
│   ✅ High-volume synthetic data gen        │
│   ✅ Fast inference (cheap)               │
│   ✅ Training data generation             │
│   💰 Cost: $ (free tier available)         │
└─────────────────────────────────────────────┘
```

## Research Papers Pipeline (Sidra CGS-0.0.1)

```
┌─────────────────────────────────────────────┐
│         SIDRA RESEARCH PAPERS                    │
├─────────────────────────────────────────────┤
│ Paper #1: Tokenizer                        │
│   → arXiv: "Arabic-Optimized Tokenization..."  │
│   → Compare BPE vs SentencePiece              │
│   → Fertility: Arabic vs English             │
├─────────────────────────────────────────────┤
│ Paper #2: Architecture                     │
│   → NeurIPS submission                       │
│   → Ablation: baseline vs +thinking...        │
│   → Benchmarks: ARC, GSM8K, ArabicMMLU     │
├─────────────────────────────────────────────┤
│ Paper #3: Training Dynamics                │
│   → MLSys workshop                        │
│   → Loss curves, instabilities, fixes        │
│   → Compute budget: Kaggle T4×2 analysis     │
├─────────────────────────────────────────────┤
│ Paper #4: Hypothesis Test                  │
│   → ICML submission                        │
│   → "Does Designed Reasoning Outperform...?"    │
│   → Statistical significance tests            │
├─────────────────────────────────────────────┤
│ Paper #5: On-Device Deployment             │
│   → MobiSys submission                    │
│   → 4-bit quantization results             │
│   → Phone/laptop performance benchmarks      │
└─────────────────────────────────────────────┘
```

## Blog Post Series (wasl.ai/blog)

```
┌─────────────────────────────────────────────┐
│           WASL BLOG SERIES                       │
├─────────────────────────────────────────────┤
│ Post #1: Introducing Sidra                  │
│   → Vision, philosophy, Fitra principles      │
│   → Why Arabic-first matters                  │
├─────────────────────────────────────────────┤
│ Post #2: Building Arabic Corpus           │
│   → Data curation, filtering, findings       │
│   → Challenges & surprises                   │
├─────────────────────────────────────────────┤
│ Post #3: CGS Architecture                │
│   → Technical deep-dive                     │
│   → Designing reasoning, not hoping         │
├─────────────────────────────────────────────┤
│ Post #4: Training on Kaggle              │
│   → Practical lessons, dynamics             │
│   → Unexpected discoveries                  │
├─────────────────────────────────────────────┤
│ Post #5: Results & Hypothesis Test       │
│   → Evaluation results                      │
│   → Honest discussion of failures           │
└─────────────────────────────────────────────┘
```

---

*Script generated by Saqr Corp — Engineering Division*  
*Version: 1.0 | May 2026*
