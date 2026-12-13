---
name: Calm chat UI
description: The visual and motion rules for the Wasl web app, taken from ChatGPT, Claude and Gemini.
---
Rule: surfaces are separated by tone, not lines; buttons and chips are pills, other corners come from the radius
scale (8 px rows and inputs, 12 px menus and the picker, 24 px dialogs and bubbles, 28 px composer); the accent (gold
by default; teal, blue, violet or rose when the user picks one in Settings, General) is the only accent and marks
one thing at a time (send button, focus ring, links, avatar, switches, active web search). Accent colours live only in tokens.css (`data-accent` blocks), each checked for contrast in both
themes. Primary buttons are ink. No monospace uppercase eyebrows, gold bars, square marks, dashed
borders or emoji; the one figure is Wasl, the character (`wasl-character.md`). A new chat is Wasl, a plain "Hello, Name" (no
gradient text or glow), a subtitle, the composer and four starting points as small outlined pills; the model picker lives in the
composer, opens towards the larger space and is a short list with one line per model (details in the tooltip); a
no-model notice on a new chat is a short pill, and the guest bot check stays invisible unless it needs a click; scrollbars are thin thumbs with no track or arrows; assistant answers are plain text with actions on hover.

Motion: every animation has a job (show what appeared, what is working, where something went). Use the motion
tokens only (`--duration-*`, `--ease-*`, `--stagger`, `--rise`, `--dir`), animate opacity, transform and blur
rather than layout, give everything that opens an exit too (`usePresence` in `components/motion.ts`), mirror
inline movement with `--dir`, and keep `prefers-reduced-motion` at zero duration with loops stopped. Streaming
text reveals per word through `rehypeStreamWords`; never wrap code, maths or SVG.

Rendering: word spans exist only while an answer streams (a finished answer is plain Markdown); Markdown is
parsed per top-level block in memoised `Block`s and messages are `memo` with stable callbacks, so a streamed
frame redraws one block of one message. Keep it that way: a new prop that changes identity per render (an inline
callback or object) re-renders every message per frame. `content-visibility` goes on `.message--assistant >
.markdown`, never `.message`, whose paint containment would clip the margin character and its badge. Esc stops
a stream only from the composer or the page; copy last answer uses the physical `Semicolon` key so it works on
Arabic layouts and does not clash with Ctrl+Shift+C (devtools).

Why (2026-12-05): the owner called the guest home "extremely messy" and the model menu "so big"; descriptions,
meta lines and beta tags per row, a visible Turnstile box and a long offline banner were the clutter. Earlier the owner called the gradient greeting, the glow and the wrapped chips "AI slop", the native
scrollbars out of place and the model menu hard to use, and asked for customisation. The earlier Saqr-site look (square corners, eyebrows, gold bars, brand band) read as generated and busy, and
the first calm version had no motion, so it felt static next to Claude and Gemini. The user asked for the
familiar layout with purposeful motion. The reference screenshots (ChatGPT, Claude, Gemini, DeepSeek, Kimi, Qwen)
were removed from the tree on 2026-12-05; `git show fd7e9fd:assets/design-real-inspirations-images/<file>` recovers them.

How to apply: add values to `tokens.css` only, keep WCAG AA (table in `docs/ARCHITECTURE.md`), and compare new
screens against those products (or the recovered screenshots) before adding decoration or a new animation.

A sideways-scrolling row must be a containing block (`position: relative`): `.visually-hidden` is absolute, and
an absolute child whose containing block is outside the scroller is not clipped by it, so the page scrolls sideways
instead (the phone home row did, 2026-12-06).
