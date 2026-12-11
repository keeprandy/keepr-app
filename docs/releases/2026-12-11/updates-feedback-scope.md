# Friday release addition: What's new & feedback

Requested by Andy on December 11, 2026. Target: Friday's release. Status: source implementation complete in [the isolated feature package](../../../modules/updatesFeedback20261211/README.md), bounded development-source integration applied, and 16 local SQL/worker/HTTP checks pass. The shared UI review bundle compiles. Hosted migration, real delivery, browser/native acceptance and verified production-baseline assembly remain pending. No production publication or frozen-candidate change was made.

## User experience

- Add “What's new & feedback” to the main menu and Settings, available on web and native apps.
- Show dated weekly posts describing shipped improvements, fixes and features in plain language. Publish only verified shipped changes.
- Offer “Send feedback” with Type (Feature request, Bug report, General feedback), Title and Message. Use the LifeFlow reference at https://lifeflow-planner.mossmint.chatgpt.site/signup#updates.
- Explain that submissions are private to the submitter and Keepr's internal admins. Remind users to leave out passwords and private asset details.
- Confirm successful submission only after durable storage; retain entered text on failure and make retries safe.

## Keepr Admin

- Provide a private Feedback inbox with submitter identity, type, title, message, timestamp and status (New, Reviewing, Planned, Resolved).
- Notify Andy by email when new feedback arrives. Verify the configured recipient and existing transactional email delivery before enabling it. Email failure must not lose the submission or cause a duplicate submission on retry.
- Provide weekly update drafting, preview and explicit publication. Drafts remain admin-only.
- Keep feedback private; do not copy a user's submission or identity into a public release note automatically.

## Gentle return visits

- Show an unobtrusive unread indicator for newly published updates; preserve each user's read state across sessions.
- Give each update a “Notify users” option, OFF by default. Publishing and notifying are separate actions.
- Optional product-update email links directly to the published post and gives a useful reason to return. Preview the message and audience before sending.
- Send product-update email only according to the user's separate product-update preference; include an unsubscribe route. Do not enroll users by interpreting ownership notification preferences as marketing consent.
- Limit product-update email to at most one per recipient in any seven-day window. Skip weeks without a meaningful update. Retries and repeated publication must not duplicate delivery.
- Keep product-update preferences separate from ownership/service notifications. No automatic weekly campaign is enabled by this scope.
- Device push is deferred; a later release can address timely ownership activity such as approvals or service updates.

## Release acceptance

- Exercise the normal menu and Settings entry points at desktop and narrow widths and on the intended native release path.
- Verify user submission, admin read/status change, save/reload, failure recovery and duplicate-safe retry.
- Prove another ordinary user cannot read submissions and a non-admin cannot publish posts or administer feedback.
- Verify drafts are hidden, published posts appear, and the unread indicator clears and stays cleared for the reader only.
- Verify actual feedback email delivery to the configured admin recipient using a clearly identified test submission.
- Verify user-update email preference, unsubscribe, deep link, seven-day cap and duplicate prevention with controlled test recipients before enabling user delivery.
- Record exact candidate source/artifact, database target, any additive schema/email configuration, verification results and rollback under the existing release rules. Recheck the live baseline before integration; preserve concurrent dirty work.

Until hosted and visual acceptance passes, this remains a built release addition rather than a release-ready feature. The development source has bounded integration changes; production app, hosted databases, email configuration and frozen artifacts remain unchanged. See the feature package for exact inputs, validation, review instructions, limitations and rollback.
