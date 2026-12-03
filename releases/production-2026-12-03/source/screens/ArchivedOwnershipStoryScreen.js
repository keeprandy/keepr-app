import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import AssetHero from '../components/AssetHero';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabaseClient';
import { createContinuityLibraryClient } from '../lib/continuityLibrary.mjs';
import { retainedDocumentTitle, retainedHeroAttachment } from '../lib/retainedStoryPresentation.mjs';
import { colors } from '../styles/theme';

const client = createContinuityLibraryClient(supabase);
function Button({ children, onPress, disabled }) {
  return <TouchableOpacity accessibilityRole="button" disabled={disabled} onPress={onPress} style={s.button}><Text style={s.link}>{children}</Text></TouchableOpacity>;
}

// This route reads only the authenticated former owner's frozen chapter.
// It never mounts the live Story screen or its current-owner hooks.
export default function ArchivedOwnershipStoryScreen({ route, navigation }) {
  const { user } = useAuth();
  const actor = user?.id, chapterId = route?.params?.retainedChapterId;
  const [state, setState] = useState(null), [error, setError] = useState(''), [hero, setHero] = useState(null);
  const [busy, setBusy] = useState(false), [expanded, setExpanded] = useState(null);
  const latest = useRef(actor); latest.current = actor;
  const scroll = useRef(null), offsets = useRef({}), bodyOffset = useRef(0);
  useEffect(() => {
    let active = true; setState(null); setHero(null); setError('');
    if (actor && chapterId) client.read(chapterId).then(async chapter => {
      if (!active) return;
      if (!chapter) throw new Error('This ownership chapter is unavailable.');
      setState({ actor, chapterId, chapter });
      const image = retainedHeroAttachment(chapter.snapshot || {});
      if (image) {
        const result = await supabase.storage.from(image.bucket).createSignedUrl(image.storage_path, 1800);
        if (active && !result.error) setHero({ actor, uri: result.data.signedUrl });
      }
    }).catch(e => { if (active) setError(e.message); });
    return () => { active = false; };
  }, [actor, chapterId]);
  const chapter = actor && state?.actor === actor && state?.chapterId === chapterId ? state.chapter : null;
  const back = () => {
    if (navigation.canGoBack?.()) { navigation.goBack(); return; }
    if (typeof window !== 'undefined' && window.location?.assign) { window.location.assign('/dashboard?portfolioView=archived'); return; }
    navigation.navigate('Dashboard', { portfolioView: 'archived' });
  };
  const jump = section => scroll.current?.scrollTo({ y: bodyOffset.current + (offsets.current[section] || 0), animated: true });
  async function openDocument(row) {
    setBusy(true); setError('');
    try {
      let url;
      if (row.bucket && row.storage_path) {
        const result = await supabase.storage.from(row.bucket).createSignedUrl(row.storage_path, 60);
        if (result.error) throw result.error;
        url = result.data?.signedUrl;
      } else url = row.external_url || row.url || row.source_url;
      if (!/^https?:\/\//i.test(url || '')) throw new Error('This item has no file or supported link to open.');
      if (latest.current === actor) await Linking.openURL(url);
    } catch (e) { if (latest.current === actor) setError(e.message || 'This file could not open.'); }
    finally { setBusy(false); }
  }
  async function remove() {
    const message = 'Remove this archived Story from My Keepr? The current owner and their records are unaffected.';
    const perform = async () => {
      setBusy(true);
      try { await client.setVisible(chapter.asset_id, false); if (latest.current === actor) back(); }
      catch (e) { if (latest.current === actor) setError(e.message); }
      finally { setBusy(false); }
    };
    if (typeof window !== 'undefined' && window.confirm) { if (window.confirm(message)) await perform(); }
    else Alert.alert('Remove from My Keepr?', message, [{ text: 'Keep Story', style: 'cancel' }, { text: 'Remove listing', onPress: perform }]);
  }
  if (!chapter) return <View style={s.loading}><Button onPress={back}>Back to Archived</Button>{error ? <Text accessibilityRole="alert">{error}</Text> : <ActivityIndicator />}</View>;
  const snapshot = chapter.snapshot || {}, asset = snapshot.original_asset || {}, identity = snapshot.identity || {};
  const systems = snapshot.systems || [], documents = snapshot.attachments || [];
  const records = [...(snapshot.service_records || []), ...(snapshot.timeline_records || [])];
  const photos = documents.filter(row => /^image\//.test(row.mime_type || '') || /\.(jpe?g|png|webp)$/i.test(row.storage_path || ''));
  const meta = { year: asset.year, make: asset.make || asset.brand, model: asset.model, lengthFeet: asset.length_feet, engineType: asset.engine_type };
  const section = key => ({ onLayout: event => { offsets.current[key] = event.nativeEvent.layout.y; } });
  return <View style={s.screen}>
    <ScrollView ref={scroll} contentContainerStyle={s.content}>
      <View style={s.top}><Button onPress={back}>‹ Back to Archived</Button><Text style={s.brand}>Keepr.</Text></View>
      <View style={s.banner}>
        <Text accessibilityRole="header" style={s.bannerTitle}>Archived · Ownership transferred</Text>
        <Text style={s.text}>Transferred {new Date(chapter.closed_at).toLocaleDateString()}. You no longer own this asset.</Text>
        <Text style={s.text}>Your read-only Story through the handoff. The next owner’s activity stays private.</Text>
      </View>
      <AssetHero assetType={asset.type || 'boat'} meta={meta} name={identity.name || asset.name} kac={identity.kac_id} image={hero?.actor === actor ? { uri: hero.uri } : null} onGallery={() => jump('photos')} />
      <View style={s.tabs}>{[['systems', `${systems.length} Systems`], ['story', `${records.length} Story records`], ['documents', `${documents.length} Documents & photos`]].map(([key, label]) => <Button key={key} onPress={() => jump(key)}>{label}</Button>)}</View>
      {!!error && <Text accessibilityRole="alert" style={s.error}>{error}</Text>}
      <View style={s.body} onLayout={event => { bodyOffset.current = event.nativeEvent.layout.y; }}>
        {!!snapshot.asset_notes && <View style={s.section}><Text style={s.eyebrow}>YOUR OWNERSHIP CHAPTER</Text><Text selectable style={s.text}>{snapshot.asset_notes}</Text></View>}
        <View {...section('systems')} style={s.section}><Text style={s.eyebrow}>01 / SYSTEMS</Text><Text accessibilityRole="header" style={s.heading}>What was on board</Text>
          <View style={s.grid}>{systems.map(row => <TouchableOpacity key={row.id} accessibilityRole="button" accessibilityLabel={`Review retained system ${row.name}`} onPress={() => setExpanded(expanded === row.id ? null : row.id)} style={s.system}><Text style={s.title}>{row.name}</Text>{expanded === row.id && <Text selectable style={s.text}>{[row.manufacturer || row.make, row.model, row.serial_number, row.notes].filter(Boolean).join('\n') || 'No additional system details were recorded.'}</Text>}</TouchableOpacity>)}</View>
        </View>
        <View {...section('story')} style={s.section}><Text style={s.eyebrow}>02 / CONTINUITY</Text><Text accessibilityRole="header" style={s.heading}>Your ownership history</Text>
          {records.map((row, i) => <View key={`${row.id}:${i}`} style={s.card}><Text style={s.title}>{row.title || 'Ownership record'}</Text><Text style={s.caption}>{row.performed_at || row.occurred_on || ''}</Text>{!!row.notes && <Text selectable style={s.text}>{row.notes}</Text>}</View>)}
        </View>
        <View {...section('documents')} style={s.section}><Text style={s.eyebrow}>03 / KNOWLEDGE</Text><Text accessibilityRole="header" style={s.heading}>Documents & evidence</Text>
          {documents.filter(row => !photos.includes(row)).map(row => <View key={row.id} style={s.document}><Button disabled={busy} onPress={() => openDocument(row)}>{retainedDocumentTitle(row)}</Button></View>)}
        </View>
        <View {...section('photos')} style={s.section}><Text style={s.eyebrow}>04 / IN PICTURES</Text><Text accessibilityRole="header" style={s.heading}>Photos from your chapter</Text>
          {photos.map(row => <View key={row.id} style={s.document}><Button disabled={busy} onPress={() => openDocument(row)}>{retainedDocumentTitle(row)}</Button></View>)}
        </View>
        <View style={s.footer}><Text selectable style={s.caption}>{identity.kac_id}</Text><Text style={s.text}>This archived Story preserves your ownership period.</Text><Button disabled={busy} onPress={remove}>Remove from My Keepr</Button></View>
      </View>
    </ScrollView>
  </View>;
}
const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' }, content: { paddingBottom: 40 }, loading: { padding: 24, gap: 16 },
  top: { paddingHorizontal: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, brand: { fontSize: 21, fontWeight: '800', color: colors.brandNavy },
  banner: { margin: 20, padding: 18, gap: 6, backgroundColor: '#eef3f8', borderRadius: 12 }, bannerTitle: { fontSize: 19, fontWeight: '700', color: colors.brandNavy },
  body: { width: '100%', maxWidth: 1120, alignSelf: 'center', padding: 24, gap: 28 }, section: { gap: 12 },
  tabs: { flexDirection: 'row', flexWrap: 'wrap', gap: 20, paddingHorizontal: 24, borderBottomWidth: 1, borderColor: '#e2e8f0' },
  heading: { fontSize: 25, fontWeight: '700', color: colors.brandNavy }, eyebrow: { fontSize: 12, fontWeight: '700', color: colors.textSecondary, letterSpacing: 1 },
  text: { color: colors.textSecondary, fontSize: 15, lineHeight: 23 }, title: { color: colors.brandNavy, fontSize: 16, fontWeight: '700' }, caption: { color: colors.textSecondary, fontSize: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 }, system: { flexGrow: 1, flexBasis: 280, padding: 16, borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 10, gap: 8 },
  card: { padding: 18, borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 10, gap: 8 }, document: { borderBottomWidth: 1, borderColor: '#e2e8f0' },
  button: { minHeight: 44, paddingVertical: 10, justifyContent: 'center' }, link: { color: colors.brandBlue, fontSize: 15, fontWeight: '600', flexShrink: 1 },
  error: { color: '#9f1239', padding: 16 }, footer: { gap: 12, paddingTop: 12, borderTopWidth: 1, borderColor: '#e2e8f0' },
});
