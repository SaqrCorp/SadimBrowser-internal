# The independent audit, 2026-12-21

An audit run outside the workstreams that made the claims: take the claims that are on the
site or in the plan, and check each one against a live source rather than against our own
notes. Its value is not that it agreed with us. It is that two things we had stated
confidently did not survive it, and both had already reached the owner.

## What it covered

- **Cloudflare capacity** - the Workers asset limits, against Cloudflare's own limits page,
  and the file counts against the measured build.
- **Glass / `backdrop-filter`** - whether the claim about ESR 153 was true as stated, against
  Bugzilla.
- **MSIX and the Microsoft Store** - what a Store submission actually requires, against
  Microsoft's own documentation.
- **Arc's shutdown** - the date, against arc.net itself before the site goes.
- **Fonts** - the licences on the faces we ship.
- **Speedometer** - the quoted figure, against the source it came from.

## What did not hold

### The glass claim was true only in its narrow form

The claim as it circulated was that `backdrop-filter` does not work on our base. That is
false as a general statement about Gecko, and true in the form that matters to us: on ESR 153
a `backdrop-filter` in the browser chrome cannot read content across the chrome/content
boundary, so it samples nothing. Bugzilla 2079476 is fixed in milestone **161** behind a
pref; the ESR 153 column is blank.

This matters because three reconciliation rows were resting on the loose version of the
claim. The narrow version is the one written into the decisions document, and it is the one
that will still be true next month.

### The Microsoft Store has no registration fee now

Microsoft's current onboarding documentation states there are no registration fees for
either account type. Any statement that opening a Store account costs money is out of date.
What a submission does require is a Partner Center account and the publisher identity it
assigns - which is exactly what `identity.json` is waiting for.

## What held

- **Cloudflare's limits** are as stated: 20,000 files on Free, 100,000 on Paid, 25 MiB per
  file (`developers.cloudflare.com/workers/platform/limits/`).
- **The capacity figure** was right and our correction of it was wrong. See
  [the corrections document](../corrections/2026-12-21-claims-that-were-wrong.md), which
  records that in full because it is the most instructive thing that happened all day.
- **Arc's shutdown date**: arc.net's own farewell page said the browser was one day from
  shutting down, on 2026-12-21 - so 2026-12-22.
- **Fonts**: both faces we ship are under the SIL Open Font License.

## Where this document is thin, and says so

The audit's own published write-up was not retrievable from the archive task, so the entries
above are reconstructed from what was reported into the conversation, with each claim's
source named. Where a figure is quoted here, it is one the audit reported as checked against
a live source. If the audit's full text turns up, put it beside this file and keep both:
the reconstructed version records what we acted on, the original records the method.
