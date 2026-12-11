# Shared Keepr Passport candidate

One reusable public Passport for every existing asset with a KAC and an enabled public Story. No boat-ID switch, separate asset, Passport table, import, settings save or production promotion. The existing canonical `/k/{KAC}` and printed QR payloads remain unchanged.

This supersedes the Harris-only handbook UI. The navy/gold cover remains, with full-image identity media, Record and Actions chapters. Configured Actions open the existing exact-asset Keepr request destination. Their precedence matches `PublicActionScreen`: saved supported choices, backend choices, then current mode defaults; `enabled:false` disables Actions. Payments remain unavailable. This does not introduce new mode defaults or a new editable configuration model.

The visitor surface has no owner settings controls. Copy KeeprLink and KeeprCode remain secondary and respect saved sharing controls. Each QR is generated locally from that asset's canonical production link; no third-party QR service receives it. The assistant view is a readable brief; machine-readable context is under connected tools. Both use the exact same public projection as the page. Action intent can narrow the enabled choices but cannot grant private access or work approval.

## Privacy and actual scope

The server uses only an anonymous, production-pinned Supabase client and an explicit summary column list. It validates the requested KAC and resolved asset identity. Bearer headers, cookies, mode, viewer, assetId and forwarded parameters cannot add authority. Disabled, absent and mismatched rows return the same unavailable experience. No private assets, provider relationships, plans, attachments or history rows are fetched.

The legacy public timeline view selects current records without individual publication assertions. This candidate deliberately does not treat that as consent. Its projection supports explicitly granted synthetic highlight/resource rows for contract tests; the live reader supplies none until a governed adapter is implemented. Empty history is stated plainly. The summary's saved public narrative remains owner-authored public content, not independent verification.

Existing saved hero placement IDs use the existing public-media endpoint. A full hero/media permission audit remains a release gate: this candidate does not alter that endpoint. The current Harris image is its existing illustration, not a new boat photograph.

**Not yet a complete production release.** Authenticated owner/provider/OEM relationship projections, live item-level history, system-specific child destinations, owner workspace placement, cross-account/revoked access acceptance and full production endpoint/media privacy alignment are unfinished. The generic renderer accepts any asset kind, including a system represented by an existing public-summary KAC; it does not invent KACs for Systems or change the existing node model. No artificial role switch, generated plan, claimed provider connection, simulated KAI decision or autonomous workflow is presented as live.

## Baseline and isolation

Production reverified: source `e7aa6e562f175a862139698ddb74c3c39b6b6fef`, deployment `dpl_8z4WQWG6NbrMgTxdcPNJwyw5q79v`, database `jjzjuqxysucqutgjnrkk`. Branch `feature/shared-passport-20261211` starts from handbook checkpoint `5a55e50bb8b7b06f2ea170e3f82962335615626a`, which retains the exact production recovery chain. Dealer PR18, System-hero PR17 and dirty root files are excluded. PR19/20 remain historical previews.

`node --test test.cjs` tests synthetic multiple-asset identity, saved settings, defaults, scope/permission denial, unsafe markup, QR canonical payloads and reader boundaries. No real customer response or document is committed.

`node build.cjs` restores the production archive chain into a fresh directory, verifies bundle SHA256 `f95dcc04057219571651fb432ae6f3d709ca502ae27c504cdcbf84706723ba01`, and overlays only the public preview reader/renderer. All 37 archived backend implementations remain byte-identical. Preview routing exposes KAC Passport/AI/context/QR and static assets only; no cron, write handler or duplicate settings editor is exposed. Production integration must merge the public routes with the existing app, not replace its routing with this preview whitelist. Full Expo source equivalence is not claimed.

The QR encoder is a checked-in dependency-free CommonJS bundle of qrcode 1.5.4 and dijkstrajs, preserving their MIT licenses. `vendor-qr.cjs` reproduces it using those installed packages; normal build/restoration needs no package installation or bundler.

Rollback: discard this preview or reopen the prior immutable deployment. Production rollback remains its independent verified recovery script, `scripts/restore-ownership-integration-release.cjs`. No database rollback is needed because no schema/settings/data writes occur.
