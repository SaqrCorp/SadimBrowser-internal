---
name: Wasl, the character
description: The speech-bubble character beside answers and on a new chat: the owner's design, its states, and the motion rules.
---
Rule: Wasl is drawn in one place, `apps/web/src/components/WaslMark.tsx` (inline SVG at a tenth of the owner's
Figma frame), with every pose and loop in `apps/web/src/styles/character.css` and its outline colour and sizes in
`tokens.css` (`--mark-line`, `--mark-sm/md/lg`). It is exactly the owner's design (2026-12-05, "Frame 10"): a
speech bubble with a tail at its lower inline-start corner, outlined inside in `--mark-line`, and two gold
(`--gold`) bar eyes, their corners rounded (`rx` 2.2) so a flat lid reads as a lid. Expressions come from the
eyes alone, the way Cozmo's do: each eye is a group scaled, moved and tilted around its own centre, its bar cut by
a slanting top lid (`--lid-outer`/`--lid-inner`, a four-point `clip-path`; inner higher is sad or worried, lower
is focused), widened whenever lidded so the cut reads (a lid on a narrow bar reads as a flag). A few feelings swap
the bar for a stroke of the same gold (`data-eyes`, `eyesOf`): ∩ happy (greeting, done, pleased, celebrating,
hover), ◡ closed at peace (offline, remembering), > < (error). The 2026-12-06 lower-lid "smile" notch was dropped:
it read as a bookmark. Plus, for most states, a solid badge on the upper inline-end corner holding one Saqr
icon in the page colour (so it reads at 40px). States, each from something the app already knows, never a mood
of its own: `idle`; `greeting` (new chat, once); `typing` (text in the composer); `thinking` (before the first
token, `brain`); `streaming` (reading along, a small bob per chunk, at most about six a second); a running tool
by name: `searching` (web_search, `search`), `coding` (run_javascript, `code`), `calculating` (calculator,
`calculator`), `checking-time` (current_time, `clock`), `forgetting` (forget_memory or a forgotten memory,
`eraser`), `tool` (any other, `wrench`; memory proposals never count as running), `verifying` (several tool
results in, the model going over them before it answers, `search-check`), `charting` / `quizzing` / `budgeting`
(a ```chart, ```quiz or ```flashcards, ```budget block being written: `chart-bar`, `graduation-cap`, `wallet`),
and from the user's own message (`live/intent.ts`) while the plain words arrive: `greeting` back to a hello,
`translating` (`languages`) for a translation, `caring` (`heart`, soft lids slanting down outside) for hard news,
which also replaces the happy `done` at the end, `standby` (route `backup`, or
the new-chat page when only the backup will answer, `life-buoy`); and, only for the newest
answer that finished on screen: `pleased` / `sorry` (your thumbs up or down), `idea` (a proposed memory waiting
to be kept, `lightbulb`), `stopped` (`square`), `done` (`check`). `error` (`circle-exclamation-point`; it moves
only when it just happened), `offline` (no model and no backup would answer, `moon`: never while Auto or a backup would; a `model_offline`
answer rests instead once one would) and, on the
new-chat page, `disconnected` (no network to the server, `wifi-off`) win over everything.

Each state is a pose (the eyes and the badge), so it reads with motion off, and has its own looping motion on
an `active` mark (the new-chat page and the newest answer) under `prefers-reduced-motion: no-preference`: the
greeting waves, typing follows the line, thinking wanders and the brain throbs, searching darts while the
magnifier circles, coding steps down lines, calculating counts eye by eye, done hops, pleased dances, sorry
sighs, stopped peeks back, error shakes once as it happens (calm-failures.md), offline breathes while the moon rocks. Loops with a
rest in their cycle keep it lively rather than busy. The blink (every 3 to 6 s, sometimes twice, on the eye
group so it adds to each eye's pose, only in open-eyed states) and the bob are Web Animations from the component,
timed from the motion tokens (`motionToken`) and cancelled when the state changes; `useMotionAllowed` follows
the reduced-motion setting live. Every duration is a token (`--duration-mark-*`). Nothing sets a style
attribute, so the CSP stays strict. It is `aria-hidden`: the text beside it says the same thing. Its tail points
to the reading start (the bubble is mirrored in RTL; the badge is not).

Why: the owner asked for a character like [code]smith's, Clawd in Claude Code and Kimi's, named Wasl (to link,
reach, arrive). Two detailed falcons were rejected as generic and over-drawn; the owner then supplied this design
and wants it kept that simple, but with many expressive, always-animated states and icons clear enough to see. Research (session of 2026-12-05) found the good ones are small, state-driven,
few-framed and quiet; Clippy failed by interrupting. Inline SVG with CSS keyframes costs no runtime, where Lottie
needs `unsafe-eval` and Rive needs WebAssembly.

How to apply: keep it to the bubble and two eyes (bars, or the ∩ ◡ > < strokes); never add features (beaks,
mouths, limbs, gradients), confetti or text. Give each family its own silhouette at 40px with motion off (check
with a gallery screenshot); tools look up at their badge (`badge` gaze). Add a state only for a real app state, as an eye pose, at most one icon from the Saqr set in
the badge, and its own loop; keep loops off for history.

Tools and new states (2026-12-07): a running tool's face comes from one table (`TOOL_STATE` in
`features/chat/live/toolFace.ts`, read by `markState`): `searching` (web_search), `browsing` (fetch_url, `globe`, light
lids), `reading` (open_file or the chat summary), `coding` (run_javascript), `running` (run_python, `terminal`, eyes
down on the output), `looking-up` (weather, exchange_rate, stock_quote, sports, disaster_alerts: one face, the subject
in the badge from `TOOL_BADGE`, the same icons as the card's ending), `calculating`, `checking-time`, `remembering`,
`forgetting`, `scheduling`, and `tool` for any other. `waking` (no badge, uneven lids that lift slowly) replaces the
gold dot on the splash (`App.tsx` `Loading`, `StatusScreen`). `listening` shows on the new-chat page and beside the
newest answer while the composer's mic records. Every loop rests within its cycle; eyes and body ease back when a
loop ends.

