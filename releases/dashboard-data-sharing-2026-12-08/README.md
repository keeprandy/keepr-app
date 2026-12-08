# Shared authorized dashboard read

Follow-on to first dashboard correction dpl_3Zmn9RPSGtxZxrNhF3xtKJqkHmNp / 6fb8fc90196371414c426f9d180d5f39a8e95ff1. The dashboard list and Owner Hub issued identical asset RPCs independently; Owner Hub now reuses the same owner/type/deleted-scoped pending raw response. Owner Hub still authenticates before reading and checks the account before publishing. No durable cache or expanded permissions.

6 runtime tests pass including shared consumer response and owner isolation. Restore preserves all37functions and7,487other artifacts, adds a bundle and updates22HTMLreferences. Existing module1471 from the first correction is preserved.

Restore `node scripts/restore-dashboard-data-sharing-release.cjs /fresh/empty/path`, including prior release archives. Immediate rollback dpl_3Zmn9RPSGtxZxrNhF3xtKJqkHmNp; pre-dashboard rollback dpl_BpXL6hkDXbF6C2pFwuKokMfMdH5d. The intermittent15–30second incident remains unreplicated; do not claim eliminated. Ownership PR16 must include this release and all Gmail changes before any later promotion.
