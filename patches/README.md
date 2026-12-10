# Patches to Firefox

Each patch changes Firefox's source and must be carried over on every rebase,
so the set stays small (`docs/ARCHITECTURE.md` section 1). `scripts/apply.sh`
applies them in name order with `patch -p1`; one that no longer applies fails
the build.

| Patch | Reason |
| --- | --- |
| `0001-app-vendor.patch` | Firefox hardcodes `MOZ_APP_VENDOR` as Mozilla in `browser/moz.configure`, and configure rejects a different value from a mozconfig. The vendor names the profile folder (`%APPDATA%\SaqrTech\Sadim` on Windows), so Sadim never shares Mozilla's folder. `[CONFIRM]` the spelling without a space, chosen to keep paths plain |
