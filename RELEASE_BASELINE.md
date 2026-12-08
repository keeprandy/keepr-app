# Verified production baseline

Current production: dashboard loading correction, December 8, 2026, deployment `dpl_EiGerPprp1Mp3mF1sJEwuCFwm6WB` at https://app.keeprhome.com.

- Deployed source `1898fcf964cb1f06ce4624576f4ff5d6cfa93392`, branch `fix/dashboard-loading-20261208`.
- Restore: `node scripts/restore-dashboard-data-sharing-release.cjs /fresh/empty/path`. Includes the first dashboard correction, Gmail capture correction, Gmail Settings, initial Gmail and December 3 archives. No full native-source equivalence claim: exact archived output plus bounded compiled edits.
- Current bundle `index-6cacfa17658322f8601080408737dd3b.js`, SHA256 `42eed5625ec3942db451af188d35f68b7623c6a24050f4b86c5c2c1830ca7061`.
- Preserves all 37 backend functions byte-for-byte, including the Gmail correspondence correction; no database, OAuth, sign-in, key, runtime-state or cron change. Production database `jjzjuqxysucqutgjnrkk`; private KAI runner remains paused.
- Immediate rollback `dpl_3Zmn9RPSGtxZxrNhF3xtKJqkHmNp` (first dashboard correction). Pre-dashboard rollback `dpl_BpXL6hkDXbF6C2pFwuKokMfMdH5d` (Gmail capture correction).

Dashboard: share pending owner-scoped authorized asset reads between list and Owner Hub; keep current-owner assets visible during background refresh; avoid reloads driven solely by callback identity changes; suppress onboarding while initializing. No persistent asset cache or permission expansion. Six runtime tests pass; local/hosted exact restore checks pass. Browser confirms one portfolio RPC (previously two), assets plus Actions visible, and assets retained during Refresh. The reported intermittent 15–30-second startup was not reproduced, so it remains an open performance concern. Other optional startup request bursts remain.

Gmail: new explicitly monitored correspondence may enter private Inbox review without service keywords; original subject retained. No automatic Action/date/Plan/payment writes. Previously ignored messages are not imported retroactively. Andy reported his new reply arrived automatically; independent live replay and real second-account acceptance remain unfinished. Google remains External/Testing; external rollout requires verification/assessment and reviewed disclosure.

Ownership PR #16 remains separate. Any later release must incorporate this dashboard correction, all Gmail UI/backend/configuration/state, any installed migrations, and recheck live deployment before promotion. Never overwrite newer production with the old December 3 candidate.

Preserve the dirty root checkout. Save exact authored inputs, recoverable artifacts, hashes, deployment/database identities, validation and rollback to GitHub and verify fresh restore before closing releases. Never commit credentials, runtime tokens, mailbox contents or customer exports.
