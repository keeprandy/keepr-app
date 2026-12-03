// Only a successful new-account response creates a pending conversion.
// Session restoration retries confirmed conversions, including email-confirmation flows.
export const SIGNUP_ANALYTICS_ROLLOUT_AT = '2026-12-02T22:23:43.134127Z';
const PREFIX = 'keepr.signup.analytics.v1:';
const inflight = new Map();
export async function rememberPendingSignup({ user, method = 'email', storage, attribution = {} }) {
  if (!user?.id || (Array.isArray(user.identities) && user.identities.length === 0)) return false;
  const key = PREFIX + user.id;
  const prior = await storage.getItem(key);
  if (prior && JSON.parse(prior).state === 'sent') return false;
  await storage.setItem(key, JSON.stringify({ state: 'pending', method, attribution }));
  return true;
}
export function completePendingSignup({ session, storage, identify, send }) {
  const id = session?.user?.id;
  if (!id || !session?.access_token) return Promise.resolve(false);
  if (inflight.has(id)) return inflight.get(id);
  const operation = (async () => {
    try {
      const key = PREFIX + id, raw = await storage.getItem(key);
      // A confirmation opened on a different browser has no local pending marker.
      // Only accounts created after rollout qualify; old accounts are not backfilled.
      if (!raw && Date.parse(session.user.created_at) < Date.parse(SIGNUP_ANALYTICS_ROLLOUT_AT)) return false;
      if (!raw && !Number.isFinite(Date.parse(session.user.created_at))) return false;
      const pending = raw ? JSON.parse(raw) : { state: 'pending', method: session.user.app_metadata?.provider || 'email', attribution: {} };
      if (pending.state !== 'pending') return false;
      await identify(id, { email: session.user.email || null, ...pending.attribution });
      const result = await send({ session, attribution: pending.attribution, method: pending.method });
      if (!result?.accepted) return false;
      await storage.setItem(key, JSON.stringify({ state: 'sent' }));
      return true;
    } catch { return false; }
  })().finally(() => inflight.delete(id));
  inflight.set(id, operation);
  return operation;
}
