import { extractMarketingAttributionFromUrl, storeMarketingAttribution } from './marketingAttribution';

// Capture before navigation initializes and normalizes /auth.
export const initialAuthEntryHref = typeof window !== 'undefined' ? window.location.href : '';

// Route parameters take precedence; reading the URL never rewrites campaign links.
export function getAuthEntryMode(params = {}, href = '') {
  if (params.source === 'hub_activation') return 'signup';
  if (params.mode === 'signup' || params.mode === 'signin') return params.mode;
  try {
    const mode = new URL(href).searchParams.get('mode');
    if (mode === 'signup' || mode === 'signin') return mode;
  } catch {}
  return 'signin';
}

export async function preserveAuthEntryAttribution(href, storage) {
  const attribution = extractMarketingAttributionFromUrl(href);
  await storeMarketingAttribution(attribution, { storage });
  return attribution;
}
