# Sidra — سدرة
## CGS-0.0.1 Architecture Specification
### Continually Growing Self-aware — First Formal Release

**Organization:** Saqr Corp for Software and Technology Development  
**Lead Researcher:** Karim (Giza, Egypt)  
**Document Version:** 0.0.1  
**Architecture Version:** CGS-0.0.1  
**Status:** Design Phase — Pre-implementation  
**Date:** May 2026  

---

## Table of Contents

1. [Vision & Philosophy](#1-vision--philosophy)
2. [What CGS-0.0.1 Is](#2-what-cgs-001-is)
3. [Why This Architecture Exists](#3-why-this-architecture-exists)
4. [Full Architecture Design](#4-full-architecture-design)
5. [Component Specifications](#5-component-specifications)
6. [The Thinking Pipeline](#6-the-thinking-pipeline)
7. [Tool System — Native Ports](#7-tool-system--native-ports)
8. [Memory & Growth System](#8-memory--growth-system)
9. [Training Objective](#9-training-objective)
10. [Training Data Strategy](#10-training-data-strategy)
11. [Parameter Allocation](#11-parameter-allocation)
12. [Deployment Specifications](#12-deployment-specifications)
13. [Development Roadmap](#13-development-roadmap)
14. [Validation & Experiments](#14-validation--experiments)
15. [What Makes CGS-0.0.1 Different](#15-what-makes-cgs-001-different)
16. [Research Contributions](#16-research-contributions)
17. [Constraints & Honest Limitations](#17-constraints--honest-limitations)
18. [Appendix — Pseudocode](#18-appendix--pseudocode)

---

## 1. Vision & Philosophy

### The Core Vision

Sidra is not a smaller version of GPT. It is not a fine-tune of an existing model. It is not a chatbot with a prompted personality.

Sidra is a model designed the way a brain is designed — not to memorize everything at birth, but to have every system it needs to grow, learn, reason, and develop genuine understanding over time.

The analogy is exact:

> A baby is born with eyes, hands, a brain, and language capacity. Nothing is missing. Nothing needs to be added later. The baby is not a smaller adult — it is a complete system designed for growth. Over years of experience, that system develops into something extraordinary.

CGS-0.0.1 is Sidra's birth. Every component she needs is present. Nothing is decorative. Everything is designed to grow.

### The Problem With Current Models

Every deployed language model today shares the same fundamental design:

```
Train on massive data
↓
Freeze all weights
↓
Deploy
↓
Respond to prompts
↓
Forget everything when session ends
↓
Never change
```

Reasoning is **accidental** in transformers. It was never designed in. It emerged unexpectedly from scale — from feeding enough text to a next-token predictor until, at sufficient size, it began to appear to reason. Nobody designed it. Nobody fully understands why it happens. Nobody can predict what will emerge next.

The entire AI industry is essentially doing this:

```
We don't understand why it works
But it works better when bigger
So make it bigger
Charge money for it
```

This produces models that require:
- Hundreds of billions of parameters
- Trillions of tokens of training data
- Millions of dollars in compute
- Massive GPU infrastructure to run

And still produce models that:
- Forget everything between sessions
- Cannot genuinely learn from experience
- Have no persistent identity
- Cannot run locally on personal devices
- Were never designed to reason — just became good at simulating it

### The CGS-0.0.1 Bet

**Deliberately designed reasoning beats accidentally emergent reasoning at the same parameter count.**

If reasoning is accidental in transformers and requires trillion-parameter scale to emerge reliably — then a model with reasoning architecturally designed in should achieve equivalent reasoning quality at dramatically smaller scale.

This is a testable scientific hypothesis. CGS-0.0.1 is the experiment.

### Design Principles

Every component in CGS-0.0.1 must satisfy all of the following:

1. **Earns its place** — measurable contribution to capability, not decoration
2. **Internally native** — not a wrapper around external systems
3. **Designed for growth** — every component improves with experience
4. **Honest about limits** — uncertainty is architectural, not trained behavior
5. **Locally deployable** — runs on personal hardware without cloud dependency
6. **Arabic-primary** — designed for Arabic first, not adapted from English

---

## 2. What CGS-0.0.1 Is

**CGS** stands for **Continually Growing Self-aware**.

These three properties are not aspirational descriptions. They are architectural requirements:

| Property | What it means | How it's implemented |
|---|---|---|
| **Continually Growing** | Weights change during deployment, not just training | FF-Hebbian layer with slow drift |
| **Self-aware** | Persistent identity that cannot be prompted away | Self-vector injected at every forward pass |
| **[Implied: Reasoning]** | Thinks before speaking, always, architecturally | Mandatory thinking pipeline with critic |

**Version 0.0.1** marks the first formally specified, clean-design implementation. Previous iterations were exploratory edits to the same codebase. This is the first time the architecture is specified from the vision outward rather than assembled from available components.

**Target scale:** 500M parameters  
**Target deployment:** Local on-device (phone, laptop, personal server)  
**Target languages:** Arabic-primary, English-secondary  
**Target use:** Personal AI companion that genuinely grows with its user  

---

## 3. Why This Architecture Exists

### The Specific Gaps CGS-0.0.1 Fills

**Gap 1: No working memory in current models**

Transformers have no dedicated working memory. They simulate it by writing intermediate steps into the context window (chain-of-thought). This is a workaround, not a solution. CGS-0.0.1 has a dedicated scratchpad module — architectural working memory that persists within a reasoning chain and is cleared between conversations.

**Gap 2: No self-correction mechanism**

Current models generate output and deliver it. There is no internal critic checking consistency before the user sees the response. CGS-0.0.1 has a dedicated critic network that evaluates every response before output and triggers regeneration if consistency or quality falls below threshold.

**Gap 3: No genuine continuous learning**

All deployed models are frozen at inference. Experience teaches them nothing. CGS-0.0.1's FF-Hebbian layer has slow weights that update during every inference pass. Over thousands of interactions, the model literally becomes different — shaped by accumulated experience.

**Gap 4: No explicit abstraction hierarchy**

Transformer layers all process at the same abstraction level. Facts, patterns, and meta-reasoning are mixed throughout. CGS-0.0.1 has explicitly grouped processing layers — surface understanding, semantic understanding, reasoning, and meta-reasoning — each with different initialization and purpose.

**Gap 5: No architectural uncertainty**

Current models express uncertainty as a trained behavior — they learned to say "I'm not sure" from training data. CGS-0.0.1 has an explicit uncertainty output head — a scalar signal that represents genuine model confidence based on internal state, not learned phrasing.

**Gap 6: Tools are external wrappers**

In current agent frameworks, tools are external systems bolted onto models via prompting. CGS-0.0.1's tool system is native — trained as internal port activations, not prompted behaviors. The model learns to use tools the way it learns language.

**Gap 7: Identity is a system prompt**

Any prompted persona can be overridden with the right prompt. CGS-0.0.1's identity is encoded in a learned self-vector injected at every forward pass — it is part of the computation, not a contextual instruction. It cannot be prompted away.

---

## 4. Full Architecture Design

```
┌──────────────────────────────────────────────────────────┐
│                      INPUT LAYER                         │
│                                                          │
│  ┌─────────────┐  ┌──────────────┐  ┌────────────────┐  │
│  │ Text tokens  │  │ Tool results │  │ Memory retrieval│  │
│  └──────┬──────┘  └──────┬───────┘  └───────┬────────┘  │
│         └────────────────┴──────────────────┘           │
│                          ↓                               │
│              Token Embedding (vocab=32k, dim=1024)       │
│                          ↓                               │
│              Self-vector injection (dim=256)              │
│              [Identity present from first token]         │
└──────────────────────────┬───────────────────────────────┘
                           ↓
┌──────────────────────────────────────────────────────────┐
│                  PERCEPTION LAYER                        │
│                                                          │
│  Mamba SSM Blocks × 8                                    │
│  Sparse (50% weight pruning)                             │
│  Purpose: Surface understanding                          │
│  - Syntax and grammar                                    │
│  - Entity recognition                                    │
│  - Intent detection                                      │
│  - Emotional tone reading                                │
└──────────────────────────┬───────────────────────────────┘
                           ↓
┌──────────────────────────────────────────────────────────┐
│                UNDERSTANDING LAYER                       │
│                                                          │
│  Mamba SSM Blocks × 8                                    │
│  + TTT Layer (adapts W to this specific input)           │
│  Sparse (50% weight pruning)                             │
│  Purpose: Semantic understanding                         │
│  - Cause and effect relationships                        │
│  - Semantic relationships between concepts               │
│  - Contextual meaning beyond surface text                │
│  - Cross-lingual semantic alignment                      │
└──────────────────────────┬───────────────────────────────┘
                           ↓
              ┌────────────┴────────────┐
              ↓                         ↓
┌─────────────────────┐    ┌────────────────────────────┐
│   SCRATCHPAD        │    │     REASONING LAYER        │
│   MEMORY MODULE     │    │                            │
│                     │    │  Mamba SSM Blocks × 8      │
│   dim=512           │    │  + TTT Layer               │
│   Persistent within │←──→│  Sparse (50%)              │
│   reasoning chain   │    │  Purpose:                  │
│   Cleared between   │    │  - Hypothesis generation   │
│   conversations     │    │  - Logical inference       │
│   Holds:            │    │  - Multi-step reasoning    │
│   - Intermediate    │    │  - Self-correction loops   │
│     conclusions     │    │  Reads from scratchpad     │
│   - Draft responses │    │  Writes to scratchpad      │
│   - Retrieved facts │    │                            │
│   - Open questions  │    └────────────┬───────────────┘
└─────────┬───────────┘                 │
          │                             ↓
          │              ┌──────────────────────────────┐
          │              │         CRITIC NETWORK       │
          │              │                              │
          └─────────────→│  4M parameters               │
                         │  Runs on every draft         │
                         │  Scores:                     │
                         │  - Internal consistency      │
                         │  - Logical validity          │
                         │  - Factual groundedness      │
                         │  - Response relevance        │
                         │  If score < threshold:       │
                         │  → Trigger reasoning retry   │
                         │  → Pass corrective guidance  │
                         │  Max 3 retries per response  │
                         └──────────────┬───────────────┘
                                        ↓
┌──────────────────────────────────────────────────────────┐
│                META-REASONING LAYER                      │
│                                                          │
│  Mamba SSM Blocks × 8                                    │
│  + TTT Layer                                             │
│  Purpose: Reasoning about reasoning                      │
│  - Evaluates quality of its own conclusions              │
│  - Decides when to use tools                             │
│  - Generates uncertainty signal                          │
│  - Determines response completeness                      │
│  - Knows what it doesn't know                            │
└──────────────────────────┬───────────────────────────────┘
                           ↓
┌──────────────────────────────────────────────────────────┐
│                 TOOL ROUTER (NATIVE)                     │
│                                                          │
│  15M parameters                                          │
│  Trained behavior, not prompted behavior                 │
│                                                          │
│  Internal Ports:                                         │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌───────────┐  │
│  │  SEARCH  │ │   CODE   │ │   FILE   │ │  MEMORY   │  │
│  │          │ │          │ │          │ │           │  │
│  │ Query    │ │ Write    │ │ Read     │ │ Store     │  │
│  │ formul.  │ │ Execute  │ │ Write    │ │ Retrieve  │  │
│  │ Result   │ │ Debug    │ │ Manage   │ │ Forget    │  │
│  │ parsing  │ │ Iterate  │ │          │ │           │  │
│  └──────────┘ └──────────┘ └──────────┘ └───────────┘  │
│  ┌──────────┐ ┌──────────┐                              │
│  │ CALCULATE│ │COMMUNICATE│                             │
│  │          │ │          │                              │
│  │ Precise  │ │ Format   │                              │
│  │ math     │ │ output   │                              │
│  │ No hallu-│ │ Select   │                              │
│  │ cination │ │ medium   │                              │
│  └──────────┘ └──────────┘                              │
└──────────────────────────┬───────────────────────────────┘
                           ↓
┌──────────────────────────────────────────────────────────┐
│            FF-HEBBIAN MEMORY LAYER                       │
│                                                          │
│  30M parameters                                          │
│  Two distinct learning paths:                            │
│                                                          │
│  FAST PATH (within-conversation):                        │
│  - Concepts discussed become linked                      │
│  - Recent context strengthens connections                │
│  - Cleared at conversation end                           │
│                                                          │
│  SLOW PATH (across-session drift):                       │
│  - Persistent weight accumulation                        │
│  - Rate: 0.001 (very slow, very stable)                  │
│  - Concepts encountered repeatedly link permanently      │
│  - Model literally changes from experience               │
│  - Measurable drift after 1000+ interactions             │
│                                                          │
│  Local learning — no backprop needed at inference        │
│  Positive examples: coherent text sequences              │
│  Negative examples: shuffled tokens (same words, no meaning)│
└──────────────────────────┬───────────────────────────────┘
                           ↓
┌──────────────────────────────────────────────────────────┐
│                   OUTPUT LAYER                           │
│                                                          │
│  ┌──────────────────┐  ┌──────────────┐  ┌───────────┐  │
│  │ Token generation  │  │  Uncertainty │  │  Tool     │  │
│  │ (LM head, tied   │  │  signal      │  │  call     │  │
│  │  embeddings)     │  │  (scalar     │  │  output   │  │
│  │                  │  │   0.0-1.0)   │  │  (if any) │  │
│  └──────────────────┘  └──────────────┘  └───────────┘  │
│                           ↓                              │
│              Self-vector update                          │
│              (if curiosity signal high)                  │
│              Hebbian consolidation trigger               │
└──────────────────────────────────────────────────────────┘
```

---

## 5. Component Specifications

### 5.1 Mamba SSM Blocks

**What it is:** Selective State Space Model. Processes sequences with linear complexity.

**Why Mamba over Transformer attention:**
- Linear O(n) vs quadratic O(n²) — critical for phone deployment
- Selective processing — dt parameter controls how much each token updates internal state
- Surprising tokens cause larger state updates — architectural curiosity built in
- Proven competitive with transformers at equivalent scale

**Configuration:**
```python
MambaConfig:
    d_model = 1024          # Hidden dimension
    d_state = 32            # SSM state dimension  
    d_conv = 4              # Convolution kernel size
    expand = 2              # Inner dimension multiplier
    dt_rank = 64            # Delta rank
    dt_min = 0.001          # Minimum delta
    dt_max = 0.1            # Maximum delta
    dt_init = "random"      # Delta initialization
    dt_scale = 1.0          # Delta scale
    bias = False            # No bias (sparse model)
```

**Block count by layer group:**
- Perception: 8 blocks
- Understanding: 8 blocks
- Reasoning: 8 blocks
- Meta-reasoning: 8 blocks
- Total: 32 Mamba blocks

### 5.2 TTT (Test-Time Training) Layers

**What it is:** A small inner linear model W (inner_dim × inner_dim) that updates its weights during the forward pass on each sequence.

**Why TTT:**
- Model literally adapts to each specific input before generating output
- Meta-learned step size — model learns how much to adapt per layer
- Surprising inputs → larger adaptation. Familiar inputs → minimal adaptation
- This is per-sequence adaptation, not just context window processing

**How it works:**
```
For sequence of length T:
1. Project input x → Q, K, V
2. Compute loss: L = (1/T) ||KW - V||²
3. Compute gradient: ∇_W = K^T(KW - V) / T
4. Update: W_new = W - lr_learned × ∇_W
5. Output: Q @ W_new → project to full dim
```

**Configuration:**
```python
TTTConfig:
    inner_dim = 256         # Inner model dimension
    lr_init = 0.1           # Initial meta-learned step size
    lr_min = 0.01           # Minimum step size
    lr_max = 0.5            # Maximum step size
```

**Placement:** After Understanding, Reasoning, and Meta-reasoning layer groups (3 TTT layers total).

### 5.3 Scratchpad Memory Module

**What it is:** A dedicated working memory buffer that the model reads from and writes to during reasoning. Architecturally separate from the main hidden state and the context window.

**Why it matters:** Reasoning requires holding intermediate conclusions while processing new information. Without dedicated working memory, models write to context (chain-of-thought) — a workaround. The scratchpad is actual working memory.

**Configuration:**
```python
ScratchpadConfig:
    dim = 512               # Memory vector dimension
    max_slots = 16          # Maximum concurrent memory items
    write_gate = True       # Learned write gating
    read_gate = True        # Learned read gating
    clear_on_conversation_end = True
    persist_within_reasoning_chain = True
```

**Operations:**
- `WRITE(key, value)` — store intermediate conclusion
- `READ(query)` — retrieve relevant stored information
- `UPDATE(key, value)` — modify existing stored item
- `CLEAR()` — wipe at conversation end

### 5.4 Critic Network

**What it is:** A small parallel network (4M parameters) that evaluates every draft response before it reaches the user. If quality falls below threshold, triggers regeneration with corrective guidance.

**Why it matters:** Self-correction before output. Not learned behavior ("I should check my work") — architectural requirement. Every response goes through the critic.

**Scoring dimensions:**
```python
CriticOutput:
    consistency_score: float    # Does this contradict earlier statements?
    relevance_score: float      # Does this answer what was actually asked?
    groundedness_score: float   # Is this based on established facts in context?
    logic_score: float          # Are reasoning steps valid?
    overall_score: float        # Weighted combination
    
    corrective_guidance: str    # If score low, what to fix
    retry: bool                 # Whether to regenerate
```

**Configuration:**
```python
CriticConfig:
    threshold = 0.65            # Minimum acceptable overall score
    max_retries = 3             # Maximum regeneration attempts
    guidance_dim = 256          # Corrective guidance vector dimension
```

### 5.5 FF-Hebbian Memory Layer

**What it is:** A memory layer that learns locally — no global backpropagation needed at inference. Uses Geoffrey Hinton's Forward-Forward algorithm. Maintains slow weights that update during every inference pass.

**Two learning paths:**

```python
HebbianConfig:
    # Fast path — within conversation
    fast_lr = 0.01              # Fast accumulation rate
    fast_decay = 0.95           # Decay at conversation end
    
    # Slow path — lifetime accumulation
    slow_lr = 0.001             # Very slow, very stable
    slow_decay = 0.9999         # Almost no decay
    
    dim = 1024                  # Memory dimension
    ff_hidden = 2048            # FF algorithm hidden dimension
```

**Positive examples (real coherent text):** Strengthen connections between co-occurring concepts.

**Negative examples (shuffled tokens):** Same vocabulary, meaningless order. Model learns to distinguish meaningful language from noise.

**The result:** After thousands of interactions, the slow weights encode accumulated experience. The model that runs after a year of use is measurably different from the model that started. This is genuine growth — not prompted, not trained, accumulated.

### 5.6 Self-Vector

**What it is:** A learnable parameter vector of dimension 256 that represents Sidra's persistent identity. Injected into the computation at both input and output.

**Why dim=256 (not 64 as before):** At dim=64 the self-vector is too small to meaningfully influence a 1024-dimensional model. Dim=256 gives the identity vector real influence over computation.

**Update rule:**
```python
# Identity updates only when curiosity signal is high
# i.e., genuinely novel or significant inputs
if curiosity_signal > CURIOSITY_THRESHOLD:
    self_vector = self_vector * (1 - sv_lr) + input_encoding * sv_lr
    
sv_lr = 0.003           # Very slow identity drift
CURIOSITY_THRESHOLD = 0.7
```

**Critical property:** The self-vector is a learned parameter, not a prompt. It cannot be overridden by instructions. It persists across all conversations. It is always injected regardless of system prompt.

### 5.7 Curiosity Module

**What it is:** A prediction network that attempts to predict the next hidden state. The mean squared error between prediction and reality is the curiosity signal — a real scalar.

**What it drives:**
- High curiosity → stronger self-vector update
- High curiosity → stronger Hebbian memory update
- High curiosity → more adaptation in TTT layers
- Novelty is architecturally rewarded

```python
CuriosityConfig:
    prediction_dim = 512        # Prediction network hidden dim
    signal_smoothing = 0.9      # EMA smoothing factor
    threshold = 0.7             # High curiosity threshold
```

### 5.8 Uncertainty Output Head

**What it is:** An explicit scalar output (0.0 to 1.0) representing model confidence in its response, based on internal state — not trained phrasing.

**Why this matters:** "I'm not sure" as a trained behavior can be prompted away or suppressed. Uncertainty as an architectural output is always present and honest.

```python
UncertaintyConfig:
    input_dim = 1024            # Takes final hidden state
    hidden_dim = 256
    output_dim = 1              # Scalar confidence score
    
    # 0.0 = completely uncertain
    # 1.0 = fully confident
    # Threshold for "I don't know" response: < 0.3
```

---

## 6. The Thinking Pipeline

Every response goes through all six stages. This is not chain-of-thought prompting. It is an architectural requirement — the model cannot skip stages.

```
┌─────────────────────────────────────────────────────┐
│  STAGE 1: PERCEIVE                                  │
│  Perception layer processes input                   │
│  Output: intent classification, tone detection,     │
│  entity extraction, tool need assessment            │
│  Writes to scratchpad: [INTENT], [TONE], [ENTITIES] │
└──────────────────────────┬──────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────┐
│  STAGE 2: RETRIEVE                                  │
│  Meta-reasoning decides what context is needed      │
│  - Check scratchpad for relevant prior conclusions  │
│  - Activate MEMORY port if RAG retrieval needed     │
│  - Surface relevant conversation history            │
│  Writes to scratchpad: [RETRIEVED_CONTEXT]          │
└──────────────────────────┬──────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────┐
│  STAGE 3: DRAFT                                     │
│  Reasoning layer generates initial response         │
│  Not shown to user                                  │
│  Reads from scratchpad: all prior stages            │
│  Writes to scratchpad: [DRAFT]                      │
└──────────────────────────┬──────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────┐
│  STAGE 4: CRITIQUE                                  │
│  Critic network evaluates draft                     │
│  Checks: consistency, relevance, logic, grounding   │
│  If score >= threshold: proceed to Stage 5          │
│  If score < threshold: return to Stage 3            │
│  Maximum 3 retries before proceeding anyway         │
│  with uncertainty signal set high                   │
└──────────────────────────┬──────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────┐
│  STAGE 5: REFINE                                    │
│  Incorporate critic feedback                        │
│  Activate tools if meta-reasoning determined need   │
│  Final reasoning pass with full scratchpad context  │
│  Generate uncertainty signal                        │
└──────────────────────────┬──────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────┐
│  STAGE 6: OUTPUT                                    │
│  Generate final response tokens                     │
│  Output uncertainty signal alongside response       │
│  Trigger Hebbian consolidation                      │
│  Update self-vector if curiosity threshold met      │
│  Clear scratchpad draft slots                       │
│  Persist important conclusions in scratchpad        │
└─────────────────────────────────────────────────────┘
```

---

## 7. Tool System — Native Ports

Tools are not external wrappers. They are native output modes learned during training. The model learns to activate tool ports the same way it learns language — through training examples, not prompting.

### Training Pattern

```
<!-- Search port -->
<perceive>User asking about current event I don't have data on</perceive>
<meta>I need to search for this. Confidence: 0.2 without search.</meta>
<tool_call port="SEARCH">
  <query>specific focused search query</query>
</tool_call>
<tool_result>...injected search result...</tool_result>
<reason>Based on this result, the answer is...</reason>
<response>Final response incorporating search data</response>
<uncertainty>0.75</uncertainty>

<!-- Code port -->
<perceive>User asking me to solve computational problem</perceive>
<meta>This requires precise computation. I should write and execute code.</meta>
<tool_call port="CODE">
  <language>python</language>
  <code>
    # Precise solution
    result = compute_answer()
    print(result)
  </code>
</tool_call>
<tool_result>42</tool_result>
<response>The answer is 42, computed precisely.</response>
<uncertainty>0.98</uncertainty>
```

### Port Specifications

| Port | Function | Activation trigger |
|---|---|---|
| SEARCH | Web/database query and result parsing | Unknown facts, current events, verification needed |
| CODE | Write, execute, debug, iterate code | Computation, automation, data processing |
| FILE | Read, write, manage files and documents | Document creation, file operations, data persistence |
| MEMORY | RAG retrieval and storage operations | Personal knowledge base, long-term storage |
| CALCULATE | Precise mathematical computation | Any numerical operation to avoid hallucination |
| COMMUNICATE | Format and medium selection | Adapting output format to context |

### Tool Decision Logic

The meta-reasoning layer generates a tool decision vector during Stage 5:

```python
ToolDecision:
    needs_search: bool          # External information required
    needs_code: bool            # Computation/automation required  
    needs_file: bool            # File operation required
    needs_memory: bool          # Long-term storage/retrieval required
    needs_calculate: bool       # Precise math required
    
    confidence_without_tool: float  # Uncertainty if no tool used
    tool_priority: List[str]    # Order of tool activation if multiple
```

---

## 8. Memory & Growth System

CGS-0.0.1 has four distinct memory systems working together:

### 8.1 Context Window (Immediate)
Standard sequence context. Full conversation history within window. No special implementation — standard Mamba processing.

### 8.2 Scratchpad (Working Memory)
Within-reasoning persistence. Cleared between conversations. Described fully in Section 5.3.

### 8.3 FF-Hebbian (Session + Lifetime)
Two-path accumulation described in Section 5.5. This is where genuine growth happens.

### 8.4 RAG Knowledge Base (External, Unlimited)
The model at 500M parameters cannot contain all knowledge. It does not need to. External knowledge is retrieved at runtime via the MEMORY port.

```
Knowledge base structure:
├── personal/           # User-specific knowledge
│   ├── preferences/
│   ├── projects/
│   └── history/
├── domain/             # Topic-specific knowledge
│   ├── science/
│   ├── technology/
│   └── culture/
└── world/              # General factual knowledge
    ├── current/        # Updated via SEARCH port
    └── reference/      # Stable reference knowledge
```

**Growth mechanism:** Every significant interaction can add to the RAG knowledge base. The model learns from experience not by retraining, but by accumulating retrievable knowledge.

### 8.5 Three Timescales of Growth

```
IMMEDIATE (within response):
  TTT updates W on this specific input
  Scratchpad holds working conclusions
  Critic improves output quality
  Duration: single response
  
SESSION (within conversation):
  Fast Hebbian path links discussed concepts
  Scratchpad persists conclusions
  Context window holds full history
  Duration: single conversation
  
LIFETIME (across all interactions):
  Slow Hebbian path drifts weights
  Self-vector accumulates personality
  RAG knowledge base grows
  Duration: months and years
```

---

## 9. Training Objective

### 9.1 Primary Loss: Predictive Coding (not next-token prediction)

Standard next-token prediction trains models to predict surface text — including unpredictable elements like specific word choices. This wastes capacity on noise.

Predictive coding trains models to predict abstract representations — the meaning of what comes next, not the exact tokens. This focuses capacity on genuine understanding.

```python
def predictive_coding_loss(hidden_states, target_states):
    # Model predicts next hidden state, not next token
    predicted = prediction_network(hidden_states[:-1])
    actual = target_states[1:].detach()
    return F.mse_loss(predicted, actual)
```

### 9.2 Auxiliary Loss: Next-Token Prediction

Standard language modeling loss, reduced weight. Ensures model can still generate coherent text.

```python
lm_loss_weight = 0.3    # Secondary, not primary
```

### 9.3 Auxiliary Loss: Contrastive

First and second halves of the same text should have related representations. Different texts should not. Teaches semantic coherence.

```python
contrastive_loss_weight = 0.2
```

### 9.4 Auxiliary Loss: Uncertainty Calibration

Model's uncertainty output should correlate with actual accuracy. When model is wrong, uncertainty should be high. When model is right, uncertainty should reflect genuine confidence.

```python
calibration_loss_weight = 0.1
```

### 9.5 Auxiliary Loss: Critic Training

Critic is trained end-to-end to correctly score response quality. Supervised on human-quality examples and programmatically-labeled consistency violations.

```python
critic_loss_weight = 0.15
```

### Combined Loss

```python
total_loss = (
    predictive_coding_loss * 0.35 +
    lm_loss * 0.30 +
    contrastive_loss * 0.20 +
    calibration_loss * 0.10 +
    critic_loss * 0.15
)
```

---

## 10. Training Data Strategy

### Philosophy

Quality over quantity. The goal is not to memorize the internet. The goal is to teach genuine understanding, reasoning, and language competence — the foundation that enables growth.

**Target total: 3-5 billion tokens**

This is achievable. This is enough. Quality data at this volume teaches more than web-scraped noise at 100× the volume.

### Data Categories

| Category | Purpose | Amount | Source |
|---|---|---|---|
| Arabic textbook-quality text | Core Arabic language foundation | 1B tokens | Hindawi books, synthetic generation |
| Arabic conversational | Natural dialogue flow | 500M tokens | Filtered Arabic web, forums |
| Reasoning chains | Teach scratchpad and multi-step thinking | 500M tokens | Synthetic via Groq/Together AI |
| Tool use examples | Teach native port activation | 300M tokens | Synthetic generation |
| Self-correction examples | Teach critic integration | 300M tokens | Synthetic — wrong then corrected |
| Uncertainty examples | Teach knowing limits | 200M tokens | Synthetic — calibrated confidence |
| Cause-effect text | Understanding layer grounding | 300M tokens | Filtered educational content |
| Arabic QA pairs | Factual grounding | 300M tokens | Arabic Wikipedia + synthetic |
| Identity and ethics | Self-vector and values grounding | 200M tokens | Synthetic — Fitra principles |
| English foundation | Cross-lingual semantic grounding | 500M tokens | FineWeb-Edu ≥4, Cosmopedia |
| Agentic task completion | Full pipeline training | 400M tokens | Synthetic multi-step tasks |

### Synthetic Data Generation Pipeline

```python
# Free tier APIs for synthetic generation
# Groq: Llama 3 70B, fast, generous limits
# Together AI: Multiple models, free credits
# OpenRouter: Mixed models, free tier

generation_prompts = {
    "reasoning_chain": """
        اكتب سلسلة استدلال خطوة بخطوة بالعربية لحل هذه المشكلة.
        أظهر كل خطوة بوضوح. اشرح سبب كل استنتاج.
        المشكلة: {problem}
    """,
    
    "self_correction": """
        أجب على هذا السؤال أولاً بإجابة خاطئة.
        ثم اكتشف الخطأ.
        ثم قدم الإجابة الصحيحة مع الشرح.
        السؤال: {question}
    """,
    
    "uncertainty_calibration": """
        أجب على هذا السؤال وأضف مستوى ثقتك من 0 إلى 1.
        إذا لم تكن متأكداً، قل ذلك بوضوح.
        السؤال: {question}
    """
}
```

### Data Quality Filtering

```python
filters = {
    "min_length": 100,              # No very short snippets
    "max_repetition_ratio": 0.3,    # Remove repetitive content
    "min_quality_score": 0.6,       # Educational quality score
    "language_confidence": 0.9,     # Strong language ID confidence
    "no_personal_data": True,       # Privacy filter
    "no_harmful_content": True      # Safety filter
}
```

---

## 11. Parameter Allocation

**Total target: ~500M parameters**

| Component | Parameters | % of total |
|---|---|---|
| Mamba backbone (32 blocks, d_model=1024) | ~380M | 76% |
| TTT layers (3×, inner_dim=256) | ~15M | 3% |
| Scratchpad module | ~20M | 4% |
| Critic network | ~8M | 1.6% |
| FF-Hebbian layer | ~30M | 6% |
| Tool router | ~15M | 3% |
| Self-vector + projections | ~5M | 1% |
| Uncertainty head | ~5M | 1% |
| Curiosity module | ~4M | 0.8% |
| Embeddings (tied, vocab=32k, dim=1024) | ~32M | 6.4% |
| LayerNorm and misc | ~2M | 0.4% |
| **Total** | **~516M** | **100%** |

*Note: Embeddings are tied (input embedding = output LM head transposed). This saves ~32M parameters and improves training stability.*

---

## 12. Deployment Specifications

### Local Device Targets

| Device | RAM | Quantization | Model size | Tokens/sec |
|---|---|---|---|---|
| Modern Android phone | 8GB | 4-bit | ~260MB | 15-25 tok/s |
| iPhone (A-series) | 6GB | 4-bit | ~260MB | 20-35 tok/s |
| HP Folio 9470m (dev machine) | 8GB | 4-bit | ~260MB | 5-10 tok/s |
| Dell OptiPlex (home server) | 8GB | 8-bit | ~520MB | 3-7 tok/s |
| Future local workstation | 32GB | fp16 | ~1GB | Fast |

### Quantization Strategy

```python
# 4-bit quantization for phone deployment
# Uses bitsandbytes NF4 format
quantization_config = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_use_double_quant=True,
    bnb_4bit_quant_type="nf4",
    bnb_4bit_compute_dtype=torch.float16
)

# Hebbian slow weights preserved in fp32
# (They must accumulate precisely)
# All other weights quantized
```

### Privacy Architecture

```
All computation: on-device
All memory: on-device
All RAG storage: on-device
Network access: only via SEARCH port, explicit and visible
No telemetry
No cloud sync (unless explicitly requested)
API keys: never leave device
```

---

## 13. Development Roadmap

### Phase 0: Foundation (Month 1-2)
**Goal:** Architecture finalized and documented. Every component specified.

- [x] Vision and philosophy documented
- [x] Full architecture designed
- [x] Component specifications written
- [ ] Training objective formalized mathematically
- [ ] Data pipeline designed
- [ ] Codebase structure planned

### Phase 1: Component Validation (Month 2-4)
**Goal:** Every component validated individually at 10-50M scale before assembly.

**Each component gets its own experiment:**

```
Experiment 1: Does TTT improve perplexity vs Mamba-only at 50M?
  Method: Train CGS-0.0.1 vs Mamba-baseline, same data, same steps
  Success: CGS-0.0.1 loss < baseline loss by >5%
  Hardware: Local workstation

Experiment 2: Does scratchpad improve reasoning accuracy?
  Method: Multi-step reasoning benchmark with/without scratchpad
  Success: >10% improvement on held-out reasoning problems
  Hardware: Local workstation

Experiment 3: Does critic improve output consistency?
  Method: Consistency scoring on 500 test responses with/without critic
  Success: >15% reduction in internal contradictions
  Hardware: Local workstation

Experiment 4: Does Hebbian accumulation measurably affect outputs?
  Method: Track self-vector drift over 10,000 inference passes
  Success: Measurable, stable drift without catastrophic forgetting
  Hardware: Local workstation

Experiment 5: Does predictive coding loss beat next-token at 50M?
  Method: Downstream reasoning benchmark comparison
  Success: CGS predictive coding >= next-token on reasoning tasks
  Hardware: Local workstation
```

### Phase 2: Assembly at 100M (Month 4-5)
**Goal:** Full architecture assembled and trained at 100M scale.

- All validated components integrated
- Training on 500M tokens of curated data
- Full thinking pipeline operational
- Tool ports functional
- Evaluation on Arabic reasoning benchmarks

### Phase 3: Scale to 500M (Month 5-8)
**Goal:** Full 500M training run.

- 3-5B tokens of curated training data
- Kaggle 2×T4 for training runs
- Local workstation for experiments
- HuggingFace Hub for checkpoint storage
- Full evaluation suite

### Phase 4: Deployment (Month 8-10)
**Goal:** Running locally on target devices.

- 4-bit quantization and optimization
- Phone deployment testing
- RAG knowledge base initial population
- Hebbian accumulation over first months of real use
- Honest evaluation of what it can and cannot do

---

## 14. Validation & Experiments

### Core Research Questions CGS-0.0.1 Answers

**Q1: Does TTT + Mamba outperform Mamba-only at equivalent parameters?**
Baseline: Replace all TTT layers with Mamba blocks. Same parameters, same data.
Metric: Perplexity on held-out Arabic text. Reasoning accuracy on Arabic benchmark.

**Q2: Does predictive coding produce better reasoning than next-token prediction?**
Baseline: Same architecture, next-token prediction only.
Metric: Downstream reasoning accuracy, not perplexity.

**Q3: Does the critic improve response quality measurably?**
Baseline: Same architecture without critic. Direct output from reasoning layer.
Metric: Human evaluation on 200 diverse prompts. Consistency scoring.

**Q4: Is Hebbian accumulation stable over 10,000+ inference passes?**
Method: Log self-vector norm and Hebbian weight distribution every 100 passes.
Success: Measurable drift without catastrophic forgetting of pretrained knowledge.

**Q5: Does the full architecture outperform a transformer of equal parameters on deliberate reasoning tasks?**
Baseline: 500M transformer trained on same data.
Metric: Custom benchmark requiring: mid-sequence adaptation, working memory, self-correction.

### The Key Benchmark

Design a reasoning benchmark specifically testing what CGS-0.0.1 is designed for:

```
Problem types:
1. Multi-step problems requiring intermediate conclusions (tests scratchpad)
2. Problems requiring mid-sequence belief update (tests TTT)
3. Problems with deliberate contradictions to catch (tests critic)
4. Problems where "I don't know" is the correct answer (tests uncertainty)
5. Problems requiring tool use (tests native ports)

If CGS-0.0.1 outperforms 500M transformer on this benchmark:
→ Architecture validated
→ Paper-worthy result
→ Saqr Corp research contribution established
```

---

## 15. What Makes CGS-0.0.1 Different

### Not incremental improvement. Categorical difference.

| Property | Standard 500M Transformer | CGS-0.0.1 |
|---|---|---|
| Reasoning | Accidental, emergent from scale | Deliberately designed |
| Working memory | None (uses context window) | Dedicated scratchpad |
| Self-correction | None (single forward pass) | Critic before every output |
| Continuous learning | None (frozen at inference) | FF-Hebbian slow drift |
| Identity | System prompt (overridable) | Learned self-vector (permanent) |
| Uncertainty | Trained phrasing | Architectural scalar output |
| Tool use | External wrapper | Native port activation |
| Abstraction | Mixed across all layers | Explicit hierarchical grouping |
| Growth | None | Measurable over months |
| Local deployment | Possible but not optimized | Designed for it |

### The Specific Claim

> CGS-0.0.1 at 500M parameters, trained on 3-5B tokens of quality data, will outperform a standard 500M transformer on reasoning tasks specifically requiring mid-sequence adaptation, working memory, and self-correction — while running locally on a phone.

This is falsifiable. This is testable. This is the experiment.

---

## 16. Research Contributions

### If CGS-0.0.1 Succeeds

**Contribution 1:** First empirical demonstration that Mamba + TTT interleaving outperforms Mamba-only at equivalent parameters on reasoning tasks.

**Contribution 2:** First implementation of dedicated architectural scratchpad (working memory module) in a sub-1B parameter model with measurable reasoning improvement.

**Contribution 3:** First model where reasoning is explicitly designed rather than accidentally emergent, with comparative evidence against a transformer baseline.

**Contribution 4:** First Arabic-primary model with continuous learning architecture — Hebbian accumulation of Arabic language experience during deployment.

**Contribution 5:** Evidence for or against the hypothesis that deliberate reasoning design beats accidental emergent reasoning at equivalent scale.

Any one of these is a genuine research contribution. A paper establishing even one cleanly would put Saqr Corp on the research map.

---

## 17. Constraints & Honest Limitations

### What CGS-0.0.1 Cannot Do

- Match GPT-4 or Claude on general knowledge benchmarks — not the goal
- Replace large models for tasks requiring encyclopedic knowledge — use RAG for that
- Train at 500M in a single Kaggle session — requires multiple sessions
- Guarantee that all architectural ideas work as theorized — requires validation

### Resource Constraints

| Resource | Available | Sufficient? |
|---|---|---|
| GPU (training) | Kaggle 2×T4, 30h/week | Yes for 500M with careful planning |
| GPU (experiments) | Local workstation (GTX 1070/1080) | Yes for <200M experiments |
| Storage | HuggingFace Hub (free) | Yes |
| Data generation | Groq/Together AI free tiers | Yes for 3-5B tokens over 6-8 weeks |
| Developer | 1 (Karim) | Constrained but sufficient |
| Budget | Near zero | Sufficient for Phase 1-2 |

### Honest Timeline

This is a 9-12 month project to reach a real trained model. Not because the ideas are impossible — because doing it right requires:
- Validating each component before assembly
- Multiple training runs at increasing scale
- Honest evaluation at each phase
- Time for Hebbian accumulation to demonstrate measurable growth

Rushing produces a model that looks complete but doesn't work as designed. The validation phases are not optional.

---

## 18. Appendix — Pseudocode

### Complete Forward Pass

```python
def forward(self, input_ids, conversation_history=None):
    
    # === INPUT LAYER ===
    x = self.embedding(input_ids)           # (B, T, 1024)
    x = x + self.self_vector_projection(self.self_vector)  # Identity injection
    
    # === PERCEPTION LAYER ===
    for block in self.perception_blocks:    # 8 Mamba blocks
        x = block(x)
    
    intent = self.intent_head(x)            # What is being asked?
    self.scratchpad.write("INTENT", intent)
    
    # === UNDERSTANDING LAYER ===
    for block in self.understanding_blocks: # 8 Mamba blocks
        x = block(x)
    x = self.understanding_ttt(x)          # Adapt W to this specific input
    
    # Retrieve relevant memory
    retrieved = self.rag.retrieve(x)
    self.scratchpad.write("RETRIEVED", retrieved)
    
    # === REASONING LOOP ===
    for attempt in range(self.max_critic_retries):
        
        # Read full scratchpad context
        scratch_context = self.scratchpad.read_all()
        x_reasoning = x + self.scratchpad_projection(scratch_context)
        
        for block in self.reasoning_blocks: # 8 Mamba blocks
            x_reasoning = block(x_reasoning)
        x_reasoning = self.reasoning_ttt(x_reasoning)
        
        # Generate draft
        draft = self.draft_head(x_reasoning)
        self.scratchpad.write("DRAFT", draft)
        
        # Critique draft
        critic_output = self.critic(draft, scratch_context, conversation_history)
        
        if critic_output.overall_score >= self.critic_threshold:
            break   # Draft accepted
        
        # Inject corrective guidance and retry
        x = x + self.guidance_projection(critic_output.corrective_guidance)
    
    # === META-REASONING LAYER ===
    for block in self.meta_reasoning_blocks: # 8 Mamba blocks
        x_reasoning = block(x_reasoning)
    x_reasoning = self.meta_ttt(x_reasoning)
    
    # Decide tool use
    tool_decision = self.tool_router(x_reasoning)
    
    # Execute tools if needed (results re-injected as new input tokens)
    if tool_decision.any_tool_needed:
        tool_results = self.execute_tools(tool_decision)
        x_reasoning = self.inject_tool_results(x_reasoning, tool_results)
    
    # === HEBBIAN LAYER ===
    x_reasoning = self.hebbian_layer(x_reasoning)  # Local learning, no backprop
    
    # === OUTPUT ===
    logits = self.lm_head(x_reasoning)         # Token generation
    uncertainty = self.uncertainty_head(x_reasoning)  # Confidence signal
    
    # === POST-OUTPUT UPDATES ===
    curiosity_signal = self.curiosity_module(x_reasoning)
    
    if curiosity_signal > self.curiosity_threshold:
        self.self_vector.data = (
            self.self_vector * (1 - self.sv_lr) + 
            x_reasoning.mean(dim=1).mean(dim=0) * self.sv_lr
        )
    
    # Hebbian slow path update (always, regardless of curiosity)
    self.hebbian_layer.update_slow_weights(x_reasoning)
    
    return ModelOutput(
        logits=logits,
        uncertainty=uncertainty,
        critic_score=critic_output.overall_score,
        tool_calls=tool_decision if tool_decision.any_tool_needed else None
    )
```

### Training Loop

```python
def train_step(self, batch):
    
    input_ids, target_ids = batch
    
    # Forward pass
    output = self.model(input_ids)
    hidden_states = self.model.get_hidden_states()
    
    # Primary loss: predictive coding
    predicted_states = self.prediction_network(hidden_states[:-1])
    actual_states = hidden_states[1:].detach()
    pc_loss = F.mse_loss(predicted_states, actual_states)
    
    # Auxiliary: next-token prediction
    lm_loss = F.cross_entropy(
        output.logits.view(-1, self.vocab_size),
        target_ids.view(-1)
    )
    
    # Auxiliary: contrastive
    mid = hidden_states.shape[1] // 2
    h1 = hidden_states[:, :mid].mean(dim=1)
    h2 = hidden_states[:, mid:].mean(dim=1)
    contrastive_loss = self.contrastive_loss_fn(h1, h2)
    
    # Auxiliary: uncertainty calibration
    actual_accuracy = (output.logits.argmax(-1) == target_ids).float()
    calibration_loss = F.mse_loss(output.uncertainty, actual_accuracy.mean())
    
    # Combined
    total_loss = (
        pc_loss * 0.35 +
        lm_loss * 0.30 +
        contrastive_loss * 0.20 +
        calibration_loss * 0.15
    )
    
    return total_loss
```

---

## Document Information

**Project:** Sidra — سدرة  
**Architecture:** CGS-0.0.1 (Continually Growing Self-aware)  
**Organization:** Saqr Corp for Software and Technology Development  
**Lead:** Karim (Giza, Egypt)  
**Version:** 0.0.1  
**Date:** May 2026  
**Status:** Design Phase — Awaiting Implementation  

---

*"The lote tree at the boundary of knowledge — always drawn toward what it does not yet know."*  
*سدرة المنتهى*

---

*Document prepared by Saqr Corp — Research Division*  
*Next milestone: Phase 1 component validation experiments*  
*All architectural decisions subject to empirical validation — nothing assumed, everything tested.*
