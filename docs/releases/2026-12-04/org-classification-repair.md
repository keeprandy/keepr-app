# Admin organization classification repair — December 4, 2026

Status: INSTALLED and independently verified on production. Function-body MD5 matches the tested source. Migration ledger count is one. Anonymous execution denied; authenticated execution retains the internal-Admin guard. Andy's subsequent Admin-page save changed Amazing Poolz from OEM/manufacturer to Organization/org; workspace remains keeproem. Team and activation snapshots are unchanged. No web deployment or appointment/sharing change performed by this repair.

Installation resumed through Codex's authenticated SQL Editor after Chrome browser control failed. The exact tested migration was wrapped with an absence/replay guard and atomic migration-ledger registration. Source SHA256: `6196cd64dc6e5381500f860e484c355179122d149487614954c50d3d8e92c0cc`; installed function-body MD5: `7fd9bea7a705769d293fc5591d83ca6a`.

Live acceptance: audit event at `2026-12-04T14:05:54.22786+00:00` records source `keepr_admin_org_detail`, previous OEM/manufacturer, new org/org, workspace unchanged. Andy independently confirmed the successful classification change. A separate authenticated SQL test executed successfully inside an explicit rolled-back transaction; because Andy changed classification concurrently, that test traversed the audited write path before rollback, rather than the intended no-op. Subsequent readback preserved Andy's org/org result. Do not describe this as a committed test change or a verified no-op on production.

Known product gap confirmed: general Organization classification does not set KeeprPro workspace, service specialties, Home category configuration or System-scoped stewardship. Those require a separate explicit provider-configuration flow. Existing activate_keeprspace_org also mutates member roles/capabilities, so do not use it as an unreviewed workspace-switch shortcut.

## Verified production diagnosis

Target: Supabase production `jjzjuqxysucqutgjnrkk` (`keepr-prod`), inspected with read-only transactions through the authenticated SQL Editor. Terminal PostgreSQL connection failed DNS resolution; no terminal database query executed.

- `public.update_keepr_admin_org_classification(uuid,text,jsonb)` is absent.
- Migration version `20260831143000` has zero ledger records.
- `public.keepr_admin_record_audit_event` is absent for every signature. Applying the old migration unchanged would leave a missing runtime audit dependency.
- `public.is_keepr_internal_admin(uuid)` and `public.keepr_admin_audit_events` exist. Audit columns and types match this repair.
- Amazing Poolz `45619473-f2ae-4b71-a270-3b9b942bb7ae`: classification `oem`, legacy type `manufacturer`, workspace `keeproem`.
- Existing `activate_keeprspace_org` changes workspace capabilities and upserts operator membership/activation metadata. It must not be invoked merely to repair the classification save.

## Prepared change

`supabase/migrations/20261204143000_restore_admin_org_classification.sql` restores the exact existing client RPC signature; it requires an authenticated internal Admin and uses the existing audit table directly. PUBLIC/anon execution is revoked. A PostgREST schema refresh is included.

Supported existing classifications remain OEM, Dealer, Member Team, Parent Company and Organization. OEM maps to legacy `manufacturer`. No industry/specialty taxonomy is added by this bug fix. KeeprPro is a workspace type, not an accepted classification in the existing client contract.

Only `orgs.organization_type`, `orgs.org_type` and `orgs.updated_at` can change when an Admin subsequently calls the RPC. Audit logging is atomic. The repair itself contains no business-row updates. Personal organizations are rejected; no-op retries create no additional audit row. Caller metadata cannot overwrite authoritative audit fields.

## Verification

`node tests/admin-org-classification.postgres.cjs`: 32 checks passed against isolated synthetic in-process PostgreSQL. No hosted staging database used. Covers unauthenticated/non-Admin rejection, all supported classifications, invalid arguments, personal-org rejection, idempotency, truthful audit metadata, preserved workspace/capabilities, unchanged memberships/activations/relationships/appointments, and atomic rollback on audit failure.

## Installation and acceptance

Andy authorized this scoped production repair: “Let's fix the error and see where the gaps are.” Earlier browser-control timeouts and terminal database DNS failure are superseded by the verified Codex SQL Editor installation above. The migration was applied transactionally with ledger registration; no unrelated migrations were replayed.

Read back function identity, owner/search path, ACL, Admin guard and direct audit write; verify the schema-cache route using the existing authenticated Admin client. Installation alone must leave Amazing Poolz and all appointments unchanged. Do not submit a live classification change or re-run activation without an explicit target choice.

If Amazing Poolz should become a service organization, a deliberate review must cover Organization classification plus KeeprPro workspace, retained capabilities/operator roles, Home category scope and authorized Pool/Hot Tub System relationships. Do not assume classification alone performs that conversion.

## Rollback

Before any successful production use, restore the verified original absence by dropping only `public.update_keepr_admin_org_classification(uuid,text,jsonb)` without CASCADE and notifying PostgREST to reload. Retain business data and audit history. After successful use, do not reverse classifications automatically: inspect the recorded audit and obtain the intended correction. Remove/mark the exact new migration ledger entry only as part of an authorized rollback, preserving its deployment receipt.

Current application deployment remains the December 3 baseline; this repair required no web bundle rebuild or production alias change. Hosted Admin classification save is now verified. Industry/provider workspace behavior remains incomplete and unverified.
