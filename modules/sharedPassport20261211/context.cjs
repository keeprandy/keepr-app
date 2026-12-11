const {ACTIONS}=require('./projection.cjs');
function buildContext(p,action){
 if(action&&!Object.hasOwn(ACTIONS,action))throw Error('unknown_action');
 const selected=action?p.actions.find(a=>a.key===action):null;
 if(action&&!selected)throw Error('action_unavailable');
 const effectiveActions=selected?[selected]:p.actions;
 return {contract:'keepr.passport.context.v3',asset:p.identity,keeprLink:p.keeprLink,viewer:p.viewer,purpose:p.purpose,
 scope:selected?{action:selected.key,label:selected.label}:{action:null,label:p.modeLabel+' · '+p.identity.name},
 known:{identity:p.identity,...(p.narrative?{publicStory:p.narrative}:{}),...(p.systems.length?{systems:p.systems}:{}),...(p.records.length?{sharedRecords:p.records}:{}),...(p.resources.length?{sharedResources:p.resources}:{}),...(p.gallery.length?{sharedPhotos:p.gallery}:{})},
 coverage:{systems:p.visibility.systems?(p.availability.systems||'not_shared'):'not_shared',resources:p.resources.length?'shared':'not_shared',history:p.records.length?'shared':p.availability.timeline==='unavailable'?'unavailable':'not_shared',relationships:'not_shared',plans:'not_shared'},
 actions:effectiveActions.map(a=>({...a,interaction:a.destination?'reviewed_request_form':'unavailable',submissionAuthorized:false,reviewRequired:true})),sources:p.sources,missing:p.gaps,
 agent:{historyQuestions:{datedEvidenceAvailable:p.records.length>0,evidencePath:'known.sharedRecords',rule:'Answer only when a listed shared record supports the question; cite its date, title and source.'},serviceRequest:{formAvailable:effectiveActions.some(a=>a.key==='request_service'&&a.destination),provider:'not_shared',rule:'A request form is a handoff, not a confirmed provider, appointment or approval to perform work.'},unknownIdentityFields:['year','make','model'].filter(key=>!p.identity[key])},
 authority:{access:'public read only',executionAuthorized:false,approval:'No approval to perform work or access private records is established by this context.'},instructions:p.contextRules};
}
function legacyPublicContext(c){return {contract:'keepr.passport.context.v3.compat',purpose:'llm_context',publicMode:c.purpose,keeprLink:c.keeprLink,viewer:c.viewer,projection:{...c.known,identity:c.asset,actions:c.actions,sources:c.sources,missing:c.missing,coverage:c.coverage},authority:c.authority,instructions:{access:'public_read_only',rules:c.instructions}};}
function assistantText(c){
 const i=c.asset,lines=['Keepr context · '+i.name,'View: public visitor · '+c.purpose,'KeeprLink: '+c.keeprLink,'Current context API: {{CONTEXT_URL}}','','Recorded identity',...Object.entries({KAC:i.kac_id,Kind:i.kind,Year:i.year,Make:i.make,Model:i.model}).filter(([,v])=>v).map(([k,v])=>k+': '+v),'','Shared systems'];
 lines.push(...(c.known.systems?.length?c.known.systems.map(s=>'- '+s.name+(s.type?' · '+s.type:'')+(s.status?' · recorded status: '+s.status:'')+' (source: '+s.source+')'):['Systems are '+(c.coverage.systems==='unavailable'?'temporarily unavailable.':'not shared in this view.')]),'','Shared history');
 lines.push(...(c.known.sharedRecords?.length?c.known.sharedRecords.map(r=>'- '+r.date+' · '+r.title+(r.description?'\n  '+r.description:'')+'\n  Source: '+r.source):['No history has been included in this public projection. This does not establish that the asset has no history.']),'','Shared resources');
 lines.push(...(c.known.sharedResources?.length?c.known.sharedResources.map(r=>'- '+r.title+' · source: '+r.source):['No source documents are published in this projection. Private or unreviewed resources are not included.']),'','Shared photos');
 lines.push(...(c.known.sharedPhotos?.length?c.known.sharedPhotos.map((p,n)=>'- Showcase photo '+(n+1)+': '+p.url):['No photos are shared.']),'','Available Actions');
 lines.push(...c.actions.map(a=>'- '+a.label+': '+(a.destination||'Unavailable')));
 if(c.known.publicStory)lines.push('','Owner-provided Story (not independent verification)',c.known.publicStory);
 lines.push('','Context not shared here','Provider relationships, plans, timing and work approval are not included in this public view. Their absence here does not mean they do not exist.','No work is authorized by opening this link.','Do not infer installed specifications, maintenance completion or verification from the narrative or a photograph.');
 return lines.join('\n');
}
module.exports={buildContext,legacyPublicContext,assistantText};
