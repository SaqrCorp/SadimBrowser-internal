# Zen and Arc, part by part: what we take and what we decline, 2026-12-21

Fifteen surfaces where Sadim differs from Zen or Arc, taken one at a time rather than as a
wish list. Each row says what closing it takes and whether it is worth doing before 1.0. Three
are declined outright, with the reasoning kept word for word because a decline without its
reason gets reopened every quarter; eleven are carried forward with their costs.

This is a decision record, not a backlog. The difference matters: a backlog row is a promise
somebody made by writing it down, and half of these were deliberately not promised.

## Declined

### P15 - installed web apps (PWA)

> neither Zen nor Sadim supports installed web apps and Brave got it from its platform; a
> stripped window is a promise we cannot keep and an install pipeline is a quarter of work.

**Declined outright, not deferred.** Not deferred means it does not come back next release
planning as an unstarted row. The cost is the reason: a quarter of work for a window that
cannot behave like an installed app without the platform behind it.

### P14 - a mods store

> Zen's store is an ecosystem and a reason people choose them; an ecosystem is not a feature
> and a half-built one is worse than none.

**Declined for now, to be revisited after 1.x with its own audit.** The distinction from P15
is deliberate: this one is a real reason people choose a browser, so it is not wrong, it is
early. Reopening it means auditing it as an ecosystem, not shipping a directory page.

### P3 - more than two split panes

> two panes plus a picker is a coherent product; arbitrary nesting is a layout engine.

**Declined for 1.x.** Two panes plus a picker is what ships; anything beyond that is a
different piece of software with a different testing burden.

## Carried forward, with their costs

These are worth doing and are not free. The cost of each, and the judgement on whether it
belongs before 1.0, are in the source table this document was cut from; the row titles and
their state are here so the decision record is complete on its own.

| Row | Surface | State |
| --- | --- | --- |
| P1 | split-view focus marking | carried |
| P2 | splitting with the current page | carried |
| P4 | a media card | carried |
| P5 | history and downloads in the sidebar sheet | carried |
| P6 | Arabic through Readability | carried |
| P7 | Arabic through the print path | carried |
| P8 | the spaces toolbar's arrow keys | carried |
| P9 | shortcuts in `about:keyboard` | carried |
| P10 | share and screenshot in the site panel | carried |
| P12 | the expanded width's state and motion | carried |
| P13 | the adblock-rust bump | carried |

**A gap, named rather than hidden:** the numbering runs P1 to P15 and this list accounts for
fourteen of them. P11 is not in the material that reached this document. If it exists it
belongs in one of the two lists above, and finding out which is a question for whoever holds
the source table - do not assume it was declined because it is missing here.

## Why this document exists at all

The comparison was made to answer one question at a time: is this difference a defect, a
feature, or a decision? Written as rows, the answer is checkable. Written as prose, the same
analysis reads as enthusiasm, and enthusiasm is how a browser ends up with a mods store before
it has a release.
