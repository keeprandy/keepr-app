# Keepr current work

## Assisted provider reconciliation — December 4, 2026

- Approved bounded increment: owner-initiated review first; existing receipt and closing Action; explicit Pool System confirmation; provider identity unresolved. No monitoring, dates/scheduling/Plan changes, settlement or completion assumptions.
- Private candidate: http://localhost:8216/pros, existing KeeprPro detail module plus bounded overlay, exact December 3 artifact baseline. Database target production jjzjuqxysucqutgjnrkk, reads only. Root dirty checkout preserved; isolated authored inputs in modules/assistedReconciliation20261204 on feature/kai-assisted-reconciliation-20261204.
- 19 isolated PostgreSQL/domain tests PASS, 3,294 recovered artifact files verified, 2,435 unrelated modules byte-preserved. Running candidate bundle matches assembly SHA256. Browser loads existing login; authenticated owner review and mobile/keyboard remain unverified.
- Guarded SQL is prepared and fixture-tested, NOT installed in production. Live approval disabled. Final read-only check confirms source/Action unchanged and new RPCs absent. No production deployment, Google login change, mailbox connection or customer data export.
- Next: owner signs in to separate private local origin and reviews source/Action/Pool. Separately decide guarded database installation, then certify real two-account RLS, save/reload/replay/correction and evidence through existing entry points. Full Gmail/Outlook authorization, cross-transport document dedupe and complete Action-detail evidence projection remain unfinished.
- Detailed source, boundaries, reproduction and acceptance: [candidate handoff](modules/assistedReconciliation20261204/README.md); [verification](modules/assistedReconciliation20261204/verification.json).

## Release checkpoint — December 3, 2026

- Andy requested a GitHub checkpoint of the promoted release before further planning work. Dedicated branch: `release/production-2026-12-03-checkpoint`.
- Exact backup: [release checkpoint](releases/production-2026-12-03/README.md); [production pointer](RELEASE_BASELINE.md). All 3,294 packaged files restore with matching SHA256, including the approved browser bundle. 41 hash-matched authored inputs/migrations are included separately; complete rebuildable Expo source equivalence is not established.
- All 21 archive chunks uploaded through GitHub and their returned Git blob IDs match the locally computed identities. Exact checkpoint is on this release branch; final commit/branch verification is recorded in the follow-up checkpoint receipt.
- Fresh restoration check found ten inherited public-link `dist/index.html` shell mismatches. Renderer prefers that shell over root `index.html`; record as an existing release issue. Archive remains exact. Do not silently fix or redeploy while checkpointing.
- Original checkout and dirty work remain intact; no app runtime files, database data, production settings or aliases changed during this checkpoint.

## Owner Hub collaborative planning — December 3, 2026

Objective: reuse existing Actions, Plans, authorized relationships, details/completion and calendar to deliver an Owner Hub planning preview. Production publication is separate.

- Branch: `codex/production-rc-supplier-asset-enablement-20260908`; HEAD `18314cdb39797f77c465681bb4f06e359d580795`. Extensive pre-existing dirty/untracked work; do not reset, clean or commit unrelated changes.
- Production verified through Vercel on December 3: `app.keeprhome.com` resolves to READY `dpl_454gLSgUiq6BkuKrWQ3hrPkH4H6m`. Exact prebuilt source/artifact recorded in [production release](docs/releases/2026-12-03/production-release.md) and `environment-map-candidate.json`. Root source is not a complete production rebuild baseline.
- Existing production release and its outstanding Continuity/Environment checks remain separate. Preserve rollback `dpl_usfvdXKFEzbCisT16Cn89EQr6vkx`.
- Planning inspection: Owner Hub web uses sandboxed month/agenda projection, existing Action detail routing and contributor rail. `loadOwnerHubProjection` preserves owner/organization read boundaries. Existing invitation projection is separate from reminder due dates. No verified generic scheduling mutation found yet.
- Intended increment: separate scheduled time from `reminders.due_at`; reuse metadata only if current schema/permission checks support it. Owner writes only through existing authenticated client/RLS; no permission expansion. Shared participants retain existing detail/collaboration entry points.
- Preview target: production backend `jjzjuqxysucqutgjnrkk`, inherited from the approved current artifact; must verify before writes. No schema or business-data changes performed in this workstream.
- Next: implement bounded planning component, verify persistence/conflicts/date behavior and produce a protected preview. Calendar OAuth/sync, import/subscription and QR-to-execution gaps need explicit inventory; do not imply they work.
