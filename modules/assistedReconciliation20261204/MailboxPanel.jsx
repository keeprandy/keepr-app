function createMailboxPanel(React){
 const {useState,useEffect,useRef}=React;
 const style={background:'white',border:'1px solid #d9e3ed',borderRadius:14,padding:20,margin:'14px 0',fontFamily:'system-ui',color:'#18324b',lineHeight:1.5};
 const button={padding:'10px 15px',minHeight:44,borderRadius:8,border:'1px solid #c9d9ee',background:'#edf4ff',color:'#184ba1',cursor:'pointer',marginRight:8,marginTop:8};
 return function MailboxPanel({client,provider,navigation,relationshipOnly=false,onMonitoringChange}){
  const [state,setState]=useState(null),[busy,setBusy]=useState(false),[error,setError]=useState(''),[email,setEmail]=useState(''),[consent,setConsent]=useState(false);
  const id=provider?.legacyIds?.[0]||provider?.id,generation=useRef(0);
  async function call(path,body){const {data}=await client.auth.getSession();if(!data.session)throw Error('Sign in to Keepr.');const response=await fetch('/api/kai-mailbox/'+path+(body?'':'?provider='+encodeURIComponent(id)),{signal:AbortSignal.timeout(15000),method:body?'POST':'GET',headers:{Authorization:'Bearer '+data.session.access_token,...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})});const result=await response.json();if(!response.ok){if(result.supportCode&&/^[a-z_]+_[A-Za-z]{1,70}$/.test(result.supportCode))console.warn('KAI email assistance request failed',result.supportCode);const messages={gmail_not_configured:'Gmail test credentials are not configured yet.',sign_in_required:'Sign in to Keepr again.',provider_email_required:'Select a saved provider contact email.',context_unavailable:'The background connection or ownership context is unavailable.',reconnect_required:'Reconnect Gmail to continue.',hosted_setup_required:'Email assistance is still being set up for this private preview. Gmail monitoring is not available yet.',mailbox_service_unavailable:'Keepr could not reach the email assistance service. Try again in a moment.',mailbox_busy_retry:'KAI is finishing another email check. Try again in a moment.'};throw Error(messages[result.error]||'The connection could not complete. No Action changes were made.');}return result;}
  async function refresh(){const version=generation.current,next=await call('status');if(version!==generation.current)return;setState(next);setEmail(old=>next.relationship?.emails.includes(old)?old:next.relationship?.emails?.[0]||'');}
  async function run(fn){setBusy(true);setError('');try{await fn();}catch(e){setError(e.message);}finally{setBusy(false);}}
  useEffect(()=>{let active=true;generation.current++;setState(null);setError('');setConsent(false);if(!id)return;call('status').then(s=>{if(active){setState(s);setEmail(s.relationship?.emails?.[0]||'');}}).catch(e=>{if(active)setError(e.name==='TimeoutError'?'The email assistance service took too long to respond. Try again.':e.message);});
   // Status refresh does not read Gmail; only the separately granted server job does that.
   const timer=setInterval(()=>{if(active)refresh().catch(()=>{});},15000);
   const {data}=client.auth.onAuthStateChange((event)=>{if(event==='SIGNED_OUT'){active=false;generation.current++;setState(null);setConsent(false);}});
   return()=>{active=false;generation.current++;clearInterval(timer);data.subscription.unsubscribe();};
  },[id]);
  const connection=state?.connection,grant=connection?.grants?.find(g=>g.provider===id&&g.enabled);
  return <section aria-label="KAI email assistance" style={relationshipOnly?{...style,margin:0,padding:16,background:'#f8fafc'}:style}>
   {relationshipOnly?<><h3 style={{fontSize:15,margin:'0 0 8px'}}>Email assistance for {provider?.name}</h3><p style={{margin:'0 0 10px',fontSize:13}}>Choose a saved contact email and authorize monitoring below. KAI brings relevant findings into Keepr Inbox for your review.</p></>:<><h2 style={{fontSize:19,margin:'0 0 6px'}}>KAI · Email assistance</h2><p>Connect Gmail to help keep your work with {provider?.name} up to date. After you choose a contact and enable monitoring, KAI checks new email with that contact and brings relevant updates into your Keepr Inbox for review.</p><p><strong>You stay in control.</strong> Connecting Gmail does not start monitoring. KAI will not send email or change your Actions, dates, Plans or payments.</p></>}
   {!state?<div><p role={error?'alert':'status'}>{error||'Checking whether Gmail is connected…'}</p>{error&&<button style={button} disabled={busy} onClick={()=>run(async()=>{await refresh();})}>Check connection again</button>}</div>:<>
    {!relationshipOnly&&<p><strong>Gmail:</strong> {connection.email?connection.email+' · '+connection.state:'Not connected'}</p>}
    {state.relationship&&<p>KAI will compare messages with your {state.relationship.existingRecords} saved service records and {state.relationship.existingActions.length} open Actions for {provider?.name}. If a match is unclear, you review it in Keepr Inbox.</p>}
    {!state.gmailConfigured&&<p role="status">Gmail connection is not ready in this private preview yet. Your usual Keepr sign-in still works.</p>}
    {!state.backgroundReady&&<p role="status">Email assistance is not ready in this private preview yet. You can connect Gmail after setup is complete.</p>}
    {!relationshipOnly&&<><button style={button} disabled={busy||!state.gmailConfigured||!state.backgroundReady} onClick={()=>run(async()=>{const response=await call('connect',{});window.location.assign(response.authorizationUrl);})}>{connection.email?'Reconnect Gmail':'Connect Gmail'}</button>
    {connection.email&&<button style={button} disabled={busy} onClick={()=>run(async()=>{await call('disconnect',{});setConsent(false);await refresh();})}>Disconnect Gmail</button>}</>}
    {relationshipOnly&&connection.state!=='connected'&&<p>Connect or reconnect Gmail above before enabling this relationship.</p>}
    {connection.state==='connected'&&!grant&&<div>
     <p><strong>Choose which email KAI checks</strong></p>
     <label>Contact email <select aria-label="Provider email to monitor" value={email} onChange={e=>{setEmail(e.target.value);setConsent(false);}} style={{display:'block',padding:10,width:'100%',maxWidth:460}}>{!state.relationship?.emails.length&&<option value="">Add a provider email to this saved relationship first</option>}{state.relationship?.emails.map(e=><option key={e}>{e}</option>)}</select></label>
     <label style={{display:'flex',gap:10,marginTop:14}}><input type="checkbox" aria-label="Authorize provider mailbox monitoring" checked={consent} onChange={e=>setConsent(e.target.checked)}/>I authorize KAI to check new incoming and outgoing mail with this contact and create private Keepr Inbox reviews. This does not authorize changes to my Actions, dates, Plans, payments or completion.</label>
     <p style={{fontSize:13}}>Google grants broader read-only mailbox access. Keepr enforces this selected-contact boundary. Monitoring begins with new mail after authorization and runs while Keepr is closed, while the private server is running.</p>
     {!state.backgroundReady&&<p>Background access to Keepr is not configured for this candidate yet.</p>}
     <button style={button} disabled={busy||!consent||!email||!state.backgroundReady} onClick={()=>run(async()=>{await call('monitor',{providerId:id,emails:[email],monitorConsent:'read-new-provider-mail-and-create-inbox-reviews'});setConsent(false);await refresh();await onMonitoringChange?.();})}>Start checking this contact’s email</button>
    </div>}
    {grant&&<div><p><strong>Monitoring new mail:</strong> {grant.emails.join(', ')}. New findings require review; Action changes remain off.</p><button style={button} disabled={busy} onClick={()=>run(async()=>{await call('pause',{providerId:id});await refresh();await onMonitoringChange?.();})}>Pause monitoring</button><button style={button} onClick={()=>navigation.navigate('Notifications')}>Open Keepr Inbox</button></div>}
    {!relationshipOnly&&<p>Last successful check: {connection.last_sync?new Date(connection.last_sync).toLocaleString('en-US',{timeZone:'America/Detroit'}):'None yet'}{connection.error?' · Attention: '+connection.error.replaceAll('_',' '):''}</p>}
   </>}
   {state&&error&&<p role="alert" style={{color:'#9c2525'}}>{error}</p>}
  </section>;
 };
}
module.exports={createMailboxPanel};
