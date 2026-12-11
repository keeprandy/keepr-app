export function productEmail(row, { from, adminEmail, appUrl, updateStream }) {
  const base = new URL(appUrl);
  if (base.protocol !== 'https:' || base.username || base.password) throw new Error('HTTPS Keepr origin required');
  const post = new URL('/whats-new', base);
  post.searchParams.set('postId', row.source_id);
  if (row.kind === 'feedback') {
    const inbox = new URL('/keepr-admin', base);
    inbox.searchParams.set('section', 'feedback');
    return { From: from, To: adminEmail, Subject: 'New Keepr feedback', MessageStream: 'outbound',
      TextBody: `A user sent ${row.body === 'bug' ? 'a bug report' : row.body === 'feature' ? 'a feature request' : 'feedback'}.\n\nRead and manage it in Keepr Admin:\n${inbox.href}\n\nSubmissions remain private in Keepr.` };
  }
  if (row.kind !== 'update' || !updateStream || !/^[a-f0-9]{64}$/.test(row.unsubscribe_token || '')) throw new Error('Invalid update email or missing broadcast stream');
  const unsubscribe = new URL('/api/product-updates/unsubscribe', base);
  unsubscribe.searchParams.set('token', row.unsubscribe_token);
  return { From: from, To: row.email, Subject: `What's new in Keepr: ${String(row.title).replace(/[\r\n]/g, ' ').slice(0,160)}`,
    MessageStream: updateStream,
    TextBody: `${row.title}\n\n${row.body}\n\nSee what's new:\n${post.href}\n\nYou're receiving this because you chose Keepr product updates. We send at most once a week.\nUnsubscribe from product updates:\n${unsubscribe.href}` };
}

// Postmark has no delivery idempotency contract here. Lost acknowledgments are
// held as uncertain instead of automatically retrying and sending duplicates.
export async function deliverProductEmails({ db, token, from, adminEmail, appUrl, updateStream, updatesEnabled = false, fetchImpl = fetch }) {
  if (!token || !from || !adminEmail || !appUrl) throw new Error('Product email is not configured');
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(adminEmail)) throw new Error('One admin recipient required');
  if (updatesEnabled && !updateStream) throw new Error('Configure a broadcast stream before enabling product update email');
  const { data: rows, error } = await db.rpc('keepr_product_claim_email', { p_limit: 3, p_updates_enabled: updatesEnabled });
  if (error) throw error;
  const result = { sent: 0, failed: 0, uncertain: 0 };
  for (const row of rows || []) {
    let state = 'uncertain', providerId = null;
    try {
      const content = productEmail(row, { from, adminEmail, appUrl, updateStream });
      const response = await fetchImpl('https://api.postmarkapp.com/email', {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Postmark-Server-Token': token },
        body: JSON.stringify({ ...content, Metadata: { keepr_product_notice_id: row.id } }), signal: AbortSignal.timeout(12000),
      });
      // A definitive 4xx is a rejection. 5xx/timeout/invalid JSON may occur after acceptance.
      if (response.status >= 400 && response.status < 500) state = 'failed';
      else if (response.ok) {
        const body = await response.json();
        if (body.ErrorCode === 0 && body.MessageID) { state = 'sent'; providerId = body.MessageID; }
        else if (typeof body.ErrorCode === 'number' && body.ErrorCode !== 0) state = 'failed';
      }
    } catch { /* Keep provider ambiguity private and do not retry automatically. */ }
    const { error: finishError } = await db.rpc('keepr_product_finish_email', {
      p_id: row.id, p_lease_id: row.lease_id, p_state: state, p_provider_id: providerId,
    });
    if (finishError) throw finishError;
    result[state]++;
  }
  return result;
}
