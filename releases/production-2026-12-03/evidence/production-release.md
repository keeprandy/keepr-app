# Production release — December 3, 2026

Andy explicitly approved promotion of the exact reviewed candidate. Promoted without rebuilding to https://app.keeprhome.com . Deployment: `dpl_454gLSgUiq6BkuKrWQ3hrPkH4H6m`; fixed artifact: https://keepr-6maei6mf2-see-you-then.vercel.app . Protected preview remains available.

## Changes

Continuity Dashboard/Story updates and legacy Inbox reviewed-handoff integration, direct signup/password visibility and analytics work from the reviewed candidate. Environment now supports reusable Places, full Apple/Google map pin/address links, automatic link parsing on Save, direct editing of a selected Place, visible initial Place details, clearer storage conditions, a top-positioned Environment editor, Dealer/OEM HQ types and owner-private per-Place routine/reference notes. Removed unfinished combined-map configuration copy.

## Verification

Live HTML references the exact tested bundle; downloaded live JavaScript SHA256 matches `630ff219fac75f1935953d9bc79e88fd78477a4898760f0ce487eb9ac0348962` (`index-05cf029e2be9241aab3a7a6f847c595f.js`). Auth/Environment HTTP200; signup API correctly rejects unauthenticated access401; location GET correctly405. Both checked APIs identify production Supabase `jjzjuqxysucqutgjnrkk`.

Authenticated production browser loaded all11 asset environments including saved Morgan Slip pin, showed Dealer/OEM HQ and notes controls, and loaded Dashboard11 active/1 archived. Empty draft cancelled, no business-row changes during smoke. Existing sign-in caused the direct-signup browser check to redirect, so a fresh signed-out registration was not certified. Earlier checks:10 focused map/location tests, isolated PostgreSQL Place metadata checks,37 application checks and71 isolated Continuity PostgreSQL checks. These are scoped checks, not full regression certification.

## Database/source identity

New approved migration `20261203220000_environment_place_types_and_context` installed and independently verified: one ledger record, notes column exists, type constraint validated, RLS enabled, owner policy retained. Previous approved Continuity migrations remain installed. Exact metadata migration digest in `place-metadata-database-verification.json`.

Source HEAD `18314cdb39797f77c465681bb4f06e359d580795`; release edits remain uncommitted in a dirty checkout. Promotion used the exact assembled artifact, not a rebuild of that checkout. Standalone production baseline verified against all3322 deployed output files. Environment assembler preserves2435 unrelated browser module definitions.

## Known limitations

Full Garage/Other transfer and role-appropriate Remove parity remain incomplete. Handoff notification worker remains disabled and actual participant email delivery is unverified. Fresh confirmed signup attribution, controlled pending reviewed Inbox acceptance, approved-document-list reconciliation and a fresh selected-hero handoff remain open. Place deletion is not enabled; shorter shared-map-link compatibility remains incomplete. Broader RC gates are not all certified; user authorized this promotion after those gaps were disclosed.

## Rollback

Prior live deployment retained: `dpl_usfvdXKFEzbCisT16Cn89EQr6vkx` (https://keepr-hyq3xyz9m-see-you-then.vercel.app). To restore the application, promote that exact deployment within SeeYouThen/keepr-app. Use `node scripts/vercel.cjs promote dpl_usfvdXKFEzbCisT16Cn89EQr6vkx` after an authorized rollback decision, then verify app.keeprhome.com and its bundle. This changes web hosting only. Keep additive Place schema and existing records; do not drop notes or rewrite new Place types. Continuity database rollback needs its separate recorded plan and must preserve transfer history. No deployments deleted and no additional emails or transfers triggered by promotion.
