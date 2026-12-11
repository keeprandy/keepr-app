# What's new & feedback

Source implementation of Andy's December 11 request, modeled on the inspected LifeFlow flow. This is a feature checkpoint, not a production release. Production, hosted databases and actual email delivery are unchanged.

## Implemented

- Shared React Native views for web/native: weekly published posts, private Feature request / Bug report / General feedback form, title and message, recoverable errors and duplicate-safe submit retries.
- Main menu, mobile drawer and Settings entry; authenticated `/whats-new?postId=…` route; account-bound persistent unread indicator. Exact older-post deep links are supported.
- Keepr Admin Feedback tab with sender, status, pagination and admin email state. Explicit retry is available for a definitively rejected alert; ambiguous delivery is held for inspection.
- Draft, save, preview and publish weekly posts. Published text is immutable. No automatic draft generation, customer-data publication, or email on publish.
- Optional notification preview shows the published message and eligible subscriber count. Explicit queue action, opt-in default off, independent preference, unsubscribe and seven-day per-user attempt limit.
- Durable outbox and server-only Postmark worker, separate admin transactional and user Broadcast streams, global switches off by default, cron-authenticated endpoint, token-specific confirmation-based unsubscribe. GET never changes a preference.

## Files and source boundaries

`UpdatesViews.js` is shared UI; `screens.js`, `service.js` and `unread.js` connect it to existing auth/navigation/Supabase. `candidate.sql` owns authorization and persistence. `email.mjs` builds/delivers notices; `server.mjs` exposes the guarded delivery and unsubscribe handlers.

`integrate.mjs` makes bounded, idempotent insertions into the existing App, menu, mobile drawer, Settings, Keepr Admin and Vercel configuration and adds two endpoint wrappers. It rejects missing/ambiguous anchors. Integration was applied to the existing development source with exact before-file backups and hashes in `.local-env/updates-feedback20261211/source-before`. Other dirty work was preserved. `source-integration.patch` captures only these additions relative to those before-files, not the whole pre-existing development diff.

The development checkout is **not** a production candidate. The verified live baseline is `dpl_8z4WQWG6NbrMgTxdcPNJwyw5q79v`, source `e7aa6e562f175a862139698ddb74c3c39b6b6fef`, production database `jjzjuqxysucqutgjnrkk`. Vercel metadata rechecked this identity during implementation. Complete authored-source equivalence for that artifact remains unresolved under `RELEASE_BASELINE.md`. Do not build/deploy this dirty root or treat these source insertions as an exact compiled overlay on production. Friday's integrator must carry the feature onto the latest verified baseline and preserve Passport, Gmail and all other release work.

## Validation and review

Run from the repository root:

```sh
node --test modules/updatesFeedback20261211/product.test.mjs modules/updatesFeedback20261211/api.test.mjs
node modules/updatesFeedback20261211/preview.mjs --offline
node modules/updatesFeedback20261211/integrate.mjs
```

The tests execute the exact migration in disposable PostgreSQL 18.7 through PGlite 0.5.17, with synthetic Auth/admin tables and three users. They cover authorization, private submissions, draft/publish/read lifecycle, queue deduplication, current preference checks, unverified recipients, the seven-day cap, unsubscribe, ambiguous provider outcomes and HTTP controls. They do not certify hosted Supabase, real Postmark delivery, concurrent PostgreSQL connections, or native/browser acceptance.

Test prerequisites: install the module's pinned development dependencies in a disposable tools directory. `KEEPR_PRODUCT_PGLITE` may point to that package's `dist/index.js`; `KEEPR_PRODUCT_ESBUILD` may point to the esbuild package directory. During this session the official PGlite registry tarball was recovered from the existing npm cache into `.local-env/updates-feedback-tools/pglite`; the existing esbuild under `.local-env/policy-website-current/node_modules` was reused. No root package/lockfile or credentials were changed.

The offline review is `output/updates-feedback20261211/review.html`, built from the same UI components with a clearly labeled localStorage fixture. It is self-contained, switches between synthetic owner/admin/other-user perspectives, and never sends email. That fixture is for interaction review, not an alternative application backend or database authorization evidence. `review:sql` instead runs the same components against candidate SQL in a disposable local test database.

The browser could not inspect either review in this environment: terminal TCP listening was denied (`EPERM`), and browser policy rejects `file:` URLs. No alternate browser surface or network-policy workaround was attempted. Visual desktop/narrow-screen and physical-native checks remain pending.

## Hosted activation, still pending

1. Assemble an isolated Friday candidate from the latest verified production baseline. Review the bounded source integrations in that source/artifact context, including authenticated `/whats-new` and admin `?section=feedback` routing. Preserve all existing functions and schedules.
2. Review/apply `candidate.sql` on the approved release database and independently verify grants, real account isolation and save/reload. No hosted migration was performed here.
3. Configure existing server Postmark/Supabase secrets plus the non-secret settings in `email.env.example`; confirm Andy's recipient. Verify a Broadcast stream and its unsubscribe handling before enabling user update emails. Postmark references: https://postmarkapp.com/developer/api/message-streams-api and https://postmarkapp.com/support/article/1208-how-to-add-an-unsubscribe-link . Do not substitute the transactional stream for bulk updates.
4. Verify actual admin delivery using a clearly identified controlled test submission. Preview/queue only controlled opted-in recipients for user-email acceptance, including unsubscribe, provider suppressions and the seven-day cap. Do not send a real campaign from fixture tests.
5. Browser/native acceptance, exact release artifact/hashes, baseline preservation and recoverable GitHub checkpoint are required before production publication. Current source tests and offline review do not establish release readiness.

## Rollback and delivery ambiguity

Before publication, discard only this feature's isolated candidate. In source, reverse `source-integration.patch` only if its changes still match; retain subsequent/concurrent edits. Never restore a before-file wholesale over newer work.

After release, disable `KEEPR_PRODUCT_EMAIL_ENABLED` and `KEEPR_PRODUCT_UPDATE_EMAIL_ENABLED`, then roll the app back to its recorded immediate predecessor. Leave the additive feedback/update/preference/outbox tables in place to retain user submissions and read/preferences state. No destructive rollback SQL is provided.

Postmark delivery cannot be made exactly-once across a provider request and database acknowledgment here. Timeouts, malformed responses, 5xx and expired sending leases are held as `uncertain` and never automatically resent. Admin alerts definitively rejected by Postmark can be explicitly requeued. Update attempts reserve the seven-day allowance before the request, including uncertain outcomes. Inspect provider logs using the outbox metadata ID before any manual recovery; no unrestricted retry RPC or arbitrary-recipient email endpoint exists.
