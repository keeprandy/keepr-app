import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from './supabaseClient';
import { identifyUser } from './analytics';
import { getStoredMarketingAttribution } from './marketingAttribution';
import { rememberPendingSignup, completePendingSignup } from './signupAnalytics.mjs';

export async function recordSignupResponse(user, method = 'email', session = null) {
  try {
    const attribution = await getStoredMarketingAttribution({ storage: AsyncStorage });
    await rememberPendingSignup({ user, method, storage: AsyncStorage, attribution });
    if (!session) session = (await supabase.auth.getSession()).data?.session;
    return await finishPendingSignup(session);
  } catch { return false; }
}
export function finishPendingSignup(session) {
  return completePendingSignup({ session, storage: AsyncStorage, identify: identifyUser, send: async ({ session, attribution, method }) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    try {
      const origin = typeof window !== 'undefined' ? window.location.origin : 'https://app.keeprhome.com';
      const response = await fetch(origin + '/api/analytics/signup', {
        method: 'POST', signal: controller.signal,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session.access_token}` },
        body: JSON.stringify({ attribution, method }),
      });
      return response.ok ? await response.json() : null;
    } finally { clearTimeout(timer); }
  }});
}
