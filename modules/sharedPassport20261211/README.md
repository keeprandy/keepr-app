# Shared Keepr Passport candidate

One reusable public Passport for every existing asset with a KAC and an enabled public Story. No boat-ID switch, separate asset, Passport table, import, settings save or production promotion. The existing canonical `/k/{KAC}` and printed QR payloads remain unchanged.

This supersedes the Harris-only handbook UI. The navy/gold cover remains, with full-image identity media, Record and Actions chapters. Configured Actions open the existing exact-asset Keepr request destination. Their precedence matches `PublicActionScreen`: saved supported choices, backend choices, then current mode defaults; `enabled:false` disables Actions. Payments remain unavailable. This does not introduce new mode defaults or a new editable configuration model.

The visitor surface has no owner settings controls. Copy KeeprLink and KeeprCode remain secondary and respect saved sharing controls. Each QR is generated locally from that asset's canonical production link; no third-party QR service receives it. The assistant view is a readable brief; machine-readable context is under connected tools. Both use the exact same public projection as the page. Action intent can narrow the enabled choices but cannot grant private access or work approval.

## Privacy and actual scope

The server uses only an anonymous, production-pinned Supabase client and an explicit summary column list. It validates the requested KAC and resolved asset identity. Bearer headers, cookies, mode, viewer, assetId and forwarded parameters cannot add authority. Disabled, absent and mismatched rows return the same unavailable experience. No private assets, provider relationships, plans, attachments or history rows are fetched.

The legacy public timeline view selects current records without individual publication assertions. This candidate deliberately does not treat that as consent. Its projection supports explicitly granted synthetic highlight/resource rows for contract tests; the live reader supplies none until a governed adapter is implemented. Empty history is stated plainly. The summary's saved public narrative remains owner-authored public content, not independent verification.

Existing saved hero placement IDs use the existing public-media endpoint. A full hero/media permission audit remains a release gate: this candidate does not alter that endpoint. The current Harris image is its existing illustration, not a new boat photograph.

**Not yet a complete production release.** Authenticated owner/provider/OEM relationship projections, live item-level history, system-specific child destinations, cross-account/revoked access acceptance and full production endpoint/media privacy alignment are unfinished. The generic renderer accepts any asset kind, including a system represented by an existing public-summary KAC; it does not invent KACs for Systems or change the existing node model. No artificial role switch, generated plan, claimed provider connection, simulated KAI decision or autonomous workflow is presented as live.

## Baseline and isolation

Production reverified: source `e7aa6e562f175a862139698ddb74c3c39b6b6fef`, deployment `dpl_8z4WQWG6NbrMgTxdcPNJwyw5q79v`, database `jjzjuqxysucqutgjnrkk`. Branch `feature/shared-passport-20261211` starts from handbook checkpoint `5a55e50bb8b7b06f2ea170e3f82962335615626a`, which retains the exact production recovery chain. Dealer PR18, System-hero PR17 and dirty root files are excluded. PR19/20 remain historical previews.

`node --test test.cjs` tests synthetic multiple-asset identity, saved settings, defaults, scope/permission denial, unsafe markup, QR canonical payloads and reader boundaries. No real customer response or document is committed.

`node build.cjs` restores the production archive chain into a fresh directory, verifies bundle SHA256 `f95dcc04057219571651fb432ae6f3d709ca502ae27c504cdcbf84706723ba01`, and overlays only the public preview reader/renderer. All 37 archived backend implementations remain byte-identical; 22 HTML bundle references are updated along with the context launcher and route configuration. Shared KAC Passport/AI/context/QR routes precede the original application routes. All original authenticated application flows retain their current permission checks and production-pinned backend; do not save live settings or submit requests as an engineering test. All mailbox routes and schedules are disabled in preview. No duplicate settings editor is introduced. The read-only public reader itself cannot write. Full Expo source equivalence is not claimed.

The QR encoder is a checked-in dependency-free CommonJS bundle of qrcode 1.5.4 and dijkstrajs, preserving their MIT licenses. `vendor-qr.cjs` reproduces it using those installed packages; normal build/restoration needs no package installation or bundler.

Rollback: discard this preview or reopen the prior immutable deployment. Production rollback remains its independent verified recovery script, `scripts/restore-ownership-integration-release.cjs`. No database rollback is needed because no schema/settings/data writes occur.

## Common section inside Keepr

The shared owner Overview (released module 1548) now places its diagnostic slot at the start of the body, replacing the previous small Public Story card and removing the buried enrichment accordion. The shared AssetEnablementCard (1562) becomes a compact Passport entry panel for the current asset, with Open Passport, Copy KeeprLink, Show KeeprCode, existing authenticated AI Context, owner-only Public Settings, and Ask KAI. The original detailed intelligence card mounts only when expanded. Saved public configuration refreshes through the existing authenticated client on focus; no setting is written. Owner settings visibility requires the current user to match the asset owner; that display check does not replace backend authorization. Four exact baseline modules are changed; the rest of the application bundle is preserved. Legacy screens still using the common card receive its compact form, while the promoted placement applies to the shared modern Overview. Native acceptance is not claimed.

Open in Keepr from the visitor Passport uses the exact asset ID and the existing authenticated Story route. It cannot grant access. The same-session workspace supplies its existing owner/provider context; automatic relationship-specific Passport assembly remains unfinished.

## Passport-styled KeeprCode

Owner and visitor QR controls now open a Passport-branded modal: official logo, navy/gold header, large unmodified QR, current shared hero in full, asset identity/KAC and the unchanged canonical KeeprLink. Copy obeys the visitor copy control. Save QR is a same-origin download of the scan code, generated without a third-party service. The server rechecks public availability and QR sharing before serving or downloading it. The visitor dialog supports Escape, a labeled close button, backdrop dismissal and native dialog focus behavior. The owner modal reuses the released React Native QR encoder and contains QR rendering errors with a copy-link fallback. Native/phone acceptance remains unverified.

Owner Passport and QR download links use explicit new web tabs. AI Context and Public Settings use the existing navigation stack. Public Settings Back returns to the exact originating Story; a directly opened settings page falls back to that asset’s Story, preserving the existing explicit Hub return destination. PublicConfig visitor preview and the AI-context public preview stay on the current preview origin; copied KeeprLinks remain canonical production links. Google sign-in was explicitly authorized by Andy and completed. Real owner controls, Yamaha settings/Back and direct Alfa settings fallback are browser verified without settings writes or request submissions. Thirty-five automated checks pass. The photo is above the QR and uses its natural proportions. Remaining limitations and acceptance gaps are recorded in verification.json.

## Public Passport & Actions configuration

The existing PublicConfig page is now titled Public Passport & Actions. Saved mode selects the purpose, headings and default chapter. Saved Actions retain their existing supported-choice/default precedence and canonical destinations; disabled Actions remove the tab. Timeline hidden removes its history section; the saved public narrative occupies the right column when permitted, with a full-Story disclosure. Hero, narrative, footer CTA, QR, copy and native-share controls are independent. An absent chapter cannot be forced into view by a fragment. Query parameters cannot change the saved mode or publication permissions.

Live history, systems, gallery, proof, location and financial fields are still unavailable to this reader. Turning on their configuration is not treated as an item-level publication grant. No owner name, VIN/HIN, private record, attachment or relationship is added. Existing request destinations are retained; provider routing and plan orchestration remain unfinished.

The root vercel.json change disables only automatic Git deployments for feature/shared-passport-20261211. This prevents metadata commits from replacing the verified Passport preview with an unverified root Expo build using the wrong backend. Explicit module previews still deploy; production and other branches are unaffected. Forty-three automated checks pass. Current immutable build browser checks cover Yamaha Current Story and Alfa Information mode, while owner access and cross-account limitations remain documented in verification.json.
