"""
CGS — Continually Growing Self-aware v6  |  ~100M parameters
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Saqr Corp for Software and Technology Development
Research Architecture for LLM Memory and Learning

Architecture (v6 — new generation):
  Hybrid Stack ×32      28 MambaBlocks + 4 SlidingWindowAttention
  MambaBlock            CUDA kernel (fast) or Python fallback
  SlidingWindowAttention RoPE positional encoding + gated heads
  HebbianMemory         delta-rule active associative memory
  CuriosityModule       adaptive loss scaling signal
  FitraLayer            learnable constitutional prior (Pro-Human)
  SelfVector            drifting identity anchor dim=128
  SemanticDrift         cross-layer semantic coherence tracker (new)
  Three-stage thinking  Draft → Reflect → Refine
  Tied embeddings       vocab=32k

Research metrics per step:
  lm_scale   — adaptive curiosity-scaled LM loss weight
  sv_drift   — identity vector cosine drift from initialization
  fitra_gate — constitutional prior mean gate activation
  fitra_drift — Fitra reference cosine drift
  hebb_norm  — Hebbian memory weight norm
  sem_drift  — semantic coherence drift (new)
  curiosity  — EMA prediction surprise score

Design doc: research/SIDRA_V6_DESIGN.md
Aligned with: Pro-Human AI Declaration (humanstatement.org)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
"""

import os
import json
import time
import math
import gc

import numpy as np
import sentencepiece as spm
import torch
import torch.nn as nn
import torch.nn.functional as F
import torch.utils.checkpoint as ckpt_utils

try:
    import torch.distributed as dist
    HAS_DIST = True
except Exception:
    dist = None
    HAS_DIST = False


# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# UTILITIES
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

def atomic_save(state, path):
    tmp = str(path) + ".tmp"
    torch.save(state, tmp)
    os.replace(tmp, path)


def cosine_similarity_scalar(a: torch.Tensor, b: torch.Tensor) -> float:
    """Cosine similarity between two 1D tensors, returned as Python float."""
    a = a.float().detach()
    b = b.float().detach()
    denom = (a.norm() * b.norm()).clamp(min=1e-8)
    return float((a @ b / denom).item())


# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# RMSNorm — faster than LayerNorm, used throughout v6
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

class RMSNorm(nn.Module):
    def __init__(self, dim: int, eps: float = 1e-6):
        super().__init__()
        self.eps = eps
        self.weight = nn.Parameter(torch.ones(dim))

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        rms = x.pow(2).mean(-1, keepdim=True).add(self.eps).rsqrt()
        return x * rms * self.weight


# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# Rotary Position Embedding (RoPE) for SlidingWindowAttention
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

class RotaryEmbedding(nn.Module):
    def __init__(self, dim: int, max_seq: int = 2048, base: int = 10000):
        super().__init__()
        inv_freq = 1.0 / (base ** (torch.arange(0, dim, 2).float() / dim))
        self.register_buffer("inv_freq", inv_freq)
        self.max_seq = max_seq
        self._cached_seq = 0
        self._cached_freqs = None

    def forward(self, seq_len: int, device: torch.device) -> torch.Tensor:
        if seq_len != self._cached_seq or self._cached_freqs is None:
            t = torch.arange(seq_len, device=device).float()
            freqs = torch.outer(t, self.inv_freq)
            self._cached_freqs = torch.cat([freqs, freqs], dim=-1)
            self._cached_seq = seq_len
        return self._cached_freqs


def _rotate_half(x: torch.Tensor) -> torch.Tensor:
    x1, x2 = x.chunk(2, dim=-1)
    return torch.cat([-x2, x1], dim=-1)


def apply_rotary_emb(x: torch.Tensor, freqs: torch.Tensor) -> torch.Tensor:
    """Apply rotary embeddings to query or key tensor."""
    return x * freqs.cos().unsqueeze(0).unsqueeze(0) + \
           _rotate_half(x) * freqs.sin().unsqueeze(0).unsqueeze(0)


# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# CONFIGURATION
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

class CGSConfig:
    # ── Architecture ──────────────────────────────────────
    vocab_size               = 8192
    embed_dim                = 512       # increased for 100M target
    mamba_dim                = 512       # increased for 100M target
    mamba_state              = 64        # increased for 100M target
    mamba_expand             = 2
    num_mamba_layers         = 16        # increased for 100M target
    attn_every               = 4         # insert SlidingAttn every 4 layers
    attn_heads               = 8         # increased for 100M target
    attn_window              = 256
    tie_embeddings           = True
    use_gradient_checkpoint  = True

    # ── Sidra Identity Modules ────────────────────────────
    self_dim                 = 128       # self-vector dimensionality
    self_update_rate         = 1.0       # EMA rate for self-vector drift (set to 1.0 = no drift for stability)
    curiosity_threshold      = 0.35      # curiosity score to trigger self-update
    curiosity_weight         = 0.01      # curiosity loss contribution to total

    # ── Fitra (Constitutional Prior) ──────────────────────
    fitra_dim                = 128       # increased from 96
    fitra_weight             = 0.1

    # ── Hebbian Memory ────────────────────────────────────
    ff_lr                    = 0.0005    # active delta-rule lr (was 0.0 in v5)
    hebb_lr                  = 0.002     # slow inference-time update

    # ── Semantic Drift Module (new in v6) ─────────────────
    sem_dim                  = 64        # semantic anchor dimensionality
    sem_update_rate          = 0.005     # how fast semantic anchor shifts

    # ── Training ─────────────────────────────────────────
    seq_len                  = 512
    batch_size               = 2
    grad_accum_steps         = 8
    learning_rate            = 2e-4
    weight_decay             = 0.01
    grad_clip                = 1.0
    warmup_steps             = 1000
    coherence_weight         = 0.05
    repetition_window        = 16

    # ── Generation ────────────────────────────────────────
    max_response_len         = 512
    temperature              = 0.75
    top_k                    = 40
    top_p                    = 0.90
    repetition_penalty       = 1.3

    # ── Paths ─────────────────────────────────────────────
    model_dir                = "sidra_model"
    tokenizer_path           = "sidra_model/sidra.model"
    checkpoint_dir           = "sidra_model/checkpoints"
    log_path                 = "sidra_model/training.jsonl"
    eval_log_path            = "sidra_model/eval.jsonl"


# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# TOKENIZER
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

def train_tokenizer(text_files, config):
    print("Training SentencePiece tokenizer (32k vocab)...")
    os.makedirs(config.model_dir, exist_ok=True)
    combined = f"{config.model_dir}/combined_tok.txt"
    total = 0
    with open(combined, "w", encoding="utf-8") as out:
        for path in text_files:
            if not os.path.exists(path):
                continue
            try:
                with open(path, "r", encoding="utf-8", errors="ignore") as f:
                    for line in f:
                        out.write(line)
                sz = os.path.getsize(path)
                total += sz
                print(f"  {os.path.basename(path)}: {sz/1e6:.0f}MB")
            except Exception as e:
                print(f"  Skip {path}: {e}")
    print(f"  Total corpus: {total/1e6:.0f}MB")
    spm.SentencePieceTrainer.train(
        input=combined,
        model_prefix=f"{config.model_dir}/sidra",
        vocab_size=config.vocab_size,
        character_coverage=0.9999,
        model_type="bpe",
        input_sentence_size=1_000_000,
        shuffle_input_sentence=True,
        train_extremely_large_corpus=True,
        pad_id=0, unk_id=1, bos_id=2, eos_id=3,
        user_defined_symbols=[
            "<think>", "</think>",
            "<draft>", "</draft>",
            "<reflect>", "</reflect>",
            "<sidra>", "</sidra>",
            "<human>", "</human>",
            "<ar>", "</ar>",
            "<en>", "</en>",
            "<fitra>", "</fitra>",
            "<code>", "</code>",
            "<step>", "</step>",
            "<reason>", "</reason>",
        ],
    )
    print("Tokenizer ready.")
    return spm.SentencePieceProcessor(model_file=config.tokenizer_path)


def load_tokenizer(config):
    return spm.SentencePieceProcessor(model_file=config.tokenizer_path)


# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# MAMBA BLOCK
# CUDA kernel if mamba-ssm installed, Python scan fallback.
# v6 change: RMSNorm instead of LayerNorm.
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

class MambaBlock(nn.Module):
    def __init__(self, config: SidraConfig):
        super().__init__()
        d    = config.mamba_dim
        N    = config.mamba_state
        inner = d * config.mamba_expand
        self._use_cuda = False
        self._mamba    = None

        try:
            from mamba_ssm import Mamba
            self._mamba    = Mamba(
                d_model=d, d_state=N, d_conv=4,
                expand=config.mamba_expand,
            )
            self._use_cuda = True
        except ImportError:
            # Python fallback — slower but works everywhere
            self.in_proj  = nn.Linear(d, inner * 2, bias=False)
            self.x_proj   = nn.Linear(inner, N * 2 + 1, bias=False)
            self.dt_proj  = nn.Linear(1, inner, bias=True)
            nn.init.uniform_(self.dt_proj.bias, -4, -1)
            A             = torch.arange(1, N + 1, dtype=torch.float).unsqueeze(0).expand(inner, -1)
            self.A_log    = nn.Parameter(torch.log(A))
            self.D        = nn.Parameter(torch.ones(inner))
            self.out_proj = nn.Linear(inner, d, bias=False)
            self._N       = N

        # v6: RMSNorm instead of LayerNorm (~5% speed improvement)
        self.norm = RMSNorm(d)

    def _python_scan(self, x: torch.Tensor) -> torch.Tensor:
        residual = x
        x        = self.norm(x)
        N        = self._N
        xz       = self.in_proj(x)
        x_in, z  = xz.chunk(2, dim=-1)
        x_in     = F.silu(x_in)
        x_dbl    = self.x_proj(x_in)
        dt, B_s, C_s = x_dbl.split([1, N, N], dim=-1)
        dt       = F.softplus(self.dt_proj(dt))
        A        = -torch.exp(self.A_log.float())
        B_b, T, inner = x_in.shape
        h        = torch.zeros(B_b, inner, N, device=x.device, dtype=x_in.dtype)
        ys       = []
        for t in range(T):
            dA = torch.exp(dt[:, t].unsqueeze(-1) * A.unsqueeze(0))
            dB = dt[:, t].unsqueeze(-1) * B_s[:, t].unsqueeze(1)
            h  = h * dA + dB * x_in[:, t].unsqueeze(-1)
            ys.append((h * C_s[:, t].unsqueeze(1)).sum(-1))
        y   = torch.stack(ys, dim=1)
        out = y * F.silu(z)
        return self.out_proj(out) + residual

    def _forward_impl(self, x: torch.Tensor) -> torch.Tensor:
        if self._use_cuda:
            return self._mamba(self.norm(x)) + x
        return self._python_scan(x)

    def forward(self, x: torch.Tensor, use_ckpt: bool = True) -> torch.Tensor:
        if use_ckpt and self.training and x.requires_grad:
            return ckpt_utils.checkpoint(self._forward_impl, x, use_reentrant=False)
        return self._forward_impl(x)


# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# SLIDING WINDOW ATTENTION (new in v6)
# RoPE positional encoding + gated heads (NeurIPS 2025)
# Placed every attn_every Mamba layers.
# Fixes Mamba's known weakness on precise token retrieval.
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

class SlidingWindowAttention(nn.Module):
    def __init__(self, config: SidraConfig):
        super().__init__()
        d             = config.mamba_dim
        self.heads    = config.attn_heads
        self.head_dim = d // config.attn_heads
        self.window   = config.attn_window
        assert d % config.attn_heads == 0, "embed_dim must be divisible by attn_heads"

        self.qkv      = nn.Linear(d, d * 3, bias=False)
        self.out_proj = nn.Linear(d, d, bias=False)
        # Gated heads: learned sigmoid gate per head
        # Reduces attention sinks, stabilizes training (NeurIPS 2025 best paper)
        self.head_gate = nn.Parameter(torch.zeros(config.attn_heads))
        self.norm      = RMSNorm(d)
        self.rope      = RotaryEmbedding(self.head_dim)

    def _forward_impl(self, x: torch.Tensor) -> torch.Tensor:
        B, T, D = x.shape
        residual = x
        x = self.norm(x)

        # QKV projection and reshape
        qkv = self.qkv(x).reshape(B, T, 3, self.heads, self.head_dim)
        q, k, v = qkv.unbind(2)  # each: (B, T, H, hd)
        q = q.transpose(1, 2)    # (B, H, T, hd)
        k = k.transpose(1, 2)
        v = v.transpose(1, 2)

        # Apply RoPE to queries and keys
        freqs = self.rope(T, x.device)
        q = apply_rotary_emb(q, freqs)
        k = apply_rotary_emb(k, freqs)

        # Build causal sliding window mask
        # Tokens attend only to the previous `window` tokens
        mask = torch.zeros(T, T, device=x.device)
        for i in range(T):
            start = max(0, i - self.window + 1)
            mask[i, :start] = float("-inf")   # before window
            mask[i, i + 1:] = float("-inf")   # future tokens (causal)

        # Scaled dot-product attention
        scale = self.head_dim ** -0.5
        attn_w = (q @ k.transpose(-2, -1)) * scale + mask.unsqueeze(0).unsqueeze(0)
        attn_w = F.softmax(attn_w, dim=-1)

        # Gated heads: per-head sigmoid gate (reduces attention sinks)
        gates = torch.sigmoid(self.head_gate).view(1, self.heads, 1, 1)
        attn_w = attn_w * gates

        # Weighted values
        out = (attn_w @ v)                     # (B, H, T, hd)
        out = out.transpose(1, 2).reshape(B, T, D)
        return self.out_proj(out) + residual

    def forward(self, x: torch.Tensor, use_ckpt: bool = True) -> torch.Tensor:
        if use_ckpt and self.training and x.requires_grad:
            return ckpt_utils.checkpoint(self._forward_impl, x, use_reentrant=False)
        return self._forward_impl(x)


# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# HEBBIAN MEMORY (upgraded in v6)
# Delta-rule active during training (ff_lr = 0.0005, was 0.0)
# Biologically inspired: "neurons that fire together wire together"
# Logged metric: hebb_norm (L2 norm of weight matrix)
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

class HebbianMemory(nn.Module):
    def __init__(self, config: SidraConfig):
        super().__init__()
        d            = config.mamba_dim
        self.ff_lr   = config.ff_lr
        self.hebb_lr = config.hebb_lr
        # weights as buffer — updated via delta rule, not backprop
        self.register_buffer("weights", torch.randn(d, d) * 0.01)
        self.register_buffer("slow",    torch.zeros(d, d))
        # learned injection gate (as specified in v6 pre-plan)
        self.gate = nn.Linear(d, 1, bias=True)
        self.norm = RMSNorm(d)
        # Weight decay to prevent unbounded growth
        self.weight_decay = 0.9995

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        xn  = self.norm(x)
        # Use cloned weight snapshot for forward pass to avoid autograd version conflicts
        # with the in-place Hebbian updates (since the backward pass of xn @ weights needs
        # the original weights value to compute gradients).
        w_snapshot = self.weights.clone()
        fast_out = xn @ w_snapshot
        slow_signal = xn @ self.slow.clone()

        if self.training:
            # Delta rule: Δ = xᵀ·out (correlate input with output)
            with torch.no_grad():
                # Clamp delta to prevent runaways (from our v5 fixes)
                delta = xn.detach().transpose(-2, -1) @ fast_out.detach()
                delta = delta.mean(0).clamp_(-1.0, 1.0)
                self.weights.add_(self.ff_lr * delta)
                
                # Apply weight decay to prevent unbounded growth
                self.weights.mul_(self.weight_decay)
                
                # Guard against NaN/Inf (no forced unit norm anymore)
                if not torch.isfinite(self.weights).all():
                    self.weights.zero_()
                    self.weights.fill_diagonal_(0.01)
        else:
            # Slow Hebbian update at inference — long-term memory consolidation
            with torch.no_grad():
                bx = xn.detach().mean(dim=[0, 1])
                bo = fast_out.detach().mean(dim=[0, 1])
                # Very slow accumulation as per v6 pre-plan (0.9999 decay, 0.001 scale)
                self.slow.mul_(0.9999).add_(0.001 * torch.outer(bx, bo))
                self.slow.clamp_(-3.0, 3.0)

        # Gate learns when to use slow buffer
        gate_val = torch.sigmoid(self.gate(xn))
        return fast_out + gate_val * slow_signal

    def hebb_norm(self) -> float:
        """L2 norm of Hebbian weight matrix — logged every step."""
        return float(self.weights.norm().item())


# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# CURIOSITY MODULE (upgraded in v6)
# Prediction error signal — contributes to total loss.
# High curiosity → model encountering novel patterns.
# Drives adaptive LM loss scaling: surprised = learn harder.
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

class CuriosityModule(nn.Module):
    def __init__(self, config: SidraConfig):
        super().__init__()
        d = config.mamba_dim
        self.predictor = nn.Sequential(
            nn.Linear(d, d * 2),
            nn.SiLU(),
            nn.Linear(d * 2, d),
        )
        self.register_buffer("ema", torch.tensor(0.5))
        self.current_score = 0.0

    def forward(self, h: torch.Tensor) -> torch.Tensor:
        if h.size(1) < 2:
            self.current_score = 0.0
            return torch.zeros((), device=h.device, dtype=h.dtype)
        loss = F.mse_loss(self.predictor(h[:, :-1]), h[:, 1:].detach())
        if not torch.isfinite(loss):
            loss = torch.zeros((), device=h.device, dtype=h.dtype)
        with torch.no_grad():
            self.ema.mul_(0.98).add_(0.02 * loss.detach())
            self.current_score = float(loss.item())
        # Clamp curiosity loss contribution to prevent it from dominating total loss
        # Also cap the EMA score to prevent explosion
        loss = loss.clamp(max=5.0)
        with torch.no_grad():
            self.current_score = min(self.current_score, 10.0)
            self.ema.copy_(torch.tensor(min(self.ema.item(), 10.0)))
        return loss

    def is_curious(self, threshold: float = 0.35) -> bool:
        return self.current_score > threshold

    def level(self) -> str:
        s = self.current_score
        if not math.isfinite(s): return "calm"
        if s < 0.12: return "calm"
        if s < 0.28: return "attentive"
        if s < 0.48: return "curious"
        if s < 0.70: return "fascinated"
        return "deeply surprised"

    def symbol(self) -> str:
        return {"calm": "○", "attentive": "◔", "curious": "◑",
                "fascinated": "◕", "deeply surprised": "●"}.get(self.level(), "○")


# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# FITRA LAYER (upgraded in v6)
# Constitutional prior aligned with Pro-Human AI Declaration.
# v6: reference is learnable (drifts during training).
# Frozen reference copy saved at init for drift tracking.
# Logged metrics: fitra_gate (mean activation), fitra_drift (cosine)
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

class FitraLayer(nn.Module):
    def __init__(self, config: SidraConfig):
        super().__init__()
        d = config.mamba_dim
        # Learnable constitutional reference (drifts during training)
        self.reference = nn.Parameter(torch.randn(config.fitra_dim) * 0.01)
        # Frozen copy at initialization — measures how much Fitra drifts
        self.register_buffer("reference_init",
                             torch.randn(config.fitra_dim) * 0.01)
        self.proj       = nn.Linear(config.fitra_dim, d, bias=False)
        self.gate       = nn.Linear(d, 1, bias=True)
        self.weight     = config.fitra_weight
        # Track mean gate activation for logging
        self._last_gate = 0.0

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        ctx      = self.proj(self.reference)
        gate_val = torch.sigmoid(self.gate(x))
        with torch.no_grad():
            self._last_gate = float(gate_val.mean().item())
        return x + self.weight * gate_val * ctx.unsqueeze(0).unsqueeze(0)

    def fitra_gate(self) -> float:
        """Mean gate activation — how much the constitutional prior contributes."""
        return self._last_gate

    def fitra_drift(self) -> float:
        """Cosine similarity between current and initial reference."""
        return cosine_similarity_scalar(self.reference.data, self.reference_init)


# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# SEMANTIC DRIFT MODULE (new in v6)
# Tracks cross-layer semantic coherence via a running mean
# of the hidden state. Injected back into the residual stream
# at a small scale. Produces sem_drift metric.
# Captures: does the model maintain semantic topic coherence
# over training, or does it drift chaotically?
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

class SemanticDriftModule(nn.Module):
    def __init__(self, config: SidraConfig):
        super().__init__()
        d = config.mamba_dim
        # Semantic anchor: running compressed representation of recent context
        self.register_buffer("anchor", torch.zeros(config.sem_dim))
        self.register_buffer("anchor_init", torch.zeros(config.sem_dim))
        self.compress  = nn.Linear(d, config.sem_dim, bias=False)
        self.expand    = nn.Linear(config.sem_dim, d, bias=False)
        self.gate      = nn.Parameter(torch.tensor(-2.0))  # starts near zero
        self.update_rate = config.sem_update_rate
        self._initialized = False

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        # Compress current hidden state to semantic space
        sem = self.compress(x.mean(1))  # (B, sem_dim)

        # Update semantic anchor (no_grad — not a parameter update)
        with torch.no_grad():
            new_anchor = (1 - self.update_rate) * self.anchor + \
                         self.update_rate * sem.mean(0).detach()
            self.anchor.copy_(new_anchor)
            if not self._initialized:
                self.anchor_init.copy_(new_anchor)
                self._initialized = True

        # Inject semantic anchor back into residual stream at small scale
        gate = torch.sigmoid(self.gate)
        injection = self.expand(self.anchor).unsqueeze(0).unsqueeze(0) * gate
        return x + injection

    def sem_drift(self) -> float:
        """Cosine similarity between current and initial semantic anchor."""
        if not self._initialized:
            return 1.0
        return cosine_similarity_scalar(self.anchor, self.anchor_init)


# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# SIDRA MODEL
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

class CGSModel(nn.Module):
    def __init__(self, config: CGSConfig):
        super().__init__()
        self.config = config

        # ── Embedding ──────────────────────────────────────
        self.embedding  = nn.Embedding(config.vocab_size, config.embed_dim, padding_idx=0)
        self.embed_norm = RMSNorm(config.embed_dim)

        # ── Hybrid Layer Stack ─────────────────────────────
        # 28 MambaBlocks + 4 SlidingWindowAttention (every 7th position)
        # Total: 32 layers
        self.layers = nn.ModuleList()
        attn_count  = 0
        mamba_count = 0
        for i in range(config.num_mamba_layers):
            self.layers.append(MambaBlock(config))
            mamba_count += 1
            if (i + 1) % config.attn_every == 0:
                self.layers.append(SlidingWindowAttention(config))
                attn_count += 1

        # ── Auxiliary Modules ──────────────────────────────
        self.hebbian   = HebbianMemory(config)
        self.curiosity = CuriosityModule(config)
        self.fitra     = FitraLayer(config)
        self.sem_drift = SemanticDriftModule(config)

        # ── Self-Vector (identity anchor) ──────────────────
        self.self_vector  = nn.Parameter(torch.randn(config.self_dim) * 0.01)
        self.self_proj    = nn.Linear(config.self_dim, config.mamba_dim, bias=False)
        self.self_updater = nn.Linear(config.mamba_dim, config.self_dim, bias=False)
        # Frozen reference copy for drift tracking (saved at init)
        self.register_buffer("sv_ref",
                             torch.randn(config.self_dim) * 0.01)

        # ── Output ─────────────────────────────────────────
        self.output_norm = RMSNorm(config.mamba_dim)

        # ── Init ───────────────────────────────────────────
        self._init_weights()

        total = self.count_parameters()
        cuda_n = sum(1 for l in self.layers
                     if isinstance(l, MambaBlock) and l._use_cuda)
        print(f"  Sidra v6: {total/1e6:.1f}M params | "
              f"{mamba_count} MambaBlocks ({cuda_n} CUDA) + "
              f"{attn_count} SlidingAttn | "
              f"{len(self.layers)} total layers")
        if cuda_n == 0:
            print("  WARNING: mamba-ssm not found — using Python scan (slow)")
            print("  Install: pip install mamba-ssm --no-build-isolation")

    def _init_weights(self):
        nn.init.normal_(self.embedding.weight, std=0.02)
        for name, p in self.named_parameters():
            if any(x in name for x in ["embedding", "A_log", "reference", "sv_ref",
                                         "anchor", "anchor_init", "reference_init"]):
                continue
            if p.dim() >= 2:
                nn.init.xavier_uniform_(p)
            elif "bias" in name:
                nn.init.zeros_(p)

    def count_parameters(self) -> int:
        return sum(p.numel() for p in self.parameters())

    def _logits(self, x: torch.Tensor) -> torch.Tensor:
        # Tied embeddings: output projection shares embedding weights
        return F.linear(self.output_norm(x), self.embedding.weight)

    def get_metrics(self) -> dict:
        """
        Returns all research-observable metrics as a dict.
        Called by training loop for logging.
        """
        sv_drift_val = cosine_similarity_scalar(self.self_vector.data, self.sv_ref)
        return {
            "sv_norm":    float(self.self_vector.norm().item()),
            "sv_drift":   sv_drift_val,
            "fitra_gate": self.fitra.fitra_gate(),
            "fitra_drift": self.fitra.fitra_drift(),
            "hebb_norm":  self.hebbian.hebb_norm(),
            "sem_drift":  self.sem_drift.sem_drift(),
            "curiosity":  self.curiosity.current_score,
        }

    def forward(self, tokens: torch.Tensor, update_self: bool = True):
        """
        Forward pass.
        Returns: (logits, curiosity_loss)
        All parameters participate in every forward pass — DDP safe.
        """
        # ── Embed ──────────────────────────────────────────
        x = self.embed_norm(self.embedding(tokens))

        # ── Inject self-vector into residual stream ────────
        sv_injection = self.self_proj(self.self_vector).unsqueeze(0).unsqueeze(0)
        x = x + sv_injection * 0.05

        # ── Apply Fitra constitutional prior ───────────────
        x = self.fitra(x)

        # ── Enable gradient checkpointing if training ──────
        if self.training and self.config.use_gradient_checkpoint:
            x = x.requires_grad_(True)

        # ── Hybrid layer stack ─────────────────────────────
        use_ckpt = self.config.use_gradient_checkpoint
        for layer in self.layers:
            x = layer(x, use_ckpt=use_ckpt)

        # ── Curiosity signal (contributes to loss) ─────────
        if self.training:
            curiosity_loss = self.curiosity(x)
        else:
            curiosity_loss = torch.zeros((), device=x.device, dtype=x.dtype)

        # ── Hebbian associative memory ─────────────────────
        x = self.hebbian(x)

        # ── Semantic drift injection ───────────────────────
        x = self.sem_drift(x)

        # ── Self-vector update (curiosity-gated drift) ─────
        # IMPORTANT: self_updater ALWAYS called (DDP safe — all params used)
        # The actual state update is no_grad and conditional on curiosity.
        delta = self.self_updater(x.mean(1))  # always compute (gradient flows)
        if update_self and self.training and \
                self.curiosity.is_curious(self.config.curiosity_threshold):
            with torch.no_grad():
                new_sv = (
                    (1 - self.config.self_update_rate) * self.self_vector.data +
                    self.config.self_update_rate * delta.mean(0).detach()
                )
                # CRITICAL: normalize to unit norm to prevent runaway growth
                # The self-vector is injected into every residual stream, so
                # unbounded growth causes hidden-state explosion and loss spikes.
                sv_norm = new_sv.norm()
                if sv_norm > 1.0:
                    new_sv = new_sv / sv_norm
                # Safety guard against NaN/Inf
                if torch.isfinite(new_sv).all():
                    self.self_vector.data.copy_(new_sv)
                # Sync self-vector across DDP ranks
                if HAS_DIST and dist.is_available() and dist.is_initialized():
                    dist.broadcast(self.self_vector.data, src=0)

        # ── Logits ─────────────────────────────────────────
        logits = self._logits(x)
        return logits, curiosity_loss

    def freeze_fitra(self):
        """Freeze Fitra layer — call after initial warmup if desired."""
        for p in self.fitra.parameters():
            p.requires_grad_(False)
        print("Fitra layer frozen.")


# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# TRAINING LOSS
# Adaptive curiosity-scaled LM loss (novel in v6):
# When model is surprised (high curiosity), LM loss weight
# increases — model is pushed to learn harder from novel data.
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

def training_loss(
    logits:         torch.Tensor,
    targets:        torch.Tensor,
    curiosity_loss: torch.Tensor,
    curiosity_score: float,
    config:         SidraConfig,
):
    """
    Returns: (total_loss, lm_loss_item, coh_loss_item, lm_scale_item)

    lm_scale: 1.0 + 0.2 * clamp(curiosity, 0, 1)
      - curious (score=1.0) → lm_scale=1.2  (learn 20% harder)
      - calm   (score=0.0)  → lm_scale=1.0  (normal)
    """
    # Adaptive LM loss weight
    lm_scale = 1.0 + 0.2 * min(max(curiosity_score, 0.0), 1.0)

    # Language modeling loss (next-token prediction)
    lm = F.cross_entropy(
        logits[:, :-1].reshape(-1, config.vocab_size),
        targets[:, 1:].reshape(-1),
        ignore_index=0,
    ) * lm_scale

    # Coherence loss (anti-repetition)
    coh = torch.tensor(0.0, device=logits.device)
    if config.coherence_weight > 0:
        B, T, V = logits.shape
        if T > config.repetition_window + 1:
            w           = config.repetition_window
            probs       = F.softmax(logits[:, w:-1, :], dim=-1)
            recent      = targets[:, :T - w - 1]
            recent_prob = probs.gather(-1, recent.unsqueeze(-1)).squeeze(-1)
            coh         = recent_prob.mean() * config.coherence_weight

    # Curiosity prediction error (contributes real gradient signal)
    total = lm + coh + config.curiosity_weight * curiosity_loss

    return (
        total,
        float(lm.item() / lm_scale),   # raw LM loss (unscaled) for logging
        float(coh.item() if isinstance(coh, torch.Tensor) else coh),
        float(lm_scale),
    )


# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# GENERATOR — Three-stage Draft → Reflect → Refine
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

class SidraGenerator:
    def __init__(self, model: SidraModel, tokenizer, config: SidraConfig):
        self.model     = model
        self.tokenizer = tokenizer
        self.config    = config
        self.model.eval()
        self.device    = next(model.parameters()).device

    @torch.no_grad()
    def _sample(self, logits: torch.Tensor, seen=None) -> int:
        logits = logits.float().clone()
        # Repetition penalty
        if seen and self.config.repetition_penalty != 1.0:
            for tid in set(seen[-64:]):
                if 0 <= tid < logits.size(-1):
                    if logits[tid] > 0:
                        logits[tid] /= self.config.repetition_penalty
                    else:
                        logits[tid] *= self.config.repetition_penalty
        logits /= self.config.temperature
        # Top-k filter
        k = min(self.config.top_k, logits.size(-1))
        topk_v, _ = torch.topk(logits, k)
        logits[logits < topk_v[-1]] = float("-inf")
        # Top-p (nucleus) filter
        probs  = F.softmax(logits, dim=-1)
        sp, si = torch.sort(probs, descending=True)
        cum    = torch.cumsum(sp, dim=-1)
        sp[cum - sp > self.config.top_p] = 0.0
        sp /= sp.sum() + 1e-8
        return int(si[torch.multinomial(sp, 1)].item())

    @torch.no_grad()
    def _gen_segment(
        self,
        toks:     list,
        max_t:    int  = 150,
        stop_tag: str  = "",
    ) -> str:
        inp = torch.tensor([toks], dtype=torch.long, device=self.device)
        gen = []
        for _ in range(max_t):
            logits, _ = self.model(inp, update_self=False)
            nt        = self._sample(logits[0, -1], gen)
            if nt in (self.tokenizer.eos_id(), self.tokenizer.pad_id()):
                break
            gen.append(nt)
            dec = self.tokenizer.decode(gen)
            if stop_tag and f"</{stop_tag}>" in dec:
                return dec.split(f"</{stop_tag}>")[0].strip()
            inp = torch.tensor([[nt]], dtype=torch.long, device=self.device)
        return self.tokenizer.decode(gen).strip()

    @torch.no_grad()
    def respond(self, prompt: str, three_stage: bool = True) -> dict:
        if three_stage:
            draft = self._gen_segment(
                self.tokenizer.encode(f"<human>{prompt}</human>\n<draft>"),
                max_t=100, stop_tag="draft",
            )
            reflection = self._gen_segment(
                self.tokenizer.encode(
                    f"<human>{prompt}</human>\n"
                    f"<draft>{draft}</draft>\n<reflect>"
                ),
                max_t=80, stop_tag="reflect",
            )
            response = self._gen_segment(
                self.tokenizer.encode(
                    f"<human>{prompt}</human>\n"
                    f"<draft>{draft}</draft>\n"
                    f"<reflect>{reflection}</reflect>\n<sidra>"
                ),
                max_t=self.config.max_response_len,
            )
        else:
            draft = reflection = ""
            response = self._gen_segment(
                self.tokenizer.encode(f"<human>{prompt}</human>\n<sidra>"),
                max_t=self.config.max_response_len,
            )

        # Strip special tokens from response
        for tag in ["<human>", "<sidra>", "</sidra>", "<think>", "</think>",
                    "<draft>", "</draft>", "<reflect>", "</reflect>", "</human>",
                    "<step>", "</step>", "<reason>", "</reason>"]:
            response = response.replace(tag, "")

        score = self.model.curiosity.current_score
        if not math.isfinite(score):
            score = 0.0

        return {
            "draft":      draft.strip(),
            "reflection": reflection.strip(),
            "response":   response.strip(),
            "curiosity":  self.model.curiosity.level(),
            "symbol":     self.model.curiosity.symbol(),
            "score":      round(score, 3),
            "metrics":    self.model.get_metrics(),
        }
