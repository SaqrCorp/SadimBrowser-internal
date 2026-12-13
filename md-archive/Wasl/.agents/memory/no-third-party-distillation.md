---
name: No distillation from other companies' models
description: How non-Saqr models may appear in Wasl.
---
Rule: Wasl serves Saqr Tech models. Other models (for example the Qwen dev stand-in in
`server/wasl.config.example.json`, or anything a user runs in Ollama) are labelled as what they are, and their
outputs are never collected to train Saqr models.

Why: the founder decided Saqr models are trained from scratch with no distillation from other companies'
models; future distillation only uses Saqr's own models.

How to apply: never add logging that stores model outputs for training. Opt-in data collection (phase 2), if
built, must exclude answers produced by non-Saqr models.
