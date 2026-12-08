# Ownership release audit — December 8, 2026

| Area | PR #16 | Combined candidate |
|---|---|---|
| Owner/public heroes | Contain full image in separate media area | Verified on real boat and Home; public boat verified |
| Dashboard thumbnails | Explicit contain | Verified; merged only thumbnail function into current dashboard |
| Switching assets | Wire existing Home/Vehicle/Boat selectors | Boat and vehicle switched to second asset; Home picker/current selection verified |
| Gallery controls | Make hero for current displayed eligible photo; Current hero disabled | Verified with Yamaha gallery navigation; no save performed |
| Non-Showcase photo → hero | New atomic Showcase + Hero SQL wrapper | Absent in production; approval/install pending |
| Gmail and dashboard loading | Missing from old candidate | Preserved from latest production; all 37 API implementations retained |

The old preview was based on December 3 and contains 36 functions. Direct promotion would regress Gmail and dashboard loading. The combined candidate starts from live production `dpl_EiGerPprp1Mp3mF1sJEwuCFwm6WB` and preserves those releases. Only module1471 overlaps; a whole-dashboard AST comparison confirms it is unchanged outside the thumbnail renderer. Other14ownership modules are nonconflicting.

Combined preview: https://keepr-ownership-preview.vercel.app  
Exact source: `e7aa6e562f175a862139698ddb74c3c39b6b6fef`  
Branch: `release/ownership-integrated-20261208`  
Deployment: `dpl_5V6kKHhuQZSePTipX81CYuc7TVjv`  
Restore: `node scripts/restore-ownership-integration-release.cjs /fresh/empty/path`

29ownership tests and6dashboard tests pass. Fresh restore verifies15changed definitions,2,424other definitions byte-identical,7,488other artifacts preserved, and37backend functions. The archive includes explicit bounded compiled inputs, not a full native-source reconstruction.

Production read-only schema inspection confirms installed canonical hero setter and authority helper. The new wrapper is absent. The proposed SQL retains that helper, checks asset/image placement, requires consent for newly showcased media and rolls back both changes on error. An earlier PR16receipt records10isolated PostgreSQL fixture cases; these were not rerun during this audit.

No customer media was modified. Live save/reload, mobile viewport acceptance and installation/grant verification remain unverified. One gallery navigation showed Loading while browser tooling stalled; no reliable duration was obtained.

Automatic approval review blocked a write-capable service-role RPC probe, even with null test IDs. No probe ran. Read-only schema inspection succeeded instead. Approval of the exact additive production migration has been requested. Production publication remains pending that dependency and final live-baseline recheck.

Rollback: retain current production `dpl_EiGerPprp1Mp3mF1sJEwuCFwm6WB`. Do not replace it with the old PR16preview. Original Gmail and ownership work remain on separate branches; only this coordinated release candidate combines their tested artifacts.
