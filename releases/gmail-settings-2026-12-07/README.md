# Gmail Settings correction — December 7, 2026

This artifact builds on the first deployed Gmail release in `releases/gmail-2026-12-07`, not on the older December 3 app alone. It changes only compiled module 4904 and its 22 HTML bundle references, retaining every existing function, configuration file and old bundle. All 37 functions remain byte-identical. Ownership PR #16 is excluded.

The correction shows the actual 15-minute cadence, per-user read-attempt allowance and relationship cap. It distinguishes usage limits and scope changes from reconnect failures, and explains current Google test-account restrictions. Runtime behavior and permissions do not change.

Restore the exact artifact from the repository root with:

```
node scripts/restore-gmail-settings-release.cjs /fresh/empty/path
```

The restore verifies both base archives, the original and new bundle hashes, the compiled replacement module and every changed HTML shell. No dependency install is needed to restore. Runtime credentials, mailbox state and customer records are excluded.

See patch-manifest.json for exact hashes. Source/build verification is in the Gmail candidate module and current-release-preparation.json. Publication identity and live acceptance are recorded separately after deployment. Recheck live production before publishing either this correction or ownership changes; a newer release must be incorporated rather than overwritten.
