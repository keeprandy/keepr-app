# Keepr current work

## First provider bug — Admin classification, December 4, 2026

- Andy prioritized the missing classification RPC before Orchestration V2. Use production DB only; no hosted staging. Amazing Poolz already exists; do not recreate it.
- Read-only production SQL verified missing classification function AND missing legacy audit helper; existing audit table/Admin guard present. Amazing Poolz remains `oem / manufacturer / keeproem`.
- Prepared migration `20261204143000_restore_admin_org_classification.sql`, matching existing client signature and directly using the existing audit table. No application bundle change. Existing classification/workspace separation preserved.
- 32 isolated synthetic PostgreSQL checks pass. No production schema or business-row changes. Production installation and live save acceptance still pending. Review: `docs/releases/2026-12-04/org-classification-repair.md`.
- Andy authorized fixing/installing the repair: “Let's fix the error and see where the gaps are.” Do not ask again for that same scoped installation. Browser control timed out three times before submitting SQL; fallback PostgreSQL connection still fails DNS. No installation was attempted. Next: checkpoint the fix, recover browser SQL access, install exact tested migration, record its ledger/source hash and verify live Admin saves. Organization classification and KeeprPro workspace conversion remain distinct; do not invoke activation as a shortcut that overwrites capabilities/operator roles.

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
