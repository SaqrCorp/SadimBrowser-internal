# Sadim: before and after

Before: Sadim's Linux builds from the draft releases of open pull requests, captured on 2026-12-11 in a sandbox with no
GPU (`before/`). After: HTML mockups on `SYSTEM.md`'s tokens (`mockups/`). Nothing in the after column is built.
Sample text in the mockups was written for them; site names and icons are real. Stack Overflow's entries in the before
captures read "Just a moment..." because Cloudflare showed the capture browser a challenge.

| Build | Pull request | Commit | Built (UTC) | Used for |
| --- | --- | --- | --- | --- |
| product-ui | #17 | `d3b5bcf` | 2026-12-10 23:57 | New tab, tabs, history, Later, settings (General), Wasl, all recordings but F2, frame times |
| unique-features | #19 | `3226634` | 2026-12-11 00:08 | F2, settings (Languages, Dates), the F2 recording |
| installer, Linux | #18 | `7aaf500` | 2026-12-10 22:36 | First run, the PR's installer screenshots |
| installer, Windows | #18 | `3e99fb6` | 2026-12-11 01:05 | The installer under Wine (welcome and setup type) |

Newer commits on those branches were still building, so these are the newest published builds, not the PR heads at
the time of writing (#17 `497c65f`, #18 `c0d581a`, #19 `40f6f41`). Each capture's file name ends in its branch and
short commit. Every before and after exists in English and Arabic, light and dark; the table shows English light and
Arabic dark, and the other two follow the same names (`en-dark`, `ar-light`).

## Screens
### New tab

Before: a rounded search pill, tiles labelled by host ("wikipedia", "youtube"), the bookmarks hint strip, the Latin wordmark in Arabic too. After: an 8 px field, tiles named by site, no hint strip.

| | Before | After |
| --- | --- | --- |
| English, light | [sadim-newtab-en-light-1440x900-product-ui-d3b5bcf.webp](../GALLERY.md) (`docs/design/before/sadim-newtab-en-light-1440x900-product-ui-d3b5bcf.webp`) | [newtab-en-light.webp](../GALLERY.md) (`docs/design/mockups/newtab-en-light.webp`) |
| Arabic, dark | [sadim-newtab-ar-dark-1440x900-product-ui-d3b5bcf.webp](../GALLERY.md) (`docs/design/before/sadim-newtab-ar-dark-1440x900-product-ui-d3b5bcf.webp`) | [newtab-ar-dark.webp](../GALLERY.md) (`docs/design/mockups/newtab-ar-dark.webp`) |

### Vertical tabs

Before: Arabic titles in the English sidebar align to their own side, so the list is ragged; two Wasl entries in the footer. After: every title starts at the interface's start and keeps its own direction (`SYSTEM.md` section 7); groups and pins; one Wasl entry.

| | Before | After |
| --- | --- | --- |
| English, light | [sadim-vtabs-expanded-en-light-1440x900-product-ui-d3b5bcf.webp](../GALLERY.md) (`docs/design/before/sadim-vtabs-expanded-en-light-1440x900-product-ui-d3b5bcf.webp`) | [tabs-vertical-en-light.webp](../GALLERY.md) (`docs/design/mockups/tabs-vertical-en-light.webp`) |
| Arabic, dark | [sadim-vtabs-expanded-ar-dark-1440x900-product-ui-d3b5bcf.webp](../GALLERY.md) (`docs/design/before/sadim-vtabs-expanded-ar-dark-1440x900-product-ui-d3b5bcf.webp`) | [tabs-vertical-ar-dark.webp](../GALLERY.md) (`docs/design/mockups/tabs-vertical-ar-dark.webp`) |

### Horizontal tabs

Before: 16 tabs shrink to about 90 px and push the new tab and list-all-tabs buttons off screen. After: tabs stop at 112 px and the strip scrolls; the toolbar takes the page surface.

| | Before | After |
| --- | --- | --- |
| English, light | [sadim-tabstrip-en-light-1440x900-product-ui-d3b5bcf.webp](../GALLERY.md) (`docs/design/before/sadim-tabstrip-en-light-1440x900-product-ui-d3b5bcf.webp`) | [tabs-horizontal-en-light.webp](../GALLERY.md) (`docs/design/mockups/tabs-horizontal-en-light.webp`) |
| Arabic, dark | [sadim-tabstrip-ar-dark-1440x900-product-ui-d3b5bcf.webp](../GALLERY.md) (`docs/design/before/sadim-tabstrip-ar-dark-1440x900-product-ui-d3b5bcf.webp`) | [tabs-horizontal-ar-dark.webp](../GALLERY.md) (`docs/design/mockups/tabs-horizontal-ar-dark.webp`) |

### History

Before: in Arabic the result count reads "sites 2" in English and the query sits in straight quotes. After: a full page, search first, results by day, each title in its own direction.

| | Before | After |
| --- | --- | --- |
| English, light | [sadim-history-search-sidebar-en-light-1440x900-product-ui-d3b5bcf.webp](../GALLERY.md) (`docs/design/before/sadim-history-search-sidebar-en-light-1440x900-product-ui-d3b5bcf.webp`) | [history-en-light.webp](../GALLERY.md) (`docs/design/mockups/history-en-light.webp`) |
| Arabic, dark | [sadim-history-search-sidebar-ar-dark-1440x900-product-ui-d3b5bcf.webp](../GALLERY.md) (`docs/design/before/sadim-history-search-sidebar-ar-dark-1440x900-product-ui-d3b5bcf.webp`) | [history-ar-dark.webp](../GALLERY.md) (`docs/design/mockups/history-ar-dark.webp`) |

### Actions list (F2)

Close in layout already. After: grouped with headings, the shortcut at each row's end, a key footer.

| | Before | After |
| --- | --- | --- |
| English, light | [sadim-f2-actions-en-light-1440x900-unique-features-3226634.webp](../GALLERY.md) (`docs/design/before/sadim-f2-actions-en-light-1440x900-unique-features-3226634.webp`) | [command-en-light.webp](../GALLERY.md) (`docs/design/mockups/command-en-light.webp`) |
| Arabic, dark | [sadim-f2-actions-ar-dark-1440x900-unique-features-3226634.webp](../GALLERY.md) (`docs/design/before/sadim-f2-actions-ar-dark-1440x900-unique-features-3226634.webp`) | [command-ar-dark.webp](../GALLERY.md) (`docs/design/mockups/command-ar-dark.webp`) |

### Later

Before: Later does not exist yet; this is Sadim View's Recently closed tabs, the nearest screen. After: a sidebar panel grouped Today, This week, Earlier, with a notice and Undo.

| | Before | After |
| --- | --- | --- |
| English, light | [sadim-later-firefoxview-en-light-1440x900-product-ui-d3b5bcf.webp](../GALLERY.md) (`docs/design/before/sadim-later-firefoxview-en-light-1440x900-product-ui-d3b5bcf.webp`) | [later-en-light.webp](../GALLERY.md) (`docs/design/mockups/later-en-light.webp`) |
| Arabic, dark | [sadim-later-firefoxview-ar-dark-1440x900-product-ui-d3b5bcf.webp](../GALLERY.md) (`docs/design/before/sadim-later-firefoxview-ar-dark-1440x900-product-ui-d3b5bcf.webp`) | [later-ar-dark.webp](../GALLERY.md) (`docs/design/mockups/later-ar-dark.webp`) |

### Settings

Before: no Regional group; Dates (Hijri, off) stands alone. After: Languages and region holds the interface language, translation and a Regional group with the Hijri calendar switch, off by default.

| | Before | After |
| --- | --- | --- |
| English, light | [sadim-settings-languages-en-light-1440x900-unique-features-3226634.webp](../GALLERY.md) (`docs/design/before/sadim-settings-languages-en-light-1440x900-unique-features-3226634.webp`) | [settings-en-light.webp](../GALLERY.md) (`docs/design/mockups/settings-en-light.webp`) |
| Arabic, dark | [sadim-settings-languages-ar-dark-1440x900-unique-features-3226634.webp](../GALLERY.md) (`docs/design/before/sadim-settings-languages-ar-dark-1440x900-unique-features-3226634.webp`) | [settings-ar-dark.webp](../GALLERY.md) (`docs/design/mockups/settings-ar-dark.webp`) |

### First run

Before: three screens; on the first the chosen language is hard to tell apart. After: one question per step, a clear selected row, "Step 1 of 3", Skip always visible.

| | Before | After |
| --- | --- | --- |
| English, light | [sadim-firstrun-en-light-1440x900-installer-7aaf500.webp](../GALLERY.md) (`docs/design/before/sadim-firstrun-en-light-1440x900-installer-7aaf500.webp`) | [firstrun-en-light.webp](../GALLERY.md) (`docs/design/mockups/firstrun-en-light.webp`) |
| Arabic, dark | [sadim-firstrun-ar-dark-1440x900-installer-7aaf500.webp](../GALLERY.md) (`docs/design/before/sadim-firstrun-ar-dark-1440x900-installer-7aaf500.webp`) | [firstrun-ar-dark.webp](../GALLERY.md) (`docs/design/mockups/firstrun-ar-dark.webp`) |

### Wasl panel

Before: Wasl's web app in guest mode inside Firefox's chatbot sidebar, at the inline start. After: the panel at the inline end with the attached page shown, sources and an action card with Run and Dismiss.

| | Before | After |
| --- | --- | --- |
| English, light | [sadim-wasl-panel-en-light-1440x900-product-ui-d3b5bcf.webp](../GALLERY.md) (`docs/design/before/sadim-wasl-panel-en-light-1440x900-product-ui-d3b5bcf.webp`) | [wasl-en-light.webp](../GALLERY.md) (`docs/design/mockups/wasl-en-light.webp`) |
| Arabic, dark | [sadim-wasl-panel-ar-dark-1440x900-product-ui-d3b5bcf.webp](../GALLERY.md) (`docs/design/before/sadim-wasl-panel-ar-dark-1440x900-product-ui-d3b5bcf.webp`) | [wasl-ar-dark.webp](../GALLERY.md) (`docs/design/mockups/wasl-ar-dark.webp`) |

### Installer

Before: Wine renders the side and header images black, Arabic falls back to another font and the Cancel label is
clipped; nothing has run on real Windows. The PR's own screenshots are in `before/sadim-installer-pr18-*`. After: one
window with determinate progress and a percentage.

| | Before | After |
| --- | --- | --- |
| English, light | [sadim-installer-pr18-progress-en-light-497x361-installer-7aaf500.webp](../GALLERY.md) (`docs/design/before/sadim-installer-pr18-progress-en-light-497x361-installer-7aaf500.webp`) | [installer-en-light.webp](../GALLERY.md) (`docs/design/mockups/installer-en-light.webp`) |
| Arabic | [sadim-installer-pr18-progress-ar-light-497x361-installer-7aaf500.webp](../GALLERY.md) (`docs/design/before/sadim-installer-pr18-progress-ar-light-497x361-installer-7aaf500.webp`) | [installer-ar-dark.webp](../GALLERY.md) (`docs/design/mockups/installer-ar-dark.webp`) |

### Not paired

- The collapsed rail (`before/sadim-vtabs-collapsed-*`): the before keeps the list's scroll position, so the first tabs
  are cut off at the top. The after is the start and end of `mockups/motion/sidebar-*.webp`.
- States (empty, loading, error, offline): no before; `mockups/states-*.webp`.
- The sidebar's workspace and group menus: `mockups/sidebar-*.webp`.

## Motion

Before, recorded from the builds above (`before/motion/`, light, 60 frames a second):

| Interaction | English ms | Arabic ms | What moves | File |
| --- | --- | --- | --- | --- |
| Vertical tabs collapse | 200 and 183 (the first try jumped in one frame) | 184 | Width, ease-in-out | `sadim-vtabs-collapse-*` |
| Vertical tabs expand | 184 (the page keeps repainting to 333) | 183 (434) | Width, ease-in-out | `sadim-vtabs-expand-*` |
| History panel (Ctrl+H) | 116 | 233 | Repaints in steps | `sadim-history-panel-*` |
| F2, then typing | 166, then one repaint per key | 133 | Nothing animates | `sadim-f2-filter-*-3226634` |
| New tab | 33 | 33 | Nothing animates | `sadim-newtab-*` |
| Switch tab by click | 134 | 134 | Nothing animates | `sadim-tab-switch-click-*` |
| Close tab | 117 | 166 | Nothing animates | `sadim-tab-close-*` |
| App menu | 33 | 33 | Nothing animates (Linux without client-side decorations has no panel slide) | `sadim-appmenu-*` |
| Close, then reopen from Sadim View | 183, 216, 333 | 200, 267, 350 | The reload flashes a blank frame | `sadim-close-reopen-firefoxview-*` |

After: `mockups/motion/` (listed in `SYSTEM.md` section 5.7). Only the motions in `SYSTEM.md` section 5.3 appear.

Before, frame times: the product-ui build on 2 cores (`taskset -c 0,1`), 1366x768, software rendering (llvmpipe),
5 runs per motion, requestAnimationFrame intervals through Marionette.

| Motion | Median ms | p95 ms | Dropped frames | Running animations |
| --- | --- | --- | --- | --- |
| Open tab | 17.08 | 17.43 | 2 | 0 |
| Close tab | 17.07 | 17.14 | 0 | 0 |
| Vertical tabs collapse | 17.07 | 17.21 | 0 | 6 |
| Vertical tabs expand | 17.08 | 17.13 | 1 | 6 |
| App menu | 17.07 | 17.11 | 2 | 0 |
| Address bar results ("git") | 17.07 | 17.09 | 0 | 0 |
| Collapse, reduced motion | 17.07 | 17.14 | 0 | 0 |
| Expand, reduced motion | 17.08 | 17.17 | 0 | 0 |
| App menu, reduced motion | 17.07 | 17.14 | 3 | 0 |

With reduced motion the sidebar's six running animations drop to none. These intervals measure the main thread; with
software rendering they understate the cost of drawing a frame, so the recordings are the better view of what a
person sees. The after numbers (`SYSTEM.md` section 5.7) are the mockups in Chromium and cannot be compared one to one
with these.
