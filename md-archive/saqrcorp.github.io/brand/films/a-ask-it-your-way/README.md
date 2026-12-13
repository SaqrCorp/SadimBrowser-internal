# Film A: "Ask it your way" / «اسأل بطريقتك»

**Status:** brief, 2026-12-09. **Not animated, not produced.** The film has no people and no live filming: it is the real Wasl app plus plain type cards, in the app's own design language, with music the founder makes himself in Soundtrap. It meets the founder's rule of 2026-12-09 that every ad is graphic or motion graphic only, with no people, hands, rooms or camera footage ([`../MOTION_GRAPHICS.md`](../MOTION_GRAPHICS.md)).

**Rules that bind this film:** [`../MOTION_GRAPHICS.md`](../MOTION_GRAPHICS.md) (structure, safe zones, reading time, tools, plain language); [`DESIGN_LANGUAGE.md`](DESIGN_LANGUAGE.md) (what the film may look like); `brand/MARKETING_PLAN.md` §4 (tone), §5 (identity and how Wasl appears on screen), §11 (checklist); the proof rule in `brand/SAQR_TECH.md` §5.

**What is in this folder**

| Path | What |
|---|---|
| `README.md` | This brief: scripts, storyboard, motion spec, layouts, capture, toolchain, music |
| `DESIGN_LANGUAGE.md` | The app's design language, what the app never does, research with links |
| `frames/` | 32 style frames (the Arabic UI frames captured with the Standard Arabic question on 2026-12-09; the English UI frames still show the earlier mixed question until they are captured again): `{en,ar}-{16x9,9x16}-{1-open … 8-end}.png`, 1920 x 1080 and 1080 x 1920 |
| `compare/` | 16 side-by-side pictures, Arabic: each style frame beside the app capture it came from |
| `reference/` | The ten Arabic app captures the comparisons use |

**The answers in the frames are layout references, not the film's answer.** On 2026-12-09 the live service had no model online and its bot check blocks automated browsers, so the frames were captured from a local build of SaqrCorp/Wasl at the same commit, answering through GPT-OSS on Groq (the Arabic frames: GPT-OSS 20B, the first answer to the Standard Arabic question in each format). The film's answer must be captured by a person on the live service (§7).

---

## 1. One line

- **EN:** The real Wasl app, still and straight on: a plain question a student would ask, typed live, and Wasl's real answer streaming in.
- **AR:** تطبيق وصل الحقيقي، ثابتًا ومن الأمام: سؤال بسيط يطرحه طالب، يُكتب أمامك، وإجابة وصل الحقيقية تظهر كلمة بعد كلمة.

**Film line:** "Ask it the way you'd say it." (`MARKETING_PLAN.md` §3.2)

**Why it still works without people:** the typed question itself is the person: a question the viewer has asked, in their own words, answered in front of them. No card names a language (founder, 2026-12-09).

**Arabic register (founder, 2026-12-09):** the Arabic film uses Modern Standard Arabic only, on every card, in the typed question and in any subtitles. No Egyptian Arabic.

---

## 2. Every on-screen line

The Arabic film uses Modern Standard Arabic throughout (`MARKETING_PLAN.md` §12 decision 4).

| # | Where | EN | AR (Modern Standard Arabic) |
|---|---|---|---|
| L1 | Open card | Ask it the way you'd say it. | اسأل كما تتكلم. |
| L2 | The question, typed | Explain opportunity cost with an example from everyday life. | اشرح لي تكلفة الفرصة البديلة بمثال من حياتنا اليومية |
| L3 | Label on the UI beat | Real answer from Wasl. Recorded [date]. Sequence shortened. | إجابة حقيقية من وصل. سُجّلت في [التاريخ]. اللقطات مختصرة. |
| L4 | Line card | Free to try. | جرّبه مجانًا. |
| L5 | End card | Wasl, by Saqr Tech | وصل من صقر تك |
| L6 | End card address | wasl.sqr.workers.dev | wasl.sqr.workers.dev |

- **L2 is typed live** by the founder on the day, one question per film in that film's language: plain English in the English film, plain Standard Arabic with no English word in the Arabic film. The wording may change to whatever he would really type, as long as it stays a short coursework question.
- **L4 needs the guest allowance on screen.** Every ad line describes something Wasl does on screen in that film (`MOTION_GRAPHICS.md` §8). In a guest session the panel under the composer shows the free messages left, so the UI beats show what L4 says. If the capture is made in an account, L4 is dropped and the end card follows the answer. L4 never appears in a store cut (Google Play bars "Free" in preview copy).
- **The answer is whatever Wasl writes.** The film shows it as it came and claims nothing about how Wasl writes beyond what is on screen.
- **[date]** is the day of the live capture, written as the app writes dates in that language (for example "2027-01-12" or «12 يناير 2027»).

---

## 3. The 30-second film

Cut points sit on an 80 BPM grid (one beat 0.75 s, one bar 3 s) so the music and the picture meet without stretching anything (§9.3). If the finished track has another tempo, move each cut to its nearest beat; never speed up or slow down the UI.

| Beat | Time | Frame | Picture | On screen | Sound |
|---|---|---|---|---|---|
| 1 | 0:00 to 0:03 | 1-open | Type card on `--bg` | L1 | Silence |
| 2 | 0:03 to 0:06 | 2-home | The Wasl home screen, whole window; the greeting rises in as the app draws it | The app only | The bed enters, one instrument |
| 3 | 0:06 to 0:10.5 | 3-question | The composer, still crop (16:9) or the phone layout (9:16); the question typed at real speed | L2 being typed | The pulse enters with the first key |
| 4 | 0:10.5 to 0:12 | 4-sent | The bubble springs out of the composer; the app's waiting state | L2 in the bubble | A soft accent on the send |
| 5 | 0:12 to 0:18 | 5-answer | The answer streaming, word by word, at real speed | L3 | The full bed |
| 6 | 0:18 to 0:21 | 6-read | The finished answer, held still | L3 | The bed continues |
| 7 | 0:21 to 0:24 | 7-line | Type card on `--bg` | L4 | Back to one instrument |
| 8 | 0:24 to 0:30 | 8-end | End card: the Wasl character, L5, L6 | L5, L6 | The resolving chord rings out; silence from 0:29.5 |

The app is on screen from 0:03 to 0:21: 18 of 30 seconds. A store-preview cut, if one is ever made, drops beats 1 and 7 to meet Google Play's 80% rule and Apple's screen-captures-only rule, and is exported at 886 x 1920 for current iPhones (`MOTION_GRAPHICS.md` §5).

## 4. The 15-second film

9:16 only (`MARKETING_PLAN.md` §5.6: the 15 s film is for vertical feeds), so every UI shot is the uncropped phone layout and needs no establishing shot.

| Beat | Time | Frame | Picture | On screen | Sound |
|---|---|---|---|---|---|
| 1 | 0:00 to 0:02.25 | 1-open | Type card | L1 | The bed, one instrument, from the first frame |
| 2 | 0:02.25 to 0:05.25 | 3-question | The question typed; the send at the end of the shot | L2 | The pulse; accent on the send |
| 3 | 0:05.25 to 0:09.75 | 5-answer | The answer streaming | L3 | The full bed |
| 4 | 0:09.75 to 0:12 | 7-line | Type card | L4 | One instrument |
| 5 | 0:12 to 0:15 | 8-end | End card | L5, L6 | The resolving chord; silence from 0:14.5 |

Every card holds at least 2.25 s. L1 at six words needs 2 s at the BBC's 0.33 s a word (`MOTION_GRAPHICS.md` §4).

---

## 5. Storyboard

Arabic 16:9 and 9:16 shown; the English frames are the same names with `en-`. Each comparison in `compare/` puts the style frame beside the raw app capture; on 16:9 an outline marks the crop.

| Frame | 16:9 | 9:16 | Notes |
|---|---|---|---|
| 1-open | ![](frames/ar-16x9-1-open.png) | ![](frames/ar-9x16-1-open.png) | The app's home greeting with its date, composer and suggestions removed and its title set to L1 at `--text-hero`. No character: gold marks one thing, and the end card has it |
| 2-home | ![](frames/ar-16x9-2-home.png) | ![](frames/ar-9x16-2-home.png) | The establishing shot: the whole app, nothing cropped. 16:9 shows the sidebar empty (fresh account or guest) |
| 3-question | ![](frames/ar-16x9-3-question.png) | ![](frames/ar-9x16-3-question.png) | 16:9: a still 1.5x crop after the establishing shot (Apple allows a zoom only after one). 9:16: whole phone layout |
| 4-sent | ![](frames/ar-16x9-4-sent.png) | ![](frames/ar-9x16-4-sent.png) | The bubble and the app's own waiting state. One and a half seconds; whatever the app shows while it waits is what the film shows |
| 5-answer | ![](frames/ar-16x9-5-answer.png) | ![](frames/ar-9x16-5-answer.png) | Mid-stream, the caret visible. The label (L3) in the app's quiet pill: bottom band on 16:9, top on 9:16 |
| 6-read | ![](frames/ar-16x9-6-read.png) | ![](frames/ar-9x16-6-read.png) | The answer complete and held. The label stays |
| 7-line | ![](frames/ar-16x9-7-line.png) | ![](frames/ar-9x16-7-line.png) | L4, same card as frame 1 |
| 8-end | ![](frames/ar-16x9-8-end.png) | ![](frames/ar-9x16-8-end.png) | The Wasl character from the app's own markup in its greeting pose, L5 at `--text-hero`, L6 at `--text-sm` muted |

Comparisons: [`compare/`](compare/) (`ar-16x9-*.png`, `ar-9x16-*.png`).

---

## 6. Motion spec

Every value is a token from `DESIGN_LANGUAGE.md` §1.4. At 30 fps one frame is 33.3 ms: 150 ms is 4.5 frames (round to 5), 200 ms is 6, 300 ms is 9, 450 ms is 14.

| Moment | What moves | Duration | Easing | Source |
|---|---|---|---|---|
| Any cut between shots | Nothing: a plain cut | 0 | none | Apple app previews |
| Type card text (frames 1, 7) | The text fades in on a card that is already on screen; no movement | 300 ms | `--ease-out` | `fade-in` keyframe |
| Type card leaving | Plain cut to the next shot | 0 | none | |
| Home greeting (frame 2) | Recorded from the app: the greeting rises 14 px and fades in; the composer follows 90 ms later | 450 ms | `--ease-out` | `.home__greeting`, `rise-lg`, `2 x --stagger` |
| Typing (frame 3) | Recorded: the founder types at his own speed; the app's caret blinks | caret 1 s | app | `textarea` |
| Send (frame 4) | Recorded: the bubble springs out of the composer; the answer row rises in | 300 ms | `--ease-spring`, `--ease-out` | `send-pop`, `rise-lg` |
| Stream (frame 5) | Recorded: each new word fades in; earlier words never move | 200 ms per word | `--ease-out` | `.stream-word`, `word-in` |
| Label in (frame 5) | Fades in once, at the first word | 200 ms | `--ease-out` | `fade-in`, `--duration-base` |
| Label out | Leaves with the cut after frame 6 | 0 | none | |
| Line card to end card (7 to 8) | The app's cross-fade: L4 fades out, then the character, L5 and L6 rise in together as the greeting does | out 150 ms, in 450 ms | `--ease-in`, then `--ease-out` | `crossFade`, `fade-out`, `rise-lg` |
| End card | Held still to the last frame. No zoom, no pulse, no eye movement | | | |

**Shortening.** Between frames 3, 4, 5 and 6 time is removed with plain cuts (the wait before the first word; the middle of the stream). This is why L3 says "Sequence shortened". Nothing inside a shot is sped up.

**Reduced motion.** With the app's reduced-motion setting, `--rise` and `--rise-lg` are 0 and the entrances become fades. The capture keeps the app's normal motion; the type cards and end card may be rendered either way, but one film uses one choice throughout.

---

## 7. Layouts

### 7.1 16:9 (1920 x 1080, 30 fps)

- **Capture:** desktop browser window with the page at 1280 x 720 CSS pixels and a device scale of 3 (a 3840 x 2160 recording), light theme, the app's text size at its default. Frames 1 and 2 use the whole window scaled to 1920 x 1080.
- **Crops (frames 3 to 6):** a still 853 x 480 CSS window from the same recording, scaled to 1920 x 1080 (1.5x). The window does not move during a shot. In the reference, Arabic crops started at x 76 (y 196 for the composer, y 56 or 72 for the chat); English at x 352. Measure again on the live capture.
- **Label:** a band of `--bg` along the bottom of the crop with the pill centred in it, so the label never covers the answer.

### 7.2 9:16 (1080 x 1920, 30 fps)

- **Capture:** Wasl's phone layout at 360 x 500 CSS pixels and a device scale of 2.5 (900 x 1250). Placed 1:1, never scaled, at 90 px from the start edge and 220 px from the top of a 1080 x 1920 canvas filled with `--bg`.
- **Label:** the pill 100 px from the top, centred.
- **Safe area:** the label sits 100 px from the top; the UI runs to 1470 px. The question in the composer and the first lines of the answer must sit in the upper 60% of the frame (`MOTION_GRAPHICS.md` §3). If the live capture puts the composer lower, capture the phone layout at a shorter height (for example 360 x 420 CSS pixels) and move it up. Before export, lay each platform's current template over the frame, TikTok's Arabic (RTL) file for the Arabic film.
- **Never** crop a vertical film out of the 16:9 capture (`MARKETING_PLAN.md` §5.4).

---

## 8. Capture on the live service

1. Choose the day. Test the question once on a different day; do not keep the test (`MARKETING_PLAN.md` §11).
2. Use a guest session (needed for L4, §2) or a fresh account with no other chats, memories, name or photo. No extensions, bookmarks or other tabs in the browser profile.
3. Light theme, language set to the film's language (the Arabic film in Arabic, the English film in English), default text size.
4. Start the screen recording at the size in §7. Reload the page so the greeting is recorded as it enters.
5. Type the question yourself, at your own speed, in one go. Send.
6. **Keep the first answer.** If it is wrong, malformed or unhelpful, do not regenerate it for the film: fix the product or choose another question on another day. (One reference run on 2026-12-09 returned a comparison card with misaligned columns; that answer could not be used.)
7. Do not touch the mouse or the keyboard until the answer ends. No scrolling during the stream.
8. Save the raw recording, the chat's share link and the date. They are filed with the project and shown to anyone who asks.
9. Record the 16:9 and 9:16 captures as two separate sends on the same day, each the first answer in its own fresh session. Guests have three messages a day: plan the sessions.

---

## 9. Toolchain and music

### 9.1 Free tools

| Tool | Use | Trade-off |
|---|---|---|
| **Remotion** | Type cards, label, end card and the final assembly, written in React with the app's own `tokens.css` and keyframes imported as they are | Renders HTML and CSS frame by frame in Chrome, so the tokens and easings are exact, not imitated. Free for individuals and for companies of up to 3 people; larger teams need a company licence ([remotion.dev/docs/license/pricing](https://www.remotion.dev/docs/license/pricing.md)). Needs Node and some code |
| **Motion Canvas** | The same cards, as an alternative | MIT licence ([github.com/motion-canvas/motion-canvas](https://github.com/motion-canvas/motion-canvas/blob/main/LICENSE)), so no seat limit. It draws to its own canvas, not with CSS, so every token, the fonts' Arabic shaping and the easing curves must be rebuilt by hand and checked against the app; Arabic text rendering there is **UNVERIFIED** |
| **DaVinci Resolve** (free version) | Cutting the captures to the beat grid, the music, the loudness meter, the export | No CSS easings: use it for cuts only, never to animate. Its built-in music, titles and templates are not used |

Recommended: Remotion for everything drawn, Resolve for the edit and the mix. If Saqr Tech grows past three people before the film is rendered, check Remotion's licence again or switch to Motion Canvas.

### 9.2 Soundtrap: what the terms say

- **Ownership.** Soundtrap's creator terms (Soundtrap AB, rest of the world, effective 2023-07-01) say a user's content is "generated, owned and controlled solely by you"; Soundtrap claims no ownership ([soundtrap.com/legal/terms/creator/world](https://www.soundtrap.com/legal/terms/creator/world)). Soundtrap was sold by Spotify back to its founders in 2023 (press reports; snippet).
- **Loops.** Soundtrap's loops are royalty free for commercial use with no attribution, but may not be distributed on their own or repackaged ([support article](https://support.soundtrap.com/hc/en-us/articles/205503122-Can-I-Use-Soundtrap-Loops-for-Commercial-Purposes), [blog](https://blog.soundtrap.com/what-is-royalty-free-music/)). Demo Projects may not be used. Freesound loops inside Soundtrap are CC0: usable, but they are not your authorship.
- **Account.** Do not make the track on an education account; those are for educational use only.
- **Machine learning.** Soundtrap's ML tools do not generate open-ended music, and user recordings are not used to train them ([support article](https://support.soundtrap.com/hc/en-us/articles/40920344138514-Machine-Learning-in-Soundtrap-for-Music-Makers)).
- **Ads.** No clause naming advertising or sync use was found; ownership of your content is the basis for using it in an ad. **UNVERIFIED** beyond that.
- **Content ID.** YouTube does not accept Content ID claims on material that contains production loops or non-exclusive samples ([support.google.com/youtube/answer/2605065](https://support.google.com/youtube/answer/2605065)), and distributors such as DistroKid refuse royalty-free samples for it. So the track cannot be registered for Content ID if it uses any Soundtrap loop, and someone else using the same loop may file a false claim. The remedy is a dispute citing Soundtrap's terms and the project file.
- **Export.** WAV (16-bit, 44.1 kHz) only on paid plans; the free plan and Sound Starter export MP3 320 kbps or OGG only ([support article](https://support.soundtrap.com/hc/en-us/articles/360012418214)). 48 kHz or 24-bit export is **UNVERIFIED**. Resolve resamples to the film's 48 kHz on import.

### 9.3 Music brief (for the founder, in Soundtrap)

- **Mood:** quiet and clear, with some curiosity; the app's own temperament. Warm and small in scale.
- **Tempo:** 80 BPM recommended (one bar is exactly 3 s, so the cuts in §3 and §4 fall on beats). Anything from 76 to 92 BPM works if the cuts are moved to its grid.
- **Instruments:** one lead played plainly (piano, nylon guitar or oud) over a soft pulse (a muted kick or a shaker). No vocals.
- **30 s edit:** silent 0:00 to 0:03; the lead alone from 0:03 (the app opens); the pulse joins at 0:06 (the first key); a soft accent at 0:10.5 (send); the full bed at 0:12 (the first word); back to the lead alone at 0:21 (line card); a resolving chord at 0:24 (end card) that rings out, silent from 0:29.5.
- **15 s edit:** the lead from 0:00; the pulse at 0:02.25 (the question); accent at the send; full bed at 0:05.25; lead alone at 0:09.75; resolving chord at 0:12, silent from 0:14.5. Write it as its own arrangement, not a fade of the 30 s.
- **Do not:** risers, drops, whooshes, impacts, glitch effects, typing or click sounds, stock "oriental" scales, any melody, chord pattern or sample taken from another track.
- **Mix and master:** about -14 LUFS integrated, true peak no higher than -1 dBTP, measured on the final film mix in Resolve's loudness meter. Platforms turn louder mixes down, so nothing is gained above that.
- **Deliver:** WAV of each edit (paid plan), or MP3 320 if on the free plan; stems for lead and pulse.

### 9.4 Proof of authorship (keep with the film's files)

- [ ] The Soundtrap project, never deleted, on a personal (not education) account.
- [ ] Its version history or dated saves from first idea to final mix.
- [ ] Every recorded take and the stems exported separately.
- [ ] A list of every loop used, with its name, or "none". No Demo Project content.
- [ ] Export files with their dates, and the plan the account was on at the time.
- [ ] A one-line note: "Composed and produced by [name] in Soundtrap, [dates]. Assigned to Saqr Tech for all media." Signed by the founder, so the company holds the rights even though the founder made it.

---

### 9.5 Budget

| Item | Cost | Notes |
|---|---|---|
| Type cards, label, end card | 0 | Remotion, free for a company of up to 3 people (`MOTION_GRAPHICS.md` §6) |
| UI capture | 0 | The operating system's screen recorder on the live service |
| Edit, captions, loudness, export | 0 | DaVinci Resolve, free version |
| Fonts | 0 | Sora and IBM Plex Sans Arabic, SIL Open Font Licence |
| Music | 0 in cash | The founder's track in Soundtrap; WAV export needs a paid plan (§9.2) |
| Time | About 2 working days | Half a day for the capture and a test on another day, 1 day for the edit in two languages and three cuts, half a day for checks |

Nothing is bought. No cast, location, consent forms or camera.

## 10. Done when

- [ ] No frame contains a person, hand, room or camera footage.
- [ ] The answer is the first real answer from the live service, captured at real speed, dated, with its share link and raw recording saved.
- [ ] Every frame matches `DESIGN_LANGUAGE.md`: no colour, shape, duration or easing outside the app's tokens; still camera; no cursor, hand or sound effect.
- [ ] 30 s in 16:9 and 9:16, 15 s in 9:16, each in EN and AR.
- [ ] L3 on every UI beat, with the date filled in.
- [ ] The Arabic lines read and approved by the founder as a native speaker.
- [ ] Watched on a phone, muted, in daylight: every word readable.
- [ ] Each card holds at least 2 s and 0.33 s a word; each platform's safe-zone template checked over the 9:16 frames (`MOTION_GRAPHICS.md` §3 and §4).
- [ ] Every line checked against the plain-language list in `MOTION_GRAPHICS.md` §8; L4 only with the guest allowance on screen.
- [ ] Music proof filed (§9.4); loudness about -14 LUFS, peak at most -1 dBTP.
- [ ] Journal post ready for the same day (`MARKETING_PLAN.md` §7.1).

## 11. Open questions

1. **Live capture.** The live service had no model online on 2026-12-09. The film waits until it answers.
2. **The wordmark.** Wasl has no vector wordmark, only 171 x 57 PNGs, so the end card typesets the name beside the character. If a vector wordmark is drawn, it replaces L5's "Wasl" / «وصل».
3. **The English reference frames** still show the earlier mixed Arabic and English question. They are replaced when the English film is captured with L2 in English.
4. **End card against `MARKETING_PLAN.md` §5.3.** Saqr Tech films still end on ink with the lockup; Wasl films end on the app's own surface. Confirm.
5. **Remaining open decisions:** withdrawing the 66 s video; the company film after June 2027; EN and AR released the same day (`MARKETING_PLAN.md` §12).
