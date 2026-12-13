# Wasl UI principles

The rules Wasl's interface is held to, each one checkable on a screenshot or in the computed styles, with the
research behind it. The look itself (tonal surfaces, pills, gold as the one accent) is in `docs/ARCHITECTURE.md`,
"Accessibility and design", and `.agents/memory/calm-chat-ui.md`. Every value below is a token in
`apps/web/src/styles/tokens.css`.

## The rules

1. **Targets.** Every control is at least 24 px on a fine pointer (WCAG 2.5.8) and at least 44 px on a coarse one
   (Apple HIG 44 pt, Material 48 dp). A control that keeps a compact look on a phone gets an invisible hit area
   (`::before` in `layout.css`), never a smaller target.
2. **Body text.** Reading text is at least 16 px; form fields on touch are at least 16 px so iOS does not zoom.
   The smallest step, `--text-xs`, is 12 px at the default text size and 13 px in an Arabic interface.
3. **Arabic reading.** Right-to-left message text is 17 px (`--text-read-rtl`) with a line height of at least 1.8
   (`--leading-rtl`), whatever the density. No letter-spacing on Arabic, and no italics: emphasis is weight.
4. **Line length.** The chat column holds 50 to 75 characters a line (about 48rem, as ChatGPT and Claude do).
5. **Direction.** The layout follows the interface language: Arabic right to left throughout, English always left
   to right (`.agents/memory/rtl-layout.md`); text reads in its own direction: an answer's blocks and the user's
   message take the direction of most of their words (`textDir`), so an Arabic line that opens with "API" stays right
   to left; titles and short labels use `dir="auto"`. A list of titles in mixed scripts keeps one edge (`text-align: match-parent`). Only an answer's words take
   their own direction; its steps, cards, sources, notices and actions follow the interface. A field the user types in starts on the interface language's side until it
   holds a letter (`typingDir`), and a filled-in Latin value in an Arabic sentence is isolated (`isolateLtr`). Icons
   that point (chevrons, arrows, send) turn with the direction; icons that depict (a clock, a folder) do not. Code is
   always left to right and monospace. Stylesheets use logical properties only (`apps/web/test/bidi.test.tsx`).
6. **Motion.** Durations are Material 3's steps: 100 ms for a press, 150 to 200 ms for a control, 300 ms for a
   surface that moves (sheet, drawer, dialog), 450 ms only for the greeting. Reduced motion zeroes them all
   (WCAG 2.3.3). What rises in leaves the way it came (`rise-lg-out`, `pop-out`, `usePresence`); a loop runs only
   under `prefers-reduced-motion: no-preference`, since the loop tokens are not zeroed; one element, one movement.
   Only transform and opacity animate per frame (a layout change is FLIPped, `components/flip.ts`; a scrim is its own
   layer). No pulsing or glowing status dots: work in progress is an icon and words, a shimmer, `.pulse` (a short
   sliding line beside words) or a `Skeleton` in the shape of what comes.
7. **One primary action per view.** Gold marks it (send, the focused field, links); primary buttons are ink.
8. **Streaming never moves the reader.** The view follows a streaming answer only while the reader is at the
   bottom; scrolling up stops it and offers Jump to latest with the count of new lines. A long answer is never
   scrolled past its own start.
9. **Contrast and focus.** Text 4.5:1, large text and control edges 3:1 (WCAG 1.4.3, 1.4.11); a visible focus ring
   of at least 2 px that nothing covers (2.4.7, 2.4.11, 2.4.13).
10. **Rails show they scroll.** A row that scrolls sideways fades over its last 2rem at the inline end
    (`--rail-mask`), so a cut-off chip reads as more to come.
11. **Errors stay in place.** A failure shows where the answer would have been, in plain words, with the way out
    beside it: any failure worth retrying offers "Try again" (it continues a partial answer, else answers again; an
    answer that stopped short of complete offers Continue and Try again side by side, and one called done with no
    words is shown as that failure, never a silent done),
    a server fault also offers an email to support with the detail filled in, and the no-model notice links to
    `/status` on the web. Technical detail is folded. Wording follows `docs/VOICE.md`. A failure is calm: the
    muted surface (`.notice`), an icon for what happened and the words, with the action inside the notice; no
    danger colour, tint or border, which is kept for destructive actions (Delete and the danger menu items).
12. **Reflow.** Everything works at 320 px wide and with WCAG 1.4.12 text spacing, with no sideways page scroll.
13. **One digit system per answer.** An answer written in the interface language's script shows that language's
    digits (Arabic: ٠-٩, «٫», «٬», «٪»), any other answer Western ones, in its prose, tables, list numbers and
    citations; code, maths, links, names such as "GPT-4", phone numbers and rich cards keep theirs. Copy and Export
    give what is shown (`packages/core/src/digits.ts`, `features/chat/digits.ts`).

## Reference patterns

Patterns the leading chat products share, which Wasl follows unless a rule above says otherwise:

- A centred column about 48rem wide (ChatGPT, Claude; Gemini about 760 px; Open WebUI 58rem).
- Your messages in a soft bubble at most 90% wide at the end of the column; answers as plain text on the page.
- A composer as a large rounded box (Open WebUI `rounded-3xl`) with tools in a bar under the text.
- Code blocks with the language and Copy in a header (sticky in Open WebUI), always left to right.
- Citations as small numbered pills in the text, and a "N sources" pill with favicons under the answer
  (Perplexity, Open WebUI).
- Answer actions revealed on hover on a desktop, always shown under the newest answer.
- Suggestions as buttons, and a specific first prompt rather than a blank page (NN/g).
- Up arrow in an empty composer edits your last message; Enter during IME composition never sends.
- Following the stream only within a few pixels of the bottom (Open WebUI, MUI X Chat: 5 to 50 px).

## Sources

- NN/g: [AI chatbot design guidelines](https://www.nngroup.com/articles/ai-chatbots-design-guidelines/),
  [prompt suggestions](https://www.nngroup.com/articles/prompt-suggestions/),
  [explainable AI](https://www.nngroup.com/articles/explainable-ai/),
  [AI hallucinations](https://www.nngroup.com/articles/ai-hallucinations/).
- Apple Human Interface Guidelines: [buttons](https://developer.apple.com/design/human-interface-guidelines/buttons),
  [typography](https://developer.apple.com/design/human-interface-guidelines/typography),
  [motion](https://developer.apple.com/design/human-interface-guidelines/motion).
- Material 3: [structure and targets](https://m3.material.io/foundations/designing/structure),
  [corner radius scale](https://m3.material.io/styles/shape/corner-radius-scale),
  [motion tokens](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md),
  [bidirectionality](https://m3.material.io/foundations/layout/bidirectionality-rtl).
- WCAG 2.2: [Understanding documents](https://www.w3.org/WAI/WCAG22/Understanding/) for 1.4.3, 1.4.10, 1.4.11,
  1.4.12, 2.3.3, 2.4.7, 2.4.11, 2.4.13 and 2.5.8.
- Arabic: [W3C Arabic layout requirements](https://www.w3.org/TR/alreq/),
  [bidi in HTML](https://www.w3.org/TR/html-bidi/),
  [no obliques in Arabic](https://thoughtbot.com/blog/do-not-use-obliques-in-arabic).
- Reading: [Baymard on line length](https://baymard.com/blog/line-length-readability),
  [MUI X Chat scrolling](https://mui.com/x/react-chat/behavior/scrolling/).

## Audit, 2026-12-06

Screens captured in English and Arabic, light and dark, at 1366, 768 and 390 px wide (home, a finished and a
streaming answer, an error, the model picker, Settings and the phone drawer), against the rules above.

| Finding | Fix | Files |
| --- | --- | --- |
| Code in an Arabic interface lost its monospace font: `:lang(ar)` matched every element and outranked `code, pre` | The Arabic family is set on the body and on elements that declare Arabic, inside `:where()` | `styles/base.css` |
| Arabic chat titles in the sidebar and search hung off a ragged far edge beside English ones; an Arabic project name put its folder after it | Titles keep the list's edge (`match-parent`) with even padding; `dir="auto"` moved onto the project name | `styles/sidebar.css`, `styles/search.css`, `features/sidebar/ProjectList.tsx` |
| A citation pill could start a line, and the full stop after it could land alone on the next | A no-break space before the marker; the pill is inline, not an inline-block, and a step darker | `features/chat/citations.ts`, `styles/message.css` |
| Phone targets under 44 px: the composer bar (32 to 36 px), code and table Copy (32), sources toggle (28), steps toggle (24) | Invisible 44 px hit areas on a coarse pointer | `styles/layout.css`, `styles/message.css` |
| Arabic small text at 12 px; compact density took Arabic reading to 1.55; italics slanted Arabic letters | `--text-xs` 13 px in an Arabic interface; Arabic message text 17 px at 1.8 or more; emphasis by weight in RTL text | `styles/tokens.css`, `styles/message.css`, `styles/base.css` |
| "Technical details" used the browser's triangle, which did not turn in RTL and matched nothing else | The steps' chevron, turned by direction and state | `styles/base.css` |
| The phone's starting points and Settings tabs were cut off with no sign they scroll | A fade at the inline end (`--rail-mask`) | `styles/tokens.css`, `styles/home.css`, `styles/settings.css` |
| Motion durations (220, 320, 480 ms) were off any scale | Material 3 steps: 100, 150, 200, 300, 450 ms | `styles/tokens.css` |
| The first visit asked nothing and Personalization was a wall of fields nobody found | A five-screen welcome before the first chat: one question per screen, every one optional with Skip, choices as native radios and checkboxes in fieldsets (arrow keys, named groups), focus on each question, a live tone sample, 44 px chips | `features/welcome/`, `styles/welcome.css` |
| The five-screen welcome dialog packed tone, address, Arabic variety and length onto one screen, sat over the app, and the first visit opened in English for Arabic speakers whose browser was in English | A quiet full page with one control per screen (name, 4 tones, address only in Arabic, 8 interests, done), focus on each heading, Enter and Escape, phone actions above the keyboard; the first language from the country, then the browser, then the time zone | `features/welcome/`, `styles/welcome.css`, `hooks/useAutoLocale.ts`, `packages/core/src/locales.ts` |
| Help was an email link in the right-click menu; nothing in the app explained what Wasl can do or how | A Help center from the sidebar and the menu: what it can do with examples, how to, privacy, questions, Contact us | `features/help/`, `features/sidebar/Sidebar.tsx`, `features/contextMenu/appMenu.ts` |
| The Help panel scrolled without a keyboard way in (axe `scrollable-region-focusable`) | The tab panel is focusable | `features/help/HelpDialog.tsx` |
| Offline, a returning visitor saw the browser's error page | An offline shell opens the app, which says it cannot reach Wasl and offers Try again | `public/sw.js`, `services/pwa.ts` |
| The landing pages gave no way to reach a person | The footer gives the contact address in both languages | `features/site/SiteFrame.tsx`, `features/site/content/` |

Seen and left for later:

- A table's copy button sits alone on a row above the table; it could join the table's top edge.
- Thumbs up and down show under a failed answer, where there is nothing to rate.
- Your message's actions are always visible on touch, where an answer's show only under the newest one.

## Audit, 2026-12-07: right to left

Superseded the same day: the owner asked for Arabic to be right to left throughout and English to stay left to
right, so "Mirror the layout" was removed and an answer's rows now follow the interface. The first row below and the
"Kept on purpose" note describe the old, unmirrored layout.

Every screen in Arabic, with Mirror the layout off and on, at 1366 and 390 px (home, a finished, streaming and failed
answer, every Settings tab, /admin, /status, the legal and public pages, sign-in, guest, the welcome, the menus,
search, slash modes, find, rename, the document panel and Spotlight). Glyph order was checked by measuring
character positions, not by eye.

| Finding | Fix | Files |
| --- | --- | --- |
| Mirror off: an Arabic answer's text sat at the right while its trail, step and live cards, Python outputs, sources, stopped note, error and Try again sat at the left | The `<article>` takes the answer's direction (`answerDir`, else the question's); the actions row keeps the layout's; the app's labels in the answer's rows keep plaintext | `features/chat/AssistantMessage.tsx`, `styles/base.css` |
| "/", "149" or an empty line in the composer, search, rename and other fields started at the left of an Arabic interface, mirrored or not | `typingDir`: `auto` once a field holds a letter, else the language's direction | `i18n/index.tsx` and each field |
| An Arabic sentence that opens with a filled-in file name, model or English chat title (`{name} محميّ بكلمة مرور`) read left to right as a whole | `translator` isolates Latin values in a right-to-left language (FSI ... PDI) | `i18n/index.tsx` |
| A percentage on /admin put "٪" to the right of its number on a page that is not mirrored, unlike Intl's | The Arabic letter mark after "٪", as Intl writes it | `i18n/ar.ts` |
| The Paymob integration-ID fields put their Arabic placeholder at the left | `dir="auto"` while empty, `ltr` once a number is typed | `features/admin/PaymentsSection.tsx` |

Kept on purpose: with the layout not mirrored, the app's Arabic labels line up with the layout (left), beside their
icons, rather than at the right; aligning them to their own start would split menus and notices from their icons.

Seen and left for later:

- An output card's file name is always left to right (`OutputCard.tsx`), so an Arabic name's extension sits at the right.

## Audit, 2026-12-07: motion

Every surface that animates (the portals, dialogs, toasts, menus, the composer, messages, the sidebar, Settings),
read against the tokens and rule 6, and compared with Open WebUI (dialogs in only, 200 ms) and LibreChat (dialogs
200 ms both ways; toasts drop in over 240 ms and fade out over 120 ms).

| Finding | Fix | Files |
| --- | --- | --- |
| Toasts (new version, save failed, Undo after a delete) vanished at once, and the Undo toast lost its words as it went | `Toast`: rises in, drops back out with `rise-lg-out` over 200 ms, keeps its words while leaving, inert meanwhile | `components/Toast.tsx`, `styles/layout.css`, `styles/base.css`, `app/Shell.tsx`, `features/chat/useChatActions.tsx`, `features/update/NewVersionToast.tsx` |
| A full-screen dialog on a phone rose in and only faded out | It drops back down with `rise-lg-out` | `styles/dialog.css` |
| The live badge's pulse, a refreshing card's spinner and a document tab's writing dot kept looping with reduced motion | Each loop under `prefers-reduced-motion: no-preference` | `styles/live.css`, `styles/document.css` |
| A sent message rose with its row and sprang with its bubble at once (about 20 px, opacity twice) | The bubble springs; only the rest of the row rises | `styles/message.css`, `styles/motion.css` |
| A fresh message kept its `translate` after landing (`both`), which makes it the containing block of anything fixed inside | `backwards` | `styles/message.css`, `styles/motion.css` |
| The sidebar's swipe rule outranked the chat title's own transition, so its colour snapped and its lean took the swipe's spring | The swipe rule leaves the title alone; the title has one transition for colour and lean | `styles/sidebar.css`, `styles/motion.css` |
| Tips used 220 ms and `ease-out` written out, off the scale | `rise` at `--duration-base` | `styles/hints.css` |
| The typing caret's 1 s blink was written in place | `--duration-caret` | `styles/tokens.css`, `styles/message.css` |
| A Settings tab opened where the last one was scrolled to, and on a phone the chosen tab could sit out of view | Each tab opens at its top; the chosen tab scrolls into view, smoothly only with motion allowed | `features/settings/SettingsDialog.tsx` |
| A deleted, swiped or archived chat vanished and the rows below jumped | The row stays through its exit (a fade, or it carries on out the way it was swiped), then the rows below glide up with `translate` (FLIP); Undo makes it rise back in | `components/useLeavingRows.ts`, `components/flip.ts`, `features/sidebar/{Sidebar,ChatItem,ProjectList,useSwipeAction}`, `styles/sidebar.css` |
| The desktop sidebar animated `margin-inline-start`, reflowing the chat every frame | The sidebar slides with `translate`; the chat takes its width once and glides from its old place (FLIP); a closing sidebar leaves the layout at once | `styles/sidebar.css`, `app/Shell.tsx`, `components/flip.ts` |
| Phone sheets animated a `100vmax` box-shadow scrim, repainting the page | A fixed scrim layer that only fades; sheets move by `translate` only | `styles/tools-menu.css`, `styles/chat.css` |
| The slash menu, quote, problem line and attachment chips had no exit; the trail and sources closed at once | `usePresence` exits on `composer-sink` and `pop-out`; the chips after a removed one slide into place; the trail and sources fold shut before hiding | `features/composer/{SlashMenu,ComposerLines,AttachmentTray,Composer}`, `features/chat/{Sources,live/Trail}`, `styles/{composer,layout,sources,reasoning}.css` |
| Glowing and pulsing gold dots marked work in progress (live status, plan "now", document and workspace writing, unread, model picker, `.pulse`, the splash), and gold glows sat behind sign-in, the hero and the focused composer | Every state is an icon and words or a shimmer; the plan's "now" is a still solid marker; `.pulse` is a short sliding line, still with reduced motion; the splash shows Wasl waking; the composer shows a crisp 2px focus line; `--gold-glow` removed | `styles/{tokens,base,message,rich,document,workspace,notifications,auth,site,composer,chat}.css`, `features/chat/live/LiveStatus.tsx`, `features/documents/PanelChrome.tsx`, `features/workspace/FileTree.tsx`, `features/chat/ModelPicker.tsx`, `app/App.tsx`, `features/auth/StatusScreen.tsx` |
| Loading said "Loading…" or showed a dot, and the content jumped in | One `Skeleton` primitive drawn in each surface's layout, shown after 180 ms; content fades in | `components/Skeleton.tsx`, `styles/skeleton.css`, sidebar, chat, search, Settings, account, developers, status and pricing |
| Lists appeared all at once | Sidebar chats (after loading), notifications, Settings sections and portal content cascade in by `--stagger`, once per row | `styles/skeleton.css`, `styles/settings.css`, `features/sidebar/Sidebar.tsx` |
| A Settings search result was outlined in gold | A tint that fades | `styles/settings.css` |

Seen and left for later:

- The desktop document and workspace panels still animate `margin-inline-end` (`document-in`, `workspace-in`); the
  sidebar's FLIP would fix them.
- Opening a project in the sidebar does not animate, and a chat moved to a project jumps.
- Messages do not fade in after the chat skeleton; the account overview's values swap in without a fade.
- Dialog backdrops animate opacity over a `backdrop-filter` blur.
- `.shimmer`'s loop is declared outside the no-preference query (reduced motion stops it).

## Audit, 2026-12-07: voice conversation

The new voice view, read against these rules and the voice modes of ChatGPT
(https://help.openai.com/en/articles/8400625-voice-mode-faq), Gemini Live
(https://support.google.com/gemini/answer/15274899) and Claude
(https://support.anthropic.com/en/articles/11101966-using-voice-mode-on-claude-mobile-apps).

| Finding | Fix | Files |
| --- | --- | --- |
| A state shown only by the orb's pose and colour would fail rule 1 and WCAG 1.4.1 | Every phase has words in a `role="status"` line (WCAG 4.1.3) beside the pose | `features/voice/VoiceView.tsx` |
| Wasl speaking with no way to stop it fails WCAG 1.4.2 | Mute, End, Escape, and Space or a held orb to interrupt | `features/voice/VoiceView.tsx`, `useVoiceKeys.ts` |
| Small round controls on a full-screen view | Every control is `--control-lg` (44 px; WCAG 2.5.8) | `styles/voice.css` |
| The orb's breathing and speaking pulse loop | Only under `prefers-reduced-motion: no-preference` | `styles/voice.css` |
| Captions of mixed Arabic and English | Each caption is `dir="auto"`, the layout stays as the page sets it | `features/voice/VoiceView.tsx` |

Seen and left for later:

- With Wasl's dictation the user's caption appears only once the turn is transcribed; live words need streaming
  recognition.
- A spoken turn looks like a typed one in the chat; a small "spoken" tag would help.


## Audit, 2026-12-08: long chats

A chat of 600 and of 1,000 messages, opened, scrolled and answered in a production build in headless Chromium, with
traces and the CPU profile (numbers in `docs/RELIABILITY.md`, "Long chats on screen").

| Finding | Fix | Files |
| --- | --- | --- |
| Every streamed word restyled the whole page (about 5 s of style work an answer, frames p95 150 ms) in long chats | `html:has(.app)` and its kin became `html[data-frame="app"]`; `.message__actions:has(...)` a class | `styles/base.css`, `styles/layout.css`, `app/useAppFrame.ts`, `features/chat/MessageActions.tsx` |
| A long chat took 2.3 s to open and scrolled with frames up to 341 ms | Only the messages near the view are drawn; the rest are slots at their last height, with their text for find and screen readers | `features/chat/window/` |
| A long attachment filled the tray, the stored chat and every later request | Kept on the device with its start in the chat; the tray scrolls, counts, and offers Remove all | `features/composer/`, `services/files/fileStore.ts` |

## Audit, 2026-12-08: the agent at work and the home

The chat run with a scripted three-tool answer (search, read a page, calculate) in English and Arabic, light and dark,
at 1280 and 390 px; the reasons and sources are in `docs/AGENT_INTERFACE.md`.

| Finding | Fix | Files |
| --- | --- | --- |
| A running tool was named three times: the trail line, the step row and the status line | The trail line says it, with the run's time after 2 s; the status line steps aside for tools | `features/chat/live/{Trail.tsx,activity.ts}`, `features/chat/AssistantMessage.tsx` |
| The trail showed the failure icon beside a step still running | `summarise(steps, live)` leaves a running step out | `features/chat/live/activity.ts` |
| A gold ring spun round Stop while it answered | Removed; Stop's tooltip names Esc | `styles/composer.css`, `features/composer/Composer.tsx` |
| Every step row had a badge repeating its title | Only "Corrected" keeps one | `features/chat/{AgentSteps,ImageReadStep}.tsx` |
| A finished run did not say how long it took | "Worked for 34s · …" on the trail (`Message.ms`) | `hooks/useConversation.ts`, `packages/core/src/stored.ts` |
| Nothing said a message typed while it answers is queued | The placeholder says so | `features/composer/Composer.tsx`, `i18n/` |
| The live trail line wrapped on a phone and split "5 s" | One line cut at its end; the time never wraps | `styles/reasoning.css` |
| A welcome that was only a greeting repeated the title | The moment's line stands instead (`onlyGreeting`) | `packages/core/src/welcome.ts`, `features/home/useHome.ts` |
| An English title in the Arabic "Pick up" pill lost its start | The title is cut on its own | `styles/home.css` |

## Audit, 2026-12-08: hands-on stability

Wasl used on purpose badly (two tabs, offline, Back, a lost session, a busy model) in English and Arabic, light and
dark, at desktop and phone width; method, sources and the server-side findings in `docs/RELIABILITY.md`,
"Hands-on audit".

| Finding | Fix | Files |
| --- | --- | --- |
| A question sent from a second tab vanished when the first tab's answer finished, or stayed stored but out of sight | The save version moves only with a copy the page takes; the rebased path runs on to the newest message | `services/chatStore.ts`, `hooks/useChats.ts` |
| An ended session on a server with guest chat left an empty guest home with no word why | Sign-in opens and says the session ended; Back keeps guest chat | `hooks/useAccount.tsx` |
| Queued messages were dropped without a word on reload, Back or close | The browser asks first while one waits | `features/chat/queue/useMessageQueue.ts` |
| Try again on an answer that failed before any word kept the failure as version 1/2 | The empty failure is replaced | `domain/chat.ts`, `hooks/useConversation.ts` |
| "time ¹ ." with the stop floating, both directions; "[1][2]" read backwards in Arabic | The marker hugs the word, a hairline before the pill and none after; each citation isolated | `features/chat/citations.ts`, `styles/message.css` |

Seen and left for later: a first message sent offline from the new-chat page fails instead of queuing; the
ended-session notice carries a check mark; Sora's full stop sits a hairline off in Arabic answers.

## Audit, 2026-12-08: the Planner

The Planner's day, week and month in English and Arabic, light and dark, at 1280 by 800 and 390 by 844, against the
rules above and the references in docs/ARCHITECTURE.md, "Planner".

| Finding | Fix | Files |
| --- | --- | --- |
| The day drew the same timed items twice, in the list and on the hours, beside each other | One column: tasks without a time, then the hours; a task given a time leaves the list | `features/planner/{PlannerBody,DayTasks}.tsx`, `dayList.ts` |
| Overdue tasks were a red heading with a long date that wrapped under the title in Arabic | "2 tasks from earlier days", folded, no warning colour; the day short («٦ ديسمبر») and kept on one line | `features/planner/DayTasks.tsx`, `calendar.ts` (`shortDay`) |
| The hours scrolled in a pane inside the page (a second scrollbar on a phone and on a desktop), opened at 15:00 at night | No inner pane: the hours flow in the page's scroll under the sticky bar; on today they start an hour before now, the earlier ones folded behind Earlier hours | `features/planner/{DayTimeline,PlannerBody}.tsx`, `styles/plannerDay.css`, `timeline.ts` (`hoursWithNow`, `shownHours`) |
| Hour labels sat on their grid lines, and in Arabic the blocks touched the label column | Each line starts after the label gutter, the label centred beside it; the blocks keep a gap from the gutter | `styles/plannerDay.css` |
| Close the day's time field read "09:00 AM" beside a sentence saying "09:00" | A list of half hours written by `clockText`, the Planner's own clock (24-hour in English, the locale's in Arabic) | `features/planner/CloseDay.tsx` |
| The month was a list of buttons with no grid semantics; arrow keys did nothing | An ARIA grid on a `<table>`: one tab stop, arrows in reading direction, Home, End, Page Up and Page Down | `features/planner/MonthGrid.tsx` |
| Weekday names in the Arabic month sat off their column (the app's plaintext bidi) | Placed with flex, which follows the page's direction | `styles/plannerCalendar.css` |
| A dialog's steps had no visible title | Each step of Close the day has its heading and a close button | `features/planner/CloseDay.tsx` |

## Audit, 2026-12-09: craft at the end of an answer

| Finding | Fix | Files |
| --- | --- | --- |
| A tip arrived in the same frame the answer ended, beside its follow-ups and the suggested reply, so three things appeared at once while the eye was on the last line | The tip waits until the chat has sat quiet for 1.2 s (`HINT_SETTLE_MS`), and never shows if the user starts writing first | `features/hints/HintBubble.tsx` |
| Typing the first letter removed the tip in one frame, jumping the messages under the user's fingers | The tip sinks back the way it came (`usePresence`, `composer-sink`), with its words kept while it leaves | `features/hints/HintBubble.tsx`, `styles/hints.css` |

## Audit, 2026-12-09: the guest's security check

A signed-out guest on the live site, against the rules above ("Keep what the user made", calm errors, nothing that
moves the page before the user acts).

| Finding | Fix | Files |
| --- | --- | --- |
| A guest's home showed Cloudflare's security box before anything was typed, taking the page's attention; the script and its frame loaded on every visit | Nothing of Turnstile loads with the page; the check runs invisibly on Send, the message waits in the box, and a box shows in a small sheet above the composer only when Cloudflare wants a person, with one sentence and Cancel; a failure keeps the message and offers Try again | `features/guest/{GuestCheck.tsx,useGuestSend.ts}`, `features/auth/useBotCheck.ts`, `services/botCheck.ts`, `hooks/useGuest.ts`, `styles/guest.css` |

Seen and left: the console's "OTS parsing error ... WOFF 2.0" warning comes from Turnstile's own challenge frame
(Wasl's 24 font files all decode cleanly); it now shows only while a check runs.

## Audit, 2026-12-09: failed answers

Every way an answer can end in failure (the gateway's `ERROR_CODES`, a dropped connection), read against rule 11 and
`docs/VOICE.md`; the busy notice drawn with the app's stylesheets in English and Arabic, light and dark and the kids
look. `apps/web/test/answerFailure.test.tsx` holds it: every code, every language, every sheet.

| Finding | Fix | Files |
| --- | --- | --- |
| A failed answer sat in a red-tinted box with a red icon, louder than the answer it replaced, and every `ErrorNotice` did the same | `.notice` is the muted surface with a muted icon; red stays on destructive actions only | `styles/layout.css` |
| The icon was the same alert for every cause, so the tint did the telling | An icon per code (`FAILURE_ICON`: an hourglass for busy, `wifi-off` for a dropped connection, a shield for a withheld answer) | `features/chat/{AnswerFailure.tsx,failureCodes.ts}` |
| Try again and Continue sat apart under the notice | The next step is inside the notice, under the sentence | `features/chat/AnswerFailure.tsx`, `styles/message.css` |
| "This model is busy answering other people" and "The model ran into a problem" gave the model a crowd and feelings | What happened to the answer and what to do: "The answer could not start because demand is high right now. Try again in a moment." («تعذّر بدء الإجابة لأن الطلب مرتفع الآن.») | `i18n/en.ts`, `i18n/ar.ts` |
| A stored `too_many_requests` answer read the account API's "Too many requests" | Each code reads its own `error.<code>` sentence (`FAILURE_KEY`) | `features/chat/failureCodes.ts` |
| A failed tool step's title and badge were red; Wasl's error badge was red and shook on a loop | The text tone with `circle-exclamation-point`; a muted badge and one shake | `styles/message.css`, `styles/character.css`, `features/chat/AgentSteps.tsx` |

## Audit, 2026-12-09: one thing after an answer

The craft audit's finished answer in English and Arabic, against rule 7 and `docs/AGENT_INTERFACE.md`.

| Finding | Fix | Files |
| --- | --- | --- |
| Three things arrived as an answer ended: the follow-up pills, the composer showing the first one as a reply to take with Tab, and a smart tip | Only the follow-ups appear: the composer's placeholder suggestion, its Tab button and its line in Shortcuts are removed, and every tip passes `answerQuiet`, held through the answer's start, end and follow-ups for the next calm moment (another chat or version) or dropped after 10 minutes | `features/composer/Composer.tsx`, `hooks/useShortcuts.ts`, `features/chat/ChatView.tsx`, `features/hints/{hints,hintStore,useHintSignals}.ts`, `styles/{composer,tokens}.css` |
| A tip on screen before Regenerate or a follow-up press came back at that answer's end | An answer's start sets the tip aside | `features/hints/hintStore.ts` |

## Audit, 2026-12-09: digits in answers

The craft audit saw an Arabic answer (dark theme) with «٩٠٪» beside "30%". The owner chose one digit system per answer,
set by the interface language (rule 13).

| Finding | Fix | Files |
| --- | --- | --- |
| An Arabic answer mixed Arabic-Indic and Western digits, even inside one number («٣0») | The answer's prose, tables and picture captions drawn in one system, decided from the whole answer; the prompt asks for it too | `packages/core/src/{digits,digitText}.ts`, `features/chat/{digits.ts,Markdown.tsx,AssistantMessage.tsx}`, `router/systemPrompt.ts` |
| Citation numbers were Latin digits in an Arabic answer (left for later on 2026-12-06) | They follow the answer («١» on the page, «[١]» in a copy), still isolated | `features/chat/digits.ts` |
| Ordered lists counted "1. 2. 3." beside Arabic-Indic words | `data-digits` on the answer gives its lists `arabic-indic` markers; cards keep their own list style | `styles/message.css` |
| Copy, Share and Export would have given other digits than the page | They give the shown digits (`shownDigits`); a table's CSV and Find use Western digits, for spreadsheets and typing | `features/chat/{sheet/useMessageSheet.tsx,exportMarkdown.ts,table.ts,find/find.ts,window/MessageSlot.tsx}` |

## Audit, 2026-12-09: mixed Arabic and English answers

A fixed Arabic answer imported into the Arabic interface at 1280 and 390 px wide: a paragraph with English terms,
prices and percentages, a table, lists whose items open with an English label, a quote, a phone number, a date and a
chart.

| Finding | Fix | Files |
| --- | --- | --- |
| A block's direction came from its first letter, so an Arabic line that opened with an English word («**API**: متاحة في خطة Plus فقط») turned left to right: its bullet on the far side, its words out of order, the list's edge broken | Paragraphs, headings, list items, lists, quotes, tables, the whole answer, cards and the user's message take the direction of most of their words, the first word's on a tie (`textDir`) | `features/chat/rich/context.ts`, `features/chat/Markdown.tsx`, `features/chat/UserMessage.tsx` |
