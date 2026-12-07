# Gmail production checkpoint — December 7, 2026

Deployed application: https://app.keeprhome.com

Initial Gmail release: dpl_9BMwbWfY57uJ1V5UUiepSu4Lwk5n. Exact source: 55c66b1f55c2a73557bae06548460dabc5267c53 on feature/kai-assisted-reconciliation-20261204. Production database: jjzjuqxysucqutgjnrkk. No database migration. Ownership PR #16 is excluded and must preserve this release when it ships second.

The artifact is a verified content-addressed delta against releases/production-2026-12-03. Both archives are required. Restore from the repository root with:

```
node scripts/restore-kai-release.cjs releases/gmail-2026-12-07 /fresh/empty/path
```

Fresh local restore verified 7,509 artifact files; all 36 original functions remain, plus the mailbox function. The application bundle is index-907c8b0792f88372815238dc752b1daf.js, SHA256 a9be21cbd920769732906277495b0df92da83f7449c42a794a337b7c48698287. Runtime secrets, mailbox state and live customer records are excluded. They must remain in the approved server environment/private state store.

Google callback and separate Production/Preview server secrets are configured; private KAI project is paused. Authenticated production Settings confirms the existing connection and both monitored relationships were retained. Normal Google identity login remains separate. 84 synthetic checks pass. This is not proof of new-message capture, a real second-account Gmail test or Google public approval.

The global Settings footer has stale one-minute/Pool-only copy; a follow-up correction must be built on this artifact, preserving its functions/configuration. Actual cron is fifteen minutes and work/usage boundaries are enforced per owner.

Google remains Testing. Restricted-scope public verification/assessment and reviewed Gmail-specific disclosure remain outstanding before broad availability. Current rollback: dpl_454gLSgUiq6BkuKrWQ3hrPkH4H6m, with private runner re-enabled only after primary runner is stopped.
