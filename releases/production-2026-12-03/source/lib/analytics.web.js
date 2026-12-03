// Browser identity uses the same project cookie as keeprhome.com. Native keeps analytics.js.
import sdk from 'posthog-js/dist/module.no-external';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getStoredMarketingAttribution } from './marketingAttribution';

function cleanAnalyticsUrls(properties = {}) {
  const result = { ...properties };
  for (const [key, value] of Object.entries(result)) {
    if ((key === '$set' || key === '$set_once') && value && typeof value === 'object') {
      result[key] = cleanAnalyticsUrls(value);
    } else if (typeof value === 'string' && /url|referrer|landing_page|landing_path/i.test(key)) {
      try {
        const url = new URL(value, 'https://app.keeprhome.com');
        for (const name of [...url.searchParams.keys()]) {
          if (/^(code|access_token|refresh_token|token|authorization|returnTo|inviteToken|messageToken)$/i.test(name)) url.searchParams.delete(name);
        }
        url.hash = '';
        result[key] = value.startsWith('/') ? url.pathname + url.search : url.toString();
      } catch { delete result[key]; }
    }
  }
  return result;
}

const key = process.env.EXPO_PUBLIC_POSTHOG_KEY;
const host = process.env.EXPO_PUBLIC_POSTHOG_HOST;
const preview = typeof window !== 'undefined' && /(?:vercel\.app|localhost|127\.0\.0\.1)$/.test(window.location.hostname);
export const posthog = key && typeof window !== 'undefined' ? sdk.init(key, {
  api_host: host || 'https://us.i.posthog.com',
  defaults: '2026-08-30',
  persistence: 'localStorage+cookie',
  cross_subdomain_cookie: !preview,
  capture_pageview: false,
  capture_pageleave: false,
  autocapture: false,
  before_send: event => event ? { ...event, properties: cleanAnalyticsUrls(event.properties) } : event,
  // Preserve the existing capture scope; no automatic form or text collection.
  disable_session_recording: true,
}) : null;
const environment = preview ? 'preview' : 'production';
posthog?.register?.({ app: 'keepr', surface: 'app', environment, is_test_event: preview });
let lastPage = null;
let identifiedThisSession = false;
function context() { return { app: 'keepr', surface: 'app', environment, is_test_event: preview }; }
export function track(event, properties = {}) {
  if (!posthog) return false;
  try {
    posthog.capture(event, { ...context(), ...properties });
    if (event === 'screen_viewed' && typeof window !== 'undefined') {
      const page = window.location.origin + window.location.pathname;
      if (page !== lastPage) {
        lastPage = page;
        posthog.capture('$pageview', { ...context(), $current_url: page, $pathname: window.location.pathname });
      }
    }
    return true;
  } catch { return false; }
}
export async function identifyUser(userId, properties = {}) {
  if (!posthog || !userId) return;
  try {
    const attribution = await getStoredMarketingAttribution({ storage: AsyncStorage });
    posthog.identify(userId, { ...attribution, ...properties });
    identifiedThisSession = true;
  } catch { /* Analytics must not interrupt authentication. */ }
}
export function resetAnalytics() { if (posthog && identifiedThisSession) { posthog.reset(); lastPage = null; identifiedThisSession = false; } }
export async function getPostHogAnonymousId() { return posthog?.get_distinct_id?.() || null; }
export async function getPostHogDistinctId() { return posthog?.get_distinct_id?.() || null; }
export async function flushAnalytics() {
  // Send urgent conversion events with send_instantly in the verified server path.
  // The browser SDK manages its own queue and retries.
}
