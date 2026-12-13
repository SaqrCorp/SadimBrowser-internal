# PROMISES.md: honest-limit promises

**DRAFT. Not published.** Written by [code]smith on 13 December 2026 for the founder. Nothing here is on the public
site, and nothing here may be linked from it until the founder approves each line and records it in
`brand/GROWTH_PLAN.md` §13.

Where it comes from: option 5 of the accepted marketing plan (`brand/marketing/PLAN.md` §3 and §4, decision 9 (b):
limits stated as plain facts with a checkable promise) and row 3 of the marketing table in
`brand/audit/2026-12/11-plan-and-status.md` §3.1 (draft by 20 December).

## Rules for every line

- One promise per live product, with its limit beside it. Each one can be checked by a reader in a few minutes.
- No rank and no comparison with another company's product. No hype words.
- Each language written from the idea, in Modern Standard Arabic for the Arabic.
- Once published, each promise is checked every week and marked kept or broken, with the date. A broken promise is
  shown as broken until it is kept again.
- Every fact below was read from this repository's documents on 13 December 2026, not re-run live. Re-check each
  one on the live product before publishing.

## Wasl (open beta)

| | English | العربية |
| --- | --- | --- |
| Promise | Try Wasl as a guest: 3 messages a day, no account needed. | جرّب وصل ضيفًا: 3 رسائل في اليوم، بلا حساب. |
| Limit | Answers come from one model made by another company. No Saqr Tech model answers yet. | تأتي الإجابات من نموذج واحد تصنعه شركة أخرى، ولا يجيب أي نموذج من صقر تك بعد. |

- **How to check:** open `wasl.sqr.workers.dev` signed out; the guest panel shows the messages left.
- **Grounded in:** `11-plan-and-status.md` §2 (guests get 3 messages a day; answers from one Groq free-tier model,
  Verified 13 Dec); this repository's `AGENTS.md` §7.22 (3 guest messages a day on the live service);
  `research/B3-research-programs.md` §0 item 1 (no Saqr Tech model runs in any product).

## Nour (live)

| | English | العربية |
| --- | --- | --- |
| Promise | Ask Wasl answers on Nour cite only the results Nour returned for your search. | لا تستشهد إجابات «اسأل وصل» في نور إلا بالنتائج التي أعادها نور لبحثك. |
| Limit | Nour searches 200,000 Arabic Wikipedia articles and a set of news feeds. Searches in English still return mostly Arabic results. | يبحث نور في 200,000 مقالة من ويكيبيديا العربية وفي مجموعة من مصادر الأخبار. وما زال البحث بالإنجليزية يعيد نتائج عربية في الغالب. |

- **How to check:** ask a question with Ask Wasl and match each citation to a result on the page; search
  `python tutorial` with `?hl=en` and count the Arabic results.
- **Grounded in:** `11-plan-and-status.md` §2 (answers cite only returned results, Verified 13 Dec);
  `02-product-audit.md` §2.6 and `research/B2-nour-sshield-sadim-icons.md` §2 (`python tutorial` gave 10 of 10
  results from ar.wikipedia; shard of 200,000 documents).
- **Open question:** the limit names languages, which `brand/SAQR_TECH.md` §1 keeps out of public copy, while the
  audit (`research/F-brand-ux.md` §7, fix 1) asks for "English results are limited". The founder decides which wins.

## SShield (live)

| | English | العربية |
| --- | --- | --- |
| Promise | Every list bundle is published with an Ed25519 signature you can check against SShield's published key. | تُنشر كل حزمة قوائم بتوقيع Ed25519 يمكنك التحقق منه بمفتاح SShield المنشور. |
| Limit | Lists are meant to refresh every six hours. On 12 and 13 December the job ran 3 times in 37 hours, and signing in the new repository fails. | يُفترض أن تتجدّد القوائم كل ست ساعات، لكن المهمة عملت 3 مرات فقط في 37 ساعة يومي 12 و13 ديسمبر، والتوقيع يفشل في المستودع الجديد. |

- **How to check:** download `manifest.json` from `sadim-shield.sqr.workers.dev`, verify its envelope with the key
  pinned in `lib/rules.mjs`, and read its issue date.
- **Grounded in:** `research/B2-nour-sshield-sadim-icons.md` §3.1 to §3.3 (Ed25519 envelope, pinned key, run
  times, the 404 host in `server.json`); `11-plan-and-status.md` §5 row 7 (`tools/sign.mjs:100`).
- **Before publishing:** fix signing and point `server.json` at the working host, or the promise is broken on day one.

## Saqr Icons (live)

| | English | العربية |
| --- | --- | --- |
| Promise | 2,055 icons on one grid: 24 pixels, a 1.75 stroke, square caps. Every copy keeps its licence notices: ISC from Lucide and MIT from Feather for the original artwork, CC BY 4.0 for Saqr Tech's changes. | 2,055 أيقونة على شبكة واحدة: 24 بكسل، وخط بسمك 1.75، وأطراف مربعة. وتحمل كل نسخة إشعارات ترخيصها: ISC من Lucide وMIT من Feather للرسوم الأصلية، وCC BY 4.0 لتعديلات صقر تك. |
| Limit | No npm package yet: copy the SVG files or install from the repository. | لا توجد حزمة npm بعد: انسخ ملفات SVG أو ثبّتها من المستودع. |

- **How to check:** open `LICENSE-LUCIDE` and `NOTICE` in the repository and in each package's file list;
  `npm view @saqr-tech/icons` answers 404 today.
- **Grounded in:** `research/B2-nour-sshield-sadim-icons.md` §5.1 and §5.2 (2,055 SVGs, grid and stroke, the
  notices, no npm package); `docs/ICON-LICENSES.md` in this repository.
- **Before publishing:** the Icons site hero says "under CC BY 4.0" for the whole set (B2 §5.3); fix it first.

## Sadim (beta)

| | English | العربية |
| --- | --- | --- |
| Promise | Sadim sends a crash report only when you tick Send. The box starts unticked. | لا يرسل سديم تقرير الانهيار إلا إذا اخترت «إرسال»، والخيار غير محدَّد في البداية. |
| Limit | Sadim is in beta. The Windows installer is not signed yet, so Windows warns before it runs; check the file against `SHA256SUMS` on the release page. | سديم في مرحلة تجريبية. ومثبّت ويندوز غير موقَّع بعد، فيحذّرك ويندوز قبل تشغيله؛ طابِق الملف مع `SHA256SUMS` في صفحة الإصدار. |

- **How to check:** crash a tab in the beta and look at the send box; check the installer's signature tab on Windows.
- **Grounded in:** `11-plan-and-status.md` §6.2 (crash reports are opt-in; data transfers listed in `docs/NETWORK.md`)
  and §2 (installers unsigned, SmartScreen warns, `SHA256SUMS` published); `research/B2-nour-sshield-sadim-icons.md`
  §4.4 (no Windows code signing).
