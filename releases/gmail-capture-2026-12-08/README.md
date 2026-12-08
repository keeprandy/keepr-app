# Monitored correspondence capture correction

Restores the exact December 7 Gmail Settings production artifact and replaces only mailbox intelligence and repository runtime files. New correspondence from an explicitly monitored relationship is retained for Inbox review even without service keywords. No ownership work is inferred from that fallback. Original email subject is preserved for ambiguous findings. Same sender, new-mail, draft, owner, replay and permission boundaries; no Action/date/Plan/payment writes.

86 synthetic tests pass. Fresh restore preserves 7,506 other artifacts and all 37 functions; only two files inside the existing mailbox function change. UI, Google login, OAuth scopes, storage keys, cron/configuration and DB schema unchanged.

Restore: `node scripts/restore-gmail-capture-release.cjs /fresh/empty/path`. Dependencies: the December 3, initial Gmail and Gmail Settings archives in this repository. Rollback: dpl_C94wgx1dFwNncctMJupc7yFe7aY2. Previously ignored messages are not retroactively imported. Live new-mail capture remains to be verified after deployment; Google remains Testing. Ownership PR16 must incorporate this correction before any later release.
