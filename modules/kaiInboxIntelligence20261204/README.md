# KAI Inbox Intelligence — private fixture preview

## Run and review

Node 24 is required (uses built-in SQLite). From the repo root:

```
node modules/kaiInboxIntelligence20261204/server.mjs
node --test modules/kaiInboxIntelligence20261204/intelligence.test.mjs
```

Preview: http://localhost:8215/kai-intelligence. Loopback only, not a hosted deployment. Choose Andy synthetic → Enter preview → Connected Apps → Connect fixture Gmail → select the Pool closing thread → Watch selected thread. In Test mailbox, deliver receipt, proposed week, then confirmed date. Wait for background polling; open Owner Hub. No forwarding/tagging or manual Sync is needed. Replay and forwarded receipt copy demonstrate deduplication. Deliver ambiguous/unrelated/delay messages, inspect Inbox, then disconnect and change accounts.

## Existing code inspected/reused

- `screens/AuthScreen.js` Google login at `signInWithOAuth`: no Gmail/Calendar scopes; unchanged.
- `lib/ownerHubRead.mjs`, `ownerHubProjection.mjs`, `ownerHubModel.mjs`, `ownershipCalendar.mjs`: existing reminder and appointment distinction, owner projection boundaries. Candidate uses copied pure Hub/calendar models under `reuse/`.
- `lib/eventsService.js`, `screens/NotificationsScreen.js`, `utils/emailToTimeline.js`: existing event_inbox promotion, source mail, attachment references, summary override; unchanged.
- Existing `projectInbox` presentation reused from `releases/calculate-systems-v2/app/lib/localInboxProjection.js` (older authored snapshot; current root lacks that file). This does not certify production projection parity.

The recovered December 3 Keepr static app is mounted at `/` with a local-only link to the new `/kai-intelligence` route. Its source bundle remains unchanged, with CSP blocking remote connections. The preview route renders bounded Hub, Inbox and Connected Apps surfaces with existing pure projections and canonical reminder/event shapes. It is **not yet a native React route in App.js/Settings, nor connected to live Supabase Inbox/Action mutation RPCs**. Do not mistake a local staging simulation for completed application integration.

## Staging target and behavior

Local `.local-env/kai-inbox-intelligence-20261204/staging.sqlite`, synthetic only. No production or hosted staging DB touched. Two synthetic server-authenticated sessions, one seeded Home/Pool Action each. Prototype sessions are for loopback testing, not production authentication. Server never accepts an owner from a mutation body. Source reads and all target mutations enforce session owner. Cookies are HttpOnly/SameSite=Strict; CSRF + exact Origin enforced for mutations. No external dependencies, credentials, real mail, analytics, outgoing email, Gmail writes or provider sharing.

Fixture mailbox polling every two seconds enforces one explicitly selected thread per connection. New messages produce structured proposals; server re-derives the allowed proposal from trusted synthetic envelope + exact known fixture content and validates target/source/version/fields before the transaction. The interpreter is deterministic, **not a live KAI model**. General real-email interpretation and authenticated original sender verification remain unverified. This design must not be exposed to live mail with synthetic sender assumptions.

Transactions cover Action changes, linked payment evidence, existing event_inbox-shaped attention alerts, message processing receipt and history. Replays use owner-scoped message IDs and content fingerprints. Forwarded-copy identity is proven only for the synthetic transport; robust forwarded MIME and original evidence validation need a real-mail adapter. No automatic provider-name reconciliation, new Actions, invoice settlement, completion, deadline movement or appointment acceptance. Payment references reuse the original source; no PDFs are created. Calendar exists only as a separately scoped future adapter descriptor.

Undo is allowed on the latest unchanged revision; older changes require review to avoid overwriting subsequent work. Undone sources remain processed so polling does not reapply them. Disconnect disables reads and preserves existing evidence; reconnect resumes selected-thread catch-up without duplicates. Ignored/duplicate raw bodies are discarded. Only bounded source quotations support linked records in the staged workflow. Fixtures contain no attachments; content-hash PDF reuse across real Gmail MIME/Inbox promotion remains unverified.

## Verification

12 automated tests PASS: receipt semantics; tentative/confirmed date + deadline preservation; replay/forward deduplication; delay/ambiguity Inbox projection; unrelated/injection ignore + raw-body discard; selected thread/disconnect/reconnect; reversible change with conflict guard; proposal authority/field/source/version rejection; transaction failure recovery; persistent restart; Gmail GET adapter contract; HTTP session/CSRF/account isolation + automatic polling.

Browser PASS: optional connection separate from session; explicit thread selection; unforwarded receipt and tentative week; automatic confirmed date shown as Dec 10, 2026 at 10 AM Eastern; original Action ID unchanged; source/history; replay + forwarded copy; ambiguity + cover delay in Inbox; ignored unrelated message; disconnect; second account no first-account history/evidence. Desktop verified. Responsive CSS included; mobile interaction not yet certified. Real Google sign-in regression was inspected by source, not exercised against a live account.

## Real Gmail work still required

1. Register/use a separate test OAuth client and approved testers, consent/callback allowlist, owner-bound short-lived state + PKCE; no login-scope changes. Verify granted scopes and connected account identity.
2. Store refresh/access credentials encrypted server-side in a per-owner vault; refresh, expiry, revoke/disconnect and in-flight cancellation. No real credentials are configured or stored in this preview; these paths are not implemented.
3. Use `readSelectedGmailThread` (server-only GET seam), parse MIME safely, authenticated sender/forwarded provenance and attachment content hashes; narrow retained quotations and purge raw mail. Implement real model proposals with independent evidence validation, ambiguity handling, temporal precedence and conflict rules. Current fixture parser cannot process arbitrary mail.
4. Integrate the native Settings/Connected Apps route and existing real Inbox/Action writes using established Supabase auth/RLS and governed mutation receipts, not this synthetic session/SQLite engine. Reconcile exact production source first. Verify account isolation in real RLS and restart-safe job claims, retries, revoked reads, source access revocation and failure UI.
5. Optional push later; Gmail history catch-up/expired history reconciliation are not implemented. No Calendar writes or broad import.

## Google restricted-scope review (December 4, 2026)

Official docs: [threads.get](https://developers.google.com/workspace/gmail/api/reference/rest/v1/users.threads/get), [scopes](https://developers.google.com/workspace/gmail/api/auth/scopes), [sync](https://developers.google.com/workspace/gmail/api/guides/sync), [push](https://developers.google.com/workspace/gmail/api/guides/push).

`gmail.readonly` is a restricted, broad mailbox scope. Selected-thread reading is enforced by Keepr, not narrowed Google consent. Restricted-scope verification and applicable security assessment for server storage/transmission must be addressed before external rollout, along with Google user-data/Limited Use policy, consent, retention/deletion and revocation. No rollout or Google approval is implied by this preview.

## Release/handoff

Baseline artifact `dpl_454gLSgUiq6BkuKrWQ3hrPkH4H6m`; archived bundle SHA256 `630ff219fac75f1935953d9bc79e88fd78477a4898760f0ce487eb9ac0348962`. Root checkout is dirty, not a complete source-equivalent rebuild. New module only, no root runtime edits and no promotion. Intended checkpoint branch `feature/kai-inbox-intelligence-20261204`. Module source, copied projection inputs and test/verification receipt are saved; SQLite, sessions, raw mail, tokens and local auth state are excluded. Stop server to roll back local preview; original app/production untouched. Next action: native route + authenticated storage integration and separate test OAuth client.
