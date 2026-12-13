# Actopoth mark: concepts

**Decided (owner, 2026-12-09): concept A, the mantle, with a four-arm version for small sizes.** B and C were not chosen
and stay here as a record. The drawings are still sketches: the final artwork needs the checks at the end of this page.
Each is drawn in the Wasl character's line language (Wasl `apps/web/src/components/WaslMark.tsx`), so Actopoth reads as
part of the same family under Saqr Tech's endorsed-brand model (`brand/SAQR_TECH.md` §4):

- an outline stroked inside its shape and clipped to it, in gold on deep ink (#DAA842 on #14171D);
- two solid gold bar eyes with softened corners;
- round caps and round joins on every free stroke.

The arms are the idea: one head that plans and checks, arms that act in parallel. Up to 8 arms run at once
(`docs/ARCHITECTURE.md` §7), which matches an octopus.

## A. The mantle «الرأس والأذرع» (chosen)

![Concept A](a-mantle.svg)

A rounded head with Wasl's bar eyes, and eight curling arms below it, four to each side, mirrored.

- **Parallel agents:** each arm is one arm of the run. In the app, an arm curls slowly while its agent works and is
  still otherwise (`docs/DESIGN.md` §4).
- **Strengths:** reads as an octopus at once; the eyes tie it to Wasl without copying the bubble.
- **Weaknesses:** eight arms are busy below 24 px; the app icon would need a simplified four-arm version.
- Arabic description (draft): «رأس مستدير بعينَي وصل، تتدلّى منه ثمانية أذرع، لكل ذراع مهمة تعمل في الوقت نفسه.»

## B. Wasl's kin «قريب وصل» (not chosen)

![Concept B](b-bubble-kin.svg)

Wasl's speech bubble and eyes at Wasl's proportions, with the tail at the lower reading-start corner split into four
arms that fan out. Like Wasl, the mark mirrors in right to left so the arms point to the reading start.

- **Parallel agents:** the conversation (the bubble) grows hands. Four arms, not eight, to keep the bubble legible.
- **Strengths:** the closest tie to Wasl; tells users Actopoth is Wasl's relative that acts.
- **Weaknesses:** may read as a Wasl feature rather than its own product, against the endorsed-brand model; the
  octopus is less clear.
- Arabic description (draft): «فقاعة وصل نفسها، وقد تفرّع ذيلها إلى أربعة أذرع: المحادثة التي تتحوّل إلى عمل.»

## C. The hub «المحور» (not chosen)

![Concept C](c-hub.svg)

A gold ring with small bar eyes, and eight short arms that curl the same way around it.

- **Parallel agents:** in the app, an arm drawn solid is a running agent; idle arms are drawn in the muted line
  colour. No glow, no pulse.
- **Strengths:** reads at app-icon sizes; works as a status indicator.
- **Weaknesses:** closer to a generic sun, gear or asterisk; the octopus is the least clear of the three.
- Arabic description (draft): «حلقة ذهبية بعينين صغيرتين، تلتفّ حولها ثمانية أذرع في اتجاه واحد.»

## Light theme

On a light page the outline and arms take `--mark-line` (#B38327) so they clear 3:1 against the page, as Wasl's
outline does; the eyes stay #DAA842. The dark theme uses #C99636 for the line. All the sketches are drawn on ink
here for review.

## A, small: four arms «النسخة الصغيرة»

![Concept A, small](a-mantle-small.svg)

For sizes under 32 px (favicons, the tray, the taskbar), where eight arms blur together. Drawn on a 24 grid in the
same line language as A: the head's outline stroked inside and clipped (1.8 visible), the two bar eyes, and four
round-capped arms (1.9 wide), two that curl outwards and two that hang straight. It keeps round caps rather than Saqr
Icons' square caps (`SAQR_AGENT_INSTRUCTIONS.md` §2.2) because it is a brand mark, not an interface icon, and it must
match A. It has no arm motion; it shows the state's still pose only (`docs/DESIGN.md` §4).

- Arabic description (draft): «النسخة الصغيرة من الرأس والأذرع: الرأس نفسه والعينان، وأربعة أذرع بدل ثمانية.»

## Decision

**A, the mantle, with the four-arm version under 32 px** (owner, 2026-12-09). It reads as an octopus, keeps Wasl's
eyes, and stands as its own product. B was not chosen because it reads as a Wasl feature; C because it reads as a
sun or a gear before an octopus.

## Before the final artwork

- Check the small version at 16, 20, 24 and 32 px; at 16 px the eyes and inner arms are close to merging.
- Check contrast in both themes and the mirrored right-to-left version of both sizes.
- The mascot's states are drawn in `brand/mascot/` and specified in `docs/DESIGN.md` §4; check them with the mark.
