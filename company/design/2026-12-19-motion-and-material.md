# Motion and material across Saqr Tech (research and review, 2026-12-19)

Internal. It names other products to learn from them; public copy never does. Captures of other companies' pages are
private study material: they are linked from the pull request that added this file, never committed.

## What Karim asked (2026-12-19)

- "Make sure wasl and sadim in their ui have glassmorphism option and smooth motions like apple's motion and ui
  animations please go research and capture that on the web and record it for ur self to see how it works."
- "We are not going to copy apple dont make them the only refrance research for others too even mockups but make apple
  main since they are good at it, we are trying to make saqr products and designs more smooth and organic."
- "Make the research include the rest of the sites and products we have and review them and see how we can improve
  them accroding to the research and our new design philosphy."
- On Wasl after the Desk layout: his own message lost its bubble ("convert it back to the old look"), the side panels
  and the chats panel do not resize, the sources panel cannot be closed, and "the animation of closing the chats panel
  is horrible and not as organic". Those four are rules R1 to R4 below.
- Screenshots and GIFs for every review, and every capture reviewed by us before it reaches him.

## The philosophy (proposal from his words and earlier owner decisions)

1. Motion is physical, quiet and interruptible. Spatial changes (move, resize, open from a button) ride a spring or a
   decelerating curve and come from an origin. Opacity and colour fade briefly. Exits are faster than entrances.
   Nothing makes a person wait, nothing locks input, nothing loops without a reason.
2. Depth only where something floats above content. Glass is for bars, rails, sidebars, menus, popovers, sheets and
   toasts, never for messages, results or articles. It is an option with a calm default (off), follows the system's
   reduce transparency and contrast settings, and text on it passes AA over any backdrop.
3. Borrow ideas, never looks. Each idea is written in Saqr's own colours, type, shapes and marks and made better in at
   least one concrete way: fewer elements, faster to read, better in Arabic, more accessible. A review names each idea,
   where it came from and what it improved.
4. English and Arabic are equal: motion, origins and edges mirror through logical properties.
5. Task first: an animation never stands between a person and the result; controls answer within 100 ms.
6. Expressive motion is spent on two or three moments per product (sending a message, a panel opening, a result
   arriving); everything else stays still.

## What the references do, measured

### Apple (the main reference)

Read from Apple's Human Interface Guidelines (Materials, Motion, Accessibility, read as JSON on 2026-12-19), the
developer articles "Applying Liquid Glass to custom views" and "Adopting Liquid Glass", the WWDC sessions on fluid
interfaces (2018, 803), springs (2023, 10158 and 10156), transitions (2024, 10145) and Liquid Glass (2025), and
apple.com recorded in Chromium with every animation logged.

- Liquid Glass forms a functional layer for controls and navigation that floats above content; "Don't use Liquid
  Glass in the content layer"; "Use Liquid Glass effects sparingly"; two variants: regular (blurs and adjusts the
  luminosity behind it, for anything with text) and clear (only over photos and video, with a 35% dark dimming layer
  when the media is bright). Elements in a container blend and morph into each other when they come within its
  spacing. Apple warns that many glass effects at once cost performance.
- People choose: iOS 26.1 added Liquid Glass "Clear" or "Tinted"; Reduce Transparency, Increase Contrast, Reduce
  Motion, Reduce Bright Effects and Show Borders are separate settings.
- Motion: add it purposefully, make it optional, keep feedback brief and precise, avoid motion on frequent
  interactions, let people cancel it. Under Reduce Motion: tighter springs with less bounce, motion that tracks the
  gesture, no animated depth changes, fades in place of x, y and z moves, no animating into or out of blurs.
- Springs are described by perceptual duration and bounce; SwiftUI's presets are smooth (no bounce), snappy (0.15)
  and bouncy (0.3); a gesture's release velocity is handed to the spring so motion never jumps.
- apple.com, measured: the frosted bar is `saturate(180%) blur(20px)` over `rgba(255,255,255,.8)`; behind an open menu
  the page blurs under a curtain of `blur(20px)` on `rgba(232,232,237,.4)`. The most used curve is
  `cubic-bezier(0.4, 0, 0.6, 1)`; 0.24 s and 0.32 s dominate. Menu items arrive 20 ms apart (capped at 0.24 s) and
  leave faster (60 to 160 ms; the panel 240 ms). Page reveals are class toggles at a scroll position played by CSS
  transitions, not scrubbed. Carousels carry a pause control.

### Others

| System | Model | Numbers | Reduced motion | Glass and the person's option |
| --- | --- | --- | --- | --- |
| Material 3 Expressive | Springs: spatial (may overshoot) and effects (never) | Spatial damping/stiffness: fast 0.6/800, default 0.8/380, slow 0.8/200; effects 1.0 at 3800/1600/800. Web fallback: 500 ms `cubic-bezier(0.38,1.21,0.22,1)` spatial, 200 ms `(0.34,0.8,0.34,1)` effects | Not stated in the pages read | None |
| Fluent 2 | Durations and curves | 50, 100, 150, 200 (normal), 250, 300, 400, 500 ms; enter `(0,0,0,1)`, leave `(1,0,1,1)`, in place `(0.33,0,0.67,1)` | A no motion setting | Acrylic (blur 30, noise 0.02, dark tint 0.15) for transient surfaces only; Mica; solid when Windows transparency is off, on battery saver or high contrast |
| libadwaita, KDE | Springs per widget | 1/0.5/500 carousels and flaps, 1/1/1000 navigation, 0.8/1/400 bottom sheet | Critical damping, crossfade | KDE: blur on by default with strength sliders; GNOME: none |
| Firefox (Acorn) | Durations and curves | Hover 80 to 120 ms, small panels 120 to 150, large 190 to 230; chrome curve `(0.07,0.95,0,1)` | Follows the system | Windows Mica behind a pref, off in ESR 153 |
| Stripe (site) | One menu panel that reshapes between menus | 200 ms clip and height, 300 ms the rest, `(.45,.05,.55,.95)`; `blur(5px)` curtain | 617 of 1,109 animations still run | None on the panel |
| Linear (site) | Menu content slides 16 px when switching | 100 to 160 ms and 300 ms | | Header `blur(20px)`; button text 3.93:1 worst case |
| Raycast (site) | Dialog scales from 0.96 | `linear()` spring, 4.3% overshoot | | 59 blur rules up to 48 px, heavy |
| Vaul, Sonner (libraries) | Sheet and page move on one curve; toasts stack | Sheet 500 ms `(0.32,0.72,0,1)`; toasts 400 ms | Vaul ignores it | 40% scrim |
| Mockups and critiques (19) | Glass on controls, never reading content | Tint, not blur, carries legibility | | Nielsen Norman Group: text over glass "an illegible mess"; Infinum measured 1.5:1 |

### Rules we take (each with its number)

1. Press answers in the same frame: scale 0.97 on a 100 px button (0.96 small, 0.99 wide), colour only under reduced
   motion.
2. Springs for anything a person moves or might interrupt; bounce 0 by default, 0.15 when a gesture carried momentum,
   0.3 only for play (Zaki, kids).
3. Hand release velocity to the motion; dismiss above 0.4 px/ms or past 25% of travel.
4. Everything interruptible: a new input retargets from the current value within one frame.
5. Durations by frequency: 100 ms for what people do all day (or none for keyboard driven actions), 150 ms menus,
   250 ms panels, 400 to 550 ms sheets on a spring; exits at most 70% of entrances.
6. Enter from scale 0.95 with opacity at the trigger, never from 0; origins in logical terms so Arabic mirrors.
7. Glass only on the floating layer, never two glass layers on each other, at most two blurred layers on screen, the
   blur never animated.
8. Every glass surface has a solid twin, used under reduced transparency, increased contrast, forced colours, battery
   saver, missing `backdrop-filter`, and when the person turns glass off.
9. Reduced motion: fades instead of moves, no bounce, no blur transitions, loops stop; set per token, not with a
   blanket reset.
10. Anything that moves by itself for more than 5 s can be paused and stops off screen.

### Contrast on glass (measured)

The tint, not the blur, decides legibility: uniform black or white behind the glass sets the floor at any blur radius
(0, 8, 16 and 32 px gave the same floors). Blur only removes detail, so text behind glass stops competing.

| Surface and text | Tint opacity needed for 4.5:1 over any backdrop |
| --- | --- |
| White tint, Wasl ink text `#14171d` | 0.50 |
| Wasl dark `#18191c`, text `#ececee` | 0.66 |
| Wasl muted text (light or dark) | 0.84 |
| Wasl faint text | 0.90 |
| Sadim ink `#2b2242`, white text | 0.63 (dark ink `#221935`: 0.61) |
| Sadim steel and violet, white text | 0.81 and 0.84: use a darker step or keep solid |
| Apple's 35% dimming layer alone | 2.43:1 worst case: not enough for text |

So: 0.88 for surfaces that carry muted text, down to 0.72 where only primary text sits, and solid where neither works.

## Engines (what can be built where)

- Firefox ESR 153 (Sadim): `backdrop-filter` (since 103), `linear()` (112), `color-mix()`, `light-dark()`, `@property`
  and same document view transitions (144) all work. Scroll driven animations (159), cross document view transitions
  (162) and `corner-shape` do not. `prefers-reduced-transparency` is behind a pref, so Sadim reads the system setting
  itself and offers its own switch.
- Measured on a running Sadim build: the browser chrome cannot blur a web page under `backdrop-filter` (Mozilla bug
  1799334; stripes behind a blurred box stayed sharp), but it can blur what the chrome draws, and about:home's cards do
  blur the picture behind them. So Sadim's glass lives on its own pages and over its own frame; over web pages it uses
  a picture or a solid tint, as focus mode already does.
- Wasl's desktop app runs in WebKitGTK, WebView2 and WKWebView: `backdrop-filter` needs the `-webkit-` prefix on WebKit
  up to Safari 17.6 (macOS 14), `linear()` needs Safari 17.2, view transitions Safari 18. Guard each with `@supports`.

## How we check it

- A contrast test that renders every glass surface over white, black, mid grey, stripes and a busy photo and reads
  the worst pixel under the text, in light, dark, Arabic and with glass off.
- Curves sampled every frame from the running product; a test that interrupts a move at 50% and fails if anything
  jumps more than 1 px.
- A histogram of every animation a product starts (type, property, duration, easing) on its main interactions; it
  should show at most three durations and three curves outside the springs.
- GIFs before and after for every change, light and dark, English and Arabic, reviewed frame by frame before they are
  shown to Karim.

## Owner feedback that is now a rule everywhere (R1 to R4)

- R1 Side panels resize by dragging their inner edge and with the keyboard, within sensible limits, and remember their
  width on the device.
- R2 Side panels close and stay closed until reopened, with one click to reopen.
- R3 Panels open and close by transform: the panel and the content beside it on one spring, exits faster than
  entrances, interruptible, no text reflowing mid-motion, a fade under reduced motion.
- R4 A person's own content keeps a familiar shape: no surprise restyling of their messages.

## Review of every product

Scores use the rubric in the pull request (motion M1 to M10, glass G1 to G5, philosophy P1 to P3). Full reports,
screenshots and GIFs are linked from the pull request.

| Product | Motion (M1 to M10) | Glass (G1 to G5) | Feel (P1 to P3) | Worst problem found |
| --- | --- | --- | --- | --- |
| Wasl | 5 pass, 5 partial | G4 fails: no fallback on any of 9 blurs | P3 partial | Reopening the chats panel mid-close jumps 215 px in one frame |
| Sadim browser | 3 pass, 6 partial, M3 fails | 3 pass, 2 partial | P3 partial | Every menu and panel appears in one frame |
| Nour | 4 pass, 6 partial | no glass yet | P3 partial | The Ask Wasl card pushes results down 331 px |
| Community | 8 pass, 2 partial | no glass | P3 partial | The first screen finishes arriving after 1 s, its drawing after 2.4 s |
| Saqr ID | 7 pass, 3 partial | 2 blurs, no fallback | P1 partial | The sign in card waits for an unrelated call (up to 1.1 s) |
| Company, Sadim, SShield, Icons sites | mostly pass; M5 fails on three | no glass live | P3 partial | Language menus and Icons' dialog appear with no motion |
| TWLM Playground | 4 pass, 5 partial, M3 fails | no blur | P3 partial | Dialogs have no exit and cannot be interrupted |
| Zaki Chat | from code: partial | none | P3 partial | No motion theme and no reduced motion handling |

### Wasl (live, and a local run of main `68a59c85`)

- Karim's four fixes are being built now (R1 to R4).
- Closing the chats panel, then opening it within 90 ms: the exit finishes, the panel jumps 215 px in one frame and the
  entrance replays. One retargeting helper for every panel; the main column moves with the panel.
- Glass option: the 9 existing blurs get transparency, contrast and no support fallbacks first; dark `--bg-glass` from
  0.80 to 0.86. Then glass, off by default: rail and chats panel 0.86, composer 0.92 light and 0.90 dark, header 0.70
  and 0.72, menus and dialogs 0.90, phone drawer 0.86, toasts solid, content opaque. A darker muted text for glass
  (`#484f5a` light, `#b1b5bd` dark) lets most surfaces go to 0.75 and 0.80. Desktop app: add `-webkit-backdrop-filter`
  and `@supports` guards.
- The guest bot check card makes the composer jump 90 px, then 71 px, in one frame each: reserve its space or float it.
- Tokens down to 150, 250 and 400 ms and three curves; 10 keyframes and 7 transitions move off layout and paint
  properties; a CI lint. The home entrance plays once per session; streamed text is revealed by block (203 word fades
  in one session); Zaki's idle loops get a pause or calm down on their own.
- Keep: tokens everywhere (no literal durations), token level reduced motion, short exits, menus from their trigger,
  the composer's view transition, `useFlip`, the finger tracked drawer with velocity, Zaki's Full, Calm and Off,
  skeletons after 180 ms, dark and Arabic designed on their own.

### Sadim browser (a Linux build of main under Xvfb, BuildID 20261219015742)

- The main menu, the site, SShield, VPN and Wasl panels and context menus fire no animation: they appear in one frame.
  The main menu's sub panel slide does 80% of its 150 ms in the first frame. Popups grow from their trigger on a short
  spring and leave by fading (into the B build).
- 5 durations and 6 curves; tab open and close animate `max-width` and `min-width`; vertical tab rows pop. One token
  set; tabs move by transform and opacity.
- The energy saver only sets a flag JavaScript reads; on battery, focus mode still runs 20 CSS transitions. It gates
  CSS motion too.
- Glass: the chrome cannot blur a web page (measured), it can blur its own drawing, and about:home's cards blur the
  picture. A transparency switch that reaches about: pages doubles as the glass option.
- The old "never" list: keep it for shimmer, pulses, loops, parallax, count ups, typing effects, fades on text being
  read, hover lifts, and motion on keystrokes or tab switching. Relax it to: motion from an origin by default, springs
  up to bounce 0.15, a 20 ms menu stagger capped at 240 ms, a 0.97 press on large targets, one arrival on Sadim's own
  pages.
- Keep: focus mode's flip by transform, instant hover, press, tab switching and typing, reduced motion per rule, the
  new tab cards.

### Nour

- The Ask Wasl answer card pushes results 331 px in six steps (layout shift 0.086), then the composer jumps 303 px on
  the first send (into the Ask Wasl build).
- The settings menu paints at 210 ms against 70 ms for the Tools chip because it fetches `/settings` first, and
  reopening mid-exit restarts it: prefetch, one persistent node.
- `cubic-bezier(0, 0, 0, 1)` does 90% of a move in 100 ms and pops: a critically damped spring (about 300 ms for
  popovers, 405 ms for drawers, exits 150 ms); reduced motion fades instead of cutting.
- Keep: tokens, `@starting-style` exits, the 200 ms theme view transition, the drawer mirrored in Arabic.

### Community

- The first screen's parts finish at 0.82 to 1.06 s and its drawing at 2.42 s: 320 ms arrivals in 24 ms steps capped
  at 192 ms.
- Reduced motion through tokens, not a `*` reset that loses to element rules.
- Menus close in 0 ms (Karim's choice of 17 Dec); under the new direction a short exit of about 100 ms.
- Keep: 2 durations and 2 curves, the hairline header, no motion in help and search.

### Saqr ID

- The sign in card appears 1.09, 1.14 and 0.48 s after navigation, when `/api/info` returns: draw it when
  `/api/auth/me` answers.
- The focus ring is gold although `id.css` says neutral.
- `/terms` on the ID host renders Wasl's guest app and fails contrast (2.99 and 3.47 to 1).
- Keep: Wasl's tokens, the 0.96 press in 100 ms, reduced motion, Arabic parity.

### Company, Sadim, SShield and Icons sites

- Language menus open in 0 ms in Chromium (`@starting-style` on `<details>` does not run there); the company site's Ask
  Wasl panel appears in one frame; Icons' dialog rises from its own centre, not the tile, and its exit is 73% of its
  entrance. All open from their trigger and leave faster.
- One header: a hairline after scroll; frosted at 0.88 with solid fallbacks on the company and Icons sites; hairline
  only on Sadim's; SShield's dark header gains little.
- The theme switch becomes a 200 ms crossfade: Icons starts about 920 transitions in one frame and the company site's
  nav text nearly vanishes for 80 ms.
- SShield's hover and press get 150 ms and a 0.98 press. Sadim's 6.8 s clip gets a pause.
- Bytes: SShield's Arabic page on a phone measured 240,972 B at 2x against 180,000 (its own test counts 159,324 B;
  settle what counts); the company site's Arabic pages load 266 KB of fonts.
- Drift: the company site's AGENTS.md describes a hero clip with a pause and no motion on scroll, but the live home has
  no clip and 26 parts that arrive on scroll; a comment in `Nav.astro` still promises frosted glass; Icons has "BY SAQR
  TECH" above its heading (no label above a heading).
- Keep: one arrival system (500 ms, 150 ms, 80 ms stagger), everything under `prefers-reduced-motion`, no layout shift.

### TWLM Playground

- Dialogs have no exit (Escape cuts the Models Hub at 0.856 opacity), Preferences' exit restarts from 1, and both
  scale from the screen centre, not their button.
- 115 of 159 animation events bypass the `--twl-*` tokens: a CI histogram guard.
- The sidebar animates `width` over 280 ms both ways; the blanket 1 ms reduced motion rule blocks fades.
- Its own rule of sharp corners rules out shape morphing: motion keeps corners sharp (scale, translate, clip from the
  trigger).
- Keep: the tokens, the right to left aware slide, mirrored popover origins, press feedback within 16 ms, the Stop
  button, no blur.

### Zaki Chat

- The Flutter app (read from code): no motion theme, no shared element transitions, no springs, and no reads of the
  system's reduce motion setting. Add a motion theme, explicit page transitions and reduced motion.
- The Expo web preview: a placeholder peach palette, dark and English only, ignores reduced motion, and throws a
  SecureStore error on every load. Retire it or bring it into line.

### Actopoth (planned)

- It needs a motion spec before it is built: the mascot's states have partial timings but no easing, interruption
  rule, loop budget or pause, and the approval card, its most frequent surface, has no motion text.

## What we do not borrow

No company's look, layout, colours, marks or copy. The curves and numbers above are measured values used as starting
points; Saqr's own tokens are in `saqr-motion.css` beside this file, and each product keeps its own colours.

## Aside for Sadim's roadmap

arc.net says Arc shuts down on 22 December 2026 (read 2026-12-19). Sadim's Arc importer reads Arc's files on the
computer, so it keeps working for people who still have their Arc folder.
