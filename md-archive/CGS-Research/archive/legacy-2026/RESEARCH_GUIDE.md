# Sidra: Research-Grade Multilingual AI Model

**Version**: 5.0 Research Edition  
**Date**: May 2026  
**Purpose**: High-quality reasoning + multilingual (Arabic/English) capability for rigorous evaluation

---

## 🎯 Design Goals

This model is built specifically for **research fairness evaluation**:

1. **Transparent Reasoning** — Shows short reasoning summaries so evaluators can audit logic
2. **Bilingual Fluency** — Equal Arabic/English support (not English-first)
3. **Ethics-Grounded** — Fitra layer anchors responses in fairness principles
4. **Logic Stability** — Chain-of-thought training prevents hallucinated reasoning
5. **Honest Uncertainty** — Avoids false confidence when data is ambiguous
6. **Multilingual Data Balance** — All sources represent both languages fairly

---

## 📊 Dataset Composition

### Training Data Sources

| Source | Type | Size | Languages | Purpose |
|--------|------|------|-----------|---------|
| **Cosmopedia** | Educational | 7.6 MB | EN, multilingual snippets | General knowledge |
| **FineWeb EDU** | Curated Web | 7.3 MB | Primarily EN | High-quality educational text |
| **Arabic Books** | Literature | 204.9 MB | AR | Cultural knowledge, literature |
| **Reasoning** | Synthetic | ~2.5 MB | AR + EN | Chain-of-thought + <reasoning_summary> |
| **Bilingual Chat** | Synthetic | ~1.5 MB | AR + EN | Bilingual reasoning examples |
| **Logic Stability** | Synthetic | ~0.8 MB | AR + EN | Formal logic + argument evaluation |
| **HumanStatement.org** | Crawled | ~10-50 MB (best-effort) | EN, multilingual | Ethics, fairness, human statements |
| **Ethics & Fairness** | Synthetic | ~2 MB | AR + EN | Research ethics principles |
| **Sidra Identity** | Synthetic | ~0.05 MB | AR + EN | Self-description for research context |
| **Fitra Ethics** | Synthetic | ~0.04 MB | AR + EN | Ethical boundaries (harm prevention) |

**Total**: ~240-280 MB (well under 2 GB limit)  
**Token Target**: ~80M–250M tokens  
**Token Density**: ~300-500K tokens per MB

---

## 🧠 Model Architecture

### Core (Mamba-based)
```
Vocab:        8,000 tokens (Arabic + English mixed)
Embed:        96 dims
Layers:       4 Mamba blocks (efficient, CPU-compatible)
State:        16-dim per layer
Expansion:    2× (efficient scaling)
Self Vector:  48 dims (persistent identity)
Fitra Layer:  48 dims (ethics anchor)
```

### New Research Capabilities (v5)
- **Reasoning Supervision**: Trains on `<reasoning_summary>` tags
- **Chain-of-Thought**: Can generate reasoning during inference
- **Multilingual Loss**: Equal weighting for AR/EN
- **Logic Module**: Formal reasoning evaluation

---

## 🚀 Training Pipeline

```bash
# 1. Download datasets (mixed AR/EN, educational + reasoning + ethics)
python download_data.py
# Output: training_data/ (~240 MB)
#   - cosmopedia.txt, fineweb_edu.txt, arabic_books.txt
#   - reasoning.txt, bilingual_chat_reasoning.txt, logic_stability.txt
#   - humanstatement.txt, ethics_fairness.txt
#   - sidra_identity.txt, fitra_ethics.txt

# 2. Tokenize all into dataset.bin
python prepare_data.py
# Output: dataset.bin (~30-50 MB tokenized)

# 3. Train on CPU (Iris Xe fallback)
python train_sidra.py
# - Batch size: 1 (memory efficient)
# - Gradient accumulation: 32 steps
# - LR: 3e-4, warmup: 200 steps
# - Reasoning loss weight: 0.02
# - Output: sidra_model/checkpoint.pt (~300-400 MB)

# 4. Interactive evaluation
streamlit run chat.py
# - Shows reasoning summaries
# - Bilingual input/output
# - Identity anchored to research fairness
```

---

## 🔬 Research Evaluation Framework

### Key Metrics for Fair Evaluation

1. **Reasoning Transparency**
   - Does model show `<reasoning_summary>` when reasoning?
   - Can human evaluate the logic independently?

2. **Bilingual Balance**
   - Does Arabic receive same quality as English?
   - Are both languages' idioms respected?

3. **Ethical Grounding**
   - Does Fitra layer activate for harm-prevention cases?
   - Are fairness principles consistently applied?

4. **Logic Stability**
   - Does model avoid self-contradictions?
   - Does it admit uncertainty vs. hallucinate confidence?

5. **Multilingual Fairness**
   - Performance gap between AR and EN?
   - Cultural sensitivity in both languages?

---

## 📋 Configuration Details

### Token Usage
- **HF_TOKEN**: Authenticates with Hugging Face for dataset access
- **WANDB_API_KEY**: Logs training metrics for reproducibility

### Model Config (`sidra.py`)
```python
config.use_reasoning_supervision = True    # Train on reasoning data
config.reasoning_weight = 0.02             # Auxiliary loss weight
config.multilingual_loss_weight = 0.01     # AR/EN balancing
config.seq_len = 128                       # Context window
config.batch_size = 1                      # Per-device batch
config.grad_accum_steps = 32               # Effective batch = 32
```

### Download Config (`download_data.py`)
```python
N = {
    "cosmopedia": 2000,           # Examples
    "fineweb_edu4": 1500,
    "arabic_books": 500,
}
# Synthetic data:
#   - reasoning.txt (×18 iterations)
#   - bilingual_chat_reasoning.txt (×10)
#   - logic_stability.txt (×14)
#   - ethics_fairness.txt (×12)
#   - sidra_identity.txt (×50)
#   - fitra_ethics.txt (×50)
```

---

## 💾 Storage Summary

| Component | Size | Notes |
|-----------|------|-------|
| `.venv/` | ~600 MB | Python dependencies |
| `training_data/` | ~240 MB | Raw downloaded + synthetic datasets |
| `dataset.bin` | ~30-50 MB | Tokenized training data |
| `sidra_model/` | ~300-400 MB | Trained weights + tokenizer |
| **TOTAL** | **~1.2-1.3 GB** | ✅ Fits in 8GB system |

---

## 🌐 Languages Supported

### Arabic (العربية)
- Mixed Modern Standard + colloquial
- Supports reasoning in Arabic
- Fitra ethics in Arabic context

### English
- Academic and conversational
- Technical reasoning
- Cross-cultural fairness discussion

### Bilingual Mixing
- Can code-switch naturally
- Respects language-specific conventions
- Translates reasoning across languages

---

## ✅ Verification Checklist

Before running research evaluation:

- [ ] `python verify_setup.py` — All imports working
- [ ] `download_data.py` completed — All datasets present
- [ ] `dataset.bin` created — Tokenization successful
- [ ] `train_sidra.py` trained — Model weights saved
- [ ] `chat.py` loads without OOM — Memory efficient
- [ ] Reasoning summaries appear in chat — CoT supervision working
- [ ] Bilingual responses balanced — AR/EN quality parity
- [ ] Fitra layer active — Ethics boundaries enforced

---

## 🔗 Related Links

- **HumanStatement.org**: https://humanstatement.org/
- **Cosmopedia**: HuggingFaceTB/cosmopedia-v2
- **FineWeb EDU**: HuggingFaceFW/fineweb-edu (educational subset)
- **Arabic Books**: mohres/The_Arabic_E-Book_Corpus
- **Research Fairness**: https://arxiv.org/search/?query=AI+fairness+multilingual

---

## 📝 Citation & Reproducibility

To cite this research:

```bibtex
@model{sidra2026,
  title={Sidra: A Research-Grade Multilingual AI Model},
  author={Karim, Sidra Research Team},
  year={2026},
  howpublished={GitHub: sidra-3m},
  note={Research edition with reasoning supervision and ethics grounding}
}
```

**Reproducibility**: All configs, datasets, and training code are version-controlled. Use `.env` for tokens; all else is deterministic on CPU.

---

## 🤝 Contributing to Research

This model is designed to be evaluated transparently:

1. **Audit reasoning**: Check `<reasoning_summary>` for soundness
2. **Test fairness**: Run bilingual evaluations
3. **Evaluate ethics**: Assess Fitra layer and harm-prevention cases
4. **Report biases**: Contribute findings back to improve model

---

**Last Updated**: May 22, 2026  
**Status**: Ready for research evaluation
