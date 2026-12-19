---
name: motion-graphics
description: The website's feature scenes are explainer scenes drawn in the page (Karim, 2026-12-19), under the public SaqrCorp/SadimBrowser docs/design/MOTION-GRAPHICS.md: inline SVG whose markup is the last frame, played once by one engine, no text, mirrored for Arabic with a check or the pointer keeping its side, done within 5 s or with a pause control, at most 3,000 B brotli a scene and 2,500 B for the engine, no clip or screenshot in a home scene; built in public SaqrCorp/SadimBrowser #136.
---

# The website's scenes are drawn in the page

**Rule.** Karim approved SaqrCorp/SadimBrowser #135's recommendation on 2026-12-19: the website's feature scenes
are explainer scenes drawn in the page, under the public repository's `docs/design/MOTION-GRAPHICS.md`, adopted for
Sadim's site that day (it goes to the other Saqr sites once he has reviewed it for them). SaqrCorp/SadimBrowser #136
builds the home page's three: SShield stops an ad and two trackers, the tabs move into the sidebar and change space,
and a Tor request crosses three relays to the site.

- One scene, one sentence. The last frame says it alone, and the markup draws that frame, so no script, reduced
  motion and a hidden tab show it.
- Fills in the site's `light-dark()` tokens on the violet tint plate: no outline round a fill, no gradient, shadow or
  text. One SVG serves both languages; right to left mirrors the world, and a part marked `data-keep` (a check, the
  pointer) keeps its side.
- Every part is true to the product, and the scene's notes name each emphasis the product does not draw. SShield's
  button sits at the address field's inline end, where `features/SadimUrlbar.sys.mjs` puts it; its count is left out
  because a scene has no words.
- Plays once when 60% of it shows, rests on its last frame and replays only after leaving the screen. Done within
  5 s, or it needs a pause control (WCAG 2.2.2). No loops, scroll scrubbing, hover motion or sound.
- At most 30 named parts; a scene's SVG and timeline at most 3,000 B brotli, the engine at most 2,500 B, all inside
  the home page's 250,000 B.
- No clip, video or screenshot in a home scene. The screenshots prove each feature on the features page.

**Why.** Karim found the site's motion weak: outline wireframes with a little motion (SaqrCorp/SadimBrowser #135,
2026-12-19). #135's study (`docs/research/2026-12-19-motion-study.md` there) found that the old scenes did not explain
their idea: `requests` struck out ads already on the page, `tabs-fold` used arrows and showed no spaces, and `relays`
ended at the reader's own window. Drawn in the page, the scenes need no clip and no screenshot: the home page's
styles, scripts and fonts grow from 227,198 to 232,125 B brotli in English (232,679 B in Arabic), it fetches no clip
and about 100 to 160 KB fewer screenshot bytes, and on a phone it goes from 4.87 to 4.44 screens.

**How to apply.** Change a scene in the public SaqrCorp/SadimBrowser: `site/scenes/<name>.svg` (the last frame, with
its notes) and `site/scenes/<name>.js` (its timeline), `site/assets/motion.js` (the engine, the site's one script
that animates), `scene()` in `site/lib/icons.mjs` and `featureShow` in `site/lib/pages.mjs`. `site/tests/build.test.mjs`
runs each timeline as the engine does and checks both languages, the weights, that the story ends by 5,000 ms or its
row has a pause control, and that every part ends on its markup. Chromium does not match a `.scene-art` class rule
on a shape inside a `<use>` target: style the `<use>` and let its shapes inherit. A pull request that changes a scene
shows it (Karim's rule for pull requests, 2026-12-19): one GIF per scene, up to 12 s, 720 to 960 px wide, 12 to
15 fps and under 8 MB, made with ffmpeg's palettegen then paletteuse, its MP4 beside it, and its last frame in
English and Arabic, light and dark, on a desktop and at 390 px, each image with a line saying what to look at; the
author reviews them first for clipped text, a wrong direction in Arabic, a flash of the wrong state and banding. A
clip in place of a scene, a loop or a scene with words needs Karim.
