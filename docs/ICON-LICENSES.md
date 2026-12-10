# Icon licences

All interface icons Sadim adds come from **Saqr Icons** (https://icons.sqr.workers.dev/, source
https://github.com/SaqrCorp/icons.saqrtech.github.io), pulled by `node scripts/sync-icons.mjs` into `theme/`. The
icons used are listed in `scripts/sync-icons.mjs`. This follows Wasl's `docs/ICON-LICENSES.md` and its
`scripts/sync-icons.mjs`.

The site panel's shields (`shield-check`, `shield-off`, `triangle-exclamation-point`) are a second set, pulled by
`node scripts/sync-privacy-icons.mjs` into `theme/browser/themes/shared/sadim/privacy/` at the same commit with the
same checks. They are new files, not replacements for Firefox files, so they live in a `sadim/` folder that
`scripts/sync-icons.mjs` leaves alone. CI does not rerun this script yet; rerun it and commit the folder together.

## Source and version

- The script reads Saqr Icons at one pinned commit, `c51c2452f5b4608e3c944fbc9781f37bc9731cf0` (the `COMMIT`
  constant in `scripts/sync-icons.mjs`), the same commit Wasl pins. Each generated file names the commit in its
  header.
- `@saqr-tech/icons-react` is not published to npm, so Sadim vendors the artwork through the script instead of
  installing a package. Only the icons Sadim draws are fetched.
- Before writing anything, the script checks every name against the catalogue (`metadata/icons.json` at the
  pinned commit, outline style). An unknown name, a missing file or an SVG containing script stops the run; no
  placeholder is ever written.
- CI reruns the script before the Windows build and fails if `theme/` differs from what is committed.

## Names and geometry

Icons use the catalogue's own kebab-case names, exactly as shown on icons.sqr.workers.dev, for example
`arrow-left`, `rotate-cw`, `puzzle`. There are no aliases or Sadim-specific names.

The geometry is Saqr Icons' own: 24 grid, 1.75 stroke, square caps, mitred joins. In the Firefox frame,
`currentColor` becomes `context-fill`, because Firefox colours chrome icons through `-moz-context-properties`; the
files keep Firefox's 16 px (or 12 px) intrinsic size. Icons mirror in right-to-left layouts only when they point a
direction (back, forward).

## Adding an icon

1. Find the icon on https://icons.sqr.workers.dev/ and copy its name.
2. Add the Firefox path it replaces and the name to `ICONS` in `scripts/sync-icons.mjs`, keeping the list sorted.
   Icons for Sadim's own pages (new tab, search choice, settings, the Wasl panel, the catalogue) get their own
   output when those pages land.
3. Run `node scripts/sync-icons.mjs`. It needs network access to GitHub.
4. Commit the script and the regenerated `theme/` files together. Never edit `theme/` by hand.

To move to a newer Saqr Icons release, change `COMMIT` in the script, re-run it, and check that every name still
exists.

## Attribution

Attribution, as Saqr Icons asks for it:

> Icons provided by Saqr Icons (https://icons.sqr.workers.dev/), based on Lucide (https://lucide.dev/).
> Licensed under CC BY 4.0 and ISC.

- Saqr Tech's changes to the artwork (1.75 stroke, square caps, mitred joins): CC BY 4.0.
- The underlying Lucide artwork: ISC. Some Lucide icons derive from Feather: MIT. The full notices are in
  `LICENSE-LUCIDE` in the Saqr Icons repository and must travel with any copy of the artwork. The script copies
  `LICENSE-CC-BY-4.0`, `LICENSE-LUCIDE` and `NOTICE` from the pinned commit into `theme/`.

The same attribution is in the header of every generated file. It is to appear in Sadim's About dialog or
`about:license` when Sadim's own pages land `[CONFIRM]`.

IBM Plex Sans Arabic, in `theme/toolkit/themes/shared/sadim/fonts/`, is a font, not an icon: SIL Open Font License
1.1, © 2017 IBM Corp. Its licence text (`IBMPlexSansArabic-OFL.txt`) is packaged next to the font files in Sadim.

The Sadim mark (`brand/sadim/`, `branding/sadim/`) and the Wasl mark are Saqr Tech brand marks and are not covered
by these licences.
