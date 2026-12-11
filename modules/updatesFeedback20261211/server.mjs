import { timingSafeEqual } from 'node:crypto';
import { createClient } from '@supabase/supabase-js';
import { deliverProductEmails } from './email.mjs';

function database(env) {
  const url = env.SUPABASE_URL || env.EXPO_PUBLIC_SUPABASE_URL;
  if (!url || !env.SUPABASE_SERVICE_ROLE_KEY) throw new Error('Product updates are not configured');
  return createClient(url, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
}
export async function deliveryHandler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!['GET','POST'].includes(req.method)) { res.setHeader('Allow','GET, POST'); return res.status(405).end(); }
  const expected = process.env.CRON_SECRET && `Bearer ${process.env.CRON_SECRET}`;
  const actual = String(req.headers.authorization || '');
  if (!expected || Buffer.byteLength(expected) !== Buffer.byteLength(actual) || !timingSafeEqual(Buffer.from(actual),Buffer.from(expected))) return res.status(401).json({ error:'unauthorized' });
  if (process.env.KEEPR_PRODUCT_EMAIL_ENABLED !== 'true') return res.status(200).json({ enabled:false });
  try {
    const result = await deliverProductEmails({ db:database(process.env), token:process.env.POSTMARK_SERVER_TOKEN,
      from:process.env.POSTMARK_FROM_EMAIL, adminEmail:process.env.KEEPR_FEEDBACK_ADMIN_EMAIL,
      appUrl:process.env.KEEPR_APP_URL, updateStream:process.env.KEEPR_PRODUCT_UPDATE_MESSAGE_STREAM,
      updatesEnabled:process.env.KEEPR_PRODUCT_UPDATE_EMAIL_ENABLED === 'true' });
    return res.status(200).json(result);
  } catch { return res.status(503).json({ error:'product_email_unavailable' }); }
}

export async function unsubscribeHandler(req, res) {
  res.setHeader('Cache-Control','no-store');
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('Content-Security-Policy',"default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");
  res.setHeader('X-Content-Type-Options','nosniff');
  const token = req.method === 'GET' ? req.query?.token : req.body?.token;
  if (!['GET','POST'].includes(req.method)) { res.setHeader('Allow','GET, POST'); return res.status(405).end(); }
  if (!/^[a-f0-9]{64}$/.test(token || '')) return res.status(400).send('This unsubscribe link is invalid. Change product emails in Keepr Settings.');
  if (req.method === 'GET') {
    res.setHeader('Content-Type','text/html; charset=utf-8');
    return res.status(200).send(`<!doctype html><html lang="en"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Keepr product updates</title><body style="font:18px system-ui;max-width:560px;margin:64px auto;padding:24px;color:#131a44"><h1>Product update emails</h1><p>Unsubscribe from news about Keepr features. Your ownership and service notification preferences stay separate.</p><form method="post"><input type="hidden" name="token" value="${token}"><button style="padding:14px 20px;font:inherit">Unsubscribe from product updates</button></form></body></html>`);
  }
  try {
    const { error } = await database(process.env).rpc('keepr_product_unsubscribe',{p_token:token});
    if (error) throw error;
    res.setHeader('Content-Type','text/html; charset=utf-8');
    return res.status(200).send('<!doctype html><html lang="en"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Unsubscribed</title><body style="font:18px system-ui;max-width:560px;margin:64px auto;padding:24px"><h1>You’re unsubscribed</h1><p>Product update emails are off. Your ownership and service notification preferences have not changed.</p><a href="/whats-new">Return to Keepr</a></body></html>');
  } catch { return res.status(503).send('We could not save that change. Please try again or turn off product emails in Keepr Settings.'); }
}
