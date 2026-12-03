import { timingSafeEqual } from 'node:crypto';
import { createClient } from '@supabase/supabase-js';
import { deliverHandoffNotices } from '../../lib/handoffNoticeDelivery.mjs';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET' && req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });
  const expected = process.env.CRON_SECRET && `Bearer ${process.env.CRON_SECRET}`;
  const actual = String(req.headers.authorization || '');
  if (!expected || Buffer.byteLength(actual) !== Buffer.byteLength(expected) || !timingSafeEqual(Buffer.from(actual), Buffer.from(expected))) {
    return res.status(401).json({ error: 'unauthorized' });
  }
  if (process.env.KEEPR_HANDOFF_NOTIFICATIONS_ENABLED !== 'true') return res.status(200).json({ enabled: false });
  const url = process.env.SUPABASE_URL || process.env.EXPO_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key || !process.env.POSTMARK_SERVER_TOKEN || !process.env.POSTMARK_FROM_EMAIL || !process.env.KEEPR_APP_URL) {
    return res.status(503).json({ error: 'handoff_notifications_not_configured' });
  }
  try {
    const result = await deliverHandoffNotices({
      db: createClient(url, key, { auth: { persistSession: false } }),
      token: process.env.POSTMARK_SERVER_TOKEN, from: process.env.POSTMARK_FROM_EMAIL, appUrl: process.env.KEEPR_APP_URL,
    });
    return res.status(200).json(result);
  } catch {
    return res.status(503).json({ error: 'handoff_notification_delivery_failed' });
  }
}
