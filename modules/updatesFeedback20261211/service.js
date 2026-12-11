import { supabase } from '../../lib/supabaseClient';

async function rpc(name, args) {
  const { data, error } = await supabase.rpc(`keepr_product_${name}`, args);
  if (error) throw error;
  return data;
}
export const productUpdatesService = {
  feed: (before = null) => rpc('feed', { p_before: before }),
  post: id => rpc('post', { p_id: id }),
  submit: ({ requestId, kind, title, message }) => rpc('submit_feedback', { p_request_id: requestId, p_kind: kind, p_title: title, p_message: message }),
  markRead: id => rpc('mark_read', { p_post_id: id }),
  setEmail: enabled => rpc('set_email', { p_enabled: enabled }),
  feedback: (before = null) => rpc('admin_feedback', { p_before: before }),
  setStatus: (id, status, previous) => rpc('admin_status', { p_id: id, p_status: status, p_previous_status: previous }),
  retryAlert: id => rpc('admin_retry_alert', { p_id: id }),
  posts: () => rpc('admin_posts'),
  save: ({ title, body, id = null, version = null }) => rpc('admin_save', { p_title: title, p_body: body, p_id: id, p_version: version }),
  publish: (id, version) => rpc('admin_publish', { p_id: id, p_version: version }),
  notify: (id, queue = false) => rpc('admin_notify', { p_id: id, p_queue: queue }),
};
