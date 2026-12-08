# Verified production baseline

Current production: monitored Gmail correspondence correction, December 8, 2026, deployment `dpl_BpXL6hkDXbF6C2pFwuKokMfMdH5d` at https://app.keeprhome.com.

- Deployed source: `6dd423ae175974fe524883a98f08bb2110756e7c`, branch `fix/gmail-monitored-capture-20261208`.
- Restore: `node scripts/restore-gmail-capture-release.cjs /fresh/empty/path`. Restores December 7 Gmail Settings production and replaces exactly two files in the existing mailbox function. Required archives: `releases/gmail-capture-2026-12-08`, `releases/gmail-settings-2026-12-07`, `releases/gmail-2026-12-07`, `releases/production-2026-12-03`.
- Preserves all 37 functions, with 7,506 other artifacts unchanged, including the current UI and cron routing. Bundle `index-ee43e1d64c0469f3666512b035ff026c.js`, SHA256 `0bc6f310113bf4a339bff4b262102741cbc2d0a0ab18efbf32872fc48dbc0688`.
- Production database `jjzjuqxysucqutgjnrkk`; no schema migration. Google sign-in, read-only scope, encryption keys and state remain unchanged. Private project remains paused.
- Immediate rollback: `dpl_C94wgx1dFwNncctMJupc7yFe7aY2`. Earlier release chain and configuration are preserved.

New mail from an explicitly monitored relationship no longer requires service keywords to enter private Inbox review. No-keyword correspondence remains unassigned and does not imply a service commitment. Original subject retained on ambiguous drafts. Previously ignored mail is not automatically imported.

86 synthetic checks pass. Fresh local restore and hosted build hash assertions pass. Live Gmail new-message/replay and real second-account acceptance remain unfinished; Google remains External/Testing and external rollout still requires verification/assessment and reviewed disclosure.

Ownership PR #16 remains separate. Any later release must incorporate this correction, all prior tested functions/configuration/migrations, and recheck live deployment before promotion. Never promote an older-baseline candidate over newer production.

Preserve the dirty root checkout; it is not a source-equivalent production baseline. Before closing releases, save authored inputs, recoverable artifacts, hashes, deployment/database identities, verification and rollback to GitHub and verify fresh restore. No credentials, tokens, mailbox contents or customer exports in release records.
