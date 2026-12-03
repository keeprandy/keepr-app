import { createClient } from '@supabase/supabase-js';
import { verifiedSignupEvent } from '../../lib/verifiedSignupEvent.mjs';
import { SIGNUP_ANALYTICS_ROLLOUT_AT } from '../../lib/signupAnalytics.mjs';
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  if (req.method !== 'POST' && req.method !== 'GET') return res.status(405).json({ error: 'method_not_allowed' });
  const token = req.headers.authorization?.match(/^Bearer (.+)$/i)?.[1];
  if (!token) return res.status(401).json({ error: 'authentication_required' });
  const url = process.env.SIGNUP_ANALYTICS_SUPABASE_URL || process.env.SUPABASE_URL || process.env.EXPO_PUBLIC_SUPABASE_URL;
  const anon = process.env.SIGNUP_ANALYTICS_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
  const projectToken = process.env.POSTHOG_PROJECT_TOKEN || process.env.EXPO_PUBLIC_POSTHOG_KEY;
  const host = process.env.POSTHOG_HOST || process.env.EXPO_PUBLIC_POSTHOG_HOST;
  if (!url || !anon || !projectToken || !host) return res.status(503).json({ error: 'signup_analytics_not_configured' });
  try {
    const client = createClient(url, anon, { auth: { persistSession: false } });
    const { data, error } = await client.auth.getUser(token);
    if (error || !data?.user) return res.status(401).json({ error: 'authentication_required' });
    // A staged production build uses production configuration before it receives the live domain.
    const liveHost = String(req.headers.host || '').split(':')[0] === 'app.keeprhome.com';
    const environment = process.env.VERCEL_ENV === 'production' && liveHost ? 'production' : 'preview';
    if (req.method === 'GET') return res.status(200).json({ configured: true, user_id: data.user.id, email: data.user.email || null, environment });
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const event = verifiedSignupEvent(data.user, body.attribution, environment);
    if (!event) return res.status(409).json({ error: 'confirmed_account_required' });
    // This is forward instrumentation, never a backfill of existing account history.
    if (Date.parse(data.user.created_at) < Date.parse(SIGNUP_ANALYTICS_ROLLOUT_AT)) return res.status(200).json({ accepted: true, skipped: 'existing_account' });
    const now = new Date().toISOString();
    const response = await fetch(new URL('/i/v1/analytics/events', host), { method: 'POST', signal: AbortSignal.timeout(2500),
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${projectToken}`,
        'PostHog-Request-Id': event.uuid, 'PostHog-Attempt': '1', 'PostHog-Request-Timestamp': now },
      body: JSON.stringify({ created_at: now, batch: [event] }) });
    if (!response.ok) return res.status(502).json({ error: 'signup_analytics_delivery_failed' });
    const result = await response.json();
    const dropped = !['ok','warning'].includes(result.results?.[event.uuid]?.result);
    if (dropped) return res.status(502).json({ error: 'signup_analytics_not_accepted' });
    return res.status(200).json({ accepted: true });
  } catch { return res.status(503).json({ error: 'signup_analytics_unavailable' }); }
}
