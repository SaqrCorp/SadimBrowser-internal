# Motion-graphic ads for Wasl

**Status:** research and rules, 2026-12-09. Internal, not served by the site. `SAQR_TECH.md` and `MARKETING_PLAN.md` §12 win on conflict.

**The founder's rule (2026-12-09).** Saqr Tech does not film live action. No people, actors, hands, offices, rooms or phone camera footage. Every ad is graphic or motion graphic: animated type, flat shapes, illustration, and real Wasl screens (screenshots or screen captures of the live app, labelled as real) animated in an editor.

This file collects what the platforms, the app stores and the tool makers publish about short motion-graphic ads, and turns it into rules for the Wasl films. Each fact cites a source in the list at the end. "Opened" means the page was read on 2026-12-09. "Opened (reader)" means the direct request was refused and the same URL was read through a text reader. **UNVERIFIED** marks anything that could not be confirmed on the source page. No video was watched: every example in §7 is described from its page text.

---

## 1. What changes for Wasl

1. **The text carries the film.** Store previews play muted [AP1][GP1]. Meta's own advice is to build for sound off [ME3]. Every film must make sense with the sound off; the music adds to it.
2. **The first two seconds name the situation and show Wasl early.** Google's ABCD asks for the brand from the start [YT1]; TikTok asks for the proposition in the first 3 s [TT1]; Snap asks for the offer within 2 s [SN1]. Wasl films open on a card or a drawing that sets the situation, and the real app follows within 6 s at most.
3. **One message per film.** Google: "Avoid doing too much in your ad" [YT1]. Meta: ads "usually only have one call to action" [ME4]. Each Wasl film has one line, and it describes something Wasl does on screen in that film.
4. **Cards hold long enough to read.** Subtitle standards give about 0.33 s a word [BB1] and at most 20 characters a second, Arabic included [NF1][NF2]. TikTok's advice of 5 to 10 words a second [TT1] is two to three times faster than either, so the Wasl films follow the subtitle rate.
5. **A 9:16 master is made on its own.** Every platform takes 1080 x 1920 [YT3][LI1][TT2], and each draws its buttons and captions over different parts of the frame [ME4][TT2]. A vertical film is never cropped from a 16:9 one.
6. **Store previews are a separate product.** Apple allows only screen captures of the app with overlays [AP2]; Google Play wants at least 80% of the video to show the app [GP1]. A film built on type cards and drawings cannot be a store preview. If Wasl is listed on a store, its preview is cut from the UI captures alone (§5).
7. **Arabic is tested in the tool before the tool is chosen.** Only After Effects documents right-to-left Arabic animation on its own pages [AE1]. For Jitter, Rive, Cavalry and Canva it is **UNVERIFIED**. Wasl's films use code-based tools that render the app's own CSS in Chrome (§6).

---

## 2. Structure of a 15 to 30 second app ad

| Part | What the sources say | What the Wasl films do |
|---|---|---|
| **The first seconds** | ABCD, Attention: "Jump in: Get to the heart of the story faster" [YT1]. TikTok: "Prioritize your hook in the first 6 seconds" and "Introduce your content proposition in the first 3 seconds for better recall and awareness" [TT1]. Meta, with Nielsen: "up to 47% of the value in a video campaign was delivered in the first three seconds, while up to 74% of the value was delivered in the first ten" [ME1] (dated: the post cites 2015 data). Snap: an offer "within the first 2 seconds" [SN1] | The first frame is already readable: a card, a drawn draft, a counter or a list. No fade from black, no logo intro |
| **The brand** | ABCD, Branding: "Introduce your brand or product from the start and maintain that presence" [YT1]. Meta: "Consider showing brand or product imagery in the first few seconds" [ME2] and "Incorporate your brand message and identity early" [ME3] | The real Wasl app is on screen by 0:06 in every 30 s film and by 0:02.25 in every 15 s film. The app is the brand: its type, colour and character |
| **One message** | ABCD, Connection: "Avoid doing too much in your ad. Keep messaging and language focused and simple" [YT1]. Meta: "Don't communicate too many messages because ads usually only have one call to action" [ME4]. For an app ad, "Make the product the ad" [YT1]; Snap: "Show the app UI, features, and benefits" [SN1] | One line per film. The UI beat shows the thing the line says |
| **The end** | ABCD, Direction: "Include a call to action (CTA)" and "Present the ask after the context is set" [YT1]. TikTok: "end with a clear call-to-action" [TT1] | The end card: the Wasl character, "Wasl, by Saqr Tech" and the address. The platform's own button carries the action |
| **Length** | Google, Shorts: "For action-oriented ads, use 10-30 second vertical videos" [YT2]. LinkedIn: "15-30 seconds long, so they can qualify for all possible placements" [LI1]. Meta: "Consider delivering your message in 15 seconds or less" [ME3]. Snap: "around 5-6 seconds" [SN1] (2020) | A 30 s film and a 15 s cut of each. A 6 s cut (line card, one UI shot, end card) is worth testing on Snap and Shorts |
| **Polish** | TikTok lists a "DIY or not overly polished style" among its basics [TT1] | The films stay plain: the app as it is, flat type. Nothing is added to look expensive |

Google reports that ads following ABCD showed "as much as a 30% lift in short-term sales likelihood and a 17% lift in long-term brand contribution" (Google and Kantar, April 2021) [YT1]. This is Google's own claim about its own platform.

TikTok also recommends testing 3 to 5 creatives per ad group [TT1]. For Wasl that means two or three cuts of one film (different first frames), never three messages.

---

## 3. Formats and safe zones

| Platform | Ratios | Safe zone guidance |
|---|---|---|
| **YouTube** (in-stream, Shorts) | 1920 x 1080, 1080 x 1920, 1080 x 1080; 4:5 and 2:3 accepted for vertical [YT3]. In Shorts, horizontal assets "serve with blurred top and bottoms" [YT2] | "Universal safe zones" as reference images and PNG templates, with no numbers in the text [YT3]. Only the first 60 s plays in the Shorts feed; the action button appears 3 s in for App, Performance Max and Demand Gen campaigns and 10 s in for video view and reach campaigns [YT2] |
| **Meta** (Reels, Stories, Feed) | 9:16 for Reels and Stories; 1:1 and 4:5 for Instagram Feed [ME4] | For 9:16 keep the top, bottom and sides free of key elements; for 1:1 and 4:5 the bottom and sides. "If you're including disclaimers on your Reels ads, you should leave the bottom 40% of your ad free." On screens taller than 9:16 Meta may zoom (cropping outside the safe zone) or letterbox [ME4]. The often-quoted "14% top, 35% bottom" figures appear only on third-party sites: **UNVERIFIED** |
| **TikTok** | 9:16 recommended at 540 x 960 or more; 16:9 and 1:1 accepted; up to 10 min and 500 MB [TT2] | Downloadable safe-zone files, including a separate **Arabic (RTL) version** [TT2]. The files were not opened; their pixel values are **UNVERIFIED** |
| **LinkedIn** | 16:9, 1:1, 4:5 (recommended, 720 x 900) and 9:16 up to 1080 x 1920, under 30 fps [LI1] | Videos under 30 s "will loop until there are at least 30 seconds of playback" [LI1], so the last frame must cut cleanly to the first |
| **Snapchat** | | The safe-zone page did not render: **UNVERIFIED** |

**Rules for the Wasl films**

- Masters: 1920 x 1080 and 1080 x 1920, 30 fps. The 4:5 still is made from the 9:16 layout.
- In 9:16, the label and every card sit between 100 px and 1150 px from the top (the upper 60% of the frame). Meta asks for the bottom 40% to stay free when an ad carries a disclaimer [ME4], and the "real answer" label is one. The UI capture may run lower, but the lines a shot is about (the question, the first lines of the answer, the list item in a crop) sit in the upper 60%.
- Before each export, load the platform's current template (TikTok's RTL file for Arabic films) over the frame and check by eye.
- The film's last frame and its first frame both read on their own, for LinkedIn's loop.

---

## 4. Sound off, captions and reading time

**What the platforms report**

| Source | Finding |
|---|---|
| Meta, older post (2015 data) [ME1] | "most video ads in mobile feed are viewed without sound"; "41% of videos were basically meaningless without sound"; "captioned video ads increase video view time by an average of 12%"; "80% react negatively" when feed ads play loudly without warning |
| Meta, later post [ME3] | "Build for sound off. Delight with sound on." and "early results suggest that 70% of mobile video-watching is done with sound on." The two Meta posts disagree; both are undated in the text read |
| TikTok [TT1] | Sound is a basic; "Use captions or text overlays… We recommend displaying 5-10 words per second." No sound-off share was found |
| YouTube Shorts [YT2] | Sound "has been shown to increase conversions by over 20%. Also, consider using text overlays." |
| Snapchat [SN1] | "64% of Snapchat Ads are viewed with noise on" (Snap data, Q1 2019) |
| Apple [AP1] | "By default, app previews play with the sound muted, so consider using copy to add additional context." |
| Google Play [GP1] | Previews "may autoplay inline with muted audio up to 30 seconds"; "Use captions for preview videos." |

The shares of sound-on viewing differ by platform and year. The safe reading: every word that carries the message is on screen, and the music is made to be heard on TikTok and Shorts.

**Captions as files.** Meta takes `.srt` files named `name.[lang]_[country].srt`, with Arabic as `ar_AR`, and "Automated captions are only available in English" [ME5]. LinkedIn captions "Must be in SRT format" [LI1]. The Wasl films have no speech, so their words are burned into the picture as cards and labels; an `.srt` file is only needed if a later film adds a voice.

**Reading time**

| Standard | Rate |
|---|---|
| BBC subtitle guidelines [BB1] | "160-180 words-per-minute (WPM) or 0.33 to 0.375 second per word"; a "minimum period of around 0.3 seconds per word (e.g. 1.2 seconds for a 4-word subtitle)"; at least 1 s between subtitles, 1.5 s preferred |
| BBC R&D, 2015 [BB2] | Viewers rated about 175 WPM "about right", 230 "too fast", 115 "too slow". Ofcom advises 160 to 180 WPM; over 200 is hard |
| Netflix, English [NF1] | 42 characters a line, two lines at most, up to 20 characters a second for adults, 17 for children |
| Netflix, Arabic [NF2] | 42 characters a line, 20 characters a second (23 for SDH); no italics in Arabic; tanween on the letter before the alef because of line height |

**Rules for the Wasl films**

- A card holds at least 2 s, and at least 0.33 s for each word on it, whichever is longer.
- No card carries more than 42 characters on a line or two lines in total. The one exception is Film C's diagram caption, which holds 5.25 s for 15 words.
- No italics in Arabic. Tanween placed as Netflix's Arabic guide says.
- A label (the "real answer" pill) stays on screen for the whole UI beat.

---

## 5. App store preview rules

These apply only to a store listing. They are here because they are the strictest published rules for showing an app on screen, and the Wasl films already meet most of them.

**Apple** (App Review Guidelines 2.3 [AP3], app previews page [AP1], App Store Connect specifications [AP2])

- "previews may only use video screen captures of the app itself… You can add narration and video or textual overlays to help explain anything that isn't clear from the video alone" (2.3.4).
- "Stay within the app. App previews must show only content within the app itself. Don't film people interacting with a device, such as an over-the-shoulder angle or fingers tapping the screen" [AP1].
- "display fictional account information instead of data from a real person" (2.3.9). Previews "should not include prices" (2.3.7); metadata suits a 4+ rating (2.3.8).
- Allowed: "graphic elements, such as touch hotspots"; "Aim to use straightforward transitions, like dissolves and fades"; do not "imply functionality that your app doesn't include"; disclose when a feature needs a purchase, subscription or sign-in [AP1].
- "up to three app previews for each language… each preview can be up to 30 seconds long" [AP1].
- Specifications [AP2]: 15 s minimum, 30 s maximum, 500 MB; H.264 at 10 to 12 Mbps or ProRes 422 HQ; 30 fps maximum; `.mov`, `.m4v` or `.mp4`; stereo AAC at 256 kbps, 44.1 or 48 kHz. Current iPhones take **886 x 1920 portrait or 1920 x 886 landscape**; 1080 x 1920 is for iPhones with a home button. The default poster frame is at 5 s.

**Google Play** (Play Console help [GP1])

- One preview video, given as a YouTube link: no playlist, channel or timecode. Ads turned off on the video; public or unlisted; not age-restricted; embeddable.
- Show the core features "within the first 10 seconds". "Aim for at least 80% of the video to be representative of the user experience. Limit title screens, logos…" Only the first 30 s autoplays.
- "Do not include people interacting with the device (for example, fingers tapping…)."
- No "Best", "#1", "New", "Free" and no "Download now" style calls to action in the copy. No black bars beside a portrait video.

**For Wasl.** A store cut of Film A drops the open card and the line card (§3 of its brief), keeps the label, and is exported at 886 x 1920. "Free to try." never appears in a store preview. Wasl's capture rules (a fresh account, no personal data) already meet Apple 2.3.9.

---

## 6. Tools a small team can use

Free-tier facts are from each vendor's own page, read on 2026-12-09. Check again before relying on them.

| Tool | What the free tier allows | Limits and terms | Arabic |
|---|---|---|---|
| **Remotion** [RM1] | Free Licence for "an individual… an organization or team of individuals with up to 3 people", with the same features as the paid licence; selling what you make is allowed | "source-available… not open source"; codec patent fees are not covered. A company above three people needs a paid licence | Renders HTML and CSS in Chrome, so Arabic shaping and direction are the browser's: the same as the Wasl app |
| **Motion Canvas** [MC1] | Everything; MIT licence | Built "to create informative vector animations and synchronize them with voice-overs". Code only | Draws to its own canvas: **UNVERIFIED** for Arabic |
| **DaVinci Resolve** [DR1] | Free version: "8-bit video formats at up to 60fps in resolutions as high as Ultra HD 3840 x 2160" | Studio ($295) adds 10-bit, 120 fps and the AI tools. Watermark and commercial terms are not stated on the page: **UNVERIFIED** | Title tools not checked |
| **Jitter** [JT1] | Unlimited drafts, 3 workspace files, video, GIF and Lottie export at **720p, 30 fps**, 20 MB uploads | Removing the watermark needs Pro ($15 per editor a month, billed yearly), which also gives 1080p at 60 fps. Commercial terms **UNVERIFIED** | Its help article on Arabic returned 404: **UNVERIFIED** |
| **Rive** [RV1] | The Editor, 3 collaborative files, 1 project, 10 MB per imported asset | "Free exports play a Rive splash screen." Runtimes are MIT with "No royalties". Companies above $10M revenue must use Enterprise. Which plans export MP4, GIF and WebM, and whether video carries the splash, is **UNVERIFIED** | The text docs mention right-to-left ellipsis placement [RV2]; full Arabic shaping **UNVERIFIED** |
| **Cavalry** [CV1] | "really is free for individuals… no restrictions or payment needed"; needs a Canva account; Lottie export listed | Export limits and commercial terms **UNVERIFIED** | Not checked |
| **Canva** [CA1] | Templates, media library, 1 Brand Kit, 5 GB storage | Video export resolution, watermark and commercial terms **UNVERIFIED** (the help page returned 403) | Not checked |
| **Blender** [BL1] | Everything | "The GPL only applies to the Blender application and **not** the artwork you create with it" | Not checked |
| **LottieFiles** [LF1] | "unlimited preview, testing and sharing" and free library animations with basic edits | Individual plan $19.99 a month (yearly). Free export limits and commercial terms **UNVERIFIED** | Not checked |
| **Kdenlive** [KD1] | "Free and Open Source Video Editor", with automatic subtitle transcription | Licence not stated on the page: **UNVERIFIED** | Not checked |
| **Glaxnimate** [GX1][GX2] | Vector animation; exports Lottie, animated GIF, WebP and SVG; first stable release under KDE in March 2026 | GPLv3 or later | Not checked |
| **Natron** [NT1] | Node-based compositing | GPL; the project is "looking for developers and maintainers" | Not checked |
| **Haiku Animator** [HK1] | Open-sourced in August 2021 after the company closed; "Every project you create… is entirely yours" | AGPL. Its README says the codebase "has deep flaws". Not recommended | Not checked |
| **After Effects** (paid, for reference) [AE1] | | | The Universal Text Engine lets you "type, edit, and animate text in right-to-left languages such as Hebrew and Arabic", with mixed Arabic and Latin in order and a Hindi Digits option |
| **Fable** | The domain did not resolve: **UNVERIFIED** | | |

**Toolchain for the Wasl films**

| Job | Tool | Why |
|---|---|---|
| Type cards, labels, end card, drawn shapes, the Film D list move | **Remotion** | It renders the Wasl app's own `tokens.css` and keyframes in Chrome, so fonts, Arabic shaping, durations and easings match the app exactly. Free while Saqr Tech has three people or fewer |
| The same, if the team grows past three | **Motion Canvas** | MIT. Arabic must be tested first |
| Cutting UI captures to the beat grid, burned-in text check, loudness, export | **DaVinci Resolve** (free) | UHD at 60 fps is more than the films need. Used for cuts and the mix, never to animate |
| UI captures | The operating system's screen recorder | Real speed, nothing added |
| Music | Soundtrap, made by the founder | Film A's brief §9 |

Jitter's free tier (720p with a watermark) and Rive's splash screen rule both out final exports on the free plans. Either is fine for sketching a motion idea before it is built in Remotion.

**Before choosing any other tool:** set the three-line list from Film D (§1 of `wasl-d-every-letter-in-place.md`) in it, animate it, export it, and compare it letter by letter with the same list in Chrome.

---

## 7. Examples from software companies

Only pages that were opened are listed. No video was watched.

| Company | What the page shows | Source |
|---|---|---|
| **Stripe** | A freelance designer's case study of a Sessions 2025 launch video for social: storyboarded in Figma, animated in After Effects, close-ups of the UI. He dropped a line graph ("clarity often wins over complexity"), removed the dashboard sidebar so zooms read on a phone, built a table system so values could be swapped, and ended on a rotating globe. He reports 1.8M views on X | [EX1] |
| **Figma** | Config 2026's identity: static and motion assets made side by side, "Motion influences design, and design influences motion"; the motion was kept "looser, more collage-y" | [EX2] |
| **Figma** | The 2023 homepage used interactive Rive animations to show how the products work | [EX3] |
| **Headspace** | Nexus Studios has worked with Headspace since 2016, with 150+ characters and environments; the animation runs "everything from the brand's social media marketing to the in-app content" | [EX4] |
| **Notion** | A 15 s launch video for Notion Calendar on iOS, posted by @NotionHQ (directory entry only) | [EX5] |
| **Duolingo** | An in-app animation: a Rive state machine with 8 head and 8 body animations for 64+ variations, in a file under 1 MB | [EX6] |
| **Things** | Its App Store page has a preview video before the screenshots; not watched | [EX7] |

**What the Wasl films take from these.** Stripe's case study is the nearest to Wasl's films: real UI, cropped close, with parts of the screen removed so the text reads on a phone. The Wasl films crop with a still window and remove nothing from inside a capture; anything removed would make the "real answer" label untrue. Headspace and Duolingo show one character carrying a brand across ads and the app, which is the role of the Wasl character on the end card.

---

## 8. Plain language in every line

The founder's rule (2026-12-09): no stock advertising phrasing anywhere, in ad lines, titles, captions, briefs and PR text. Write the way a person describes what they saw: name the thing on screen and what it does. Example: "The answer lists its sources. Tap 1 and the page opens."

**Never use**

- English words and phrases: seamless, effortless, unlock, elevate, empower, supercharge, harness, leverage, delve, dive in, journey, game-changer, revolutionize, next-level, cutting-edge, robust, "in today's fast-paced world", "Meet Wasl", "say goodbye to", "whether you're X or Y", "not just X, but Y".
- Shapes: "X, not Y" contrasts; rhetorical questions as hooks; three adjectives in a row; a closing line that repeats the point.
- Arabic of the same family: «تجربة سلسة»، «بكل سهولة»، «ارتقِ»، «اكتشف قوة»، «عالم من»، «ثورة»، «لا مثيل له»، «الجيل القادم».
- The public-text rules from `AGENTS.md` and `SAQR_TECH.md` §6: no place or nationality, no list of the languages we speak, no version labels or roadmap promises, no claim of being honest or calm.

**Every ad line describes something Wasl does on screen in that film.** Film A's line describes the typed question; B's, the sources and the page that opens; C's, the file chip that stays; D's, the letters and lines in order. A situation card (B's margin note, C's page count, D's opening list) sets the scene and makes no claim.

**Check before release.** Read every line, caption and post aloud against the lists above. Rewrite any line that matches, then check again.

---

## Sources

All read on 2026-12-09.

- [YT1] https://support.google.com/google-ads/answer/14783551 (opened)
- [YT2] https://support.google.com/google-ads/answer/16041697 (opened (reader))
- [YT3] https://support.google.com/google-ads/answer/13547298 (opened)
- [TT1] https://ads.tiktok.com/resources/help/article/creative-best-practices (opened; updated June 2025)
- [TT2] https://ads.tiktok.com/resources/help/article/tiktok-auction-in-feed-ads (opened)
- [ME1] https://www.facebook.com/business/news/updated-features-for-video-ads (opened (reader); cites 2015 data)
- [ME2] https://business.meta.com/news/video-ad-best-practices/ (opened (reader))
- [ME3] https://business.meta.com/news/want-to-better-video-ads-for-mobile-well-show-you-how/ (opened (reader))
- [ME4] https://www.facebook.com/business/help/980593475366490/ (opened (reader))
- [ME5] https://www.facebook.com/business/help/1675722002698686 (opened (reader))
- [SN1] https://forbusiness.snapchat.com/blog/creative-best-practices-snapchat-for-business (opened; 2020-06-09)
- [SN2] https://businesshelp.snapchat.com/s/article/safe-zones (did not render: UNVERIFIED)
- [LI1] https://www.linkedin.com/help/linkedin/answer/a424737 (opened)
- [AP1] https://developer.apple.com/app-store/app-previews/ (opened)
- [AP2] https://developer.apple.com/help/app-store-connect/reference/app-information/app-preview-specifications/ (opened)
- [AP3] https://developer.apple.com/app-store/review/guidelines/ (opened)
- [GP1] https://support.google.com/googleplay/android-developer/answer/9866151 (opened)
- [BB1] https://www.bbc.co.uk/accessibility/forproducts/guides/subtitles (opened)
- [BB2] https://www.bbc.co.uk/rd/blog/2015-09-how-fast-should-subtitles-be (opened)
- [NF1] https://partnerhelp.netflixstudios.com/hc/en-us/articles/217350977 (opened)
- [NF2] https://partnerhelp.netflixstudios.com/hc/en-us/articles/215517947 (opened)
- [AE1] https://helpx.adobe.com/after-effects/desktop/add-text/create-and-edit-text-layers/creating-editing-text-layers.html (opened (reader))
- [RM1] https://www.remotion.dev/docs/license/faq (opened)
- [MC1] https://github.com/motion-canvas/motion-canvas (opened)
- [DR1] https://www.blackmagicdesign.com/products/davinciresolve/ (opened (reader))
- [JT1] https://jitter.video/pricing/ (opened (reader))
- [RV1] https://rive.app/pricing (opened (reader))
- [RV2] https://rive.app/docs/editor/text/text-overview (opened (reader))
- [CV1] https://cavalry.studio/en/ (opened (reader); the old pricing address redirects here)
- [CA1] https://www.canva.com/pricing/ (opened (reader))
- [BL1] https://docs.blender.org/manual/en/latest/getting_started/about/license.html (opened (reader))
- [LF1] https://lottiefiles.com/pricing (opened (reader))
- [KD1] https://kdenlive.org/ (opened)
- [GX1] https://glaxnimate.org/ (opened)
- [GX2] https://github.com/KDE/glaxnimate (opened)
- [NT1] https://github.com/NatronGitHub/Natron (opened)
- [HK1] https://github.com/HaikuTeam/animator/ (opened)
- [EX1] https://bartlomiejotlowski.com/stripe-sessions-2025-borderless-financial-accounts/ (opened)
- [EX2] https://www.figma.com/blog/the-visual-identity-behind-config-2026/ (opened)
- [EX3] https://rive.app/blog/figma-s-new-homepage-is-full-of-rive-animations (opened (reader))
- [EX4] https://nexusstudios.com/work/headspace/ (opened)
- [EX5] https://whatships.com/videos/notion-calendar-ios/ (opened)
- [EX6] https://rive.app/blog/duolingo-s-ai-powered-video-call-brings-lily-to-life (opened (reader))
- [EX7] https://apps.apple.com/us/app/things-3/id904237743 (opened (reader))
- Fable: https://www.fable.app/pricing/ (did not resolve: UNVERIFIED)
