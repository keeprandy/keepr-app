# Keepr Passport: context for ownership over the asset's lifetime

The KAC identifies the exact asset. The Passport carries its governed identity, configuration, sources, history, current state, relationships and gaps. The intelligent KeeprLink supplies the authorized portion relevant to a job and subtask. A person or external system can use that context; Keepr need not own every workflow. Authority precedes changes, and completion evidence can contribute back through a governed path.

This preview evolves the Harris Passport cover into a working public-context handbook. Four ownership jobs—history, oil-service preparation, winterization preparation and sale preparation—have narrower subtasks. A shared context builder produces readable briefs and machine-readable JSON with known facts, missing information, sources, authority, stop conditions and expected evidence. It never marks work approved or completed. Tasks are not new public modes or new permissions.

## What actually works

- Anonymous read of the existing Harris `public_asset_story_summary`, with an explicit column list, exact KAC/asset pairing and the existing `story.enabled` gate.
- Saved public narrative, mode, sharing controls and explicitly configured Action choices replace the original fixture snapshot. No settings are saved or widened.
- Hero appears only if enabled and its placement matches the previously approved Harris image. It remains the existing illustration, not a new verified photograph.
- Four jobs and their subtasks narrow relevance on top of one public allowlist. `/api/k/BOAT-2008-3BOZ95/context?job=oil_service&subtask=prepare` is a smaller scope, not broader access. Unknown jobs/subtasks are rejected.
- Public `/ai` uses that same job-context contract. A JSON link and copyable brief let other systems consume it without an implemented IDS/CRM connector.
- Configured Actions link to the existing live Keepr `/k/{KAC}/actions?actionType=...&view=public` destination. No request is submitted automatically. The existing process remains responsible for its own current permission checks and any submission.
- Public Settings opens the original authenticated screen. No parallel editable settings model.

## Privacy and scope

One boat, one canonical link, no second asset or Passport database. Incoming bearer tokens and URL mode/viewer parameters do not affect this reader. It uses the inherited production-pinned **anon** client only; service keys and sessions are never forwarded. The public view is read-only. No history, private relationships, Systems or attachments are fetched by this reader because their legacy surfaces do not establish the item-level public grants required here. Those chapters show honest gaps. No claims of factory verification, installed-engine applicability, service completion or physical-work authority are inferred from an identity or a listing.

Owner, dealer and OEM projections are part of the larger design, not fake role switches in this preview. No robot integration, autonomous physical task, new ForSale/ForRent/InStorage route, IDS write, campaign, import, customer invitation or production migration/publication is included. The owner can request work; the preview prepares context and hands off to existing controls. No artificial self-care or execution capability is represented.

## Baseline, recovery and isolation

Verified production is `dpl_8z4WQWG6NbrMgTxdcPNJwyw5q79v`, source `e7aa6e562f175a862139698ddb74c3c39b6b6fef`, production database `jjzjuqxysucqutgjnrkk`. Branch `feature/passport-handbook-20261211` builds on the isolated prior Passport checkpoint, retaining the verified production artifact chain. The dirty development checkout and parallel dealer work are excluded.

Run `node build.cjs` from this directory in a complete checkout. The builder restores and verifies every archived production recovery layer, then checks bundle SHA256 `f95dcc04057219571651fb432ae6f3d709ca502ae27c504cdcbf84706723ba01`. It preserves all 37 backend implementations and changes only preview routing and the context function launcher, adding the bounded reader/renderer. Other archived handlers and mailbox cron are inaccessible through preview routing; preview has no scheduled job. No secrets are copied or changed. Full authored Expo equivalence is not claimed: this is a recoverable artifact plus authored preview overlay.

`node --test test.cjs` exercises synthetic authorization, projection, task/subtask narrowing, XSS, fail-closed behavior, source filtering and the exact reader contract. Live acceptance and limitations are recorded separately in `verification.json`. Output hashes and authored inputs are checkpointed separately; no customer response/export is saved or committed.

## Remaining limits

The source application's broader public `/ai` and context privacy mismatch found December 10 is not fixed in production by this preview. Full live history, resources and authenticated owner/provider brief generation require their governed adapter and separate-account acceptance. AI source designation is distinct from public publication. This prototype does not make a dealer supply information it has not shared. Direct owner UI integration is still separate work.

Mobile browser verification remains unavailable after the earlier phone-emulation approval rejection; no workaround or new phone-emulation attempt is made. Desktop acceptance must not be called mobile acceptance. Old printed QR payload remains the production link, and production remains unchanged. Roll back the preview by discarding it or using the prior immutable Passport deployment. Recover production independently with `scripts/restore-ownership-integration-release.cjs`.
