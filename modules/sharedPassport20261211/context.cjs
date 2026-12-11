const {ACTIONS}=require('./projection.cjs');
function buildContext(p,action){
 if(action&&!Object.hasOwn(ACTIONS,action))throw Error('unknown_action');
 const selected=action?p.actions.find(a=>a.key===action):null;
 if(action&&!selected)throw Error('action_unavailable');
 const effectiveActions=selected?[selected]:p.actions;
 return {view_model:'passport-public',asset:p.identity,keeprLink:p.keeprLink,viewer:p.viewer,purpose:p.purpose,
 scope:selected?{action:selected.key,label:selected.label}:{action:null,label:p.modeLabel+' · '+p.identity.name},
 known:{identity:p.identity,...(p.narrative?{publicStory:p.narrative}:{}),...(p.systems.length?{systems:p.systems}:{}),...(p.records.length?{sharedRecords:p.records}:{}),...(p.resources.length?{sharedResources:p.resources}:{}),...(p.gallery.length?{sharedPhotos:p.gallery}:{})},
 coverage:{systems:p.visibility.systems?(p.availability.systems||'not_shared'):'not_shared',resources:p.resources.length?'shared':'not_shared',history:p.records.length?'shared':p.availability.timeline==='unavailable'?'unavailable':'not_shared',relationships:'not_shared',plans:'not_shared'},
 actions:effectiveActions.map(a=>({...a,interaction:a.destination?'reviewed_request_form':'unavailable',submissionAuthorized:false,reviewRequired:true})),sources:p.sources,missing:p.gaps,
 agent:{historyQuestions:{datedEvidenceAvailable:p.records.length>0,evidencePath:'known.sharedRecords',rule:'Answer only when a listed shared record supports the question; cite its date, title and source.'},serviceRequest:{formAvailable:effectiveActions.some(a=>a.key==='request_service'&&a.destination),provider:'not_shared',rule:'A request form is a handoff, not a confirmed provider, appointment or approval to perform work.'},unknownIdentityFields:['year','make','model'].filter(key=>!p.identity[key])},
 authority:{access:'public read only',executionAuthorized:false,approval:'No approval to perform work or access private records is established by this context.'},instructions:p.contextRules};
}
// Adapter to the existing public KeeprLINK export, not an MCP server or capability catalog.
function publicKeeprLinkContext(c,purpose='llm_context'){
 const systems=c.known.systems||[],records=c.known.sharedRecords||[],resources=c.known.sharedResources||[],photos=c.known.sharedPhotos||[];
 const identity={...c.asset,kind:'exact_asset',asset_type:c.asset.kind};
 const gaps=Object.entries(c.coverage).filter(([,status])=>status!=='shared'&&status!=='available').map(([section,status])=>({type:status,section,message:status==='unavailable'?'Temporarily unavailable':'Not shared in this public projection; existence is not determined'}));
 return {ok:true,manifest_version:'keepr.link.context.v2',purpose,keeprLink:c.keeprLink,canonical_object:{id:c.asset.asset_id,type:'asset'},projection:{
  object:{id:c.asset.asset_id,type:'asset',kac_id:c.asset.kac_id},identity,public_mode:c.purpose,
  context_summary:{system_count:systems.length,resource_count:resources.length,service_record_count:records.length,shared_photo_count:photos.length,counts_scope:'public_projection'},
  systems,applicable_resources:resources,
  operational_history:{recent:records.map(record=>({id:record.id,title:record.title,description:record.description,performed_at:record.date,provenance:{source_table:'service_records',source_type:'owner_reviewed_public_highlight',source_label:record.source},...(record.proof?{shared_proof_counts:record.proof}:{})})),summary:{total_records:records.length,scope:'shared_highlights'}},
  relationships:[],shared_photos:photos,actions:c.actions.map(({key,label,description,destination})=>({key,label,description,destination})),
  evidence_summary:{shared_photo_count:photos.length,policy:'Only deliberately shared items; private URLs and unreviewed records omitted'},
  knowledge_gaps:gaps,...(c.known.publicStory?{public_story:{text:c.known.publicStory,source:'Owner-provided public Story',authority_state:'owner_narrative_not_independently_verified'}}:{}),
  context_used:c.sources,excluded_context:[{section:'private_context',reason:'Requires the existing authenticated Keepr/MCP authorization; a public URL does not grant it'}]
 },instructions:{role:'external_llm_context_consumer',access:'public_read_only',purpose,rules:[...c.instructions,'Consult the connected Keepr tool catalog and current grants before any operation; this public export does not alter them.','Public Action destinations are request forms, not MCP tool executions or approvals.']}};
}
const legacyPublicContext=c=>publicKeeprLinkContext(c,'llm_context');
function assistantText(c){
 const i=c.asset,lines=['Keepr context · '+i.name,'View: public visitor · '+c.purpose,'KeeprLink: '+c.keeprLink,'Current context API: {{CONTEXT_URL}}','','Recorded identity',...Object.entries({KAC:i.kac_id,Kind:i.kind,Year:i.year,Make:i.make,Model:i.model}).filter(([,v])=>v).map(([k,v])=>k+': '+v),'','Shared systems'];
 lines.push(...(c.known.systems?.length?c.known.systems.map(s=>'- '+s.name+(s.type?' · '+s.type:'')+(s.status?' · recorded status: '+s.status:'')+' (source: '+s.source+')'):['Systems are '+(c.coverage.systems==='unavailable'?'temporarily unavailable.':'not shared in this view.')]),'','Shared history');
 lines.push(...(c.known.sharedRecords?.length?c.known.sharedRecords.map(r=>'- '+r.date+' · '+r.title+(r.description?'\n  '+r.description:'')+'\n  Source: '+r.source):['No history has been included in this public projection. This does not establish that the asset has no history.']),'','Shared resources');
 lines.push(...(c.known.sharedResources?.length?c.known.sharedResources.map(r=>'- '+r.title+' · source: '+r.source):['No source documents are published in this projection. Private or unreviewed resources are not included.']),'','Shared photos');
 lines.push(...(c.known.sharedPhotos?.length?c.known.sharedPhotos.map((p,n)=>'- Showcase photo '+(n+1)+': '+p.url):['No photos are shared.']),'','Available Actions');
 lines.push(...c.actions.map(a=>'- '+a.label+': '+(a.destination||'Unavailable')));
 if(c.known.publicStory)lines.push('','Owner-provided Story (not independent verification)',c.known.publicStory);
 lines.push('','Context not shared here','Provider relationships, plans, timing and work approval are not included in this public view. Their absence here does not mean they do not exist.','Requests and changes follow the connected Keepr account’s permissions and approval process. This public link does not change that authority.','Do not infer installed specifications, maintenance completion or verification from the narrative or a photograph.');
 return lines.join('\n');
}
module.exports={buildContext,publicKeeprLinkContext,legacyPublicContext,assistantText};
