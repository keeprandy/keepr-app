# KAI Gmail: production origin and public rollout audit

Audited December 5, 2026. Target: https://app.keeprhome.com. This is a release-readiness audit, not a production promotion receipt.

## Decision

The domain/address enhancement is implemented and passes 75 synthetic checks. A production-origin artifact has been prepared from the verified release, preserving the existing backend. Public Gmail rollout is **blocked** by observed Google testing restrictions, required restricted-scope verification/security assessment, and unfinished multi-user/live acceptance. No production promotion, Google publishing/credential change, environment transfer or new mailbox grant was performed.

Moving the URL does not itself make the integration publicly available. Keep implementation work targeted at the production origin; do not ask owners to repeatedly recreate their company relationships or grants in successive previews.

## Verified identities

| Item | Evidence |
| --- | --- |
| Production app | app.keeprhome.com resolves to READY dpl_454gLSgUiq6BkuKrWQ3hrPkH4H6m, rechecked through Vercel |
| Project | keepr-app / prj_SEh4lqulA6e3DuEjJLRERR1fCutV / see-you-then |
| Database | Existing production jjzjuqxysucqutgjnrkk; no schema changes in this work |
| Google project | keepr-493911, number 489528717778, browser-verified |
| Audience | External, Testing; 1 test user / 100 user cap, browser-verified |
| Verification Center | Says verification is not required because project is Testing; this is not public approval |
| Gmail client | KAI Gmail Private Preview, separate from Keepr Web sign-in client |
| Registered Gmail callbacks | localhost:8220/api/kai-mailbox/callback and keepr-kai-private.vercel.app/api/kai-mailbox/callback; production callback absent |
| Runtime | Separate private project currently enforces KEEPR_MAILBOX_ALLOWED_OWNER; one shared encrypted Blob snapshot/lease |

No credential values or customer mail exports are included in this audit.

## Google Cloud cutover

| Required work | Current evidence | Status |
| --- | --- | --- |
| Add exact redirect https://app.keeprhome.com/api/kai-mailbox/callback to the separate Gmail client | Only localhost and private Vercel callbacks registered | Required; not saved |
| Keep normal Google login separate | Keepr Web client exists independently; mailbox flow requests only gmail.readonly | Preserve; no sign-in scope changes |
| Use production origin in backend | Source now explicitly accepts app.keeprhome.com for OAuth/backend validation | Implemented and fixture-tested; not deployed |
| Confirm authorized app domain and ownership | keeprhome.com ownership/Branding/Privacy/Terms URLs not fully re-audited | Required before submission |
| Prepare restricted-scope verification | gmail.readonly is restricted; public audience does not qualify for the personal/testing exception | Required |
| Security assessment | Server reads restricted data and stores evidence excerpts; Google requires assessment for server-side restricted data use, with annual assessment described in its production guidance | Required for public release unless Google confirms an applicable exception; obtain assessor quote |
| App presentation and policies | Need complete feature demo, scope justification, data-flow diagram, retention/deletion/limited-use statements, support/privacy/terms links | Prepare and review before submission |
| Publish audience / remove testing limitation | Current project is External/Testing with one approved tester | Do not equate Publish app with verification. Public unverified apps still have warning/cap restrictions |
| Protect existing login | Audience/branding settings are project-level; the original login client's requested scopes must remain unchanged | Regression-check sign-in before/after any project change |

Google documents a Testing limit of 100 listed users and seven-day authorization/refresh-token expiry for these scopes. Basic identity-only sign-in is an exception, which explains why normal Google login can work while Gmail is restricted.

Changing the callback hostname alone does not inherently require a new OAuth client or scope. Reusing the same approved Gmail client plus encrypted token state can avoid unnecessary reconnection, subject to token validity, testing expiry and Google's revocation rules. Do not promise zero re-consent if verification or client identity changes.

## Production application and state cutover

| Area | Finding | Required action |
| --- | --- | --- |
| Existing API | Production baseline has 36 functions and its routing table | Preserve all; never promote the private static-only build as a replacement |
| Prepared artifact | hosted/prepare-production.cjs copies complete verified artifact, adds mailbox function, prepends bounded mailbox route, retains existing routes and adds cron | Prepared locally, not deployed; verify a real hosted build before promotion |
| Embedded HTML | Original release had stale public-entry SPA shells | Prepared package updates bundle references in 22 HTML shells, including static/public renderer shells; hashes recorded. Other backend bytes preserved |
| Runtime variables | Vercel connector denied environment list with HTTP 403. Browser metadata view did not establish full mailbox configuration | Verify names, targets and server-only storage on keepr-app. Do not assume private-project credentials propagate |
| Secrets | Gmail client/secret, service role, encryption key, cron secret, Blob token and origin required | Carry approved values server-side, never EXPO_PUBLIC/static. Preserve existing encryption key and Blob state if reusing tokens/grants |
| Active runner | Private project already has a minute cron | Establish one active runner during cutover. Stop old private cron only after production health is verified; preserve rollback |
| Access | Current runtime authenticates only one configured owner | Do not remove allowlist until multi-user design and live account isolation pass |
| Storage | Single global encrypted snapshot/lease, all jobs serial within one 300-second function | Replace/partition for public scale; verify per-owner state and job isolation, retries, deletion and recovery |
| Owner checks | Synthetic checks cover owner/provider/assets, cross-owner denial and source validation | Real two-account read/write/refresh/reconnect/disconnect acceptance still pending |
| Live Gmail | Existing account connects and scheduled checks have succeeded | New unforwarded domain mail, replay, unrelated mail and disconnect/cold-start acceptance still pending |
| Classifier | Conservative rule-based Pool/cover pilot | General Wilson/marine and other provider workflows are not certified. Domain matching alone does not make classification general-purpose |
| Backfill | Monitors mail only after the owner's scope grant | Historical discovery/backfill is a separate owner-initiated workflow; do not silently ingest old correspondence |
| Sync volume | Search uses grant start time indefinitely; 1,000-message safety cap, no history cursor/backoff implementation | Add incremental/history checkpointing, bounded pagination and rate/backoff handling before broad scale |

Required variables: KEEPR_GMAIL_CLIENT_ID, KEEPR_GMAIL_CLIENT_SECRET, KEEPR_MAILBOX_SERVICE_ROLE_KEY, KEEPR_MAILBOX_ENCRYPTION_KEY, CRON_SECRET, KEEPR_MAILBOX_ALLOWED_OWNER (pilot only), KEEPR_MAILBOX_BASE_URL=https://app.keeprhome.com, BLOB_READ_WRITE_TOKEN. The existing public Supabase settings remain public configuration, not secret credentials.

## Domain and address behavior implemented

- Specific saved contact addresses remain available for businesses using Gmail/Outlook or individual staff addresses.
- An owner can explicitly authorize one exact company domain. The domain grant persists independently of the company's primary contact, so no primary contact is necessary.
- Shared mailbox hosts, shared transport vendors, wildcard patterns and common public suffixes are rejected. Subdomains and lookalikes do not match.
- Domain candidates can be suggested from saved contact/website context; typed domains still require explicit domain-specific consent. Suggestions and company selection do not authorize monitoring.
- Domain search hits receive a metadata/header check before full-body reads; repository checks the explicit scope again before Inbox capture.
- Removing a watched specific contact address from the relationship auto-pauses the grant before the next Gmail access. An explicit company-domain grant remains stable when contacts change.
- Pause stops that company watch; it does not disconnect Gmail. Reauthorizing a scope is different from reconnecting the mailbox.
- Existing encrypted grant schema remains compatible; no production DB migration or automatic widening of existing grants.

## Costs and limits

No public-launch cost estimate has been certified. In particular, no security-assessor quote or current production Vercel usage/billing estimate was obtained.

At one minute per active relationship, list polling alone produces 1,440 Gmail requests per relationship per day before pagination, message metadata/body reads or PDF retrieval. Ten active relationships means 14,400 list calls per owner/day; 100 such owners means 1.44 million list calls/day. These are workload calculations, not a bill. The single project cron runs 1,440 times/day while jobs within it scale with relationships, and encrypted state reads/writes add hosting/Blob work. UI status polling is additional hosting/database work, not a Gmail read.

Google's current quota/pricing documentation describes Standard/Scaled tiers and future effective dates, including all-project tier enforcement/billing from April 1, 2027 and external-agent REST access limitations from February 1, 2027. Do not use historical claims that Gmail access is unlimited or universally free. Confirm project-specific applied quotas and whether KAI is classified as an external AI agent before capacity planning. The published API guide currently lists 1,200,000 units/minute/project and 6,000 units/minute/user/project, with method-specific costs. A quota unit is not a billable request.

The recurring operating design should use incremental sync/wakeups, budgets/metrics, bounded work and per-owner queues. Push/history can follow the first verified live flow; they are not required just to demonstrate one authorized reply becoming an Inbox review.

## Acceptance and cutover order

1. Complete Google scope/brand/security-assessment requirements and production environment audit; keep normal Google sign-in unchanged.
2. Complete owner-partitioned state/jobs and real two-account live acceptance; retain owner-granted scopes and pause/disconnect behavior.
3. Validate preserved-backend candidate on a protected deployment using production-origin configuration where appropriate; certify original API routes/public shells and exact artifact hashes.
4. Verify exact app callback, same-client token/state continuity, one active cron, unrelated mailbox exclusion, failed-save/replay recovery and existing Actions/Plans.
5. Promote only the verified production project candidate; verify app.keeprhome.com, then disable the old runner. Monitor errors/costs; retain production baseline rollback.
6. Enable public Gmail connection only when verification and operational gates pass. Until then, the verified production app remains unchanged.

## Official references checked

- Google audience/testing limits: https://support.google.com/cloud/answer/15549945
- OAuth redirect matching: https://developers.google.com/identity/protocols/oauth2/web-server
- Gmail scopes: https://developers.google.com/workspace/gmail/api/auth/scopes
- Restricted-scope verification/assessment: https://developers.google.com/identity/protocols/oauth2/production-readiness/restricted-scope-verification
- OAuth public app state: https://developers.google.com/identity/protocols/oauth2/production-readiness/overview
- Gmail quotas: https://developers.google.com/workspace/gmail/api/guides/quotas
- Workspace pricing/effective dates: https://developers.google.com/workspace/guides/quota-pricing
- Vercel Build Output API: https://vercel.com/docs/build-output-api
