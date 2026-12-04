# Hosted storage concurrency correction

Live safe diagnostic identified state_open_BlobPreconditionFailedError. Status polling previously acquired and wrote the same lease as mutations. Status and idle cron now inspect committed encrypted state without writes. Mutating lease-acquisition conflicts return a busy response rather than a generic service failure. The Blob adapter uses head() metadata ETags for conditional writes and brackets uncached downloads with metadata checks; it never pairs stale bytes with a newer write version. The configured server-only Blob credential is explicitly passed to the SDK. No unconditional overwrite or access widening was introduced.

39 synthetic tests pass, including no writes during status/idle cron and canonical metadata ETag consistency. These are regression checks; actual hosted authorization must be retried and verified after this deployment. Google hosted callback is saved and verified; mailbox remains unconnected and monitoring remains off.

---

# Build and copy correction

The cached restore failure is fixed: each build restores and verifies all 3,294 archived files into a fresh empty directory, then preserves any older generated cache aside and uses the fresh copy. A build against a deliberately incomplete cached directory passed locally. Assembly runs with the module as its working directory. This does not modify the approved release archive or private vault.

Owner feedback: the selected-company section is now KAI · Email assistance. It explains connecting Gmail, separately choosing a contact and enabling monitoring, and reviewing findings in existing Inbox. Connecting alone does not start monitoring. Unavailable setup/service states have specific messages and a Check connection again action. Actual Google and monitoring activation remain unfinished.

---

# Current candidate revision

The corrected hosted build extracts only the already-public production Supabase URL/anon key from the hash-verified archive into generated function config. The seven existing private server secrets are preserved. Public env vars are optional and must be Config if used. Generated config is excluded from GitHub.

35 fixture tests pass. Repeated local build now handles read-only modes inherited by generated static copies. API rewrite path identity is explicitly preserved and tested. One-minute cron is configured for the separate private project's primary deployment; it cannot read Gmail without a connected mailbox and explicit monitoring grant. Registration and execution must be verified after deployment. The private OAuth callback still needs to be added to Google's NEW private client, and the Codex Google Cloud tab requires owner sign-in. Do not weaken project SSO or change original Google login.

---

# Configuration correction

Andy reported duplicate-name errors for all seven private server variables, confirming those names already exist in the isolated project's Production target. EXPO_PUBLIC_* variables were rejected as Secret. Do not recreate or rotate the seven saved secrets. The hosted build now recovers its public Supabase URL/anon key from the hash-verified app bundle and includes them only as generated function config, so those two optional environment variables are not required. No server secret is embedded during build. The generated config is excluded from source control; the exact archived bundle makes it reproducible. Explicit environment overrides still work if the owner saved the two as Config.

The duplicate error does not certify that the live backend uses the expected values; a new hosted deployment and authenticated API verification are still required. Chrome extension continues timing out even after user requested retry. Google Cloud is open in the Codex browser but requires owner's sign-in before adding the approved hosted callback.

---

# Latest setup status

Owner explicitly approved hosted private setup. Private Blob store store_66JFhcbS7wmxTirJ was created through the approved Vercel dashboard session and verified PRIVATE, iad1, connected to keepr-kai-private with a server-only read/write token. Store connection variables appear in project settings. No mail state has been written.

Environment creation through the connector returned 403. The approved private .env was imported through the dashboard into nine variables. Type Secret is selected and Production is selected; Save has NOT been verified. Chrome's form shows red key borders; native/extension controls then stopped responding. User was asked only for any displayed validation error, never secret values. Do not reimport duplicates without checking whether a save occurred. Local source/config files remain outside source control with 0600 permissions.

Hosted callback addition to the separate Google client remains pending. Cron scheduling remains disabled. Existing login, production app and database schema remain unchanged. Do not report live Gmail connection, monitoring or Inbox capture as complete.

---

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
