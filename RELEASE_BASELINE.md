# Verified production baseline

Current approved production: Gmail integration, December 7, 2026, deployment `dpl_C94wgx1dFwNncctMJupc7yFe7aY2` at https://app.keeprhome.com.

- Exact deployed source: `0fc875ebf2e1b54468328eb4c2a59b331b1f49c7`, branch `feature/kai-assisted-reconciliation-20261204`.
- Recoverable artifact: `releases/gmail-settings-2026-12-07`, plus `releases/gmail-2026-12-07` and the original `releases/production-2026-12-03`. Initial Gmail archive checkpoint: `8adf958ffa9cb4da0d79fded42abbf94f484764b`.
- Restore: `node scripts/restore-gmail-settings-release.cjs /fresh/empty/path`. Restore verifies base archives, compiled module patch, application bundle and HTML hashes. Original 36 backend functions plus mailbox function are preserved; Settings correction retains all 37 functions byte-identically.
- Production database: `jjzjuqxysucqutgjnrkk`. No Gmail schema migration. Google sign-in client/scopes unchanged. Separate optional Gmail client is configured for primary callback.
- Active app bundle: `index-ee43e1d64c0469f3666512b035ff026c.js`, SHA256 `0bc6f310113bf4a339bff4b262102741cbc2d0a0ab18efbf32872fc48dbc0688`.
- Immediate rollback: first Gmail production `dpl_9BMwbWfY57uJ1V5UUiepSu4Lwk5n`. Pre-Gmail rollback: `dpl_454gLSgUiq6BkuKrWQ3hrPkH4H6m`; coordinate runner shutdown before restoring private monitoring. Private KAI project remains paused; encrypted state and key are preserved.

Ownership PR #16 is separate and was not promoted. Its current December-3-based candidate must not overwrite this release. Before any promotion, recheck live deployment and incorporate all newer tested UI changes, functions, configuration and migrations. Gmail Settings correction was built on the first Gmail artifact, preserving that release rather than replacing it with an older baseline.

The root dirty checkout is not a complete source-equivalent production baseline. Use the verified archived artifact plus bounded authored inputs; preserve unrelated work. Before closing a release, save source, recoverable artifact, hashes, deployment/database identities, verification and rollback to GitHub and confirm fresh restore.

Gmail is live on the primary app with per-user limits and opt-in controls. Google remains Testing; public verification/assessment, reviewed Gmail-specific disclosure, live new-message/replay and real second-account acceptance are still outstanding. Do not represent this as unrestricted Google availability.
