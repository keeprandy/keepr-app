/* Mounted inside the existing KeeprPro screen; uses that app's authenticated client. */
function createReview(React, domain) {
  const {useState,useEffect,useRef}=React;
  const box={background:'#fff',border:'1px solid #dce3eb',borderRadius:14,padding:18,margin:'12px 0',color:'#182b3e',fontFamily:'system-ui',lineHeight:1.5};
  const button={background:'#215ac5',color:'white',border:0,borderRadius:8,padding:'11px 16px',cursor:'pointer',fontSize:14,minHeight:44};
  const secondary={...button,background:'#edf3fc',color:'#214b82'};
  return function OwnerReceiptReview({client,provider,navigation}) {
    const [state,setState]=useState(null),[busy,setBusy]=useState(false),[error,setError]=useState('');
    const [eventId,setEventId]=useState(''),[actionId,setActionId]=useState(''),[systemId,setSystemId]=useState('');
    const [review,setReview]=useState(null),[confirmed,setConfirmed]=useState(false),[result,setResult]=useState(null),[history,setHistory]=useState([]);
    const version=useRef(0),ownerRef=useRef(null);
    useEffect(()=>{version.current++;setState(null);setReview(null);setResult(null);setError('');setHistory([]);
      const {data}=client.auth.onAuthStateChange((_event,session)=>{if(ownerRef.current && session?.user?.id!==ownerRef.current){version.current++;ownerRef.current=null;setState(null);setReview(null);setResult(null);setHistory([]);}});
      return ()=>{version.current++;data.subscription.unsubscribe();};
    },[provider?.id]);
    async function run(task) {setBusy(true);setError('');try{await task();}catch(e){setError(e.publicMessage||'Unable to finish this review. Reload the current records and try again.');}finally{setBusy(false);}}
    function fail(message){const e=Error();e.publicMessage=message;throw e;}
    async function read() {
      const generation=++version.current;
      const {data,error:authError}=await client.auth.getUser();if(authError||!data.user)fail('Sign in to Keepr to review your records.');
      const owner=data.user.id;ownerRef.current=owner;
      const queries=await Promise.all([
        client.from('keepr_pros').select('id,user_id,name,organization_id,claimed_by_org_id').eq('id',provider.id).eq('user_id',owner).maybeSingle(),
        client.from('event_inbox').select('id,title,asset_id,system_id,status,created_at').eq('owner_id',owner).order('created_at',{ascending:false}).limit(100),
        client.from('reminders').select('id,title,asset_id,system_id,due_at,updated_at,status,extra_metadata').eq('owner_id',owner).eq('status','open').limit(200),
        client.from('assets').select('id,name').eq('owner_id',owner),
      ]);
      if(queries.some(q=>q.error)||!queries[0].data)fail('This private provider relationship is unavailable to the signed-in owner.');
      const historyRead=await client.from('owner_receipt_reconciliations_v1').select('id,event_id,action_id,asset_id,system_id,status,created_at,applied_at,undone_at,before_fields').eq('owner_id',owner).eq('provider_id',provider.id).order('created_at',{ascending:false}).limit(10);
      if(historyRead.error&&!['PGRST205','42P01'].includes(historyRead.error.code))fail('Review history could not be authorized.');
      const end=await client.auth.getUser();if(end.data.user?.id!==owner||generation!==version.current)return;
      const assets=queries[3].data,events=domain.candidates(queries[1].data,provider.name);
      setState({owner,provider:queries[0].data,events,actions:queries[2].data.filter(a=>assets.some(x=>x.id===a.asset_id)&&a.extra_metadata?.provider_target?.id===provider.id),assets,systems:[]});
      setReview(null);setResult(null);setConfirmed(false);setHistory(historyRead.data||[]);
    }
    async function chooseAction(id){setActionId(id);setSystemId('');setReview(null);setConfirmed(false);
      const action=state.actions.find(a=>a.id===id);if(!action)return;
      const {data,error}=await client.from('systems').select('id,name,asset_id,updated_at').eq('asset_id',action.asset_id);
      if(error)fail('Systems could not be loaded.');
      const auth=await client.auth.getUser();if(auth.data.user?.id!==state.owner)return;
      setState(old=>({...old,systems:data}));
    }
    async function prepare(){
      const owner=state.owner,generation=version.current;
      const source=await client.from('event_inbox').select('id,owner_id,title,asset_id,system_id,context,notes,message_id,status').eq('id',eventId).eq('owner_id',owner).single();
      const evidence=await client.from('event_inbox_attachments').select('id,event_id,file_name,mime_type,storage_bucket,storage_path,source_message_id').eq('event_id',eventId);
      if(source.error||evidence.error)fail('The selected source is no longer available.');
      const action=state.actions.find(a=>a.id===actionId),system=state.systems.find(s=>s.id===systemId),asset=state.assets.find(a=>a.id===action?.asset_id);
      const attachment=evidence.data.find(a=>a.mime_type==='application/pdf'&&!/^Email Proof/i.test(a.file_name||''));
      let description;try{description=domain.describeReview({event:source.data,action,system,asset,provider:state.provider,attachments:evidence.data});}catch(e){fail(e.message);}
      const auth=await client.auth.getUser();if(auth.data.user?.id!==owner||generation!==version.current)return;
      // No proposal execution from browser payload: database prepares and snapshots targets.
      const proposed=await client.rpc('prepare_owner_receipt_reconciliation_v1',{
        p_event_id:eventId,p_action_id:actionId,p_system_id:systemId,p_provider_id:provider.id,p_attachment_id:attachment.id,
      });
      if(proposed.error && !['PGRST202','42883'].includes(proposed.error.code))fail('The server could not authorize this proposal. No changes were applied.');
      const end=await client.auth.getUser();if(end.data.user?.id!==owner||generation!==version.current)return;
      const authoritative=proposed.data?.review;
      let next={description,event:source.data,action,system,asset,attachments:evidence.data,attachment,proposal:proposed.data||null,writeReady:!proposed.error};
      if(authoritative){
        const attachments=evidence.data.map(a=>a.id===authoritative.attachment.id?authoritative.attachment:a);
        next={...next,...authoritative,attachments,description:domain.describeReview({...authoritative,provider:state.provider,attachments})};
      }
      setReview(next);setConfirmed(false);setResult(proposed.data?.status==='applied'||proposed.data?.status==='undone'?proposed.data:null);
    }
    async function document(a){
      // Owner-authenticated Storage policies remain the authority. Never use public_url from mail.
      const auth=await client.auth.getUser();if(auth.data.user?.id!==state.owner)fail('Your session changed. Reload the review.');
      if(!a.storage_path||a.storage_path.startsWith('http')||a.storage_path.includes('..'))fail('This evidence needs a storage review.');
      const {data,error}=await client.storage.from(a.storage_bucket||'asset-files').createSignedUrl(a.storage_path,60);
      if(error||!data?.signedUrl)fail('This document is unavailable to the signed-in owner.');
      const end=await client.auth.getUser();if(end.data.user?.id!==state.owner)return;
      window.open(data.signedUrl,'_blank','noopener,noreferrer');
    }
    async function approve(){if(!confirmed||!review?.writeReady) return;
      const owner=state.owner,generation=version.current;
      const auth=await client.auth.getUser();if(auth.data.user?.id!==owner)fail('Your session changed. Reload the review.');
      const {data,error}=await client.rpc('apply_owner_receipt_reconciliation_v1',{p_proposal_id:review.proposal.id,p_expected_snapshot:review.proposal.snapshot});
      if(error)fail('The proposal was not applied. Records may have changed; reload and review again.');
      const end=await client.auth.getUser();if(end.data.user?.id!==owner||generation!==version.current)return;
      setResult(data);setConfirmed(false);
    }
    async function undo(){const {data,error}=await client.rpc('undo_owner_receipt_reconciliation_v1',{p_proposal_id:result.id});
      if(error)fail('Correction needs a fresh review because the linked records changed.');setResult(data);}
    return <section aria-label="KAI assisted reconciliation" style={box}>
      <h2 style={{fontSize:18,margin:'0 0 6px'}}>KAI · Review provider communications</h2>
      <p>Connect an existing message to the care you already manage with {provider?.name}. You review each proposed change.</p>
      <p style={{fontSize:13,color:'#52667a'}}>This candidate reviews mail already in Keepr Inbox. A separate Gmail or Outlook connection is not configured. Nothing is being monitored.</p>
      <button style={secondary} disabled={busy} onClick={()=>run(read)}>{busy?'Loading…':state?'Reload my current records':'Review existing Keepr Inbox'}</button>
      {error&&<p role="alert" style={{color:'#a12626'}}>{error}</p>}
      {state&&<div>
        <p>Suggested sources are name matches for your review, not verified provider identities.</p>
        <label style={{display:'block',marginTop:14}}>1. Select one conversation already in Keepr Inbox
          <select disabled={busy} aria-label="Selected conversation" value={eventId} onChange={e=>{setEventId(e.target.value);setReview(null);setConfirmed(false);}} style={{display:'block',width:'100%',padding:12,marginTop:6}}>
            <option value="">Choose a source</option>{state.events.map(e=><option key={e.id} value={e.id}>{e.title}</option>)}
          </select></label>
        <label style={{display:'block',marginTop:14}}>2. Select the existing Action
          <select disabled={busy} aria-label="Existing Action" value={actionId} onChange={e=>run(()=>chooseAction(e.target.value))} style={{display:'block',width:'100%',padding:12,marginTop:6}}>
            <option value="">Choose an Action</option>{state.actions.map(a=><option key={a.id} value={a.id}>{a.title}</option>)}
          </select></label>
        <label style={{display:'block',marginTop:14}}>3. Confirm the System this receipt supports
          <select disabled={busy} aria-label="Pool System" value={systemId} onChange={e=>{setSystemId(e.target.value);setReview(null);setConfirmed(false);}} style={{display:'block',width:'100%',padding:12,marginTop:6}}>
            <option value="">Choose a System</option>{state.systems.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}
          </select></label>
        <button style={{...button,marginTop:14}} disabled={busy||!eventId||!actionId||!systemId} onClick={()=>run(prepare)}>Show evidence and proposed changes</button>
      </div>}
      {review&&<div style={{marginTop:24,borderTop:'1px solid #dce3eb',paddingTop:16}}>
        <h3>{review.asset.name} → {review.system.name}</h3><p><strong>Existing Action:</strong> {review.action.title}</p>
        <button style={secondary} onClick={()=>navigation.navigate('CreateReminder',{reminderId:review.action.id,afterSave:'Notifications'})}>Open existing Action</button>
        <p><strong>Stored deadline:</strong> {review.action.due_at?new Date(review.action.due_at).toLocaleString('en-US',{timeZone:'America/Detroit'}):'None'} (Detroit)</p>
        <h3>Source evidence</h3><p>{review.event.title}</p>
        <details><summary>Read original message text</summary><pre style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere',fontFamily:'inherit',maxHeight:300,overflow:'auto'}}>{domain.evidenceText(review.event)||'Original plain text is unavailable. Inspect the original PDF before approval.'}</pre></details>
        {review.attachments.map(a=><p key={a.id}><button style={secondary} onClick={()=>run(()=>document(a))}>Open {a.file_name}</button></p>)}
        <h3>Exact proposed changes</h3>
        <div style={{overflowX:'auto'}}><table style={{width:'100%',textAlign:'left',fontSize:14}}><thead><tr><th>Field</th><th>Current</th><th>Proposed</th></tr></thead><tbody>{review.description.changes.map(c=><tr key={c.field}><td style={{padding:'10px 6px'}}>{c.field}</td><td>{c.before}</td><td>{c.after}</td></tr>)}</tbody></table></div>
        <ul>{review.description.cautions.map(c=><li key={c}>{c}</li>)}</ul>
        <p>Only the receipt’s asset and System fields change. A private evidence association links the same receipt to the same Action. Action dates, scheduling, status, responsibility, Plan membership and provider identity remain unchanged. The original PDF is reused.</p>
        <label style={{display:'flex',gap:10,alignItems:'start',padding:'12px 0'}}><input type="checkbox" aria-label="Confirm Pool and receipt association" checked={confirmed} onChange={e=>setConfirmed(e.target.checked)}/>I confirm this receipt supports this Pool and this existing Action. This approval applies only to the changes above.</label>
        {!review.writeReady&&<p role="status">Saving is unavailable: the guarded reconciliation database functions have not been installed. This is a live read-only review; no update has been applied.</p>}
        <button style={button} disabled={busy||!confirmed||!review.writeReady||!!result} onClick={()=>run(approve)}>Approve these changes once</button>
        {result&&<div role="status"><p>{result.status==='undone'?'Association reversed. Correction retained in history.':'Association saved with source and approval history.'}</p>{result.status!=='undone'&&<button style={secondary} onClick={()=>run(undo)}>Reverse this association</button>}</div>}
      </div>}
      {!!history.length&&<div><h3>Review and correction history</h3>{history.map(h=><p key={h.id}>{h.status} · {new Date(h.undone_at||h.applied_at||h.created_at).toLocaleString('en-US',{timeZone:'America/Detroit'})} · Source {h.event_id} · Action {h.action_id}</p>)}</div>}
    </section>;
  };
}
module.exports={createReview};
