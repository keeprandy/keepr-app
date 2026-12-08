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

## Gmail primary release — December 7, 2026

- Live READY dpl_C94wgx1dFwNncctMJupc7yFe7aY2, source0fc875ebf2e1b54468328eb4c2a59b331b1f49c7; backend55c66b1f55c2a73557bae06548460dabc5267c53. Database jjzjuqxysucqutgjnrkk, no schema change. Optional Gmail client/callback and server-only Production/Preview secrets configured under explicit owner approval; normal Google login unchanged.
- Private runner paused. Existing Gmail connection and both monitoring grants retained. First primary scheduled check succeeded at1:30:08PM Detroit; Settings shows15minutes,2/1000 read attempts and3relationship cap.84synthetic checks pass; no recent error/fatal logs. Live new-message/replay/pause/disconnect and real second-account Gmail acceptance remain unverified.
- Source supports all opted-in authenticated users with owner-isolated credentials/grants/history and separate usage allowances, incremental checkpoints, generic service-review rules and bounded worker. Google remains External/Testing, so unrestricted public authorization is not launched; verification/assessment/disclosure remain external rollout gates.
- Initial Gmail exact base-plus-delta artifact checkpoint8adf958ffa9cb4da0d79fded42abbf94f484764b. All3chunks read back byte-for-byte; fresh restore7509files. Settings correction exact compiledmodule4904 +22HTMLrefs is archived with dependency-free restore;37functions unchanged and oldbundle retained. Production pointer RELEASE_BASELINE.md is canonical.
- Ownership PR16 excluded, not promoted or migrated. Gmail first; PR16must restore/incorporate the latest Gmail checkpoint before promotion, preserving backend/config/state. No old-baseline overwrite. Immediate rollback dpl_9BMwbWfY57uJ1V5UUiepSu4Lwk5n; full pre-Gmail rollback dpl_454gLSgUiq6BkuKrWQ3hrPkH4H6m requires runner coordination.

## Monitored correspondence capture — December 8, 2026

Live deployment dpl_BpXL6hkDXbF6C2pFwuKokMfMdH5d, source 6dd423ae175974fe524883a98f08bb2110756e7c, branch fix/gmail-monitored-capture-20261208. Fixes silent keyword rejection of explicitly monitored new mail and preserves the subject on unassigned reviews. 86 synthetic tests pass; local and hosted restores preserve 7,506 other artifacts and 37 functions. No UI, sign-in, schema, state-key or provider-grant changes. Existing Gmail connection/three grants retained in live Settings; actual new-message/replay acceptance still pending. Previously ignored sources are not automatically reimported. Immediate rollback is dpl_C94wgx1dFwNncctMJupc7yFe7aY2. Ownership PR16 must include this fix before later promotion; no ownership code/migration touched.

## Dashboard loading correction — December 8, 2026

- Live dpl_EiGerPprp1Mp3mF1sJEwuCFwm6WB, source1898fcf964cb1f06ce4624576f4ff5d6cfa93392 on fix/dashboard-loading-20261208. First correction dpl_3Zmn9RPSGtxZxrNhF3xtKJqkHmNp/source6fb8fc90196371414c426f9d180d5f39a8e95ff1 is preserved as its exact baseline; both preserve current Gmail capture/backend/config/state.
- Modules1460/1471 stabilize background list/focus loading and onboarding; follow-on603/1460 shares pending authorized portfolio response with Owner Hub. No persistent cache, permission expansion or database change. All37backend functions byte-identical. Recover with scripts/restore-dashboard-data-sharing-release.cjs plus all prior archives; first correction is immediate rollback, Gmail capture release is pre-dashboard rollback.
- Six runtime tests pass. Local fresh restore and hosted build hash assertions pass. Browser sample: one portfolio RPC vs prior two, start2381ms/duration163ms; assets and10openActions loaded; no new-owner card during initialization; refresh retains asset list. This does NOT prove intermittent15–30second startup eliminated. Remaining profile/workspace/attention bursts and long-tail startup need measurement. Authenticated browser startup still briefly says Signed out/zero counts while resolving.
- Gmail new reply arrival was reported by Andy; independent live replay and real second-account acceptance remain unverified. No ownership PR16migration/promotion performed; later release must include this correction.

## Integrated ownership release — December 8, 2026

- Live READY `dpl_8z4WQWG6NbrMgTxdcPNJwyw5q79v`, source `e7aa6e562f175a862139698ddb74c3c39b6b6fef`, branch `release/ownership-integrated-20261208`. Integrates PR16 ownership work over latest dashboard and Gmail production, never the old Dec3 candidate. All37 backend functions and current configuration/mailbox state preserved.
- Owner-approved atomic Showcase + Hero RPC installed in production `jjzjuqxysucqutgjnrkk`; exact SQL body and authenticated-only grants verified. No customer photos modified. Existing authority check retained.
- 29 ownership +6 dashboard tests pass; fresh restoration and hosted assembly match bundle SHA256 `f95dcc04057219571651fb432ae6f3d709ca502ae27c504cdcbf84706723ba01`. Preview covers heroes/thumbnails, boat/vehicle/home switching and gallery per-photo controls; live boat switching verified.
- Real photo-save/reload, real second-account hero authorization and mobile browser remain unverified. Full native-source equivalence unresolved; use archived recovery chain. Production receipt: docs/releases/2026-12-08/ownership-integration-production.json. RELEASE_BASELINE.md is canonical.
- Immediate app rollback `dpl_EiGerPprp1Mp3mF1sJEwuCFwm6WB`; additive RPC may remain. Earlier audit pending-migration state is superseded. Next: owner exercises Make hero on an intended photo and verifies reload; continue Inbox presentation/performance work separately.
