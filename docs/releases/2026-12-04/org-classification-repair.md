# Admin organization classification repair — December 4, 2026

Status: prepared and tested; NOT installed on production. No organization, membership, relationship, appointment or workspace changed.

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

Andy authorized this scoped production repair: “Let's fix the error and see where the gaps are.” Installation remains blocked by browser-control timeouts; the terminal fallback still fails database-host DNS. No SQL submission occurred. Do not request the same installation authorization again. Apply only this migration in its transaction and record its exact source SHA256 in the release receipt. For manual SQL Editor installation, register the migration in `supabase_migrations.schema_migrations` using the normal guarded deployment procedure; do not replay unrelated migrations.

Read back function identity, owner/search path, ACL, Admin guard and direct audit write; verify the schema-cache route using the existing authenticated Admin client. Installation alone must leave Amazing Poolz and all appointments unchanged. Do not submit a live classification change or re-run activation without an explicit target choice.

If Amazing Poolz should become a service organization, a deliberate review must cover Organization classification plus KeeprPro workspace, retained capabilities/operator roles, Home category scope and authorized Pool/Hot Tub System relationships. Do not assume classification alone performs that conversion.

## Rollback

Before any successful production use, restore the verified original absence by dropping only `public.update_keepr_admin_org_classification(uuid,text,jsonb)` without CASCADE and notifying PostgREST to reload. Retain business data and audit history. After successful use, do not reverse classifications automatically: inspect the recorded audit and obtain the intended correction. Remove/mark the exact new migration ledger entry only as part of an authorized rollback, preserving its deployment receipt.

Current application deployment remains the December 3 baseline; this repair requires no web bundle rebuild or production alias change. Hosted RPC save/industry-provider workspace behavior remains unverified until installation and scoped acceptance.
