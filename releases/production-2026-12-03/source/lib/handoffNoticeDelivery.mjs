export function handoffNoticeMessage(row, appUrl) {
  const url = new URL('/dashboard', appUrl);
  if (url.protocol !== 'https:') throw new Error('HTTPS Keepr URL required');
  const asset = String(row.asset_name || 'Your asset').replace(/[\r\n]/g, ' ').slice(0, 180);
  const states = {
    handoff_pending: row.is_sender
      ? ['Handoff pending', 'Your request is saved. The asset stays yours until the recipient accepts. You can withdraw it in Keepr.']
      : ['Review your Keepr handoff', 'A handoff is waiting for you. Sign in with this email, open Handoffs, and review the included records before accepting or declining.'],
    handoff_accepted: row.is_sender
      ? ['Handoff accepted', 'The recipient accepted. Your ownership chapter and retained records are available in Archived. Future owner activity is private.']
      : ['Welcome to your next chapter', 'The asset is now in your Active assets, with the same Keepr Code and the approved handoff records.'],
    handoff_declined: ['Handoff declined', 'The recipient declined. Ownership has not changed.'],
    handoff_cancelled: ['Handoff withdrawn', 'The sender withdrew this request. Ownership has not changed.'],
  };
  const message = states[row.event];
  if (!message) throw new Error('Unsupported handoff event');
  return { Subject: `${message[0]}: ${asset}`, TextBody: `${message[1]}\n\nOpen Keepr: ${url.href}\n\nA Keepr handoff updates your Keepr records and access. It does not transfer legal title.` };
}

// The database owns recipients, event identity, retry state and leases. Callers
// cannot supply an arbitrary address, message body or asset record package.
export async function deliverHandoffNotices({ db, token, from, appUrl, fetchImpl = fetch }) {
  if (!token || !from || !appUrl) throw new Error('Handoff email delivery is not configured');
  const { data: rows, error } = await db.rpc('claim_handoff_notice_emails_v1', { p_limit: 10 });
  if (error) throw error;
  let delivered = 0, failed = 0;
  for (const row of rows || []) {
    let issue = null;
    try {
      const content = handoffNoticeMessage(row, appUrl);
      const response = await fetchImpl('https://api.postmarkapp.com/email', {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Postmark-Server-Token': token },
        body: JSON.stringify({ From: from, To: row.email, ...content, MessageStream: 'outbound', Metadata: { handoff_notice_id: row.id } }),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error(`Postmark HTTP ${response.status}`);
      const result = await response.json();
      if (result.ErrorCode !== 0) throw new Error('Postmark rejected delivery');
    } catch (err) { issue = err.message; }
    const { error: saveError } = await db.rpc('finish_handoff_notice_email_v1', { p_id: row.id, p_delivered: !issue, p_error: issue });
    if (saveError) throw saveError;
    if (issue) failed++; else delivered++;
  }
  return { delivered, failed };
}
