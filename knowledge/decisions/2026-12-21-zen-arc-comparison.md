# Zen and Arc, part by part: what we take and what we decline, 2026-12-21

Fifteen surfaces where Sadim differs from Zen or Arc, taken one at a time rather than as a
wish list. Each row carries what closing it takes and where it stands.

This is a decision record, not a backlog. The difference matters: a backlog row is a promise
somebody made by writing it down, and most of these were deliberately not promised.

There are three answers, not two, and the third is the one that gets lost:

- **Declined.** Not happening. The reason is recorded so it is not reopened every quarter.
- **Carried.** Agreed, with a cost, and it will be done - before 1.0 or after it.
- **Agreed right, not this cycle.** Neither declined nor scheduled: a thing we agree is
  correct and agree is not this cycle's work. It is not a row and it is not a no.

## The fifteen rows

| Row | Surface | What closing it takes | Where it stands |
| --- | --- | --- | --- |
| P1 | split-view focus marking | one rule plus a token, hours | yes, if a build slot exists; held for the next build |
| P2 | splitting with the current page | a second entry point, hours | after 1.0 |
| P3 | more than two split panes | a real layout model; Zen spent 3,221 lines on its own | **declined for 1.x** |
| P4 | media card and PiP | a sidebar card fed from the media controller plus a PiP button, days | after 1.0 |
| P5 | library in the sidebar sheet | history and downloads reading Places, a week | after 1.0 |
| P6 | Arabic through Readability | ten Arabic news pages and a record of what is extracted from each, a day | before 1.0, because it tests a claim we make; running now as a check |
| P7 | Arabic through the print path | print an Arabic article and an Arabic PDF form, read the output, half a day | before 1.0, because a reviewer finds it in five minutes; running now as a check |
| P8 | spaces toolbar keys | arrow keys and Home/End in `tabs/SadimSpaces.sys.mjs`, hours | held for the next build |
| P9 | shortcuts in `about:keyboard` | registering them touches upstream code, days | after 1.0 |
| P10 | share and screenshot in the site panel | four buttons and a switch in a panel we already open, days | share and screenshot yes; bookmark and boost skipped as taste |
| P11 | parent/child tabs | weeks - a tab model change with session-restore implications | **1.1, not this cycle** |
| P12 | the expanded width's state and motion | hours each; the drag between spaces is days and comes later | motion first, the drag later |
| P13 | the adblock-rust bump | 0.12.1 to Brave's 0.13: a dependency change with a rebuild and a rules regression run | after 1.0; custom filters later still |
| P14 | a mods store | an ecosystem, not a directory page | **declined for now, revisit after 1.x with its own audit** |
| P15 | installed web apps (PWA) | a stripped window plus an install pipeline, a quarter of work | **declined outright, not deferred** |

## The three declines, with the reasoning word for word

A decline without its reason gets reopened every quarter.

### P15 - installed web apps (PWA)

> neither Zen nor Sadim supports installed web apps and Brave got it from its platform; a
> stripped window is a promise we cannot keep and an install pipeline is a quarter of work.

Declined outright, **not deferred**. Not deferred means it does not come back next release
planning as an unstarted row.

### P14 - a mods store

> Zen's store is an ecosystem and a reason people choose them; an ecosystem is not a feature
> and a half-built one is worse than none.

Declined for now, to be revisited after 1.x with its own audit. The distinction from P15 is
deliberate: an ecosystem is a real reason people choose a browser, so this is early rather
than wrong, and reopening it means auditing it as an ecosystem rather than shipping a
directory page.

### P3 - more than two split panes

> two panes plus a picker is a coherent product; arbitrary nesting is a layout engine.

Declined for 1.x. Two panes plus a picker is what ships; beyond that is a different piece of
software with a different testing burden, and Zen's own implementation runs to 3,221 lines.

## The third answer, which is neither

### P11 - parent/child tabs

Brave has parent and child tabs with session restore; Zen has neither; we have a flat strip.
Closing it is a tab model change with session-restore implications, measured in weeks.

Carried as **"yes, but it is a 1.1 feature, not a row"**. It is the clearest case of the third
answer: we agree it is right, we agree it is not this cycle, and writing it down as a backlog
row would turn agreement into a broken promise.

## Two decisions taken after the table was written

Both are about timing rather than about the work, and both would be lost if this document
only recorded the table:

- **P6 and P7 are running now as checks, not as changes.** A build is in flight, and a check
  does not make a build stale. Doing them as changes would.
- **P8 and P1 are held for the next build**, for the opposite reason: both are small, and both
  change the tree.

## Why this document exists at all

The comparison was made to answer one question at a time: is this difference a defect, a
feature, or a decision? Written as rows, the answer is checkable. Written as prose, the same
analysis reads as enthusiasm, and enthusiasm is how a browser ends up with a mods store before
it has a release.
