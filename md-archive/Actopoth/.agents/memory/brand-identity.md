---
name: Brand identity
description: Actopoth is its own product, not a Wasl skin; Arabic name «أكتوبوث», mark A and the octopus mascot, Wasl's rounded shapes.
---
Rule: the Arabic name is «أكتوبوث» (a transliteration), not a name built on «أخطبوط». The mark is concept A, the
mantle (`brand/concepts/a-mantle.svg`), and below 32 px its four-arm version (`brand/concepts/a-mantle-small.svg`);
concepts B and C are not used. The octopus drawn from A is the mascot, with the state system in `docs/DESIGN.md` §4
and sketches in `brand/mascot/`. The interface uses Wasl's shape language (its radius scale and pills, from
`@saqr/ui`), but Actopoth is its own product: its own layout, home, cooler use of the Saqr palette, gold primary
button and reporting voice (`docs/DESIGN.md` §1).

Why: the owner decided all of this on 2026-12-09, and asked that Actopoth look, feel and read as its own app even
though it reuses Wasl's pieces. TWLM Playground's `docs/STYLE.md` requires sharp corners only, which
an agent working across repositories may copy by mistake; it does not apply to Actopoth.

How to apply: write «أكتوبوث» wherever the Arabic name appears; other Arabic strings stay drafts for the owner's
review. Draw new mark sizes or poses from A in the Wasl character's line language (inside-stroked outline, bar eyes,
round caps). Take corner radii only from Wasl's tokens; never set `border-radius: 0` for a "sharp" look. Do not copy
Wasl's screens, its chat layout, its greeting home, its bubble character or its badge: reuse primitives and tokens,
and design Actopoth's surfaces for Actopoth. The mascot never glows, uses gradients or confetti.
