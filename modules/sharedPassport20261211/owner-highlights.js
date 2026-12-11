// Reuses existing owner authentication, timeline and assets.extra_metadata.publicConfig.
function PassportHighlights({assetId}){
 const auth=(0,h.useAuth)(),Input=r(70).default;
 const [open,setOpen]=(0,n.useState)(false),[busy,setBusy]=(0,n.useState)(false),[loaded,setLoaded]=(0,n.useState)(false);
 const [rows,setRows]=(0,n.useState)([]),[choices,setChoices]=(0,n.useState)([]),[message,setMessage]=(0,n.useState)('');
 const supabase=r(407).supabase;
 (0,n.useEffect)(()=>{let cancelled=false;if(!open||!assetId||!auth.user?.id)return;
  setBusy(true);setLoaded(false);setMessage('');
  (async()=>{
   const a=await supabase.from('assets').select('id,owner_id,extra_metadata').eq('id',assetId).maybeSingle();
   if(a.error||!a.data||a.data.owner_id!==auth.user.id)throw Error('Only the asset owner can publish highlights.');
   const timeline=await supabase.from('service_records').select('id,title,performed_at').eq('asset_id',assetId).eq('record_scope','current').order('performed_at',{ascending:false}).limit(200);
   if(timeline.error)throw Error('Timeline entries could not be loaded. Nothing was changed.');
   if(cancelled)return;
   setRows((timeline.data||[]).filter(x=>x.performed_at));
   setChoices((a.data.extra_metadata?.publicConfig?.story?.passportHighlights||[]).filter(g=>g.publication==='owner_reviewed_highlight_v1'));
   setLoaded(true);
  })().catch(e=>{if(!cancelled)setMessage(e.message);}).finally(()=>{if(!cancelled)setBusy(false);});
  return()=>{cancelled=true;};
 },[open,assetId,auth.user?.id]);
 const text=(value,style={})=>(0,T.jsx)(u.default,{style:{fontSize:12,lineHeight:18,color:'#536979',...style},children:value});
 const button=(label,fn,disabled=false)=>(0,T.jsx)(f.default,{accessibilityRole:'button',accessibilityLabel:label,onPress:fn,disabled,style:{padding:10,borderWidth:1,borderColor:'#d5c18d',borderRadius:8,backgroundColor:'#fff',opacity:disabled?.5:1},children:text(label,{fontWeight:'600',color:'#183147'})});
 function change(id,patch){setChoices(previous=>previous.map(g=>g.recordId===id?{...g,...patch}:g));}
 async function publish(){
  setBusy(true);setMessage('');
  try{
   const a=await supabase.from('assets').select('id,owner_id,extra_metadata,updated_at').eq('id',assetId).maybeSingle();
   if(a.error||!a.data||a.data.owner_id!==auth.user?.id)throw Error('Only the asset owner can publish highlights.');
   if(!a.data.updated_at)throw Error('Could not confirm the latest asset version. Reload before publishing.');
   const metadata=a.data.extra_metadata||{},config=metadata.publicConfig||{},story=config.story||{};
   const selected=passportHighlightSelection(rows,choices,story,new Date().toISOString());
   const next={...metadata,publicConfig:{...config,story:{...story,passportHighlights:selected}}};
   const saved=await supabase.from('assets').update({extra_metadata:next}).eq('id',assetId).eq('owner_id',auth.user.id).eq('updated_at',a.data.updated_at).select('id').maybeSingle();
   if(saved.error||!saved.data)throw Error('The asset changed or could not be saved. Reload and review your selection.');
   setMessage(selected.length+' highlights published. Refresh the visitor Passport to review them.');
  }catch(e){setMessage(e.message||'Nothing could be published.');}finally{setBusy(false);}
 }
 return(0,T.jsxs)(x.default,{style:{marginTop:18,padding:16,borderWidth:1,borderColor:'#d5c18d',borderRadius:12,backgroundColor:'#fff',gap:12},children:[
  text('SHARED HIGHLIGHTS',{fontSize:11,fontWeight:'700',letterSpacing:1,color:'#8d753d'}),
  text('Choose existing timeline entries for the public Passport. Review the public title and optional detail for each. Private notes and attachments stay out.'),
  button(open?'Close highlight selection':'Choose shared highlights',()=>setOpen(v=>!v),busy),
  open&&busy&&text('Loading…'),
  open&&loaded&&(0,T.jsxs)(x.default,{style:{gap:14},children:[
   !rows.length&&text('No dated timeline entries are available.'),
   ...rows.map(row=>{const choice=choices.find(g=>g.recordId===row.id);return(0,T.jsxs)(x.default,{style:{borderTopWidth:1,borderTopColor:'#e3e8eb',paddingTop:12,gap:8},children:[
    text(row.title||'Timeline entry',{fontWeight:'600',color:'#183147'}),text(String(row.performed_at).slice(0,10)),
    button(choice?'Remove highlight':'Select highlight',()=>setChoices(previous=>choice?previous.filter(g=>g.recordId!==row.id):[...previous,{recordId:row.id,title:row.title||'',description:'',sensitivity:null,shareProofCounts:false}])),
    choice&&(0,T.jsxs)(x.default,{style:{gap:8},children:[
     text('Public title'),(0,T.jsx)(Input,{accessibilityLabel:'Public title for '+(row.title||'timeline entry'),value:choice.title,onChangeText:value=>change(row.id,{title:value}),maxLength:200,style:{borderWidth:1,borderColor:'#dce3e8',padding:10,borderRadius:6}}),
     text('Shared detail (optional)'),(0,T.jsx)(Input,{accessibilityLabel:'Shared detail for '+(row.title||'timeline entry'),value:choice.description||'',onChangeText:value=>change(row.id,{description:value}),multiline:true,maxLength:2000,style:{borderWidth:1,borderColor:'#dce3e8',padding:10,borderRadius:6,minHeight:70}}),
     text('Review what this public title and detail contain. Remove personal names unless their permission is enabled.'),
     button(Array.isArray(choice.sensitivity)&&!choice.sensitivity.length?'Reviewed: no sensitive details':'Contains no sensitive details',()=>change(row.id,{sensitivity:[]})),
     ...(Array.isArray(choice.sensitivity)?['financials','location','person'].map(kind=>button((choice.sensitivity.includes(kind)?'Included: ':'Include ')+({financials:'financial details',location:'location details',person:'personal names'}[kind]),()=>change(row.id,{sensitivity:choice.sensitivity.includes(kind)?choice.sensitivity.filter(k=>k!==kind):[...choice.sensitivity,kind]}))):[]),
     button(choice.shareProofCounts?'Evidence counts included':'Include document / photo counts',()=>change(row.id,{shareProofCounts:!choice.shareProofCounts})),
     text('Only counts are shared here. This does not publish attachments or certify the entry.')
    ]})
   ]},row.id);}),
   text('Publishing replaces only this asset’s selected public highlights. Existing visibility settings still apply.'),
   button('Publish selected highlights',publish,busy)
  ]}),
  !!message&&text(message,{fontWeight:'600'})
 ]});
}
