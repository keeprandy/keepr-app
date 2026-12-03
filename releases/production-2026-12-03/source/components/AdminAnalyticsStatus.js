import React from 'react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../context/AuthContext';
import { identifyUser, track } from '../lib/analytics';

export default function AdminAnalyticsStatus() {
  const { user } = useAuth();
  const [status, setStatus] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  async function check() {
    setBusy(true);
    try {
      const { data } = await supabase.auth.getSession();
      if (!data?.session?.access_token) throw Error('Sign in again to check analytics.');
      const response = await fetch('/api/analytics/signup', { headers: { Authorization: `Bearer ${data.session.access_token}` } });
      const result = await response.json();
      if (!response.ok) throw Error(result.error === 'signup_analytics_not_configured' ? 'Server analytics configuration is missing.' : 'Analytics connection could not be verified.');
      await identifyUser(user.id, { email: user.email || null });
      track('analytics_connection_checked', { is_test_event: true, verification_only: true });
      setStatus(`Identity: ${result.email || result.user_id}. Server configured. Verification event queued; receipt must be checked in PostHog.`);
    } catch (error) { setStatus(error.message || 'Analytics check failed.'); }
    finally { setBusy(false); }
  }
  return <details className="ka-owner-card" style={{padding:12,marginBottom:12}}>
    <summary>Analytics connection</summary>
    <p>Check the signed-in account and registration tracking connection. This does not create an account or a signup event.</p>
    <button type="button" className="ka-owner-button" onClick={check} disabled={busy}>{busy ? 'Checking…' : 'Check PostHog connection'}</button>
    <p role="status">{status}</p>
  </details>;
}
