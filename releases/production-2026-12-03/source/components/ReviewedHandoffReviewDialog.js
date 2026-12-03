import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { reviewedOwnerHandoffs } from '../lib/reviewedOwnerHandoff';
import AssetActionDialog from './AssetActionDialog';
import { colors } from '../styles/theme';
import { retainedDocumentTitle } from '../lib/retainedStoryPresentation.mjs';

export default function ReviewedHandoffReviewDialog({ request, onClose, onAccepted, onChanged }) {
  const { user } = useAuth();
  const actor = user?.id;
  const [state, setState] = useState(null), [busy, setBusy] = useState(false), [error, setError] = useState('');
  const [showRecords, setShowRecords] = useState(false);
  const latest = useRef(actor); latest.current = actor;
  const inFlight = useRef(false);
  useEffect(() => {
    let active = true; setState(null); setError('');
    if (request?.to_user_id !== actor) return () => { active = false; };
    reviewedOwnerHandoffs.read(request.id).then(data => {
      if (active) setState({ actor, id: request.id, data });
    }).catch(e => { if (active) setError(e.message); });
    return () => { active = false; };
  }, [actor, request?.id, request?.to_user_id]);
  if (!request || request.to_user_id !== actor) return null;
  const data = state?.actor === actor && state?.id === request.id ? state.data : null;
  async function respond(response) {
    if (!data || inFlight.current) return;
    inFlight.current = true; setBusy(true); setError('');
    try {
      await reviewedOwnerHandoffs.respond(request.id, response);
      if (latest.current !== actor) return;
      if (response === 'accept') await onAccepted?.(); else await onChanged?.();
      onClose();
    } catch (e) { if (latest.current === actor) setError(e.message || 'The handoff could not be completed.'); }
    finally { inFlight.current = false; setBusy(false); }
  }
  return <AssetActionDialog title="Review incoming handoff" busy={busy} onClose={onClose}>
    <Text style={{ fontSize: 18, fontWeight: '700', color: colors.brandNavy }}>{data?.identity?.name || request.payload?.asset_name || 'Asset'}</Text>
    {!!error && <Text accessibilityRole="alert">{error}</Text>}
    {!state && !error && <ActivityIndicator />}
    {!!state && !data && <Text>This handoff is no longer available. Close and refresh Handoffs.</Text>}
    {data && <View style={{ gap: 12 }}>
      <Text>Keepr Code {data.identity?.kac_id}. The asset keeps this identity when you accept.</Text>
      {!!(request.from_name || request.payload?.sender_name) && <Text>From {request.from_name || request.payload.sender_name}</Text>}
      <View style={{ padding: 14, gap: 6, backgroundColor: '#f1f5f9', borderRadius: 10 }}>
        <Text style={{ fontWeight: '700', color: colors.brandNavy }}>What comes with it</Text>
        <Text>Asset identity and systems</Text>
        <Text>{data.documents?.length || 0} documents & photos · {(data.service_history?.length || 0) + (data.timeline_history?.length || 0)} history records</Text>
        <TouchableOpacity accessibilityRole="button" accessibilityState={{ expanded: showRecords }} onPress={() => setShowRecords(!showRecords)} style={{ minHeight: 44, justifyContent: 'center' }}><Text style={{ color: colors.brandBlue, fontWeight: '600' }}>{showRecords ? 'Hide included records' : 'Review included records'}</Text></TouchableOpacity>
        {showRecords && [...(data.documents || []), ...(data.service_history || []), ...(data.timeline_history || [])].map((row, index) => <Text key={`${row.id}:${index}`} style={{ lineHeight: 21, paddingVertical: 4 }}>• {retainedDocumentTitle(row)}</Text>)}
      </View>
      <Text>Private notes, messages and financial information stay with the former owner. Your future activity stays private.</Text>
      <Text>Accepting adds this asset to your Keepr. Existing company access stays within its current limits. Legal title is unaffected.</Text>
      <TouchableOpacity accessibilityRole="button" disabled={busy} onPress={() => respond('accept')} style={{ padding: 14, backgroundColor: colors.brandBlue, borderRadius: 10 }}><Text style={{ color: '#fff', fontWeight: '700' }}>{busy ? 'Saving…' : 'Accept handoff'}</Text></TouchableOpacity>
      <TouchableOpacity accessibilityRole="button" disabled={busy} onPress={() => respond('decline')} style={{ padding: 14 }}><Text>Decline handoff</Text></TouchableOpacity>
    </View>}
  </AssetActionDialog>;
}
