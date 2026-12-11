import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Modal, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';

const TYPES = [['feature','Feature request'],['bug','Bug report'],['general','General feedback']];
const STATUSES = ['new','reviewing','planned','resolved'];
const typeLabel = kind => TYPES.find(([key]) => key === kind)?.[1] || 'Feedback';
const dateLabel = value => new Date(value).toLocaleDateString(undefined,{month:'long',day:'numeric',year:'numeric'});
const newRequestId = () => globalThis.crypto?.randomUUID?.() || 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c => { const n=Math.floor(Math.random()*16); return (c==='x'?n:(n&3)|8).toString(16); });
function problem(error) {
  if (error?.code === 'PGRST202' || error?.code === '42883') return 'This feature is not available yet. Please try again later.';
  if (error?.code === '42501') return 'You do not have access to this view. Check that you are signed in with the right account.';
  if (['40001','23505','22023','54000','P0001'].includes(error?.code)) return error.message;
  return 'We could not save or load that change. Please try again. Your message stays here.';
}

export function Action({children,onPress,disabled=false,secondary=false,busy=false}) {
  return <Pressable accessibilityRole="button" accessibilityState={{disabled:disabled||busy,busy}} onPress={onPress} disabled={disabled||busy}
    style={({pressed})=>[s.button,secondary&&s.secondary,(disabled||busy)&&s.disabled,pressed&&{opacity:0.75}]}>
    {busy ? <ActivityIndicator color={secondary?'#131a44':'white'}/> : <Text style={[s.buttonText,secondary&&s.secondaryText]}>{children}</Text>}
  </Pressable>;
}
function Notice({children,error=false}) { return children ? <Text accessibilityRole={error?'alert':'text'} accessibilityLiveRegion="polite" style={[s.notice,error&&s.error]}>{children}</Text> : null; }
function Input({label,value,onChangeText,multiline=false,maxLength,editable=true}) {
  return <View style={s.field}><Text style={s.label}>{label}</Text><TextInput accessibilityLabel={label} value={value} onChangeText={onChangeText}
    multiline={multiline} maxLength={maxLength} editable={editable} style={[s.input,multiline&&s.textarea]} placeholderTextColor="#6b7280"/>
    {maxLength ? <Text style={s.counter}>{value.length} / {maxLength}</Text> : null}</View>;
}
export function UpdatePost({post,preview=false,highlight=false}) {
  return <View style={[s.card,highlight&&s.highlight]}>
    <Text style={s.eyebrow}>{preview ? 'Preview · unpublished' : dateLabel(post.published_at)}</Text>
    <Text accessibilityRole="header" style={s.postTitle}>{post.title}</Text>
    <Text selectable style={s.body}>{post.body}</Text>
  </View>;
}
function Sheet({visible,title,onClose,children}) {
  return <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
    <View style={s.backdrop}><View accessibilityViewIsModal style={s.sheet}>
      <View style={s.row}><Text accessibilityRole="header" style={[s.postTitle,{flex:1}]}>{title}</Text>
        <Pressable accessibilityRole="button" accessibilityLabel="Close" onPress={onClose} style={s.icon}><Text style={{fontSize:26,color:'#131a44'}}>×</Text></Pressable></View>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={s.sheetContent}>{children}</ScrollView>
    </View></View>
  </Modal>;
}

function FeedbackForm({visible,onClose,service}) {
  const [kind,setKind]=useState('feature'),[title,setTitle]=useState(''),[message,setMessage]=useState('');
  const [busy,setBusy]=useState(false),[error,setError]=useState(''),[sent,setSent]=useState(false);
  const attempt=useRef(null),inFlight=useRef(false);
  const close=()=>{if(!inFlight.current){onClose();setSent(false);setError('');}};
  const send=async()=>{
    if(inFlight.current)return;
    const payload={kind,title:title.trim(),message:message.trim()};
    if(!payload.title||!payload.message){setError('Enter a title and message.');return;}
    const fingerprint=JSON.stringify(payload);
    if(attempt.current?.fingerprint!==fingerprint)attempt.current={fingerprint,requestId:newRequestId()};
    inFlight.current=true;setBusy(true);setError('');
    try{await service.submit({...payload,requestId:attempt.current.requestId});setSent(true);setTitle('');setMessage('');attempt.current=null;}
    catch(e){setError(problem(e));}finally{inFlight.current=false;setBusy(false);}
  };
  return <Sheet visible={visible} title="Send feedback" onClose={close}>
    {sent ? <><Notice>Thank you. Your feedback has been sent to Keepr.</Notice><Action onPress={close}>Done</Action></> : <>
      <Text style={s.muted}>Share a feature request, bug report, or feedback. Only you and Keepr's internal admins can read your submission.</Text>
      <Text style={s.label}>Type</Text><View style={s.wrap}>{TYPES.map(([key,label])=><Pressable key={key} accessibilityRole="radio" accessibilityState={{checked:kind===key,disabled:busy}}
        disabled={busy} onPress={()=>setKind(key)} style={[s.pill,kind===key&&s.selected]}><Text style={kind===key?s.selectedText:s.pillText}>{label}</Text></Pressable>)}</View>
      <Input label="Title" value={title} onChangeText={setTitle} maxLength={160} editable={!busy}/>
      <Input label="Message" value={message} onChangeText={setMessage} maxLength={6000} multiline editable={!busy}/>
      <Text style={s.muted}>Leave out passwords and private asset details.</Text><Notice error>{error}</Notice>
      <View style={s.wrap}><Action secondary disabled={busy} onPress={close}>Cancel</Action><Action busy={busy} disabled={!title.trim()||!message.trim()} onPress={send}>Send feedback</Action></View>
    </>}
  </Sheet>;
}

export function UpdatesView({service,postId,onRead=()=>{},onBack}) {
  const [data,setData]=useState(null),[error,setError]=useState(''),[loading,setLoading]=useState(true),[feedback,setFeedback]=useState(false),[saving,setSaving]=useState(false),[more,setMore]=useState(true);
  const busy=useRef(false);
  const load=async(older=false)=>{
    if(busy.current)return;busy.current=true;setLoading(true);setError('');
    try{
      const page=await service.feed(older?data?.posts?.at(-1)?.published_at:null);
      if(!older&&postId&&!page.posts.some(post=>post.id===postId))page.linked_post=await service.post(postId);
      setData(previous=>({...page,posts:older?[...(previous?.posts||[]),...page.posts]:page.posts}));setMore(page.posts.length===30);
      if(!older&&page.posts[0]){await service.markRead(page.posts[0].id);onRead();}
    }catch(e){setError(problem(e));}finally{busy.current=false;setLoading(false);}
  };
  useEffect(()=>{load();},[service]);
  const setEmail=async enabled=>{
    if(saving)return;setSaving(true);setError('');
    try{await service.setEmail(enabled);setData(current=>({...current,email_enabled:enabled}));}catch(e){setError(problem(e));}finally{setSaving(false);}
  };
  return <ScrollView style={s.screen} contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
    {onBack?<Pressable accessibilityRole="button" onPress={onBack} style={s.back}><Text style={s.link}>Back to Keepr</Text></Pressable>:null}
    <View style={s.header}><View style={s.grow}><Text style={s.eyebrow}>KEEPR</Text><Text accessibilityRole="header" style={s.title}>What's new & feedback</Text><Text style={s.muted}>Small improvements. Better ownership.</Text></View><Action onPress={()=>setFeedback(true)}>Send feedback</Action></View>
    <View style={s.preference}><View style={s.grow}><Text style={s.label}>Email me meaningful product updates</Text><Text style={s.muted}>At most once a week. Your ownership and service notifications have their own settings.</Text></View>
      <Switch accessibilityLabel="Email me meaningful product updates" value={data?.email_enabled===true} onValueChange={setEmail} disabled={!data||saving} trackColor={{false:'#d1d5db',true:'#166b58'}}/>
    </View>
    <Notice error>{error}</Notice>{error?<Action secondary onPress={()=>load()}>Try again</Action>:null}
    {loading&&!data?<ActivityIndicator accessibilityLabel="Loading updates"/>:null}
    {data?.posts?.length===0?<View style={s.card}><Text style={s.postTitle}>You're in the right place.</Text><Text style={s.muted}>We'll share new features and improvements here. Have an idea? Send us feedback.</Text></View>:null}
    {data?.linked_post?<UpdatePost post={data.linked_post} highlight/>:null}
    {data?.posts?.map(post=><UpdatePost key={post.id} post={post} highlight={post.id===postId}/>)}
    {more&&data?.posts?.length>0?<Action secondary busy={loading} onPress={()=>load(true)}>Older updates</Action>:null}
    <FeedbackForm visible={feedback} onClose={()=>setFeedback(false)} service={service}/>
  </ScrollView>;
}

export function AdminUpdatesView({service}) {
  const [tab,setTab]=useState('feedback'),[entries,setEntries]=useState([]),[posts,setPosts]=useState([]),[filter,setFilter]=useState('all');
  const [error,setError]=useState(''),[notice,setNotice]=useState(''),[busy,setBusy]=useState(false),[loaded,setLoaded]=useState(false),[more,setMore]=useState(false);
  const [draft,setDraft]=useState({title:'',body:''}),[preview,setPreview]=useState(false),[notifyAfter,setNotifyAfter]=useState(false),[audience,setAudience]=useState(null);
  const guard=useRef(false);
  const run=async fn=>{if(guard.current)return;guard.current=true;setBusy(true);setError('');setNotice('');try{await fn();}catch(e){setError(problem(e));}finally{guard.current=false;setBusy(false);}};
  const reload=async()=>{
    const [feedback,updates]=await Promise.all([service.feedback(),service.posts()]);setEntries(feedback);setPosts(updates);setMore(feedback.length===50);setLoaded(true);
  };
  useEffect(()=>{run(reload);},[service]);
  const resetDraft=()=>{setDraft({title:'',body:''});setNotifyAfter(false);setPreview(false);};
  const save=()=>run(async()=>{const saved=await service.save(draft);setDraft(saved);await reload();setNotice('Draft saved. It is visible only to Keepr Admin.');});
  const showAudience=post=>run(async()=>{const info=await service.notify(post.id,false);setAudience({...info,id:post.id});});
  const publish=()=>run(async()=>{
    const post=await service.publish(draft.id,draft.version);setPreview(false);await reload();setNotice('Published in What’s new. No email has been sent.');
    if(notifyAfter){const info=await service.notify(post.id,false);setAudience({...info,id:post.id});}
    resetDraft();
  });
  return <View style={s.admin}>
    <View style={s.wrap}><Action secondary={tab!=='feedback'} onPress={()=>setTab('feedback')}>Feedback</Action><Action secondary={tab!=='updates'} onPress={()=>setTab('updates')}>Weekly updates</Action><Action secondary busy={busy} onPress={()=>run(reload)}>Refresh</Action></View>
    <Notice error>{error}</Notice><Notice>{notice}</Notice>
    {tab==='feedback'?<>
      <Text accessibilityRole="header" style={s.postTitle}>Feedback inbox</Text><Text style={s.muted}>Private submissions from Keepr users. Email delivery status reflects the admin alert.</Text>
      <View style={s.wrap}>{['all',...STATUSES].map(status=><Pressable key={status} accessibilityRole="button" accessibilityState={{selected:filter===status}} onPress={()=>setFilter(status)} style={[s.pill,filter===status&&s.selected]}><Text style={filter===status?s.selectedText:s.pillText}>{status==='all'?'All':status[0].toUpperCase()+status.slice(1)}</Text></Pressable>)}</View>
      {loaded&&entries.length===0?<Text style={s.muted}>No feedback yet.</Text>:null}
      {entries.filter(entry=>filter==='all'||entry.status===filter).map(entry=><View style={s.card} key={entry.id}>
        <Text style={s.eyebrow}>{typeLabel(entry.kind)} · {dateLabel(entry.created_at)}</Text><Text selectable style={s.postTitle}>{entry.title}</Text><Text selectable style={s.body}>{entry.message}</Text>
        <Text selectable style={s.muted}>{entry.submitter_email} · Admin email: {entry.email_state||'not queued'}</Text>
        {entry.email_state==='failed'?<Action secondary disabled={busy} onPress={()=>run(async()=>{await service.retryAlert(entry.id);await reload();setNotice('Admin email alert queued for another attempt.');})}>Retry email alert</Action>:null}
        <View style={s.wrap}>{STATUSES.map(status=><Pressable key={status} disabled={busy} accessibilityRole="button" accessibilityState={{selected:entry.status===status,disabled:busy}} style={[s.pill,entry.status===status&&s.selected]}
          onPress={()=>run(async()=>{await service.setStatus(entry.id,status,entry.status);await reload();})}><Text style={entry.status===status?s.selectedText:s.pillText}>{status[0].toUpperCase()+status.slice(1)}</Text></Pressable>)}</View>
      </View>)}
      {more?<Action secondary busy={busy} onPress={()=>run(async()=>{const older=await service.feedback(entries.at(-1).created_at);setEntries(current=>[...current,...older]);setMore(older.length===50);})}>Older feedback</Action>:null}
    </>:<>
      <View style={s.card}><View style={s.row}><Text accessibilityRole="header" style={[s.postTitle,s.grow]}>{draft.id?'Edit draft':'Write this week’s update'}</Text>{draft.id?<Action secondary disabled={busy} onPress={resetDraft}>New draft</Action>:null}</View>
        <Text style={s.muted}>Share what shipped and why it helps. Keep customer names and feedback private.</Text>
        <Input label="Update title" value={draft.title} onChangeText={title=>setDraft(current=>({...current,title}))} maxLength={160} editable={!busy}/>
        <Input label="Update text" value={draft.body} onChangeText={body=>setDraft(current=>({...current,body}))} maxLength={12000} multiline editable={!busy}/>
        <View style={s.preference}><View style={s.grow}><Text style={s.label}>Notify users after publishing</Text><Text style={s.muted}>Off by default. You'll preview the email and eligible audience before queuing it.</Text></View><Switch accessibilityLabel="Notify users after publishing" value={notifyAfter} onValueChange={setNotifyAfter} disabled={busy}/></View>
        <View style={s.wrap}><Action busy={busy} disabled={!draft.title.trim()||!draft.body.trim()} onPress={save}>Save draft</Action><Action secondary disabled={busy||!draft.id||posts.find(p=>p.id===draft.id)?.title!==draft.title||posts.find(p=>p.id===draft.id)?.body!==draft.body} onPress={()=>setPreview(true)}>Preview & publish</Action></View>
      </View>
      {posts.map(post=><View style={s.card} key={post.id}><Text style={s.eyebrow}>{post.published_at?`Published · ${dateLabel(post.published_at)}`:'Draft · admin only'}</Text><Text style={s.postTitle}>{post.title}</Text>
        <Action secondary disabled={busy} onPress={()=>{if(post.published_at)showAudience(post);else{setDraft(post);setNotifyAfter(false);}}}>{post.published_at?'Notify users':'Edit draft'}</Action></View>)}
    </>}
    <Sheet visible={preview} title="Preview weekly update" onClose={()=>{if(!busy)setPreview(false);}}><UpdatePost post={draft} preview/><Text style={s.muted}>Publishing makes this update visible in Keepr. Published text is fixed so the email and post stay consistent.</Text><Action busy={busy} onPress={publish}>Publish update</Action></Sheet>
    <Sheet visible={!!audience} title="Notify users" onClose={()=>{if(!busy)setAudience(null);}}>
      <Text style={s.label}>{audience?.eligible||0} eligible subscribers</Text><Text style={s.muted}>Only opted-in users with a verified email who have not received a product update attempt in the last seven days. Preferences are checked again before sending.</Text>
      <View style={s.card}><Text style={s.eyebrow}>Email preview</Text><Text style={s.postTitle}>What's new in Keepr: {audience?.title}</Text><Text style={s.body}>{audience?.body}</Text><Text style={s.link}>See what's new →</Text><Text style={s.muted}>An unsubscribe link is included.</Text></View>
      <Text style={s.muted}>Queuing is separate from delivery. Email stays off until the release's email setup is enabled and verified.</Text>
      <Action busy={busy} disabled={!audience?.eligible} onPress={()=>run(async()=>{const result=await service.notify(audience.id,true);setAudience(null);setNotice(`${result.queued} email${result.queued===1?'':'s'} queued. Delivery is handled separately.`);})}>Queue update email</Action>
    </Sheet>
  </View>;
}

const s=StyleSheet.create({
  screen:{flex:1,backgroundColor:'#f5f6f8'},content:{width:'100%',maxWidth:940,alignSelf:'center',padding:20,paddingBottom:70,gap:16},
  admin:{gap:16},header:{flexDirection:'row',alignItems:'center',flexWrap:'wrap',gap:18,marginVertical:12},grow:{flex:1,minWidth:180},
  title:{fontSize:30,fontWeight:'800',color:'#131a44',marginVertical:6},postTitle:{fontSize:21,fontWeight:'700',color:'#131a44',marginBottom:8},
  eyebrow:{fontSize:12,fontWeight:'700',color:'#166b58',letterSpacing:0.5,marginBottom:8},muted:{fontSize:14,color:'#586273',lineHeight:21},
  body:{fontSize:16,color:'#263449',lineHeight:26,marginBottom:12},card:{backgroundColor:'white',borderColor:'#e1e5eb',borderWidth:1,borderRadius:16,padding:22,gap:8},
  highlight:{borderColor:'#166b58',borderWidth:2},preference:{backgroundColor:'white',borderRadius:14,padding:18,flexDirection:'row',alignItems:'center',gap:14,borderWidth:1,borderColor:'#e1e5eb'},
  row:{flexDirection:'row',alignItems:'center',gap:10,flexWrap:'wrap'},wrap:{flexDirection:'row',flexWrap:'wrap',gap:10,marginVertical:8},
  button:{backgroundColor:'#166b58',paddingVertical:13,paddingHorizontal:18,borderRadius:10,minHeight:46,alignItems:'center',justifyContent:'center'},
  buttonText:{color:'white',fontSize:15,fontWeight:'700'},secondary:{backgroundColor:'#eef1f5'},secondaryText:{color:'#131a44'},disabled:{opacity:0.5},
  pill:{paddingHorizontal:13,paddingVertical:12,minHeight:44,borderWidth:1,borderColor:'#dce1e8',borderRadius:24,justifyContent:'center'},selected:{backgroundColor:'#131a44',borderColor:'#131a44'},selectedText:{color:'white',fontSize:13,fontWeight:'600'},pillText:{color:'#374151',fontSize:13},
  field:{marginVertical:8},label:{fontSize:15,fontWeight:'700',color:'#131a44',marginBottom:7},input:{backgroundColor:'#fafbfc',borderColor:'#cfd6df',borderWidth:1,borderRadius:10,padding:13,fontSize:16,color:'#172334',minHeight:48},
  textarea:{minHeight:150,textAlignVertical:'top'},counter:{textAlign:'right',fontSize:11,color:'#6b7280',marginTop:4},notice:{fontSize:14,color:'#166b58',lineHeight:22,paddingVertical:8},error:{color:'#b42318'},
  backdrop:{flex:1,backgroundColor:'rgba(16,24,40,.38)',justifyContent:'center',alignItems:'center',padding:16},sheet:{width:'100%',maxWidth:640,maxHeight:'92%',backgroundColor:'white',borderRadius:18,padding:20},sheetContent:{gap:14,paddingBottom:8},icon:{minWidth:44,minHeight:44,alignItems:'center',justifyContent:'center'},back:{minHeight:44,justifyContent:'center'},link:{color:'#166b58',fontSize:15,fontWeight:'600'},
});
