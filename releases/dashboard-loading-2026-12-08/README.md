# Dashboard loading correction

Bounded compiled edits to the exact December 8 Gmail-capture production artifact; not a claim of full native-source equivalence. Modules1460 and1471 only: deduplicate all overlapping authorized asset requests; preserve current-owner asset display during background refresh; stable focus callback reads latest reload handlers; suppress onboarding until auth/assets resolve. No persistent portfolio cache or authorization change.

5 runtime tests pass: simultaneous initial/refetch dedupe, stale-while-refresh display, owner switch isolation, auth initialization, focus handler stability. Exact restore preserves 37 backend functions and 7,486 other artifacts, changes22HTMLbundle references and retains old bundle. Gmail capture correction is retained; no schema/configuration/runtime-key change.

Browser baseline sample: HTML TTFB29ms, DOM225ms, load362ms; auth user request681ms/62ms; two authorized-asset RPCs at746/748ms taking167/172ms; thumbnail requests began around2014ms. The user-reported intermittent15–30second delay was not reproduced in that sample, and must not be claimed eliminated.

Restore: `node scripts/restore-dashboard-loading-release.cjs /fresh/empty/path`. Requires prior Gmail capture, Settings, initial Gmail and December3 archives. Immediate rollback dpl_BpXL6hkDXbF6C2pFwuKokMfMdH5d. Ownership PR16 must incorporate this release as well as Gmail backend/state/config before a later promotion.
