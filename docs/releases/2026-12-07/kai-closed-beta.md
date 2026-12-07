# KAI Gmail closed beta — December 7, 2026

Authorized next increment: primary app origin for the existing owner only, followed by separately admitted testers. This is an invited evaluation, not unrestricted Google rollout.

Verified live production remains dpl_454gLSgUiq6BkuKrWQ3hrPkH4H6m / keepr-app / production database jjzjuqxysucqutgjnrkk. Root checkout is dirty and is not used to build. Candidate extends exact December 3 artifact with the bounded module overlay; all 36 existing functions are preserved.

## Candidate changes

- Three active relationships per owner. Reauthorizing an existing watch does not consume another slot; a paused watch releases its slot. Rejection does not mutate grants.
- Fifteen-minute platform cron. Up to 100 background Gmail GET attempts per check and 1,000 per UTC day; counters survive encrypted-state reload. Counts represent read attempts, not billable units. OAuth token exchanges, database, storage and UI status traffic are not included and remain costs to measure.
- Only the configured allowed owner can use the mailbox API. Cron independently filters jobs to that owner. No extra tester or monitoring grant is added.
- Existing encrypted connection, grants and replay keys remain compatible. The original login client/scopes are unchanged.
- Complete production build entry point in production/vercel.json and hosted/build-production.cjs restores the frozen release before assembly and emits full Build Output API files. Never publish the static-only private build onto the production app.

## Validation

79 automated checks pass, including persisted runtime metering and exclusion of other-owner cron jobs. Fresh baseline restore validates 3,294 files and 41 source evidence inputs. Overlay preserves 2,432 unrelated JavaScript modules. Production package preserves 36 prior functions, 3,269 unrelated original files and updates 22 embedded HTML shell references. Bundle index-907c8b0792f88372815238dc752b1daf.js; SHA256 a9be21cbd920769732906277495b0df92da83f7449c42a794a337b7c48698287.

These are synthetic/build results, not live Gmail acceptance. Domain controls are implemented but not live certified. Pool/cover interpretation remains a pilot; no general provider comprehension is claimed.

## Cutover gates

1. Save exact app.keeprhome.com callback on separate Gmail client (prepared in Cloud; requires browser security confirmation at save).
2. Configure server environment and connect existing private encrypted Blob state to the production project. Preserve the key and state; do not copy tokens into source/static files.
3. Create and inspect protected full candidate. Verify existing APIs, app shells and mailbox owner denial before promotion.
4. Stop private runner before enabling primary runner, preserving rollback and avoiding concurrent monitors. Do not pause normal production app.
5. Verify authenticated status at primary origin, user consent/reconnect if needed, and live new-message capture/replay/pause/disconnect. No test mail may be sent without explicit send authorization.
6. Save exact source/artifact, deployed identity, checks and rollback to GitHub. Mark failed/unverified checks explicitly.

Google project remains External/Testing. Named tester exception is for testing; seven-day token expiry and warning must be disclosed. Wider release requires separate verification/assessment review. Real second-account isolation and tenant architecture remain required before admitting additional testers.

No production deployment, Google callback save, runtime environment transfer, mailbox consent expansion or live Action change has occurred in this checkpoint.

## Hosted checkpoint

Source 58e7309aaa5b1f40d06e3d66fe725a7b0ad0c0f1 is deployed as protected candidate dpl_HLWiFnrx7oMrmHHbUUfjsJ3RQ2br, READY at https://keepr-akp8klgxq-see-you-then.vercel.app. Browser confirms the original sign-in screen renders and mailbox status fails closed with hosted_setup_required. This is not authenticated Gmail acceptance. First attempt dpl_BHLcBfjNK3auUkQ3LJ9MaKieTiVC failed duplicated_cron_job; corrected by defining cron only in Build Output API config, keeping the same application bundle.

Vercel connector denied production server-variable creation (403); no transfer occurred. Browser now has the exact Google callback, Vercel secret-import form and existing Blob connection prepared but unsaved, pending action-time security confirmations. No private runner was stopped and no primary promotion occurred. Once approved, configure server state/secrets, rebuild with those variables, validate, stop private runner and cut over. The existing production deployment remains the rollback.
