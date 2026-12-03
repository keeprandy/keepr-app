# Place metadata update — installed, preview deployment pending

Requested behavior: Dealer and OEM HQ are selectable Place types. Each Place has optional Routine & reference context notes, visible when editing and in its library/asset location card. Notes belong to the specific Place; parent notes are not inherited. Existing per-asset routine notes remain separate.

Database change: `supabase/migrations/20261203220000_environment_place_types_and_context.sql` adds nullable `routine_context` (2,000 characters maximum) and expands the existing Place-type constraint to include `dealer` and `oem_hq`. Existing rows are unchanged. No grants, RLS policies, relationships, notification recipients, schedules or sharing are changed.

Verification: `node tests/environment-place-metadata.postgres.cjs` passes against isolated PostgreSQL. It verifies both new types and notes persist, old rows remain, invalid types/oversize notes are rejected, another owner cannot read/write the records, RLS remains identical and parent notes are not inherited. Candidate browser module compiled and unrelated module definitions preserved by the bounded assembler. No production database writes were performed.

Prepared candidate: `.local-env/continuity-environment-20261203-r5`. Do not deploy before the database update: the current database rejects the new column/types. Current deployed preview remains dpl_2Y79qNg55oidoudooDeXB4cBAAFu, https://keepr-j25yh90lz-see-you-then.vercel.app .

Approval needed: apply this exact metadata migration to production Supabase jjzjuqxysucqutgjnrkk, which supplies the protected preview, then deploy and verify the prepared web candidate. This is additional to the three previously approved Continuity migrations.

Rollback: restore the previous web deployment/alias. Leave the additive column and expanded type constraint installed to preserve any newly entered metadata. Do not drop notes or force new Place types back to old values. A database reversal, if required later, needs a separate data-preserving plan. Source changes remain uncommitted.

Andy approved this exact migration. Terminal database connection failed DNS resolution; used the existing authenticated Supabase SQL Editor for keepr-prod instead. Transaction succeeded and independent read-only verification returned migration_records=1, notes_column=true, types_validated=true, rls_enabled=true, owner_policies=1. No business rows were written. SQL query record: https://supabase.com/dashboard/project/jjzjuqxysucqutgjnrkk/sql/ad03cf10-02d7-4d19-ac12-4e9cc6105ede . Execution included migration ledger version/name in the same transaction.

Preview deployment and browser verification complete: dpl_454gLSgUiq6BkuKrWQ3hrPkH4H6m. Dealer/OEM HQ and Place notes controls visible; existing Places load. Combined-map placeholder removed. No new metadata fixture persisted in production by agent.
