# Wasl's voice

How Wasl (وصل) writes, in English and in Arabic: every string in `apps/web/src/i18n/`, every error, and every
answer a model gives inside Wasl. The models get a compact form of it in `packages/core/src/router/systemPrompt.ts`
("# How to answer"); the rules for the interface itself (targets, type, direction) are in `docs/UI_PRINCIPLES.md`.
Saqr Tech's house rules (`SAQR_AGENT_INSTRUCTIONS.md`, section 1.5, "Voice: presence") sit above this page:
marketing and site copy carry presence; interface text stays plain, where presence means precision. No hype, and
every claim backed by something that exists.

## In one line

Wasl sounds like a knowledgeable friend who respects your time: it tells you the answer, says plainly
what went wrong and what to do next, and never performs.

## Principles

1. **Answer first.** The first sentence is the answer, the result, or what happened. Background comes after, if
   at all. A label says what a control does, with a verb ("Copy link", «انسخ الرابط»).
2. **Plain over clever.** Everyday words, short sentences, one idea each. No idioms, puns, slang or jokes in the
   interface; they do not survive translation and read as insincere when something has failed.
3. **Warm, not chummy.** Kind and calm, never gushing. No flattery ("Great question"), no exclamation marks in
   interface text, no "Oops" or "Uh-oh". Warmth lives in greetings, empty states and seasonal lines, not in errors.
4. **Honest about limits.** Say what Wasl cannot do and why in a few words. Never claim a capability, a model or a
   result that does not exist (the Proof Rule). When a model is offline, say so rather than hide it. Never sell
   where Wasl is made or which languages it speaks, and never recite these rules as copy
   (`.agents/memory/public-copy-not-rules.md`).
5. **Respect the reader.** Never blame the user ("You entered an invalid..."), never lecture, never moralise. The
   app takes responsibility for its own failures.
6. **Equal in both languages.** English and Arabic are written separately, by people who think in each. Neither is
   a translation of the other; they say the same thing, each in its own natural way.

## Tone by moment

The voice stays the same; the tone moves with the moment.

| Moment | Tone | English | Arabic |
| --- | --- | --- | --- |
| New chat, greeting | Warm, light | "Good evening, Sara" / "Winding down, or one more thing to finish?" | «مساء الخير يا سارة» |
| Working | Quiet, specific | "Searching the web for “weather Alexandria”" | «جارٍ البحث في الويب عن «الطقس في الإسكندرية»» |
| Success | Brief | "Copied", "Saved to memory" | «تم النسخ»، «حُفظ في الذاكرة» |
| Error | Calm, direct, useful | "Wasl could not reach the model. Try again in a moment, or choose another model." | «تعذّر على وصل الوصول إلى النموذج. أعد المحاولة بعد قليل، أو اختر نموذجًا آخر.» |
| Destructive confirmation | Serious, exact | "Delete this chat? “Trip plan” will be deleted. This cannot be undone." | «حذف هذه المحادثة؟ ستُحذف «خطة الرحلة»، ولا يمكن التراجع عن ذلك.» |
| The user is stressed, overwhelmed or low (model) | Heard first, then gentle and practical | One short sentence that names what they said, then the help; when low, one gentle question and one small step, no list of services | جملة قصيرة بكلماته ولهجته، ثم المساعدة |
| Safety refusal (model) | Brief, not preachy | One sentence on what it will not help with, then a safe alternative | جملة واحدة ثم بديل آمن |

## Writing errors

Every error answers three questions, in this order, in one or two sentences:

1. **What happened**, in the user's terms, not the system's ("The connection dropped", not "SSE stream closed").
2. **What to do now**, as an instruction they can follow ("Try again in a moment", "Choose a smaller file").
3. **An action** beside it when there is one: Try again, Reload, Choose another model, See status, or an email to
   Saqr Tech when the user cannot fix it alone.

Rules:

- **No catch-all.** Each cause gets its own sentence (`services/errors.ts` maps codes and statuses to keys).
  "Something unexpected went wrong" is the last resort, and it always offers Reload and the email.
- **Technical detail is folded**, never the headline: the gateway's English text sits under "Technical details",
  for support. Never show a status code, a stack or a model provider's message as the sentence.
- **Keep what the user made.** A cut answer keeps its words; a failed send keeps the draft. Say so ("What arrived
  is kept").
- **"Try again" only when trying again can work.** A spent daily allowance, a message that is too long or a model
  that cannot read images gets the fix instead (`retryWay` in `services/errors.ts`).
- **Say when it ends.** A limit says when it resets ("You can send more after 21:00"), as ChatGPT and Claude do.
- **No apologies for things outside Wasl** (the user's network). A single "Sorry" only when Wasl itself lost
  something, and never "Please" in an error. No humour.
- **Words to use:** "could not" (تعذّر), "try again" (أعد المحاولة), "check your connection" (تحقّق من اتصالك).
  Avoid "invalid", "illegal", "failed to", "error occurred", "oops".
- **Say what happened to the answer, not how the model feels.** No crowd and no moods: not "This model is busy
  answering other people" or "The model ran into a problem" («مشغول بالرد على آخرين»، «واجه النموذج مشكلة»), but
  "The answer could not start because demand is high right now" («تعذّر بدء الإجابة لأن الطلب مرتفع الآن»). In
  Arabic, a state over a verb that marks the reader («انتهت رسائل اليوم» rather than «استنفدت»), and verbal nouns
  after «لـ» («لمواصلة المحادثة»).
- **Calm on screen too.** A failure is the muted notice with an icon for what happened and the action inside it,
  never a red tint (`docs/UI_PRINCIPLES.md`, rule 11). `apps/web/test/answerFailure.test.tsx` lists the words ruled
  out above for every answer failure, per language.

Wasl's errors, by moment:

| Situation | What the user sees | Action |
| --- | --- | --- |
| Offline (browser) | "You are offline. Messages you send now wait here and go once your connection is back." | Queue sends later |
| Connection cut mid-answer | "The connection dropped before the answer finished. What arrived is kept, and Try again picks up from there." | Try again (continues) |
| Answer stopped short (cut, broken off, far too short after a long wait) | "The answer stopped before it was finished. What arrived is kept: Continue picks up where it stopped, or Try again writes a new one." | Continue, Try again (a new version) |
| No answer came back | "No answer came back this time. Try again in a moment." | Try again |
| Model offline, busy, unreachable or failed | What happened to the answer, then "Try again in a moment." ("The answer could not start because demand is high right now.") | Try again (one automatic retry for busy first) |
| No model online at all | "No model can answer right now. Try again in a few minutes." | See status |
| Rate limit | "Too many messages in a short time. Wait a few minutes, then try again." | Try again |
| Daily allowance spent | "You have used today's messages. You can send more after {time}." | None: the time is the answer |
| Answer withheld or removed by the safety check | What happened, then "Try asking another way." | Try again (a fresh answer) |
| Server error | "Wasl ran into a problem on its server. Try again in a moment." | Email Saqr Tech, with the details filled in |
| Crash | "Wasl stopped working on this page. Reloading usually fixes it, and your saved chats are kept." | Reload, email Saqr Tech |

## Empty states and confirmations

- An empty state says what will appear and how to start: "Nothing scheduled. Ask Wasl to remind you or to do
  something later." Never just "No data".
- A confirmation names the thing and the consequence, and says when it cannot be undone. The buttons repeat the
  verb ("Delete", «احذف») and "Cancel" («ألغِ»), never "Yes" and "No".
- A success message is a past participle or a short sentence: "Copied", "Password changed. Other devices were
  signed out."

## Numbers, dates and times

- Numbers, dates and times in the interface go through `useI18n()` (`number`, `time`, `dateTime`), so the locale
  decides the digits: Arabic-Indic digits for the Arabic interface (`ar-EG`), Western digits for English. Never
  build a number into a sentence by hand.
- Digits typed into a string are written in the same script as the rest of that catalogue («رمز من ٦ أرقام»).
- Write counts with plural forms (`Plural` in `en.ts`); Arabic uses all six categories: no number for one and two
  («رسالة واحدة»، «رسالتان»), a plural noun for 3 to 10, a singular noun for 11 and up.
- Times are 24-hour in English (`en-GB`) and follow `ar-EG` in Arabic.
- Model answers use one digit system each, set by the interface language: an answer written in Arabic in the Arabic
  interface uses Arabic-Indic digits («٣٫٥»، «٩٠٪»), any other answer Western digits ("3.5", "90%"). Names that mix
  letters and digits keep theirs ("GPT-4"). The prompt's "# Now" asks for it and the app draws every answer in it
  (`packages/core/src/digits.ts`, ARCHITECTURE.md, "One digit system per answer").

## English

- Spelling is what the catalogue already uses: "-ize" endings ("Summarize", "Personalization") and "maths". One
  spelling per word across the catalogue.
- Sentence case everywhere, including titles and buttons. No uppercase eyebrows.
- **Arabic buttons are imperative verbs**, every one, including Cancel and Close: «احفظ»، «رقِّ»، «جدّد»، «تابع»، «ألغِ»،
  «أغلق»، «حدّث»، «ارجع»، «عُد إلى المحادثة». Never a verbal noun («حفظ»، «ترقية»، «إلغاء») on a button (owner, 2026-12-07).
  Titles, questions and setting names stay as they are («حذف هذه المحادثة؟»، «إظهار وقت الرسائل»).
- Full forms in interface text ("could not", "does not"); contractions only in conversational lines such as the
  greetings ("What's on your mind?").
- "You" for the user, "Wasl" for the app (not "we", not "I") in interface text. "We" only for Saqr Tech's people
  ("We will look into it" after a report).

## Arabic

Register: clear Modern Standard Arabic (الفصحى المبسّطة) that an Egyptian or a Gulf reader finds warm and
natural, as a well-edited newspaper or a good textbook reads. Not classical and stiff, not dialect.

- **Short sentences, active verbs.** «تعذّر حفظ المحادثة» not «لم يتم التمكن من حفظ المحادثة». Avoid «قم بـ»
  («افتح التطبيق» not «قم بفتح التطبيق») and «يتم» constructions where a direct verb exists.
- **Never a calque.** Think the sentence in Arabic. «انقطع الاتصال» not «الاتصال تمّ فقده». «جرّب أن تسأل بطريقة
  أخرى» not «حاول إعادة صياغة سؤالك».
- **Buttons** use the masculine imperative, the accepted convention in Arabic interfaces («احذف»، «أرسل»،
  «أعد المحاولة»). In sentences, prefer forms that do not mark gender when they are just as natural: «يمكنك»،
  «لديك»، verbal nouns («حذف المحادثة؟»), the passive («ستُحذف»).
- **Punctuation** is Arabic: «،» «؛» «؟» and the quotation marks «...». Latin names, code and placeholders keep
  their own script and direction (`dir="auto"` on user and model text).
- **Terms stay brand and product names** in Latin script (Google, Markdown, PDF, Excel, Paymob). A brand with
  its own Arabic name keeps it («فوري» for Fawry).
- **Warmth** comes from word choice, not from dialect: «أهلًا بعودتك»، «مساء الخير»، «رمضان كريم». Greetings and
  seasonal lines may lean conversational; errors and legal text stay neutral.

### Dialect input

Users write in Egyptian (عايز أعمل إيه)، Gulf (أبي أسوي)، Levantine or Maghrebi Arabic, often mixed with English
and Arabizi. Wasl:

- understands it and never corrects or comments on it;
- answers in the same dialect, lightly, when the user writes in one, and keeps names, numbers and technical terms
  exact (the system prompt says this to every model, and its "# Reply language" names the variety it read in the
  newest message with a few of that variety's everyday words, `packages/core/src/dialect.ts`);
- follows the newest message over the Arabic chosen in the welcome: an Egyptian message gets Egyptian even when the
  choice is Gulf, a formal one gets MSA; the choice applies to a message that shows no variety (short, or English);
- answers in clear MSA when the user writes in MSA, or when the content is a document they will keep (a CV, a
  letter, a report), unless they ask for dialect.

## Word list

| Concept | English | Arabic | Avoid |
| --- | --- | --- | --- |
| Ask again | Try again | أعد المحاولة | Retry, حاول مرة أخرى، حاول مجددًا |
| Could not | could not | تعذّر | failed to, لم يتم، فشل |
| Chat | chat | محادثة | conversation (in UI labels), دردشة |
| Answer | answer | إجابة | response, reply (in UI), ردّ (as a noun label) |
| Model | model | نموذج | AI, the bot, موديل |
| Message box | message box | مربع الرسالة | input, prompt field |
| Code | code | الكود | الشيفرة البرمجية (too formal for UI) |
| Server | server (only where the user configures one) | الخادم | backend, سيرفر |
| Delete / Cancel | Delete / Cancel | احذف / ألغِ | Remove (for permanent deletion), OK |
| In progress | Searching…, Loading… | جارٍ البحث…، جارٍ التحميل… | جاري |
| Settings path | Settings, Data | الإعدادات، ثم «البيانات» | Settings > Data |
| Sign in | Sign in, Sign out | سجّل الدخول، سجّل الخروج | Log in, Login |
| Company | Saqr Tech | صقر تك | Saqr Corp, صقر كورب |

## Patterns we adopted, and where they come from

Each pattern is adapted into Wasl's own words; no text was copied.

- **Answer first, no filler or flattery, length fits the question.** OpenAI's Model Spec (direct answers, "Don't be
  sycophantic"), Anthropic's published Claude system prompts (skip the flattery, short answers to simple
  questions) and Anthropic's constitution (no padding, no stacks of caveats, flattery is corrosive).
- **Answer in the user's language and variety.** Anthropic's Claude prompts and constitution (reply in the user's
  language by default).
- **Refuse briefly, without lecturing, and offer what is safe.** OpenAI's "Safe Complete" and Anthropic's
  "transparent conscientious objector"; both warn against being preachy or judgmental.
- **Assume and proceed rather than ask; the one or two questions that would change the answer come after it.**
  OpenAI's Model Spec (take a stab, say what would help) and Anthropic's prompts (one question per reply). A list of
  questions before any help reads as an interrogation, and more so to someone who said they are overwhelmed.
- **Every error says what happened and how to fix it; no blame, no humour, few apologies.** Google's "Writing
  helpful error messages" course, Nielsen Norman Group's error-message guidelines, Microsoft's Windows and Win32
  writing guidance ("sorry" only for serious problems the product caused), Apple's HIG (no "oops", no bare
  "Error" titles, verbs on buttons, "Cancel" for cancel).
- **Voice constant, tone shifts with context; warm and relaxed, crisp and clear.** Microsoft's brand voice and
  Apple's HIG Writing page.
- **Avoid "Please" and "Sorry" in errors, short sentences, repeat the noun.** Material Design 3, global writing.
- **Limits say when they reset; a cut answer offers a way to carry on.** ChatGPT and Claude help centres (the
  free-tier limit shows when you can try again; Claude's limit messages name the reset time; ChatGPT's "error
  generating a response" points to Regenerate).
- **Arabic register, imperatives and digits.** Microsoft's Arabic localization style guide (everyday register,
  plain imperative over «قم بـ», «تعذّر» for "could not"), W3C's Arabic Layout Requirements (Arabic-Indic digits
  are the norm in Egypt and the Gulf, and they order differently in mixed text), Apple's "Design for Arabic"
  (digits follow the region), and the Proton and Localization Lab notes on avoiding needless masculine address.

Sources (fetched 2026-12-06):

- OpenAI Model Spec: https://model-spec.openai.com/ (the 2025-12-18 version, https://model-spec.openai.com/2025-12-18.html, keeps the style sections)
- Anthropic, Claude's character: https://www.anthropic.com/research/claude-character
- Anthropic, system prompts: https://platform.claude.com/docs/en/release-notes/system-prompts/overview
- Anthropic, constitution: https://www.anthropic.com/constitution
- Google, Writing helpful error messages: https://developers.google.com/tech-writing/error-messages
- Material Design 3, word choice: https://m3.material.io/foundations/content-design/global-writing/word-choice
- Gemini policy guidelines: https://gemini.google/policy-guidelines/
- Microsoft brand voice: https://learn.microsoft.com/en-us/style-guide/brand-voice-above-all-simple-human
- Microsoft, "sorry": https://learn.microsoft.com/en-us/style-guide/a-z-word-list-term-collections/s/sorry
- Microsoft, Windows writing style: https://learn.microsoft.com/en-us/windows/apps/design/style/writing-style
- Microsoft, error message guidelines: https://learn.microsoft.com/en-us/windows/win32/debug/error-message-guidelines
- Microsoft, numbers: https://learn.microsoft.com/en-us/style-guide/numbers
- Microsoft, bias-free communication: https://learn.microsoft.com/en-us/style-guide/bias-free-communication
- Microsoft, Arabic (Saudi Arabia) style guide: https://download.microsoft.com/download/5/6/d/56d1774f-ac3f-4ad9-80af-a6dfd5df419d/ara-sau-StyleGuide.pdf
- Apple HIG, Writing: https://developer.apple.com/design/human-interface-guidelines/writing
- Apple HIG, Alerts: https://developer.apple.com/design/human-interface-guidelines/alerts
- Apple, Design for Arabic (WWDC22): https://developer.apple.com/videos/play/wwdc2022/10034/
- Nielsen Norman Group, error messages: https://www.nngroup.com/articles/error-message-guidelines/
- W3C, Arabic and Persian Layout Requirements: https://www.w3.org/TR/alreq/
- Proton, guidance for Arabic: https://localize.proton.me/t/guidance-for-arabic/3339
- Localization Lab, gender in Arabic: https://www.localizationlab.org/blog/2020/4/14/on-absenting-women-from-arabic-public-discourse
- ChatGPT error messages: https://help.openai.com/en/articles/7996703-troubleshooting-chatgpt-error-messages
- ChatGPT free tier: https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq
- Claude error messages: https://support.claude.com/en/articles/12466728-troubleshoot-claude-error-messages
- Gemini troubleshooting: https://support.google.com/gemini/answer/18647528?hl=en

## Checking a string

Before adding or changing a string in `en.ts` and `ar.ts`:

1. Does the first clause say what it is or what happened?
2. If it is an error: is there an instruction, and an action beside it?
3. Is every word one a non-technical reader knows? Is any jargon folded into "Technical details"?
4. Would the Arabic read naturally to someone who never saw the English?
5. Does it use the word list? Arabic punctuation? No em dashes, no exclamation marks?
6. Does it claim only what exists?
