# Ownership story restoration — December 7, 2026

Restores full-image hero framing on owner stories and the public story, and reconnects the existing authorized boat/vehicle/home picker to the modern story layout. The hero's heading, media and specifications have distinct areas. Dashboard shortcuts and portfolio rows explicitly contain their images through the existing shared thumbnail renderer. Signing, image recovery, selection and permissions stay unchanged. The top controls reserve room for the existing KAI control. Existing gallery photo framing stays unchanged.

Both the attachment gallery viewer and Home/Vehicle/Boat/Other Showcase lightboxes offer Make hero for the currently displayed eligible photo. They reuse their parent save command through the governed canonical hero RPC, retain placement metadata across navigation, show Current hero, and disable save while busy. Read-only inherited/legacy photos and viewer callers without the mutation callback expose no gallery command.

The media command reuses its existing attachment and placement. A non-Showcase image asks for a combined hero + Showcase action that names its shared/public audience. Already-showcased images require no extra confirmation. The new database command performs Showcase and canonical hero selection in one transaction, retains the existing `kac_user_can_manage_hero` check, rejects foreign/model-template/non-image placements, and returns unchanged on replay. There is no client-side multi-write fallback.

## Provenance

- Accepted deployed baseline: `dpl_454gLSgUiq6BkuKrWQ3hrPkH4H6m`.
- GitHub artifact checkpoint parent: `4162e4565375bf062d9b80fedc3fcb8b649431f3`, branch `release/production-2026-12-03-checkpoint`.
- Vercel's historical source metadata: `18314cdb39797f77c465681bb4f06e359d580795`. This is not a complete source-equivalent rebuild baseline.
- Parent browser SHA256: `630ff219fac75f1935953d9bc79e88fd78477a4898760f0ce487eb9ac0348962`.
- Production Supabase target: `jjzjuqxysucqutgjnrkk`.
- Rollback for this candidate: the accepted deployment above. Older retained fallback: `dpl_usfvdXKFEzbCisT16Cn89EQr6vkx`.

This is a bounded patch to the archived compiled baseline, with fifteen explicit authored module replacements and per-module hashes/offsets. It is not a reconstruction of the entire Expo source tree. The build restores a fresh archived baseline, checks all inputs, replaces only those modules, and synchronizes all 22 static/embedded app shells. It preserves all 36 existing functions and 3,270 unrelated output files. Gmail work and the development checkout are excluded.

## Build and verification

Run `node modules/ownershipStory20261207/build.cjs` from the repository root, or `node build.cjs` from this directory for a Vercel build rooted here. Use `KEEPR_OWNERSHIP_OUTPUT` for a new explicit output directory. Builds reject an existing output directory instead of mixing a cached build.

`node --test test.cjs` requires the repository's Babel parser/traverse/generator test dependencies. Twenty-nine targeted synthetic tests cover command success/failure/fail-closed behavior, cancellation, consent, existing image reuse, already-showcased selection, double invocation, retry, refresh failure, non-image selection, responsive hero framing and all three picker integrations.

`ownership-hero-fixture.html` exercises the actual candidate hero component through the archived React Native Web runtime with a 2172×724 transparent PNG, landscape JPG and portrait JPG. All media is synthetic. It does not upload or mutate an owner's asset.

The database migration and rollback are explicit separate files. Read-only production inspection confirmed the existing hero contract and permission helper before authoring the additive wrapper. Direct terminal networking is unavailable. Database transaction fixture tests, hosted preview/browser acceptance, deployment and release checkpoint status must be recorded before production publication.

## Release status

Candidate only. Production is unchanged. Do not describe this as the new production baseline until the schema tests, protected exact-commit preview, live promotion, domain verification and recoverable GitHub release checkpoint are complete. Full owner/dealer/OEM end-to-end certification remains outside these targeted checks.
