# Private hosted KAI Gmail candidate

Separate Vercel project: keepr-kai-private (prj_aOSabLsWu1YKqR1ew7rHnDxT2qRU), team see-you-then. SSO protection is enabled on all deployments. This is separate from keepr-app and app.keeprhome.com. No production app alias or database schema change.

## Prepared implementation

- Existing Keepr artifact and selected-company Work panel served over HTTPS; same original sign-in client.
- Vercel Node 24 function using the existing read-only Gmail adapter, owner/target-checked repository and existing Inbox drafts. An explicit private owner allowlist narrows access beyond Keepr authentication.
- Private Vercel Blob state with an additional AES-256-GCM envelope. No public Blob objects. Credentials, OAuth sessions/PKCE, owner-bound token ciphertext and dedupe/grant metadata are encrypted; raw email bodies and PDFs are excluded. Snapshot survives cold starts. Cross-instance conditional writes and leases serialize monitoring, OAuth and disconnect. A crash recovers last committed state; deterministic Inbox IDs protect replay after an interrupted capture.
- Origin reads bypass the Blob CDN. Every Gmail read and Inbox capture checks its current lease. Function max duration 300 seconds is below the 360-second lease lifetime. Job must finish before returning; no detached timers or browser prerequisite.
- Response buffering prevents a successful connect/monitor/disconnect response before private state is durably saved. HTTPS cookies use Secure, HttpOnly, SameSite=Lax. Short-lived single-use owner/browser OAuth state is durable across function instances.
- Cron route requires CRON_SECRET. Scheduled execution is NOT enabled in vercel.json yet; no monitoring grant or real mailbox is present. After credentials and callback configuration are verified, the separate private project's active config can add {"crons":[{"path":"/api/kai-mailbox/cron","schedule":"* * * * *"}]}. Vercel cron operates on that project's primary deployment, not a branch preview. Do not promote keepr-app.
- 34 fixture tests pass, including cold-start OAuth, encryption, competing requests, lost/expired leases, persistence failure, private-owner rejection and cron secret rejection. Blob SDK 2.9.0 is pinned, dependencies locked. Local exact-baseline static build passes. Live Blob, hosted auth, Google consent, scheduled execution, actual Inbox creation/replay and real two-account behavior remain unverified.

## Activation dependencies — not completed

1. Private store: create Vercel Blob named keepr-kai-private-state, region iad1, access PRIVATE, connected only to keepr-kai-private. Connector returned 403 forbidden for store creation; no CLI is installed. No store or credential was created by that failed call. Do not weaken project protection or use public storage.
2. Server environment (never NEXT_PUBLIC/EXPO_PUBLIC except existing public Supabase URL/anon key): KEEPR_GMAIL_CLIENT_ID, KEEPR_GMAIL_CLIENT_SECRET, KEEPR_MAILBOX_SERVICE_ROLE_KEY, KEEPR_MAILBOX_ENCRYPTION_KEY (32 random bytes base64), CRON_SECRET (independent random value), BLOB_READ_WRITE_TOKEN, KEEPR_MAILBOX_ALLOWED_OWNER, KEEPR_MAILBOX_BASE_URL. Store secrets as encrypted/sensitive variables on this separate project only. Existing private local credential configuration does not itself authorize copying secrets into a different service; obtain owner's explicit hosted credential approval before transfer.
3. Stable hosted origin: reserve/verify the separate project's HTTPS domain, then set KEEPR_MAILBOX_BASE_URL to it and add its exact /api/kai-mailbox/callback URL to the NEW private Gmail client only. Do not change the original Google login client or OAuth publication/testing status. Configure the hosted origin in Keepr/Supabase redirect allowlist only if existing sign-in requires it; review exact change first.
4. Verify protected static/app/API behavior before user authorization, then owner does Google consent. Connection alone never monitors. Explicit saved-contact monitoring grant remains a separate product action.
5. Verify cron registration in the private project, then new unforwarded mail, replay, ambiguity, unrelated mail, pause/disconnect and second-owner denial. Do not describe mocked tests as live acceptance.

## Build

Run npm ci then npm test in this module. Set KEEPR_RELEASE_ROOT to the checkout when building the local isolated source folder. Hosted Git build uses repo root two directories above this module. hosted/build.cjs restores the exact archived December 3 artifact when needed, checks hashes, assembles the bounded selected-company overlay and copies static output. Root source and dirty work are not rebuilt. The archive is inherited from release checkpoint 70d05315f17b5256eabc95a3959dd074f7f9cd1e. Source equivalence remains partial.

For deployment use rootDirectory modules/assistedReconciliation20261204, sourceFilesOutsideRootDirectory=true, outputDirectory hosted/public, Node 24, framework null. Private env/vault/state, node_modules and hosted/public are excluded from source checkpoint. OAuth and sync remain fail-closed until all required environment is present. No real mailbox data was transferred to Vercel during preparation.
