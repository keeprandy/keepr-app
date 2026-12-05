# Hosted continuation

See [hosted candidate](hosted/README.md) for the separate private Vercel project, durable state adapter, 34 passing fixture tests and exact unresolved activation dependencies. No hosted credentials or mailbox access configured yet.

# KAI Gmail relationship monitoring — private candidate, December 4, 2026

Current increment replaces the manual receipt-selection overlay with a separate Gmail connection on the existing company's primary Work view. The older assisted-reconciliation notes below are historical; their SQL is not installed and their review UI is not mounted in this candidate.

## Current implementation and boundaries

- Exact December 3 recovered artifact plus module 1615 overlay and new module 4902; 2,435 unrelated module definitions preserved. See assembly.json. Full Expo source equivalence is not established.
- Private URL: http://localhost:8220/pros. Production database target: jjzjuqxysucqutgjnrkk. Production app and existing Google login remain unchanged. No staging database used.
- Separate Google OAuth web client in project keepr-493911, exact callback http://localhost:8220/api/kai-mailbox/callback, gmail.readonly only. Google API enabled, testing audience retained, approved test user configured. Client secret and production backend credential saved outside source with 0600 permissions; backend credential validated with a limit=0 request returning no customer rows.
- The separate Google account/consent screen was reached with the expected read-only scope, but authorization was not saved before the runtime stopped. Google consent and monitoring are distinct. Connection alone reads no mail. Explicit contact monitoring grant checks new incoming/outgoing messages after authorization, every 30 seconds while this private server runs. Pause, reconnect, account change and disconnect invalidate old jobs; disconnect removes encrypted tokens.
- Conservative rule-based Pool/cover/closing pilot, not general model extraction. Existing owned provider, assets, Systems, Actions and saved PDF content supply context. Ambiguous work stays unassigned for review. Existing documents are compared by content; new mail with new status is retained even if its attachment was already saved.
- Only new private existing event_inbox drafts may be created after an explicit monitoring grant. No Action/date/status/Plan/amount/completion mutation, no Gmail send/edit, no provider sharing. Source Gmail links and bounded excerpts support review. New PDF files are not uploaded; original Gmail links remain available. Pure duplicates and unrelated mail are ignored.
- Server authentication and owner/target checks are independent of proposed classifications. Owner-bound encrypted SQLite vault and replay ledger are private local state, excluded from GitHub. Account isolation, CSRF, replay, disconnect races and failed capture recovery have automated fixture tests.

## Verification and outstanding work

- 22 automated mailbox/repository tests PASS on December 4. They use synthetic Gmail/HTTP/DB adapters; real two-account RLS and live Gmail processing are not certified by these tests.
- No real Gmail consent, token, monitoring grant or automatic Inbox write has yet been verified. Authenticated owner walkthrough now verified: Amazing Poolz Work panel shows 7 existing records and 1 closing Action, with Connect Gmail enabled. A misplaced list-level mount was corrected to the direct company-header subtree. Gmail end-to-end, live replay, ambiguous/unrelated mail and disconnect require acceptance evidence.
- Earlier detached servers lost their per-command outbound network proxy. Foreground persistent command sessions resolve the credential validation failure. Do not bypass proxy/network controls. The owner stopped the old detached server and a foreground replacement ran successfully. Later the execution environment blocked outbound production Supabase access and terminated that replacement. Port 8220 is now down. No mailbox tokens, enabled grants or processed messages exist in local state. Do not bypass the restriction.
- Local worker is not a deployed scheduler. Hosted private deployment needs durable server-side encrypted storage and background execution; a static Vercel preview alone is insufficient. No production deployment or external Google rollout performed.
- Source email boundary is now an explicitly authorized saved provider contact, not arbitrary mailbox discovery. The owner sees the broader Google read-only grant and Keepr's narrower application boundary. Historical mail is not silently processed.
- HTML-only messages, broad attachment ingestion, push/history sync, Calendar adapter, general provider discovery and production distributed jobs remain future work. Payment receipts never imply settlement or completed work.

## Run and recover

Restore releases/production-2026-12-03 using scripts/restore-production-release.cjs into candidate/.local-env/baseline, then run node source/assemble.cjs. Assembly asserts the baseline hash and unchanged unrelated modules. Start PORT=8220 node source/server.mjs in a persistent foreground command session. Runtime dependencies resolve from the existing Keepr checkout; Node 24 supplies node:sqlite. Keep private env, AES key and SQLite state outside source control. Run node --test source/mailbox/mailbox.test.mjs source/mailbox/repository.test.mjs.

The private credential setup utility is an internal one-shot masked operator transfer, not a product UI. It checks project/role and validates the credential without customer rows before saving. Never paste credentials into chat, commit them, expose them in a frontend bundle, or save them into browser password managers.

---

## Historical assisted-review increment

# KAI assisted receipt reconciliation — private candidate, December 4, 2026

Owner-initiated review inside the existing KeeprPro detail screen. Reuses the signed-in Keepr session, existing Inbox source, original PDF storage object, saved provider, asset/System and existing Action. The next step is owner sign-in and live read-only acceptance, followed by a separate decision on the guarded database installation. This candidate is not a deployed Gmail integration.

## Exact baseline and target

- Verified production alias: `app.keeprhome.com`, READY deployment `dpl_454gLSgUiq6BkuKrWQ3hrPkH4H6m`.
- Exact recovered December 3 artifact: 3,294 files verified; 41 partial authored inputs verified. Browser bundle SHA256 `630ff219fac75f1935953d9bc79e88fd78477a4898760f0ce487eb9ac0348962`.
- Parent GitHub recovery commit: `70d05315f17b5256eabc95a3959dd074f7f9cd1e` in `keeprandy/keepr-app`.
- Database target: **production `jjzjuqxysucqutgjnrkk`**, owner-authenticated reads only in the running candidate. No hosted staging database, mailbox tokens, service-role credentials, production migration or publication.
- This is an exact recovered artifact plus a bounded authored overlay. It is not a complete rebuildable Expo source baseline. Original root HEAD `18314cdb39797f77c465681bb4f06e359d580795` and 548 existing changed/untracked entries were preserved.
- Candidate isolated under `.local-env/kai-assisted-reconciliation-20261204/`. Root Git worktree creation was denied by filesystem permissions; no escalation, reset, clean or unrelated commit attempted. Candidate source was initialized independently and is checkpointed separately.
- Assembly changes only Metro module 1626 (existing KeeprPro detail) and adds modules 4900/4901. Every other module definition is byte-identical. `assembly.json` records output hashes.

## Owner experience

1. Open the existing private candidate Keepr app at `http://localhost:8216/pros`, sign in through existing Keepr authentication, and open the saved Amazing Pool provider. Localhost is a separate origin, so the production browser session is not copied.
2. Select **Review existing Keepr Inbox**. This deliberate action reads the owner's recent Inbox metadata, existing provider-targeted open Actions and owned assets. No mail API is called. Name suggestions are not asserted provider identities.
3. Select the existing forwarded receipt, existing closing Action, and explicitly select **Pool** among that asset's actual Systems.
4. Select **Show evidence and proposed changes**. The component loads only that selected Inbox source's original plain text and stored attachment references. It never substitutes `ki_summary` or the unsafe legacy timeline prefill for source evidence. Open the original PDF using the existing owner-authenticated Storage policy and a short-lived signed URL.
5. Review current/proposed receipt asset and System fields and the private evidence link to the existing Action. A separate checkbox confirms the Pool/receipt association. No amount extraction, invoice settlement, completed service, new Action, dates, scheduling, status, responsibility, Plan membership, organization identity merge, provider access or automation consent.
6. **Approve these changes once is disabled in the live candidate** because production lacks the new guarded RPCs. The UI explicitly explains that nothing was applied. The SQL below is implemented and tested in isolated PostgreSQL, not installed in production. Existing source and Action remained unchanged in the final read-only production check.

When an approved database target has these functions installed, preparation records a short-lived proposal and returns an authoritative current view; approval accepts only its ID and reviewed fingerprint. Execution links the same original PDF; it does not upload or regenerate a PDF. History and guarded reversal are exposed in the component. Original storage identity is retained privately so later Inbox promotion cannot erase the document pointer. Integration of this new evidence association into every existing Action detail/completion/export projection remains a follow-up; do not claim complete cross-entry-point evidence display yet.

## Read and execution boundaries

- No background job, interval, automatic reply reading, sending, mailbox editing, model invocation, Google/Microsoft authorization or Calendar dependency.
- No Gmail/Calendar scopes added to sign-in. A future separate optional mailbox connection must have owner-bound OAuth, server-side revocable token storage and explicit selected-conversation access. Ongoing monitoring needs a separate explicit grant. ChatGPT's connector is not Keepr's mailbox connection.
- Existing real records confirmed read-only: receipt still draft/unassigned, closing Action still open with its original deadline and provider target, Pool System still under the same owned Home. Customer IDs/content/documents/tokens are intentionally excluded from this checkpoint.
- `reconciliation.REVIEW.sql` validates `auth.uid()` against source, Action, asset and private saved provider. System must belong to the owned asset; the existing Action must already target that provider. Original PDF must belong to that exact source; generated email-proof PDFs cannot substitute.
- Narrow writes: `event_inbox.asset_id`, `event_inbox.system_id`; new private evidence association and approval/correction ledger. No existing Action field is updated. No raw mail, portal bearer URLs or credentials are copied into the ledger.
- Fingerprints cover separate complete source, Action, asset, System, provider and selected attachment rows. Locks plus a reviewed expected fingerprint, expiry and status checks reject stale/mismatched proposals. Multiple-tab refresh cannot authorize a previously displayed stale view.
- One transaction covers association, evidence and approval. Repeat approval returns the applied receipt without another write. Correction retains approval/undo timestamps and refuses changed records or another dependent association. Undone proposals are never automatically reapplied.
- New tables have owner-only SELECT RLS; clients cannot directly insert/update/delete approval or evidence rows. Private validator has no authenticated/anonymous EXECUTE grant. Public RPCs deny anonymous calls. Existing deployed functions/grants are not modified by the proposed migration.
- Cross-transport Gmail-original/forward dedupe is **not implemented** in this increment; replay protection concerns the same existing Inbox source and existing attachment. Filename alone is never used as a document identity.
- Local server is loopback-only, has no tokens or backend mutation API, uses no request logging, and blocks analytics connections through CSP. It serves only the recovered static app and bounded bundle. Do not host it publicly or call it a protected Vercel deployment.

## Validation

19 PostgreSQL/domain tests pass using isolated PGlite PostgreSQL and synthetic rows. Tests cover exact field preservation, same-document reuse, replay, one-time consent, cross-owner reads/mutations, anonymous denial, raw-write denial, owner/asset/System/provider checks, source/PDF binding, stale source/Action/metadata, proposal expiry and multi-tab fingerprints, unsupported fields, transactional failure recovery, reversible history, and correction conflicts. Fixture role claims are not a live Supabase two-account certification.

Artifact assembly verifies parent/output hashes, JavaScript parseability and 2,435 unchanged module definitions. Loopback HTTP serves the expected assembled bundle hash. Browser: existing Keepr sign-in screen loads in the candidate; no production session is copied. Authenticated native review flow, real Storage PDF open, desktop/mobile review interaction, production RLS under two actual accounts, applied writes after reload and correction in the real database remain **unverified**. These are acceptance blockers, not passes.

## Reproduce and recover

From the normal Keepr repository, first restore the verified release to a fresh candidate baseline directory using its archived restore script. Place these authored inputs in the candidate's `source/` directory:

```sh
node scripts/restore-production-release.cjs releases/production-2026-12-03 .local-env/kai-assisted-reconciliation-20261204/.local-env/baseline
node --test .local-env/kai-assisted-reconciliation-20261204/source/reconciliation.test.mjs
node .local-env/kai-assisted-reconciliation-20261204/source/assemble.cjs
node .local-env/kai-assisted-reconciliation-20261204/source/server.mjs
```

Tests use the already-installed PGlite package at `/tmp/keepr-pglite-runtime/package/dist/index.js`; set `PGLITE_MODULE` to the installed package's `dist/index.js` elsewhere. Babel tools resolve through the existing Keepr dependencies. No package installation was performed. Do not run the review SQL against production as part of these commands.

Stop the candidate server to remove the local overlay; production remains the original deployment. Restore the exact archive and rerun assembly for artifact recovery. The inherited public-link shell discrepancy remains outside this candidate, and no Vercel functions are redeployed.

## Next action

Andy signs in to the private local candidate, then validates the source/closing Action/Pool review. Separately decide the database installation and two-account verification target before enabling approval. After that, verify save, reload, replay, correction and existing Inbox/Action entry points. Mailbox OAuth, external Google rollout, subsequent reply monitoring, company partner activation and production publication are separate increments/decisions.

## Shared company contact details — December 5

Private candidate permits differently named contacts to share an email address or phone number. Exact same-person/contact matches remain blocked; editing the same ID remains allowed. Existing contact metadata storage and owner authorization are unchanged. Adding contacts does not modify Gmail monitoring grants. Six new policy checks pass (45 total), and a fresh build verifies all 3,294 baseline files and preserves 2,434 unrelated module definitions. Private deployment/real contact save verification is recorded separately. Settings Connected Apps discovery remains in progress.

## Asset/System relationship context and custom tag discovery — December 5

- Added a compact Asset → System relationship summary and an Assets & Systems tab. Uses existing System provider assignments, provider-linked Actions/Plans and service records. Asset-only history does not imply a relationship with every System. Work/history references are distinguished from direct provider assignment.
- Link another System opens the existing EditSystemEnrichment screen; use that screen's Keepr Pros controls and existing save/authorization. No new relationship tables, mutation endpoints or mailbox grants. No Action, date or Plan edits are made by the new projection.
- Your relationship now offers Add or manage tags, opening the existing owner-private Tags & segments configuration. Add a tag there, save configuration, then select it with Edit → Save labels on the company. Existing label IDs/configuration and optimistic relationship-save checks are preserved.
- 53 automated fixture checks pass, including eight relationship projection cases. Exact baseline restore/byte preservation and private deployment/browser verification are recorded in the release receipt. New System assignment or custom tag save persistence is not claimed until verified with authorized data.
- Settings Connected Apps discoverability remains unfinished; this patch does not broaden the Pool pilot into general industry extraction.

## Relationship card visual polish — December 5

- Scoped system font, Keepr white card/radius/spacing, Asset header with nested System rows, small assignment badges, rounded actions and visible keyboard focus. Replaces browser-default serif text and bullet lists. Additional System chooser groups Assets in collapsible sections rather than expanding the entire portfolio at once.
- Responsive header/actions and wrapping content for narrow screens. Relationship projection, storage, mailbox grants and existing System editor route are unchanged. Build/assembly checks pass; desktop/mobile browser checks recorded separately.

## System selection and global Gmail settings — December 5

- Assets & Systems retains default open-on-click and adds Select Systems. Existing canonical provider links begin checked; check multiple Systems across owned Assets, Save relationship or Cancel. Saves use the same standard.relationships.keepr_pro_ids field as the System editor, signed-in client/RLS, fresh owner checks and full metadata compare-and-set. Preserves other providers and unrelated metadata. Older alternate assignment formats are checked/read-only and require the System editor. No privileged backend for assignment writes.
- Multi-System saves are sequential, not an atomic database transaction. Every failed/stale System is reported; successful rows remain saved. Reload and review before retry. Auth/session changes block writes. Seven fixture checks cover ownership, preserving metadata/providers, multiple saves, replay, removal, stale/partial outcomes and unknown IDs. Live changed-value mutation and two-account RLS acceptance remain unverified.
- Settings Security section now includes a distinct Connected Apps / Gmail card: same existing mailbox connection, account, last sync, existing company/contact grants, pause per relationship, reconnect/disconnect and navigation to KeeprPros. Reads labels through user-bound owner-filtered client. Gmail sign-in permissions and server tokens/grants unchanged. Connecting alone does not monitor all providers. Existing classifier remains Pool/cover pilot.
- Forwarding behavior audited and fixture-tested, unchanged: incoming watched sender and owner-to-provider accepted, quoted forwarded identity is not trusted; third-party forward is ignored even with watched provider CC. Direct watched-sender message where owner is CC is parsed. Real Gmail CC delivery/search and forwarded evidence capture remain unverified/unfinished. No expansion of mail monitoring authorized by these UI changes.

## Inline KeeprPro assistance setup in Settings — December 5

- Connected Apps explains the three deliberate steps: connect mailbox, choose an existing KeeprPro/contact, explicitly authorize monitoring. Describes where review findings appear and that the company receives no mailbox access.
- Add a KeeprPro expands an owner-saved company picker directly in Settings. Reuses existing loadRelationships/mapKpcToKeeprPro with media resolution disabled and legacyOwnedIds only. Reuses the existing MailboxPanel and existing provider-bound status/monitor/pause endpoints in relationship-only mode; no duplicated records, new consent semantics or additional mailbox permissions.
- Owner must still select and authorize the contact. Choosing a company does not create a monitoring grant. Already enabled relationship shows existing status. The current pilot classifier remains limited; setup is not a promise of verified support across every provider workflow. Provider activation/organization linkage remains separate.
- Global list now prefers saved company display names from the same relationship projection. No real grant changes are performed during UI verification. Existing synthetic suite and bounded assembly are run, with authenticated picker/status checks recorded in the release receipt.

## Contact and company edit shortcuts — December 5

- Edit / add contacts sits to the right of the contact email selector, wrapping beneath it on narrow screens. Also available for the existing monitored address without pausing monitoring. Settings opens the same saved company's Contacts tab in KeeprProCompany with stable IDs; company Work uses its local Contacts tab.
- Edit company is a primary company-header action beside Create Action and More, reusing the existing saved-company editor. No change to profile persistence, contact identity, sharing, monitoring consent or backend permissions. No new editor or duplicate company record.
- Bounded assembly asserts one primary Edit company mount; fresh baseline and authenticated navigation checks recorded in receipt. No contact/company saves or monitoring actions during verification.

## Keepr Inbox destination and forwarding discovery — December 5

- Connected Apps now explains where relevant KAI findings appear and links to the existing Inbox. Distinguishes selective Inbox review creation from forwarding every Gmail message.
- Shows existing owner profile inbox_name as the manual forwarding address, or a not-configured explanation and setup action. Uses the current Settings profile projection and original Profile route for setup/management. No new inbox/account/address record or mail routing logic.
- Explicitly explains that forwarding receipts/documents from any email account is separate from optional Gmail monitoring, which does not require claiming a forwarding address. No live profile saves during verification.

## Domain scope and production rollout readiness — December 5

- Implemented exact company-domain or saved-address grants with distinct explicit consent. Shared mailbox/transport domains, public suffixes and wildcards are rejected; subdomains/lookalikes excluded. Domain candidates come from current company context; manual domain entry requires the owner to confirm scope. Existing address grants remain compatible and are not widened.
- Domain search results receive a header-only check before full bodies. Repository validates stored scope and owner/provider context again. Removing a watched saved address pauses its watch before Gmail access; domain grants remain independent of primary-contact changes. Pause is separate from disconnect.
- 75 synthetic checks pass. Live domain consent/read/replay and UI acceptance remain pending. No new domain grants or live-email simulation was sent. Latest domain changes are source/preparation only; the live private preview remains on its prior verified release.
- Production origin app.keeprhome.com is explicitly allowed in OAuth/runtime source. hosted/prepare-production.cjs prepares the complete baseline with 36 existing functions, mailbox function/route/cron and updated SPA references in 22 shells. Unrelated original files are hash-verified. Prepared function imports and fails closed without environment. This is not a hosted production certification.
- Browser audit confirms Google External/Testing, one tester/100 cap, no app.keeprhome.com Gmail callback. Public rollout blocked pending restricted-scope verification/security assessment, owner-partitioned operational design, production environment migration and live acceptance. Do not remove the one-owner backend allowlist as a shortcut. Production app and Google settings remain unchanged.
- Detailed evidence/cutover/cost/limit audit: ../../docs/releases/2026-12-05/kai-production-rollout-audit.md. Exact authored files, manifest, prepared-artifact receipt and audit are checkpointed; no secrets, runtime state or mail exports are included.
