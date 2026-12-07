# Gmail integration V1 — public product readiness

December 7, 2026. Product direction supersedes the earlier account-only rollout framing: every Keepr user should eventually be able to opt in. Andy is the first acceptance user, not the product boundary. Public availability has not been enabled.

## Implemented in the isolated candidate

- Explicit server audience mode `KEEPR_MAILBOX_AUDIENCE=all` permits authenticated Keepr users; legacy allowed-owner mode remains a safe fallback. An account ID is not required for the all-user mode. Legacy owner ID is retained only to migrate its existing usage and as fallback configuration.
- Status, connections, grants, processed-message keys, pause/disconnect and Inbox writes stay owner-bound. Credential encryption uses owner identity as authenticated associated data. Shared encrypted server state remains inaccessible to clients.
- Per-owner usage maps replace the shared daily allowance. One exhausted account cannot consume another's budget. Legacy usage migrates without widening its monitoring scopes.
- Three active relationships per owner, 15-minute cron, up to 100 background Gmail GET attempts per owner/check and 1,000 per owner/UTC day. These are workload limits, not a currency budget; token exchanges, DB, Blob and status traffic are additional.
- Owners rotate between cron runs. The worker stops taking work near its execution deadline; email and database requests have timeouts. Shared CAS state still serializes writes and remains a throughput constraint. It is suitable only for measured low-volume operation until load acceptance justifies queues/partitioned state.
- Successful complete polls advance a per-owner/provider/grant checkpoint with five-minute overlap. Failed/incomplete checks do not advance it; replay keys prevent duplication. No broad historical import is added.
- Service, maintenance, repairs, invoices, estimates, warranties, appointments, pickup, storage, winterization and delivery can produce private review drafts. Explicit existing System links can support non-pool Action matches; uncertainty stays unassigned. Rule-based matching is not general semantic comprehension or reliable extraction of all commitments.
- Status projects Systems explicitly referenced in existing Actions/records, not arbitrary Pool Systems in the same home.
- Gmail remains GET-only; no sending, scheduling, Action/Plan/date/payment/completion updates or provider sharing.

## Verification

83 synthetic tests pass after multi-user, per-owner budget, incremental checkpoint and general-service changes. Includes two authenticated fixture accounts' status/usage/disconnect isolation, exhausted-account budget isolation, default-mode denial and runtime persistence. This is not a real second-account Gmail acceptance test.

Application bundle is unchanged from the prior UI candidate: index-907c8b0792f88372815238dc752b1daf.js, SHA256 a9be21cbd920769732906277495b0df92da83f7449c42a794a337b7c48698287. Full preserved-backend build retains 36 existing functions. Root development checkout is preserved and not rebuilt.

## Google configuration observed today

Cloud project keepr-493911 remains Testing. Verification Center explicitly says review is not required because of Testing; it does not show public scope approval. Branding already has Keepr name/logo, keeprhome.com domain and published home/privacy/terms URLs. Developer contact is support@keeprhome.com. Separate Gmail client is preserved; ordinary Keepr Web login scopes are untouched.

Primary callback, existing private state-store link and server-secret import remain prepared, unsaved, pending action-time browser confirmation. No extra Gmail test users, monitoring grants, project publishing change or production promotion have occurred.

## Submission inputs and unresolved gates

Purpose: Keepr reads owner-authorized service communications to maintain private ownership evidence and review proposals against the owner's existing providers, assets, Systems and Actions. Request only gmail.readonly; Google permission is broader than Keepr's company/address filters. No write scope is needed.

Data flow: Gmail API → server-bound encrypted connection and explicit relationship grant → scope validation → conservative relevance and duplicate checks → owner-authorized context validation → private event_inbox draft → owner review. Gmail bodies and attachment bytes are transient, with bounded excerpts, source references and hashes retained as needed. Credentials/raw mail must not enter analytics or logs.

Before public Google authorization:
1. Validate actual domain ownership, approved branding URLs and project publishing plan. Remove development callbacks when private deployment is retired; do not break existing identity login.
2. Review and publish Gmail-specific disclosure and Google Limited Use statement. Existing privacy policy describes connected integrations generally but does not explicitly explain Gmail collection/use/scopes, excerpts, tokens or Gmail controls.
3. Capture a real end-to-end consent/scope/relationship/Inbox/replay/disconnect demonstration at primary origin. Real second-account isolation remains required before declaring multi-user live acceptance.
4. Submit restricted-scope justification and demo through Google verification. Complete applicable server-side security assessment; no assessor, fee or contract has been approved or represented as complete.
5. Verify retention/deletion execution for Gmail-derived excerpts, connection state, backup handling and support requests. Disconnect stops new reads; saved review records are separate and no unverified erasure promise should be made.
6. Measure worker/Blob/Gmail costs and load, set operational alerts and preserve a single active runner. Do not infer that users' Google/ChatGPT subscriptions fund Keepr infrastructure or API use.

## Draft privacy section for review, not published

### Optional Gmail connection

When you connect Gmail, you authorize Keepr to read Gmail information through Google's API. This connection is separate from signing in to Keepr. Google's read-only permission can cover your mailbox; Keepr limits its background processing to the contact addresses or company domains you explicitly authorize. Connecting Gmail alone does not start relationship monitoring.

Keepr uses matching communications to identify ownership-related evidence and prepare private Inbox reviews using your existing Keepr context. Processing may include message headers, subject, text and supported attachment contents. This version retains source references, bounded evidence excerpts, relevant identifiers, duplicate-detection hashes and authorization/processing records; it does not create a complete mailbox copy. Credentials are encrypted and kept server-side.

You can pause a watched relationship or disconnect Gmail in Settings. Disconnect removes the active credentials from Keepr's connection state and stops future reads; saved Inbox reviews and evidence are handled separately under Keepr's record controls and retention policy. You may also revoke access in your Google Account. Contact support@keeprhome.com for access, correction or deletion requests.

Gmail access does not authorize Keepr to send or modify your email, change your Actions or appointments, or share private records with a provider. Keepr does not use Google user data for advertising or training generalized AI models. Keepr's use and transfer of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements, and the applicable Google Workspace API user data and developer policy.

Review this draft against the deployed processing and deletion controls before publishing or attesting to compliance.
