# Confident claims that were wrong, 2026-12-21

Read this before trusting a number anywhere else in this archive. Every entry below was
stated confidently, by us or to us, and did not survive checking - seven of them, including
one where the mistake was a single word rather than a figure. They are more instructive
than the claims that were right, because each one failed in a way that will happen again.

## 1. The capacity correction that was itself wrong

**What was said.** The original claim: 3 million pages is about 80,000 files, four times
Free and close to Paid. A later correction replaced it with 39,500 files, by taking 13.2
files per 1,000 documents and multiplying by 3 million.

**What was true.** The original was right. 13.2 per thousand is a blended rate over three
document sets of 200,000 documents each. Arabic Wikipedia alone runs at 26.9 per thousand.
Applied to a single-set target, the blended rate halves the answer.

**The failure mode.** Right arithmetic, wrong base. The rate came from a colleague's sentence
and was not taken apart before it was multiplied.

**Where it went, and where it ended.** The wrong correction was sent to the owner at
11:48:58, before it was caught. It was corrected to him at **13:02 on 21 December**: the
message said the 39,500 was wrong, that it was ours, and that the ~80,000 was right. So this
entry is closed, not outstanding - do not go and correct him again.

## 2. The glass claim, stated too broadly

**What was said.** `backdrop-filter` does not work on our base.

**What was true.** It works; what it cannot do on ESR 153 is sample content across the
chrome/content boundary, which is the only thing we needed it for. The narrow statement is
true and load-bearing; the broad one is false and would have been argued down by anyone who
tried it in a page.

**The failure mode.** A true finding about one context, generalised into a rule about the
engine. Three reconciliation rows were resting on the loose version.

## 3. The Store registration fee

**What was said.** Opening a Microsoft Store developer account costs money.

**What was true.** Microsoft's current onboarding documentation states there are no
registration fees for either account type. What a submission does require is a Partner Center
account and the publisher identity it assigns.

**The failure mode.** Remembered state, treated as current. Vendor onboarding terms change.

## 4. Three Library claims, two of them wrong

**What was said.** Three things about Ctrl+J and Ctrl+Shift+Y, from reading a window.

**What was true.** Two of the three did not hold. The Library opens as a separate OS window
at the top-left of the screen, and it was read as a dropdown - twice.

**The failure mode.** An instrument (a screenshot, a hit test) was trusted without a control
that would have shown what it was actually looking at.

## 5. The zero-width identity box

**What was said.** `#identity-box` measuring 0 px is evidence that our init crashed.

**What was true.** It measures 0 px on a build where init does not throw and the shield
button is present. The measurement says something about a headless window, not about our code.

**The failure mode.** A symptom was assigned a cause because the cause was already suspected.

## 6. A link painted over on the 404 page

**What was said.** A link on `/ar/404.html` is unclickable, something is painted over it.

**What was true.** The block the detector found was a menu item inside a closed `<details>`:
a layout box existed, nothing was visible, nothing was covered.

**The failure mode.** A detector reporting a geometry, read as a report about a user's
experience. The fix belonged in the detector.

## 7. "Public" written where "public by design" was meant

**What was said.** The waitlist count page was readable by anyone who guessed its URL and
reported real numbers: 3 addresses, 1 confirmed, 2 unconfirmed. It travelled onward as a
leak.

**What was true.** The page is public by design: `worker/src/waitlist.js:585-597` serves
counts only, no addresses, and the count token decides only whether the owner's own detail is
added on top. It was never an exposure.

**The consequence.** The sentence reached the main agent as a leak and another agent as an
urgent defect on a live site. Two agents spent time on a gate that was working. Then the page
was closed at 11:57, nine minutes after the audit read it at 11:48:32 - which is why nobody
could reproduce the finding - and closing it removed the only door the owner had to his own
number. The regression is now the real defect, and the fix is to restore the page with its
token, not to leave it shut.

**The failure mode.** A word carrying a judgement ("public") used where a fact was meant
("public by design"), then repeated without the line of code that defined it. Same class as
everything else on this page: quote the line, not the adjective.

## 8. Eight rows called missing that were in the tree

**What was said.** Eight reconciliation rows were recorded as absent: أ5, خ6, ز1, ع2, خ1,
ص4, ي10, ط10.

**What was true.** All eight exist, and each was found on a second pass:

| Row | Where it was |
| --- | --- |
| أ5 | `urlbar.css:46-57` - the hide rule, with the owner's own Arabic words in the comment |
| خ6 | `tabs/tabs.css:93-101`, with a 39 KB `SadimFocus.sys.mjs` beside it |
| ز1 | `features/SadimSettingsDoor.sys.mjs` |
| ع2 | `docs/AVAILABILITY.md` |
| خ1 | `international/browser/components/preferences/sadim/LanguageOffer.sys.mjs` |
| ص4 | the shortcuts toggle at `SadimHome.mjs:744` |
| ي10 | `site/lib/pages.mjs:31` |
| ط10 | `docs/WEBSITE-RESEARCH.md` |

**The failure mode.** This is one habit, not eight mistakes. A file was opened, the name
being looked for was not in it, and "missing" was written. The mechanism lived in another
file, or under another name, or in a file whose path nobody thought to guess.

**What would have caught every one of them.** Search the tree for the mechanism, not one file
for the name - and when the name is not where you looked, that is a fact about your search,
not about the tree.

## The rule that came out of today

From the integrator, in his words:

> A green test suite on a tree that fails at step 13 proves nothing about whether it builds.

Four agents today reported green on something that was not: a suite passing on a tree whose
build never finished, checks green on a base that no longer existed, a static check that was
red on a head where no workflow had run, and a build "in flight" that had been cancelled.
Each of them was telling the truth about the thing it measured and a lie about the thing
somebody needed to know.

Before you write a check, or report one as green, say which step of which pipeline it proves
and which step it does not. If the answer is "the suite passed but the build never reached
the end", the check is not green, it is unproven.

The second rule, from the ledger's own corrections, and it sits beside the first because
between them they cover most of what went wrong today:

> Search the tree for the mechanism, not one file for the name.

Eight rows were called missing in one day because the file that was opened did not contain the
expected name: the hide rule was in `urlbar.css`, the focus rules were in `tabs.css`, the
settings door was a `.sys.mjs` and not a stylesheet. Read what a thing does rather than what
it is called, and read it in the file the mechanism lives in.

The two rules are the same shape: one says read the instrument that has already answered
rather than the one you reached for; the other says read the mechanism rather than its name.

## How this project counts, and what that drops

One observation from the comparison work, kept because it is true and because it is the kind
of thing that is lost by the end of the week:

> The ledger counts changes, and the check suites are not rows, so if the ledger is the only
> place work is counted then the checks are what gets dropped first.

Today proved it in the other direction: the checks caught more than the rows did. The names
check, the patch series, the pref check, the suite counts - none of them is a row he asked
for, and together they found what the rows had wrong. A project that counts only what the
owner asked for will quietly stop paying for the things that tell it whether the answer is
right.

## What to do with this page

When a claim is going to be repeated to the owner, or written into a document that outlives
the day, check the base of the arithmetic and the instrument behind the measurement. The
four failures above are: a rate applied to the wrong population, a finding generalised past
its context, remembered vendor terms treated as current, and instruments trusted without a
control.
