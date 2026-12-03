# Keepr development and releases

- Read `RELEASE_BASELINE.md` and `CURRENT_STATE.md` before changing application or release code. Verify the deployed identity and database target for release work.
- Preserve existing dirty work. Use an isolated candidate rooted in the verified production baseline; do not deploy a mixed development checkout.
- Distinguish authored source, compiled artifact, preview, production and database state. Never claim complete source equivalence from a partial snapshot or an old Git SHA.
- Before closing a release, save its exact authored inputs, recoverable artifact, manifest/hashes, deployment and database identities, verification results and rollback to GitHub. Verify the pushed checkpoint and fresh restore. Record unresolved gaps explicitly.
- Keep new feature work separate from release preservation. Do not silently change an artifact while checkpointing it.
- Never commit credentials, runtime secrets, local authentication state, customer database exports or uploaded customer documents.
- Production publication is separate from checkpointing and private-preview work; follow the user's actual authorization.
