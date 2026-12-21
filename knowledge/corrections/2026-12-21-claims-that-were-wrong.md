# Confident claims that were wrong, 2026-12-21

Read this before trusting a number anywhere else in this archive. Every entry below was
stated confidently, by us or to us, and did not survive checking. They are more instructive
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

**Where it went.** The wrong correction was sent to the owner at 11:48:58 before it was
caught. It needs correcting to him in person; a ledger edit does not reach the person who
read the message.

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

## What to do with this page

When a claim is going to be repeated to the owner, or written into a document that outlives
the day, check the base of the arithmetic and the instrument behind the measurement. The
four failures above are: a rate applied to the wrong population, a finding generalised past
its context, remembered vendor terms treated as current, and instruments trusted without a
control.
