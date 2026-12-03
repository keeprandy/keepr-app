export const MARKETING_ATTRIBUTION_STORAGE_KEY = "keepr_marketing_attribution_v1";

const MARKETING_ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "fbclid",
  "li_fat_id",
  "first_utm_source",
  "first_utm_medium",
  "first_utm_campaign",
  "first_utm_content",
  "first_utm_term",
  "first_gclid",
  "first_fbclid",
  "first_li_fat_id",
  "first_landing_page",
  "first_referrer",
  "current_utm_source",
  "current_utm_medium",
  "current_utm_campaign",
  "current_utm_content",
  "current_utm_term",
  "current_gclid",
  "current_fbclid",
  "current_li_fat_id",
  "current_landing_page",
  "current_referrer",
];

function resolveStorage(storage) {
  if (storage) return storage;

  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function extractMarketingAttributionFromUrl(url) {
  if (!url || typeof url !== "string") return {};

  try {
    const parsed = new URL(url, "https://app.keeprhome.com");
    const attribution = {};

    MARKETING_ATTRIBUTION_KEYS.forEach((key) => {
      const value = parsed.searchParams.get(key);
      if (value) attribution[key] = value;
    });

    if (Object.keys(attribution).length === 0) return {};

    return {
      ...attribution,
      landing_url: parsed.href,
      landing_path: `${parsed.pathname}${parsed.search}${parsed.hash}`,
    };
  } catch {
    return {};
  }
}

export function hasMarketingAttribution(attribution = {}) {
  return MARKETING_ATTRIBUTION_KEYS.some((key) => !!attribution[key]);
}

export function getActivationUtmFromMarketingAttribution(attribution = {}) {
  const utm = {};

  ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach((key) => {
    const value = attribution[key] || attribution[`current_${key}`] || attribution[`first_${key}`];
    if (value) utm[key] = value;
  });

  ["gclid", "fbclid", "li_fat_id"].forEach((key) => {
    const value = attribution[key] || attribution[`current_${key}`] || attribution[`first_${key}`];
    if (value) utm[key] = value;
  });

  return utm;
}

export async function storeMarketingAttribution(attribution, { storage } = {}) {
  if (!hasMarketingAttribution(attribution)) return null;

  const resolvedStorage = resolveStorage(storage);
  if (!resolvedStorage?.setItem) return attribution;

  await resolvedStorage.setItem(
    MARKETING_ATTRIBUTION_STORAGE_KEY,
    JSON.stringify(attribution)
  );

  return attribution;
}

export async function getStoredMarketingAttribution({ storage } = {}) {
  const resolvedStorage = resolveStorage(storage);
  if (!resolvedStorage?.getItem) return {};

  try {
    const value = await resolvedStorage.getItem(MARKETING_ATTRIBUTION_STORAGE_KEY);
    return value ? JSON.parse(value) : {};
  } catch {
    return {};
  }
}
