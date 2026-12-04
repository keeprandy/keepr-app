# Keepr current work

## KAI Inbox Intelligence — explicit implementation request, December 4, 2026

- Isolated executable preview `modules/kaiInboxIntelligence20261204/`, http://localhost:8215/kai-intelligence. Synthetic local SQLite staging only; no live mailbox, production writes, sign-in modifications or hosted deployment.
- Separate Connected Apps/fixture connection, explicit one-thread watch, two-second background polling, exact structured-proposal checks and transactions, one existing Home/Pool Action, payment evidence without settlement, tentative versus provider-confirmed timing with unchanged due date, source/history, Inbox-shaped ambiguity/delay alerts, replay/forward dedupe, disconnect/reconnect and guarded latest-change undo.
- 12 automated tests PASS; desktop browser flow PASS including two synthetic accounts. Pure existing OwnerHub/calendar and Inbox projection code reused. Local route mounted alongside recovered static app; native App.js/Settings route and real Supabase mutation integration NOT complete. Real OAuth, encrypted token vault, sender/MIME/model validation, RLS integration and real Gmail end-to-end remain unverified/unimplemented; preview clearly labels fixture mode.
- Full boundaries, sources, changed paths, run commands, restricted-scope review and next action in module README. Verified source commit `87fa7661777f68a8bcf06e2ae80d4d181fac6ee6` on checkpoint branch `feature/kai-inbox-intelligence-20261204`; all 13 saved files independently read back. Receipt `docs/releases/2026-12-04/kai-inbox-intelligence-preview.json`; do not promote this synthetic adapter as a production feature.

## Agentic provider continuity — December 4, 2026

- Andy approved moving from assistive to agentic continuity. First bounded increment is isolated at `modules/providerContinuity20261204/`; production remains unchanged.
- Source inspection found `utils/emailToTimeline.js` removes all URLs/Jobber footers before extraction, generates unsupported completion/payment claims, and invents pump/heater specifications from keywords. Deployed artifact parity of this root helper remains unverified.
- Executable candidate preserves exact-host HTTPS Jobber/LOU links before cleanup, labels private unsynchronized source evidence, retains cleaned text, and removes those generated claims. No inferred provider IDs, booking confirmation, new attachments, external calls or DB writes. Six focused tests PASS.
- Local preview `http://localhost:8214/` verified in browser with synthetic LOU and Jobber examples. This is an evidence-review rehearsal, not production Inbox integration or a complete agentic executor. No staging database used. No release commit or deployment created.
- Next: reconcile deployed Inbox/promotion source; carry evidence independently of the summary override and persist only through verified owner-private storage, preserving original attachment/message IDs. Then certify exact provider/asset matching and governed execution. See candidate README for boundaries and next steps.

## First provider bug — Admin classification, December 4, 2026

- Andy prioritized the missing classification RPC before Orchestration V2. Use production DB only; no hosted staging. Amazing Poolz already exists; do not recreate it.
- Read-only production SQL verified missing classification function AND missing legacy audit helper; existing audit table/Admin guard present. Amazing Poolz remains `oem / manufacturer / keeproem`.
- Prepared migration `20261204143000_restore_admin_org_classification.sql`, matching existing client signature and directly using the existing audit table. No application bundle change. Existing classification/workspace separation preserved.
- 32 isolated synthetic PostgreSQL checks pass. Production installation is COMPLETE through Codex SQL Editor; one migration ledger record and exact function-body MD5 verified. Anonymous execution denied; internal Admin guard retained. Review: `docs/releases/2026-12-04/org-classification-repair.md`.
- Repair saved and read back from GitHub: `73dcf0fefd80dda226be3ae7443634bcf2625ab8` on `fix/admin-org-classification-20261204`. Exact remote SQL matches the tested local migration. Production still has not been changed.
- Andy authorized fixing/installing the repair: “Let's fix the error and see where the gaps are.” Earlier Chrome timeouts were resolved using Codex browser SQL. Andy's real Admin save is verified by audit and user confirmation: Amazing Poolz is now org/org, still keeproem. Team/activation snapshots unchanged. Agent's authenticated write-path test was explicitly rolled back and preserved Andy's concurrent save. No appointment, relationship or web-deployment changes.
- Next: checkpoint installation evidence to GitHub, then define explicit provider setup. General Organization classification alone does not support the service business model. Preserve canonical org/provider identity; separately configure workspace, specialties, Home categories and authorized Pool/Hot Tub System responsibility. Do not invoke existing activation as a shortcut that overwrites capabilities/operator roles.

## Release checkpoint — December 3, 2026

- Andy requested a GitHub checkpoint of the promoted release before further planning work. Dedicated branch: `release/production-2026-12-03-checkpoint`.
- Exact backup: [release checkpoint](releases/production-2026-12-03/README.md); [production pointer](RELEASE_BASELINE.md). All 3,294 packaged files restore with matching SHA256, including the approved browser bundle. 41 hash-matched authored inputs/migrations are included separately; complete rebuildable Expo source equivalence is not established.
- GitHub checkpoint complete: artifact commit `70d05315f17b5256eabc95a3959dd074f7f9cd1e` on `release/production-2026-12-03-checkpoint`. All 21 archive chunks have matching server-returned Git blob IDs; remote branch and manifest independently read back. Fresh restore verifies 3,294 files and 41 authored inputs. Receipt: `docs/releases/2026-12-03/github-checkpoint.json`. This local development checkout stays on its original branch/HEAD with unrelated work preserved; use the remote release checkpoint for recovery.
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
