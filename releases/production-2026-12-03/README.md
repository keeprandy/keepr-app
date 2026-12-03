# Keepr production — December 3, 2026

This checkpoint preserves the exact approved production artifact, independently of the older Git HEAD and dirty development checkout.

- Live app: https://app.keeprhome.com
- Deployment: `dpl_454gLSgUiq6BkuKrWQ3hrPkH4H6m`
- Immutable deployment: https://keepr-6maei6mf2-see-you-then.vercel.app
- Browser bundle: `index-05cf029e2be9241aab3a7a6f847c595f.js`
- Bundle SHA256: `630ff219fac75f1935953d9bc79e88fd78477a4898760f0ce487eb9ac0348962`
- Backend: production Supabase `jjzjuqxysucqutgjnrkk`.
- Retained rollback: `dpl_usfvdXKFEzbCisT16Cn89EQr6vkx`.

## Contents and provenance

`artifact-manifest.json` inventories every deployed output file, the Vercel project binding and the shared function image. `artifact/` contains a compressed, content-deduplicated byte-exact backup. The unpacker verifies chunk, archive, object, file and browser-bundle hashes.

`source/` contains 41 authored inputs matched to retained release receipts, including the four approved migrations. `source-manifest.json` documents their hashes. This is a partial authored-source snapshot, **not** a complete rebuildable Expo source tree. Several released modules were assembled by bounded patches against recovered production JavaScript. Do not label the repository root or an arbitrary Expo export as this production release. The artifact, hashes and deployment identity are authoritative.

`evidence/` retains production promotion, database and release verification records. Those records include historical candidate states and local paths; they are evidence, not instructions to restore an earlier candidate. The final production identity above supersedes their preview status.

Runtime secrets, local credentials, database rows, uploaded customer documents, unrelated experiments and the new planning workspace are excluded. Database migrations are retained as source only; restoring this artifact does not apply them. Hosted runtime secrets must continue to come from the existing authorized Vercel environment.

## Verify and restore

From the repository root, verify without writing files:

```sh
node scripts/restore-production-release.cjs
```

Restore into a new empty directory:

```sh
node scripts/restore-production-release.cjs releases/production-2026-12-03 .local-env/restored-production-20261203
```

The restored directory contains `.vercel/output`, `.vercel/project.json` and the shared `assets/` image. Restoration makes no network requests, does not deploy and does not modify a database. Independently verify deployment shells and target configuration before any future authorized preview deployment. Do not run an Expo rebuild over this output.

## Release discipline

Begin future release work from a verified production checkpoint. Keep a candidate isolated from unrelated work. Record exact authored inputs and the resulting artifact before promotion. Save the checkpoint in GitHub and verify its contents before marking the release closed. Keep private preview validation, user approval, production promotion and rollback separate. Do not force-push, merge experiments wholesale or deploy the dirty repository root.

The next engineering cleanup is to reconcile a complete rebuildable authored-source baseline against this artifact. Until verified, use the artifact as the recoverable production baseline and identify bounded source changes explicitly.

## Known limitations

The release retains the disclosed Garage/Other transfer/Remove gaps, disabled handoff-email worker, pending signup/handoff verification, unavailable Place deletion and incomplete short-map-link handling. See `evidence/production-release.md`. This checkpoint preserves released behavior; it does not certify those unfinished capabilities.

Fresh checkpoint verification also found ten public-link functions with `dist/index.html` app-script references differing from the top-level static shell. Their public renderer checks `dist/index.html` before root `index.html`; the older embedded shell can therefore launch an older client through a public-link entry point. Exact affected paths are recorded in `evidence/checkpoint-verification.json`. These files are preserved byte for byte here. Do not claim the deployment-shell gate passed or redeploy unchanged without reviewing this existing mismatch. Fixing it requires a separate bounded candidate and publication decision.
