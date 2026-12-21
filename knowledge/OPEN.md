# Open items, 2026-12-21

One line each: what is open, who owns it, and what closes it. Owners are the workstream
each row belongs to, not a person's name. The reconciliation rows keep the owner's row ids
(أ5, ب7 and so on) so they can be matched against the ledger.

## The 27 reconciliation rows that are still partial

From the dev 2.5 ledger at head `c4f74ea` (140 rows: 54 complete, 27 partial, 16 with no
counterpart in the tree, 43 not judgeable without a build or a decision). Verdict vocabulary
is in the ledger document. If a document still says 49 complete or 26 partial, it is stale -
those were the numbers at `f61d99a`.

| Row | Owner | What is missing | What closes it |
| --- | --- | --- | --- |
| ص5 | new tab and assets | Shortcuts that adapt to use are not there; only region defaults | a function that picks shortcuts from what is browsed most, plus a test |
| ج7 | new tab and assets | Background picker in settings is not confirmed to show the three drawings | a screenshot of the picker changing the background |
| ج11 | new tab and assets | The dashboard and the signed-document platform are missing | a dashboard that edits the campaign and a homepage that reads it |
| ج3 | new tab and assets | Ordering landed, but the look he called "all of it bad" needs a build | a build with a before and after screenshot |
| هـ4 | releases, branding, engineering | The update path is pinned by a test, not proven end to end | a build that updates itself from a channel |
| ح1 | settings, sync, Saqr ID | The service is in the repo with tests but not on dev2, and the free/paid split is undecided | his decision, then deploying the service |
| ط5 | releases, branding, engineering | The PR template landed, but the open PRs (MSIX, glass, sync) are still open | closing them |
| ط6 | releases, branding, engineering | Packaging details are in the tree and the exe icon is unproven | a build with a screenshot of the icon |
| ط8 | releases, branding, engineering | apply.sh changed and the patches' effect in a build is unproven | a build plus the patch check |
| ط10 | releases, branding, engineering | The research doc is in the tree; the full review of the other sites is not confirmed | a completed review, site by site |
| ل1 | site design | The row is on the site and the commit is on the browser branch | a file in site/assets |
| ص6 | new tab and assets | The module list guard landed and the update chain needs a build | a build that passes the chain |
| ي9 | site design | New screenshots landed and the motion is not there | motion on the screenshots |
| ي10 | site design | `site/lib/pages.mjs:31` still points at the GitHub repository where the owner wants the site's own page | a link to the site's own page |
| ص4 | new tab and assets | The shortcuts toggle exists (`SadimHome.mjs:744`); whether it is on by default is unconfirmed | a build with shortcuts on by default |
| خ1 | settings, sync, Saqr ID | The language switch is in settings (`LanguageOffer.sys.mjs`); the duplicate outside it is unconfirmed | a build showing one switch |
| ب3 | address bar and spaces | The ledger said done, he has said twice it is still not right | a build with a screenshot of the button |
| ب6 | address bar and spaces | The bar exists and its description is still generic | a switch design plus a build |
| ب7 | address bar and spaces | The sidebar duplication is not confirmed removed | inspecting the tree for the single switcher |
| ح2 | settings, sync, Saqr ID | The ledger recorded both done, and no build confirmed it | a build with working sync |
| ب9 | address bar and spaces | The order model exists and the look needs a build | a build with a screenshot of the order |
| ي6 | site design | The logo is only in structured data | a logo visible in the header |
| ي7 | site design | copy.mjs assumes Arabic first, and the English page has phrases | a review of the English copy |
| ي8 | site design | The shots manifest still carries b2 captures | screenshots from the current build |
| ل2 | site design | motion.js exists and the drawings are not icon-like | new drawings from it |
| ل3 | site design | There is motion, but not Zen's | a comparison plus a screenshot |
| ل4 | site design | The motion exists and is still generic | bespoke motion plus a screenshot |

## The 16 rows not in the tree

They were named by the owner and have no counterpart in the source at all; خ4 (our
infrastructure is Cloudflare `workers.dev`, i.e. rented) and خ7 (no dev3 list) are two of
them. Their owners are recorded in the ledger. None of them closes without work being
written, so they are not repeated here row by row.

## Rows that closed this round, and why

ز3, خ6 and أ5 were all reported open and were all present in the tree: the duplicate switch
was already removed, the focus rules were in `tabs/tabs.css:93-101` with `SadimFocus.sys.mjs`
beside them, and the shield hide rule with the owner's own Arabic words is at
`urlbar.css:46-57`. The failure was the same in each case - one file opened, the expected name
not found, "missing" written - and it is written up in
[the corrections document](../corrections/2026-12-21-claims-that-were-wrong.md).

## Open items outside the ledger

| Item | Owner | Status and what closes it |
| --- | --- | --- |
| `scripts/check-names.sh` fails on the audited head: `features/locales/ar/features.ftl:456` - the Arabic Shortcuts description names Firefox | source audit follow-up | Open. One string, then the check is green. It went unnoticed because no repository workflow had run on that head (only CodeQL and CodeRabbit). |
| Picture-of-the-day workflow failing on every run: 404 from Wikimedia for the Arabic picture's thumbnail (`Château_de_Brissac_-_Sud_Est.jpg`) | nour ranking fix | Fixing: resolve the thumbnail from the API's own response instead of constructing it, and fail loudly with the filename when it cannot be resolved. Closes with a run id and a picture release actually produced. |
| Two questions to the owner on how the site shows releases: does it show every release or only the one marked latest, and does a beta get a download button | main, to ask | Nothing is built until he answers. Both answers together decide the rule. |
| MSIX packaging stays a draft: `identity.json` carries `CN=REPLACE-FROM-PARTNER-CENTER`, and `make-msix.py` refuses to pack with it | releases, branding, engineering | Closes when the owner has the two Partner Center values, then rebase onto main and fill them. |
| The dev 2.5 build for `d2f725f8` never arrived: Build Linux run 50778541620 ended `cancelled`, so there is no artifact | build/CI | A build that completes. Several rows above are waiting on one. |
| Site preview link for the owner | main | The site bundle landed (main `97be5e2`, then `fe180f0`); the preview deploy needs to finish and the link to reach him. |
| SShield panel blur: the panel is translucent and page text reads through it | address bar and spaces | Open, and it is the same root cause as the glass decision: `backdrop-filter` cannot blur across the chrome/content boundary on ESR 153. |
| SShield chip does nothing on click (build-only observation, two hit-test clicks, no stock control obtained) | hands-on audit | Re-test on a build with a stock comparison where the identity chip is actually shown. |
| Wasl's permission is wider than the job it does, with a documented reason | source audit | A decision, not a defect: recorded in the decisions document. Revisit only if the reason stops being true. |
