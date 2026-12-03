import { createHash } from 'node:crypto';
const attributionKeys = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','first_utm_source','first_utm_medium','first_utm_campaign','first_utm_content','first_utm_term','current_utm_source','current_utm_medium','current_utm_campaign','current_utm_content','current_utm_term'];
export function verifiedSignupEvent(user, attribution = {}, environment = 'production') {
  if (!user?.id || !user?.created_at || !user?.email_confirmed_at) return null;
  const created = Date.parse(user.created_at);
  if (!Number.isFinite(created)) return null;
  // A stable UUID and timestamp make retries the same event, not a second signup.
  const hash = createHash('sha256').update('keepr:user_signed_up:v1:' + user.id).digest('hex');
  const hex = created.toString(16).padStart(12,'0') + '7' + hash.slice(0,3) + '8' + hash.slice(3,18);
  const uuid = `${hex.slice(0,8)}-${hex.slice(8,12)}-${hex.slice(12,16)}-${hex.slice(16,20)}-${hex.slice(20,32)}`;
  const campaign = {};
  for (const key of attributionKeys) if (typeof attribution[key] === 'string' && attribution[key].length <= 500) campaign[key] = attribution[key];
  return { uuid, event: 'user_signed_up', distinct_id: user.id, timestamp: user.email_confirmed_at,
    options: { process_person_profile: true },
    properties: { ...campaign, app: 'keepr', surface: 'app', environment, is_test_event: environment !== 'production',
      signup_method: user.app_metadata?.provider || 'email', registration_status: 'confirmed',
      account_created_at: user.created_at, $set: { email: user.email || null, ...campaign } } };
}
