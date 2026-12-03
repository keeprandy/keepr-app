import { useCallback, useEffect, useRef, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../context/AuthContext';

// Existing Inbox transfers only. Prepared first-owner invitations keep their existing reader/card.
export default function useAssetHandoffs() {
  const { user, initializing } = useAuth();
  const actorId = user?.id || null;
  const sequence = useRef(0);
  const [state, setState] = useState({ actorId: null, requests: [], error: null, loading: false });
  const load = useCallback(async () => {
    const request = ++sequence.current;
    if (initializing || !actorId) {
      setState({ actorId, requests: [], error: null, loading: !!initializing });
      return;
    }
    setState({ actorId, requests: [], error: null, loading: true });
    try {
      const { data, error } = await supabase.from('inbox_items')
        .select('id,from_user_id,to_user_id,to_email,payload,created_at,status')
        .eq('type', 'asset_transfer').eq('status', 'pending')
        .or(`from_user_id.eq.${actorId},to_user_id.eq.${actorId}`)
        .order('created_at', { ascending: false });
      if (error) throw error;
      if (request === sequence.current) setState({ actorId, requests: data || [], error: null, loading: false });
    } catch (error) {
      if (request === sequence.current) setState({ actorId, requests: [], error: error.message || 'Handoffs could not load.', loading: false });
    }
  }, [actorId, initializing]);
  useEffect(() => { load(); return () => { sequence.current += 1; }; }, [load]);
  // Never render the previous account's requests during an account switch.
  const visible = state.actorId === actorId ? state : { requests: [], error: null, loading: true };
  return { requests: visible.requests, error: visible.error, loading: visible.loading, refetch: load };
}
