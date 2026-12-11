# Sadim: AI page actions in four browsers, tested by hand

Date: 2026-12-10. Research only; nothing here is shipped code. This file records how four browsers offer AI "page
actions" (summarise this page, translate, explain the selection, ask about this page): where the actions live, what
each one sends to the assistant, and the exact labels in English and Arabic. Section 5 compares them with Sadim's
Wasl panel.

Companion files: [behaviour.md](behaviour.md) (how the same browsers behave in everyday places) and
[chromium-browsers.md](chromium-browsers.md).

## 1. How this was tested

- **Versions** (each from `--version`): Brave 1.101.63 (`Brave Browser 159.1.101.63`, Chromium 159); Microsoft Edge
  159.0.4402.55; Opera 142.0.6098.32; Firefox ESR 153.9.0 (`Mozilla Firefox 153.9.0esr`, the base Sadim is built
  from, `upstream.txt`). Brave, Edge and Opera are the official Linux x86-64 `.deb` packages from each vendor's apt
  repository (`brave-browser-apt-release.s3.brave.com`, `packages.microsoft.com/repos/edge`, `deb.opera.com`).
  Firefox ESR is Mozilla's Linux build, with Mozilla's Arabic language pack.
- **Where.** Linux, a 1366 by 900 virtual display (Xvfb) with the Openbox window manager. Right clicks, drags and
  key presses came from `xdotool`; captures from ImageMagick `import -window root`.
- **Pages.** https://en.wikipedia.org/wiki/Riyadh and https://ar.wikipedia.org/wiki/الرياض. The selection was the
  first paragraph of each article.
- **Profiles.** A fresh profile for every run. No account was signed in and no credentials were entered.
- **Languages and schemes.** English runs used the light scheme. Arabic runs used `--lang=ar`, `LANGUAGE=ar` and
  `--force-dark-mode` (Chromium browsers), or the Arabic language pack with `intl.locale.requested` = `ar`,
  `ui.systemUsesDarkTheme` = 1 and `layout.css.prefers-color-scheme.content-override` = 0 (Firefox). Wikipedia kept
  its own light page colours in every dark run.
- **Firefox prefs.** A `user.js` turned on `browser.ml.chat.enabled`, `browser.ml.chat.menu`,
  `browser.ml.chat.shortcuts` and `browser.ml.chat.page`, and set `browser.ml.chat.provider` to
  `https://chatgpt.com`. These are Firefox's defaults except the provider, which is empty until the user picks one
  (`firefox.js:852-870`).
- **Citations.** `[S]` is our capture, embedded below. `GenAI.sys.mjs:N` and other Firefox paths are lines in the
  unpacked `omni.ja` of the shipped Firefox ESR 153.9.0 build; `GenAI.sys.mjs` is byte for byte the same as
  `browser/components/genai/GenAI.sys.mjs` in the pristine source. `genai.ftl:N` is
  `localization/en-US/browser/genai.ftl` in that `omni.ja`, and `ar genai.ftl:N` is
  `browser/localization/ar/browser/genai.ftl` in the Arabic language pack. Vendor pages are cited by URL in section 6.
  **UNVERIFIED** marks anything we did not see run.
- **Not captured.** Opera in Arabic: the Linux package ships no Arabic interface (no `ar.pak` in
  `/usr/lib/x86_64-linux-gnu/opera-stable/localization/`), so Opera ran in English on the Arabic page. Edge's
  "Summarize with Copilot" and "Send to Copilot" stopped at Microsoft's sign-in panel. Opera's panel stopped at its
  terms ("I AGREE" was not pressed). Edge's and Brave's keyboard shortcuts for the assistant were not checked.

Capture names are `<product>-ai-<view>-<en or ar>-<light or dark>-2026-12-10.png`. `firefox-esr` is ESR 153.9.0.

## 2. Where the actions live

| Place | Brave (Leo) | Edge (Copilot) | Opera (Opera AI, formerly Aria) | Firefox ESR 153 (AI chatbot) |
| --- | --- | --- | --- | --- |
| Page context menu (no selection) | Nothing for Leo [S] | "Summarize with Copilot" [S] | Nothing for AI; only "Translate to English" [S] | "Ask ChatGPT" submenu: "Summarize Page" with a "New" badge, "Open ChatGPT", "Remove ChatGPT" [S] (`GenAI.sys.mjs:778-955`) |
| Selection context menu | "Leo AI tools" submenu: Quick actions (Summarize, Explain), Rewrite (Paraphrase, Improve, Change tone, Change length), Create (Tagline, Social media) [S] | "Send to Copilot" [S] | Nothing for AI [S]. Opera's FAQ says the prompts are in the right-click menu (UNVERIFIED in this build) | "Ask ChatGPT" submenu: Summarize, Explain this, Quiz me, Proofread, "Remove ChatGPT" [S] |
| Popup on selection | None | A mini menu of icons: hide, more, Copilot, copy, search [S] | A popup: "Explore more", "Translate", then Search, Copy, Snapshot [S] | A sparkle button; hover opens Summarize, Explain this, Quiz me, Proofread, an "Ask ChatGPT..." box and "Hide chatbot shortcut" [S] (`GenAI.sys.mjs:430-640`) |
| Tab context menu | Not checked | Not checked | Not checked | "Ask ChatGPT" submenu with "Summarize Page" [S] (`tabbrowser.js:10537`, `GenAI.sys.mjs:966-984`) |
| Toolbar or sidebar | Leo icon in the toolbar; the panel offers "Summarize this page" and "Suggest questions..." [S] | "Chat" button at the right of the toolbar [S] | "AI" button at the top right [S] | Chatbot in the sidebar with a "Summarize page" button in its footer [S] (`chat.js:341-347`); right-clicking the sidebar's chatbot icon builds the same menu (`sidebar-main.mjs:360-365`) |
| Address bar or palette | Typing offers an "Ask Leo" row [S]; inside Leo, "/" lists commands (Explain, Paraphrase, Improve, Change tone, Create) [S] | Not checked | Not checked | None |
| Keyboard | Not checked | Not checked | Ctrl+O on Windows and Linux (Opera AI FAQ; UNVERIFIED) | Ctrl+Alt+X opens the chatbot sidebar ([behaviour.md](behaviour.md) section 12) |

| | |
| --- | --- |
| [Brave, selection menu with the Leo AI tools submenu open](../GALLERY.md) (`docs/research/img/brave-ai-ctx-selection-en-light-2026-12-10.png`) Brave: "Leo AI tools" on a selection, grouped as Quick actions, Rewrite and Create | [Brave, page context menu](../GALLERY.md) (`docs/research/img/brave-ai-ctx-page-en-light-2026-12-10.png`) Brave's page menu has no Leo item |
| [Edge, selection menu with Send to Copilot](../GALLERY.md) (`docs/research/img/edge-ai-ctx-selection-en-light-2026-12-10.png`) Edge: one item on a selection, "Send to Copilot" | [Edge, page menu with Summarize with Copilot](../GALLERY.md) (`docs/research/img/edge-ai-ctx-page-en-light-2026-12-10.png`) Edge: one item on a page, "Summarize with Copilot" |
| [Opera, popup after selecting text](../GALLERY.md) (`docs/research/img/opera-ai-selection-popup-en-light-2026-12-10.png`) Opera: "Explore more" and "Translate" in a popup on selection | [Opera, selection context menu](../GALLERY.md) (`docs/research/img/opera-ai-ctx-selection-en-light-2026-12-10.png`) Opera's right-click menu on a selection: no AI item |
| [Firefox ESR, selection menu with Ask ChatGPT open](../GALLERY.md) (`docs/research/img/firefox-esr-ai-ctx-selection-en-light-2026-12-10.png`) Firefox ESR: "Ask ChatGPT" on a selection, four prompts | [Firefox ESR, page menu with Summarize Page](../GALLERY.md) (`docs/research/img/firefox-esr-ai-ctx-page-en-light-2026-12-10.png`) Firefox ESR on a page: "Summarize Page" with a "New" badge, then "Open ChatGPT" |
| [Firefox ESR, selection shortcut popup](../GALLERY.md) (`docs/research/img/firefox-esr-ai-selection-shortcuts-en-light-2026-12-10.png`) Firefox ESR's selection shortcut: the four prompts and a free-text box | [Edge, mini menu on selection](../GALLERY.md) (`docs/research/img/edge-ai-selection-minimenu-en-light-2026-12-10.png`) Edge's mini menu on a selection: icons only, Copilot third |
| [Brave, address bar offering Ask Leo](../GALLERY.md) (`docs/research/img/brave-ai-urlbar-ask-leo-en-light-2026-12-10.png`) Brave's address bar: "history of riyadh - Ask Leo" | [Brave, Leo slash commands](../GALLERY.md) (`docs/research/img/brave-ai-leo-slash-en-light-2026-12-10.png`) Leo's "/" list: Explain, Paraphrase, Improve, Change tone |

More: [Firefox ESR tab menu](../GALLERY.md) (`docs/research/img/firefox-esr-ai-ctx-tab-en-light-2026-12-10.png`),
[Opera page menu](../GALLERY.md) (`docs/research/img/opera-ai-ctx-page-en-light-2026-12-10.png`),
[Leo attach menu](../GALLERY.md) (`docs/research/img/brave-ai-leo-attach-en-light-2026-12-10.png`) (Attach file, Screenshot, Open tabs, Bookmarks,
History).

## 3. What each sends, and whether the user confirms first

| Question | Brave (Leo) | Edge (Copilot) | Opera (Opera AI) | Firefox ESR 153 |
| --- | --- | --- | --- | --- |
| A selection action sends | The selection, after a "/summarize" command: the chat shows `/summarize` and the selected text, then the answer [S] | Blocked by sign-in in our run [S]; what it would send is UNVERIFIED | Blocked by Opera's terms in our run [S]; "Explore more" is meant to explain the selected text (opera.com/features/opera-ai) | The tab title and the selection, wrapped in a prefix: `I’m on page “<tabTitle>…</tabTitle>” with “<selection>…</selection>” selected.`, then the prompt text [S] (`genai.ftl:12`, `GenAI.sys.mjs:1077-1105`, `1118-1176`). The selection is cut to about 85% of the provider's URL limit less 500 characters (`GenAI.sys.mjs:1068-1072`) |
| A page action sends | The page content: Leo's notice says "the content of the webpage you are viewing or any text you highlight on a page ... will be sent to Brave servers" [S]; "Summarize this page" answered with a summary of the article [S] | "the current page, page title, open tabs, and browser history", chosen by Edge from the prompt (Microsoft's Copilot in Edge page) | The page content, when "Allow access to page content" is on and the user writes a message (Opera AI FAQ) | **Only the page address**, never the page text: "Update context with the page URL instead of the page content, so that no page-controlled text is placed in the prompt" (`GenAI.sys.mjs:1200-1212`). The prompt is "Please summarize the webpage at `<pageUrl>`..." [S] (`genai.ftl:17`); the provider fetches the page itself. Only `http` and `https` pages get a URL; other pages disable the item (`GenAI.sys.mjs:1184-1199`, `893-895`) |
| Other tabs, history | Only when attached from the "+" menu: Open tabs, Bookmarks, History [S] | Open tabs and history, unless "Allow Copilot to read context clues on the web" is off (Microsoft's page) | All tabs of a Tab Island when page content is on (Opera AI FAQ) | Never |
| How the text travels | To Brave's servers (Leo's notice) [S] | To Microsoft after sign-in (Microsoft's page) | To Opera, then OpenAI or Google (Opera's terms card) [S] | In the chatbot's address, `?q=` or a request header, loaded in the sidebar (`GenAI.sys.mjs:1403-1450`). ChatGPT and Claude submit it at once (`supportAutoSubmit`, `GenAI.sys.mjs:163, 177`) |
| Confirmation before anything is sent | A one-time notice, "Chat Privately with Brave Leo", with "I understand" [S]. After that, a click sends at once. Opening the panel attaches the page as a chip ("Riyadh - Wikipedia", with a close button) that the user can remove before asking [S] | Sign-in first: "Let's get you signed in. Sign-in is required to access Copilot in Edge." [S]. Microsoft says the first run "informs you or explicitly asks for your permission (depending on your region)" | Terms first: "Please agree to the following to get started" with "I AGREE" [S]. After "Explore more" the panel showed the page content switch off and the page chip struck through [S] | No step. The menu item or shortcut is the consent: the prompt is sent the moment it is clicked [S]. Picking a provider the first time is the only gate (`GenAI.sys.mjs:1384-1391`) |
| Answer without an account | Yes [S] | No [S] | Yes, per the FAQ; not reached in our run | Depends on the provider; ChatGPT answered both prompts without sign-in [S] |

| | |
| --- | --- |
| [Brave, Leo's first-use notice](../GALLERY.md) (`docs/research/img/brave-ai-leo-notice-en-light-2026-12-10.png`) Brave: the one-time Leo notice names what is sent | [Brave, Leo summarising the selection](../GALLERY.md) (`docs/research/img/brave-ai-leo-summarize-selection-en-light-2026-12-10.png`) Leo: `/summarize` with the selected text, then the answer |
| [Brave, Leo panel with the page chip](../GALLERY.md) (`docs/research/img/brave-ai-leo-page-chip-en-light-2026-12-10.png`) Leo's panel: the page is a removable chip above "Ask a question about the content of this page" | [Edge, Copilot sign-in panel](../GALLERY.md) (`docs/research/img/edge-ai-copilot-signin-en-light-2026-12-10.png`) Edge after "Send to Copilot": sign-in required |
| [Opera, AI panel asking to agree](../GALLERY.md) (`docs/research/img/opera-ai-panel-consent-en-light-2026-12-10.png`) Opera after "Explore more": terms, and "Allow access to page content" off | [Firefox ESR, Explain prompt sent to ChatGPT](../GALLERY.md) (`docs/research/img/firefox-esr-ai-explain-prompt-en-light-2026-12-10.png`) Firefox ESR, "Explain this": the tab title and the selection in tags, sent at once |
| [Firefox ESR, Summarize page prompt sent](../GALLERY.md) (`docs/research/img/firefox-esr-ai-summarize-page-prompt-en-light-2026-12-10.png`) Firefox ESR, "Summarize page": only the address goes, in `<pageUrl>` | |

The Firefox prompts, from `firefox.js:859-863` and `genai.ftl:12-29`:

| Prompt id | Label | Shown for | Text sent (start) |
| --- | --- | --- | --- |
| `summarize` | "Summarize" on a selection, "Summarize Page" on a page | Selection and page | "Please summarize the selection using precise and concise language..." or, for a page, "Please summarize the webpage at { $url }..." (`genai.ftl:14-17`, `GenAI.sys.mjs:1037-1052`) |
| `explain` | "Explain this" | Selection only (`contentType != 'page'`) | "Please explain the key concepts in this selection, using simple words. Also, use examples." |
| `quiz` | "Quiz me" | Selection only, and only with Gemini or in the US region (`firefox.js:862`) | "Please quiz me on this selection..." |
| `proofread` | "Proofread" | Selection only | "Please proofread the selection for spelling and grammar errors..." |
| `simplify` | "Simplify language" | Never in ESR 153: the string exists (`genai.ftl:18-20`) but no `browser.ml.chat.prompts.2` pref ships | "Please rewrite the selection using short sentences and simple words..." |

Our run showed "Quiz me" with ChatGPT although the region rule names the US; the region the test machine reported
was not checked.

## 4. Labels in English and Arabic

Exact strings as seen in the captures. Where Arabic was not available, the cell says so.

| Browser | Place | English | Arabic |
| --- | --- | --- | --- |
| Brave | Selection submenu | Leo AI tools | أدوات Leo للذكاء الاصطناعي |
| Brave | Groups | Quick actions; Rewrite; Create | إجراءات سريعة؛ إعادة الكتابة؛ إنشاء |
| Brave | Items | Summarize; Explain; Paraphrase; Improve; Change tone; Change length; Tagline; Social media | تلخيص؛ الشرح؛ إعادة الصياغة؛ التحسين؛ تغيير النغمة؛ تغيير الطول؛ سطر الوصف؛ وسائل التواصل الاجتماعي |
| Brave | Panel | Leo AI; Summarize this page; Suggest questions...; Ask a question about the content of this page | Leo AI؛ تعرف على Leo AI؛ اطرح سؤالاً يخص محتوى هذه الصفحة |
| Brave | Address bar | Ask Leo | Not checked |
| Edge | Page menu | Summarize with Copilot | تلخيص باستخدام Copilot |
| Edge | Selection menu | Send to Copilot | إرسال إلى Copilot |
| Edge | Toolbar | Chat | الدردشة |
| Edge | Sign-in panel | Let's get you signed in; Sign in | بدء تسجيل دخولك؛ تسجيل الدخول |
| Opera | Selection popup | Explore more; Translate | No Arabic interface on Linux; the same English labels on the Arabic page [S] |
| Opera | Panel | Opera AI; Allow access to page content; Ask anything; I AGREE | No Arabic interface |
| Firefox ESR | Submenu | Ask ChatGPT (`genai-menu-ask-provider-2`); Ask an AI Chatbot before a provider is picked (`genai-menu-no-provider-2`) | اسأل ChatGPT; the no-provider label has no Arabic and falls back to English (`ar genai.ftl` lacks it) |
| Firefox ESR | Page items | Summarize Page; New; Open ChatGPT; Remove ChatGPT | لخص الصفحة؛ جديد؛ افتح ChatGPT؛ أزل ChatGPT (`ar genai.ftl:20-31`) |
| Firefox ESR | Selection items | Summarize; Explain this; Quiz me; Proofread | Summarize; Explain this; اختبرني; Proofread: **three of four stay English** in the Arabic interface, because the language pack translates only `genai-prompts-quiz` (`ar genai.ftl:9-10`) [S] |
| Firefox ESR | Shortcut popup | Ask ChatGPT...; Hide chatbot shortcut | اسأل ChatGPT…; أخفِ اختصار دردشة الآلي (`ar genai.ftl:34-37`) |
| Firefox ESR | Sidebar | AI Chatbot; Summarize page | روبوت دردشة بالذكاء الاصطناعي؛ لخص الصفحة |

Two Arabic defects worth avoiding in Sadim, both seen in our captures:

- Firefox sends an Arabic prefix with an English request: «أنا في الصفحة ... مع تحديد ...» (`ar genai.ftl:8`) followed
  by "Please explain the key concepts in this selection...", because only the prefix is translated [S].
- Brave's page chip in Arabic shows the address percent-encoded (`...%84%D8%B1%D9%8A%D8%A7%D8%B6`) instead of
  `الرياض` [S].

| | |
| --- | --- |
| [Brave Arabic dark, Leo AI tools submenu](../GALLERY.md) (`docs/research/img/brave-ai-ctx-selection-ar-dark-2026-12-10.png`) Brave in Arabic: «أدوات Leo للذكاء الاصطناعي», mirrored | [Brave Arabic dark, Leo panel](../GALLERY.md) (`docs/research/img/brave-ai-leo-panel-ar-dark-2026-12-10.png`) Leo in Arabic: the page chip with an encoded address |
| [Edge Arabic dark, page menu](../GALLERY.md) (`docs/research/img/edge-ai-ctx-page-ar-dark-2026-12-10.png`) Edge in Arabic: «تلخيص باستخدام Copilot» | [Edge Arabic dark, selection menu](../GALLERY.md) (`docs/research/img/edge-ai-ctx-selection-ar-dark-2026-12-10.png`) Edge in Arabic: «إرسال إلى Copilot» |
| [Firefox ESR Arabic dark, selection submenu](../GALLERY.md) (`docs/research/img/firefox-esr-ai-ctx-selection-ar-dark-2026-12-10.png`) Firefox ESR in Arabic: «اسأل ChatGPT» with three English prompts | [Firefox ESR Arabic dark, page submenu](../GALLERY.md) (`docs/research/img/firefox-esr-ai-ctx-page-ar-dark-2026-12-10.png`) Firefox ESR in Arabic, page: «لخص الصفحة» and «جديد» |
| [Firefox ESR Arabic dark, shortcut popup](../GALLERY.md) (`docs/research/img/firefox-esr-ai-selection-shortcuts-ar-dark-2026-12-10.png`) Firefox ESR's Arabic shortcut popup: mixed languages | [Firefox ESR Arabic dark, prompt sent](../GALLERY.md) (`docs/research/img/firefox-esr-ai-explain-prompt-ar-dark-2026-12-10.png`) The prompt Firefox sent: Arabic prefix, English request |

More: [Brave Arabic page menu](../GALLERY.md) (`docs/research/img/brave-ai-ctx-page-ar-dark-2026-12-10.png`) (no Leo item),
[Edge Arabic sign-in](../GALLERY.md) (`docs/research/img/edge-ai-copilot-signin-ar-dark-2026-12-10.png`),
[Opera on the Arabic page](../GALLERY.md) (`docs/research/img/opera-ai-selection-popup-ar-light-2026-12-10.png`).

## 5. What Sadim does

Sadim's Wasl panel is a built-in add-on (`extensions/wasl/`, `docs/ARCHITECTURE.md` section 5). Its page actions:

- **Four actions, one submenu.** Firefox puts an add-on's context menu items under one submenu with the add-on's
  name, "Wasl", in the same place as Firefox's own "Ask an AI Chatbot" submenu (`MENU` in
  `extensions/wasl/extension/background.js`). On a page: "Summarise this page" («لخّص هذه الصفحة») and "Ask about
  this page" («اسأل عن هذه الصفحة»). On a selection: "Explain the selection" («اشرح النص المحدد») and "Translate the
  selection" («ترجم النص المحدد») (`_locales/en/messages.json`, `_locales/ar/messages.json`). The submenu already
  says Wasl, so the item says what it translates rather than "with Wasl".
- **Only `http` and `https` pages** show the items (`documentUrlPatterns` in `background.js`), as Firefox does for
  its page prompts.
- **Each action is the user's explicit attach.** A click opens the panel and reads that tab's page text or its
  selection with `scripting.executeScript` (no form values, clipped to 24,000 characters), nothing else. The panel
  shows a chip naming what was read and marks the message "Page sent" («أُرسلت الصفحة») or "Selection sent"
  («أُرسل النص المحدد») (`_locales/ar/messages.json`). Summarise, Explain and Translate send at once; Ask attaches
  and waits for the question (`docs/ARCHITECTURE.md` section 5).
- **Whole-page translation** stays with Firefox Translations, on the device; the panel says so when Translate is
  used without a selection (`errNoSelection`) `[CONFIRM]`.
- **The address bar actions** (Sadim's F2 command palette, pull request 19, `SadimQuickActions`) call
  `window.SadimWasl.run(action, window)` with `summarise`, `translate`, `explain-selection` or `ask-page`
  (`extensions/wasl/extension/api/parent.js`). The hook lives on the browser window object, which no page can
  reach, and returns only true or false. F2 as the key `[CONFIRM]`: pull request 19 is not in this checkout.
- **Firefox's own chatbot items are hidden** (`#context-ask-chat`, `#context_askChat` in
  `theme/browser/themes/shared/sadim/browser.css`), so there is one AI submenu, not two.

| | Brave (Leo) | Edge (Copilot) | Opera (Opera AI) | Firefox ESR 153 | Sadim (Wasl) |
| --- | --- | --- | --- | --- | --- |
| Page menu | None | 1 item | None | Submenu, 1 prompt | Submenu "Wasl", 2 items |
| Selection menu | Submenu, 8 items in 3 groups | 1 item | None (a popup instead) | Submenu, 4 prompts | Submenu "Wasl", 2 items |
| Popup on selection | No | Icon bar | Yes | Yes (on by default) | No |
| Palette or address bar | "Ask Leo" row | Not checked | Not checked | No | Address bar actions call `SadimWasl.run` |
| What a page action sends | Page content | Page, title, tabs, history | Page content | Page address only | Page text, only after the click |
| What a selection action sends | Selection | UNVERIFIED (sign-in) | UNVERIFIED (terms) | Tab title and selection | Selection only |
| Shows what was sent | Chip and the command in the chat | Not reached | Chip, struck through when off | The prompt in the provider's chat | Chip and a "Page sent" or "Selection sent" mark |
| Confirmation | One-time notice | Sign-in | Terms | None | None beyond the click; the click is the attach |
| Arabic labels | Complete | Complete | No Arabic interface | Partly English | Complete in `_locales/ar` (native review `[CONFIRM]`) |

What the research suggests for Sadim, each to be decided by the owner:

1. **Keep two items per context.** Edge offers one, Firefox four, Brave eight. Two cover the four tasks the brief
   names, and Brave's Rewrite and Create groups are writing tools, not page actions.
2. **Translate every prompt as well as every label.** Firefox's Arabic interface sends an English request under an
   Arabic prefix. Sadim's prompts (`promptSummarise`, `promptExplain`, `promptTranslate`) already exist in both
   languages.
3. **Show the page as text, not as an encoded address,** in the chip (Brave's Arabic chip shows `%D8...`).
4. **No popup on selection.** Firefox and Opera put one over the page by default; Sadim's shortcuts are off
   (AGENTS.md section 7), and a right-click is the explicit attach the invariant asks for.
5. **Sending page text differs from Firefox,** which sends only the address so that no page-controlled text enters
   the prompt (`GenAI.sys.mjs:1200-1212`). Sadim sends page text because Wasl cannot fetch pages behind a sign-in; the
   text is untrusted input to the model, and the gateway should treat it as such `[CONFIRM]`.

## 6. Sources

Firefox ESR 153.9.0 files are in the shipped `omni.ja` and in
`https://hg.mozilla.org/releases/mozilla-esr153/raw-file/f358a201fbf6d2eac0fbb60c7b3cc5a44a864fc2/<path>`
(`browser/components/genai/GenAI.sys.mjs`, `browser/app/profile/firefox.js`,
`browser/locales/en-US/browser/genai.ftl`). Other pages, opened on 2026-12-10:

- https://brave.com/leo/ (Leo: "No account or login is required"; what the browser sends: "your latest prompt, the
  context of your current conversation, and, when the use case requires it, the necessary context from the page")
- https://brave.com/linux/ (Brave's apt repository)
- https://support.microsoft.com/en-us/microsoft-copilot/getting-started-with-copilot-in-microsoft-edge (sign-in
  required; context clues; "Create a Summary")
- https://help.opera.com/en/browser-ai-faq/ (Opera AI: page content access, the AI button, Ctrl+O, the right-click
  prompts)
- https://www.opera.com/features/opera-ai ("highlight any webpage text and select Explore more or Translate")
- https://blogs.opera.com/news/2024/09/aria-functions-available-without-signing-in/ ("Explore more" and "Translate"
  without sign-in)
- https://deb.opera.com/opera-stable/ and https://packages.microsoft.com/repos/edge (the packages tested)

UNVERIFIED in this file: what Edge and Opera send for a selection (blocked by sign-in and terms); Opera's AI items in
the right-click menu (the FAQ says so, our build showed none); Opera's Ctrl+O; the assistant shortcuts in Brave and
Edge; the region rule behind Firefox's "Quiz me".
