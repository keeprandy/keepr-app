# Verified production baseline

Current approved production: December 3, 2026, Vercel deployment `dpl_454gLSgUiq6BkuKrWQ3hrPkH4H6m` at https://app.keeprhome.com.

Recoverable checkpoint: [releases/production-2026-12-03](releases/production-2026-12-03/README.md).

The root Git HEAD and dirty working tree are not a complete source-equivalent baseline. The release archive is byte-exact; its authored-source snapshot is partial and explicitly identified. Preserve unrelated work and new Owner Hub planning work separately. Do not rebuild or deploy the root checkout as production without reconciling and verifying source equivalence.

Before closing any future release: save its exact source inputs, artifact manifest, deployment identity, database target, verification results and rollback in GitHub; confirm the pushed checkpoint can be restored. Publication remains a separate authorized operation.
