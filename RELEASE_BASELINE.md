# Verified production baseline

Current production: integrated ownership fixes, December 8, 2026, deployment `dpl_8z4WQWG6NbrMgTxdcPNJwyw5q79v` at https://app.keeprhome.com.

- Deployed source `e7aa6e562f175a862139698ddb74c3c39b6b6fef`, release branch `release/ownership-integrated-20261208`.
- Restore: `node scripts/restore-ownership-integration-release.cjs /fresh/empty/path`. Replays the exact dashboard + Gmail release chain, then 15 bounded ownership module patches. Full native-source equivalence remains unresolved; do not build the dirty root as this release.
- Bundle `index-171c2aa8117250d113f53c40a75fd783.js`, SHA256 `f95dcc04057219571651fb432ae6f3d709ca502ae27c504cdcbf84706723ba01`.
- Preserves all 37 backend functions, 2,424 other module definitions and 7,488 other artifact files. Gmail configuration, credentials, monitoring grants/state and cron unchanged. Private KAI runner remains paused.
- Production database `jjzjuqxysucqutgjnrkk`: owner-approved `public.set_asset_showcase_hero(uuid,uuid,jsonb,boolean)` installed. Exact function body verified; authenticated execute allowed, anonymous/public execute denied. Existing hero authority check retained. No existing customer photo changed.
- Immediate application rollback: `dpl_EiGerPprp1Mp3mF1sJEwuCFwm6WB` (latest dashboard/Gmail). Additive RPC may remain during rollback; inspect dependencies before using its separate rollback SQL.

Ownership: full-image heroes and thumbnails; existing asset switchers; gallery hero controls reflect displayed photo and current hero. Showcase + Hero uses one atomic server command with explicit per-photo Showcase consent. 29 ownership and 6 dashboard tests pass; local fresh restore and hosted build assertions pass. Preview checks cover public/owner heroes, thumbnails, boat/vehicle/home switching and gallery controls. Live boat switching verified. Real photo save/reload, real second-account hero authorization and mobile browser validation remain unverified.

Dashboard loading corrections remain intact; intermittent 15–30-second startup remains an open measurement concern. Gmail monitored correspondence capture remains intact; no automatic Action/date/Plan/payment writes. Independent live replay and real second-account Gmail acceptance remain unfinished. Google External/Testing verification/assessment and reviewed disclosure still gate unrestricted public authorization.

See [production receipt](docs/releases/2026-12-08/ownership-integration-production.json). Prior audit is historical and superseded by this receipt. PR #16's old December 3 preview is not a release baseline. All later releases must incorporate this production state, functions, configuration and migration.

Preserve the dirty checkout. Save exact inputs, recovery chain, hashes, deployment/database identifiers, validation and rollback to GitHub, verify readback and fresh restore. Never commit credentials, tokens, mailbox contents or customer exports.
