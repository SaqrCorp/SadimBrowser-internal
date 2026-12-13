# Film A: the design language

**Status:** v1.0, 2026-12-09. The founder's rule for this film: the film's visual language is the Wasl app's, with nothing added. Every colour, typeface, size, radius, duration and easing below is read from SaqrCorp/Wasl (`apps/web/src/styles/tokens.css`, `base.css`, `home.css`, `message.css`, `motion.css`, `components/motion.ts`) as of 2026-12-09. If the app changes before the capture, the app wins and this file is updated.

The production brief is [`README.md`](README.md). This file says what the film may look like, and why.

---

## 1. The app's design language

### 1.1 Colour (light theme; the film uses the light theme)

| Token | Value | Where it appears in the film |
|---|---|---|
| `--bg` | `#ffffff` | Every surface: type cards, the chat, the end card |
| `--bg-muted` | `#f2f2ef` | The user's message bubble; the label pill |
| `--bg-sidebar` | `#f7f7f5` | The sidebar, in the 16:9 establishing shot only |
| `--bg-frame` | `#ececea` | The window frame around the app's panels (16:9) |
| `--border` | `#e6e6e2` | Hairlines, the comparison card's edge |
| `--text` / `--ink` | `#14171d` | Type cards, the answer |
| `--text-muted` | `#535b68` | The label's text, the end card's address |
| `--gold` | `#daa842` | The Wasl character only |
| `--gold-text` | `#8a6420` | Gold used as text inside the app (card icons), never added by the film |

Dark theme values (`--bg #18191c`, raised `#222328`, frame `#0b0c0e`, text `#ececee`) exist; the film does not use them, so one film has one surface.

**Gold marks one thing at a time.** In the app the Wasl character carries the gold; the film never adds gold to type, rules or backgrounds.

### 1.2 Type

| Use | Latin | Arabic | Size and leading |
|---|---|---|---|
| Type cards, end card name | Sora 500 | IBM Plex Sans Arabic 500 | `--text-hero` `clamp(2.25rem, 6.5vw, 4rem)`, leading `--leading-display` 1.15 (Arabic `--leading-rtl` 1.8), balanced wrap, at most 16 characters per line |
| End card address, label | Sora 400 | IBM Plex Sans Arabic 400 | `--text-sm` .875rem, `--text-muted` |
| UI | As captured | As captured | The app's own, never retyped |

Weights in use are 400, 500 and 600 only. Arabic gets no letter spacing and no italics (the app sets neither). The film never sets UI text itself: everything inside the chat is the capture.

### 1.3 Shape and space

- Radius: `--radius-md` 12px (cards), `--radius-xl` 24px (panels, the bubble), `--radius-2xl` 28px (composer), `--radius-full` 999px (pills).
- Panels: radius 24px with an 8px gap inside the frame colour (16:9 establishing shot).
- The label is the app's quiet pill (`.home__note`): `--bg-muted`, `--text-muted`, `--text-sm`, `--radius-full`.

### 1.4 Motion (all values from `tokens.css`)

| Token | Value | The app uses it for |
|---|---|---|
| `--duration-instant` | 100ms | Presses |
| `--duration-fast` | 150ms | The old chat fading out in a cross-fade |
| `--duration-base` | 200ms | `pop-in` of small things |
| `--duration-slow` | 300ms | View-transition groups; a sent bubble's spring; a fresh message's rise |
| `--duration-slower` | 450ms | The home greeting only |
| `--duration-word` | 200ms | Each streamed word fading in |
| Caret | 1s | The streaming caret's blink |
| `--stagger` | 45ms | Delay between items entering together |
| `--rise` / `--rise-lg` | 6px / 14px | How far an entering thing travels |
| `--pop-scale` | 0.96 | How small a popping thing starts |
| `--ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Things that move on screen |
| `--ease-out` | `cubic-bezier(0.05, 0.7, 0.1, 1)` | Things that enter |
| `--ease-in` | `cubic-bezier(0.3, 0, 0.8, 0.15)` | Things that leave |
| `--ease-spring` | `linear(...)` in `tokens.css` | The sent bubble, badges |

The app's own movements, which the capture records and the film never imitates:

- **Greeting:** `.home__greeting` enters with `rise-lg 450ms --ease-out`; the composer follows after `2 x --stagger` (90ms).
- **Send:** the bubble springs out of the composer (`send-pop 300ms --ease-spring`); the rest of the row and the answer rise in with `rise-lg 300ms --ease-out`.
- **Stream:** each new word fades in (`word-in 200ms --ease-out`); words already shown never move again.
- **Switching chats:** `crossFade` uses the View Transitions API: the old chat fades out (`fade-out 150ms --ease-in`), the new one rises (`rise 300ms --ease-out`), groups move in 300ms `--ease-standard`.
- **Reduced motion** sets `--rise` to 0 and `--pop-scale` to 1, so entrances become plain fades.

### 1.5 The one figure

The Wasl character (the small gold face on the home screen, `.wasl.wasl--lg`, `data-state="greeting"`, `data-eyes="arc"`) is the only illustration the app has. The film uses it on the end card, drawn from the app's own DOM. There is no other mascot, icon or shape.

The Wasl wordmark exists in the app only as 171 x 57 PNGs (`apps/web/public/logo-on-light.png`, `logo-on-dark.png`). It is too small to scale to a full-screen card, so the end card typesets "Wasl, by Saqr Tech" in the app's display type next to the character instead (open question in `README.md`).

---

## 2. What the app never does, so the film never does

None of the following exists anywhere in Wasl's stylesheets, so none of it appears in the film:

- Glows, gradients, light streaks, lens flares, particles, blobs, swooshes, bokeh, neon, glass or blur effects.
- 3D, tilted or perspective screens, floating devices, fake device mockups, parallax.
- Kinetic type: letters that fly, scale, spin, bounce or track apart; type that types itself on a card.
- Spinning or bouncing elements beyond the app's own spring on a sent bubble.
- Stock "AI" imagery: brains, circuits, sparkles, orbs, waveforms.
- Any colour, shape, duration or easing that is not a token in §1.
- Camera moves: no pans, zoom-ins, dolly or shake. The frame is still for the whole shot.
- A drawn cursor, a hand, a finger tap circle, or a click sound.
- Speed ramps on the UI. Shortening is a cut, and the label says so.

---

## 3. Research: how others show a product without people

Each line names what was seen and whether Film A borrows or avoids it. All pages opened 2026-12-09 unless marked.

| Source | What it does | For Film A |
|---|---|---|
| Apple, App Store app previews ([developer.apple.com/app-store/app-previews](https://developer.apple.com/app-store/app-previews/)) | Capture on the device; stay inside the app; no hands or fingers; native resolution; dissolves and fades between scenes; text legible; works muted | **Borrow** all of it |
| Apple, marketing guidelines ([developer.apple.com/app-store/marketing/guidelines](https://developer.apple.com/app-store/marketing/guidelines/)) | Straight-on shots; zoom allowed only after an establishing shot of the whole screen; a "sequences shortened" disclaimer when time is cut; fictional account data | **Borrow**: the 16:9 crops come after a full establishing shot; the label |
| Apple, WWDC14 session 304 "Creating Great App Previews" ([asciiwwdc.com/2014/sessions/304](https://asciiwwdc.com/2014/sessions/304)) | "Go slow"; keep it timeless; one idea per preview | **Borrow** |
| 9to5Mac on Apple's "sequences shortened" line ([9to5mac.com](https://9to5mac.com/2009/01/28/truth-in-advertising-apple-now-states-the-obvious/)) | Why the disclaimer exists | **Borrow** the label |
| Anthropic, research launch video ([anthropic.com/news/research](https://www.anthropic.com/news/research)) | 59 s; the real Claude UI straight-on on a flat field; the answer streams at its own pace; one cut to an enlarged detail | **Borrow** the flat field, still frame and real stream. The field colour is Anthropic's; Film A uses Wasl's `--bg` |
| OpenAI, canvas clip ([openai.com/index/introducing-canvas](https://openai.com/index/introducing-canvas/)) | 23 s; live typing with a real typo; word-by-word streaming; set on a purple gradient | **Borrow** live typing and streaming. **Avoid** the gradient |
| Google, Gemini Live page ([gemini.google/overview/gemini-live](https://gemini.google/overview/gemini-live/)) | A glowing pill on a navy gradient | **Avoid** |
| Google's 2023 Gemini demo ([TechCrunch](https://techcrunch.com/2023/12/07/googles-best-gemini-demo-was-faked/), [The Verge](https://www.theverge.com/2024/9/12/24242897/google-gemini-unlists-misleading-video-ai)) | Edited and prompted differently from what was shown; later unlisted | **Avoid**: real answers, labelled cuts |
| Google Play, preview video rules ([support.google.com](https://support.google.com/googleplay/android-developer/answer/9866151)) | At least 80% real app experience; no fingers; captions | **Borrow** the 80% floor |
| Linear, changelog ([linear.app/changelog](https://linear.app/changelog)) | Short clips with tilted 3D screens and drift; some clips are a six-word type card | **Borrow** the short type card. **Avoid** the tilt and drift |
| Karri Saarinen, Linear, on showing real screenshots ([x.com/karrisaarinen/status/1603088513536245760](https://x.com/karrisaarinen/status/1603088513536245760), [x.com/karrisaarinen/status/1715085201653805116](https://x.com/karrisaarinen/status/1715085201653805116)) | Show the real product, not an illustration of it | **Borrow** |
| Notion AI page ([notion.com/product/ai](https://www.notion.com/product/ai)) | A still, straight-on window on a flat field; live typing; a "Thinking" state left in | **Borrow** keeping the app's own waiting state |
| Things 3, App Store preview ([apps.apple.com](https://apps.apple.com/us/app/things-3/id904237743)) and features page ([culturedcode.com/things/features](https://culturedcode.com/things/features/)) | Full-screen captured UI with no device frame, closing on the logo; still-camera clips on the site. Its 2026 film uses tilted renders | **Borrow** the frameless capture and closing mark. **Avoid** the tilted renders |
| Arc and Dia films ([youtube.com/watch?v=y7koAGLf0EE](https://www.youtube.com/watch?v=y7koAGLf0EE), [newsletter.failory.com](https://newsletter.failory.com/p/lights-camera-arction)) | Technique not checked frame by frame: **UNVERIFIED** | No borrowing until checked |
| On "AI slop" design ([dev.to](https://dev.to/nuzairb/how-ai-slop-design-is-killing-your-brand-3g4i)) and SaaS motion examples ([advids.co](https://advids.co/blog/30-best-saas-motion-graphic-video-examples-to-inspire-creativity)) | Gradients, glows, floating devices and abstract shapes read as generic | **Avoid** |

### 3.1 Techniques Film A borrows

1. A still, straight-on frame for every shot.
2. The real app on screen within the first five seconds (at 0:03 in the 30 s film, 0:02.25 in the 15 s).
3. The real app fills most of the film (18 of 30 seconds); type cards fill the rest. A store-preview cut drops the cards to meet Google Play's 80% rule.
4. Real-time typing of the question, recorded, not animated.
5. Real streaming at the speed it happened.
6. A label on the UI beat: real answer, recording date, sequence shortened.
7. Plain cuts, or the app's own cross-fade timing when one surface replaces another.
8. Type cards of one to eight words in the app's own type on the app's own surface.
9. Works muted: every word is on screen.
10. One music bed, no sound effects.
11. A clean account with no personal data; no hands, no cursor.
12. Nothing dated by fashion: no effect that marks the year.

### 3.2 Techniques Film A avoids

Tilted or 3D screens; glowing pills; gradients; shortening without a label; text held too briefly to read (every card holds at least two seconds); abstract graphics standing in for the product; a faster-than-real answer.
