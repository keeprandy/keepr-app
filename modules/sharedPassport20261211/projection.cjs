const ORIGIN='https://app.keeprhome.com';
const clean=v=>typeof v==='string'?v.trim():'';
const validDate=v=>{if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}(?:T|$)/.test(v)||!Number.isFinite(Date.parse(v)))return false;const day=v.slice(0,10);return new Date(day+'T00:00:00Z').toISOString().slice(0,10)===day;};
const validKac=v=>typeof v==='string'&&/^[A-Z][A-Z0-9]{1,15}-[A-Z0-9]{4}-[A-Z0-9]{4,8}$/.test(v);
const validId=v=>typeof v==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);
const MODES={inquiry:'Information',for_sale:'For Sale',for_rent:'For Rent',current_story:'Current Story',system_story:'System Story',builder:'Builder'};
const PRESENTATION={
 inquiry:{intro:'Get to know this asset. Ask the right question.',actionTitle:'Ask about this asset',defaultChapter:'actions'},
 current_story:{intro:'Its story. Its care. Its next chapter.',actionTitle:'Connect through this asset',defaultChapter:'record'},
 for_sale:{intro:'Explore this asset and its shared history.',actionTitle:'Enquire about this asset',defaultChapter:'actions'},
 for_rent:{intro:'Explore this asset and ask about availability.',actionTitle:'Ask about renting',defaultChapter:'actions'},
 system_story:{intro:'The shared context for this exact system.',actionTitle:'Get help with this system',defaultChapter:'record'},
 builder:{intro:'Shared context for the next step.',actionTitle:'Discuss the next step',defaultChapter:'actions'}
};
const ACTIONS={request_info:{label:'Ask a question',description:'Ask about this asset with its KeeprLink attached.'},request_service:{label:'Request service',description:'Describe what you need with this exact asset identified.'},submit_quote:{label:'Submit a quote',description:'Send a quote for review.'},submit_proposal:{label:'Submit a proposal',description:'Propose work or a next step for review.'},pay_rent:{label:'Pay rent',description:'Payments are not available here.'}};
const ALIASES={answer_question:'request_info',capture_event_inbox:'request_service'};
const DEFAULTS={for_sale:['request_info','submit_quote'],for_rent:['request_info','request_service','pay_rent'],builder:['request_service','submit_proposal'],system_story:['request_service','submit_quote'],current_story:['request_info','request_service','submit_quote'],inquiry:['request_info','request_service','submit_quote']};
const normalize=list=>[...new Set((Array.isArray(list)?list:[]).map(k=>ALIASES[k]||k).filter(k=>Object.hasOwn(ACTIONS,k)))];
// Match the existing PublicActionScreen precedence and defaults; this is presentation,
// never an access grant. The existing request endpoint must validate every submission.
function configuredActions(settings,backend,mode){
 if(settings?.enabled===false)return [];
 const configured=normalize(settings?.actionsEnabled),allowed=normalize(backend);
 return configured.length?configured:allowed.length?allowed:DEFAULTS[mode]||DEFAULTS.inquiry;
}
function projectPassport(input,kac){
 if(!validKac(kac)||!input||input.identity?.kac_id!==kac||!validId(input.identity?.asset_id))return null;
 const {identity:i,settings={},timeline=[],resources=[],gallery=[],systems=[]}=input,story=settings.story||{},sharing=settings.sharing||{};
 if(story.enabled!==true)return null;
 const mode=Object.hasOwn(MODES,settings.actions?.mode)?settings.actions.mode:Object.hasOwn(MODES,settings.mode)?settings.mode:'inquiry';
 const id=i.asset_id,link=`${ORIGIN}/k/${encodeURIComponent(kac)}`;
 const visibility={timeline:story.showTimeline==='highlights_only',hero:story.showHero!==false,narrative:story.showNarrative!==false,gallery:story.showGallery!==false,proofBadges:story.showProofBadges!==false,systems:story.showSystems!==false,proof:story.showProof!==false,location:story.showLocation===true,financials:story.showFinancials===true,footerCta:story.showFooterCta!==false};
 const records=story.showTimeline==='highlights_only'?timeline.filter(r=>r.asset_id===id&&r.public_share?.asset_id===id&&r.public_share?.allowed===true&&r.public_share.scope==='highlight'&&clean(r.public_share.title)&&validDate(r.performed_at)&&Array.isArray(r.public_share.sensitivity)&&r.public_share.sensitivity.every(k=>({financials:story.showFinancials,location:story.showLocation,person:story.showOwnerName,attachment:story.showProof}[k]===true))).map(r=>({id:clean(r.id),title:clean(r.public_share.title),description:clean(r.public_share.description),date:r.performed_at,source:clean(r.public_share.source_label)||'Shared record',proof:story.showProof===true&&story.showProofBadges!==false&&r.public_share.shareProofCounts===true?{documents:Number.isSafeInteger(r.document_count)&&r.document_count>0?r.document_count:0,photos:Number.isSafeInteger(r.photo_count)&&r.photo_count>0?r.photo_count:0}:null})):[];
 const sharedResources=story.showProof===true?resources.filter(r=>r.asset_id===id&&r.public_share?.asset_id===id&&r.public_share?.allowed===true&&r.public_share.scope==='resource'&&Array.isArray(r.public_share.sensitivity)&&r.public_share.sensitivity.length===0&&clean(r.public_share.title)).map(r=>({title:clean(r.public_share.title),source:clean(r.public_share.source_label)||'Shared resource'})):[];
 return {schema:'keepr.passport.public.v3',viewer:'public visitor',purpose:mode,modeLabel:MODES[mode],presentation:PRESENTATION[mode],visibility,
 identity:{asset_id:id,kac_id:kac,name:clean(i.name)||'Keepr asset',kind:clean(i.type)||'asset',year:typeof i.year==='number'?i.year:null,make:clean(i.make),model:clean(i.model),length_feet:typeof i.length_feet==='number'?i.length_feet:null},
 keeprLink:link,hero:story.showHero!==false&&validId(i.hero_placement_id)?`${ORIGIN}/api/public-media/${i.hero_placement_id}`:null,
 narrative:story.showNarrative!==false?clean(input.narrative):'',records,resources:sharedResources,
 systems:visibility.systems?systems.filter(s=>s.asset_id===id&&validId(s.id)&&clean(s.name)).map(s=>({id:s.id,name:clean(s.name).slice(0,200),type:clean(s.system_type).slice(0,100),status:['ok','unknown','attention','active','inactive','needs_service'].includes(s.status)?s.status:null,source:'Existing Keepr system record'})):[],
 gallery:visibility.gallery?[...new Map(gallery.filter(m=>m.asset_id===id&&m.kac_id===kac&&m.is_showcase===true&&validId(m.public_media_id)).map(m=>[m.public_media_id,{id:m.public_media_id,url:`${ORIGIN}/api/public-media/${m.public_media_id}`}])).values()]:[],availability:input.availability||{},
 sharing:{copy:sharing.enabled===true&&sharing.allowCopyLink!==false,qr:sharing.enabled===true&&story.showQrShare!==false,share:sharing.enabled===true&&sharing.allowShareLink!==false},
 actions:configuredActions(settings.actions,i.allowed_actions,mode).map(key=>({key,...ACTIONS[key],destination:key==='pay_rent'?null:`${link}/actions?actionType=${key}&view=public`})),
 sources:[{label:'Existing Keepr asset record',scope:'Identity',authority:'Recorded; not independently verified'},{label:'Saved Public Settings',scope:'Purpose, visibility and Actions',authority:'Configuration; not a private access grant'}],
 gaps:[...(!records.length?['No deliberately shared history is available in this view.']:[]),'No published provider relationship or plan is available from this reader.'],
 contextRules:['Use only this public projection.','Do not infer a connected provider from a manufacturer name.','Intent and URL parameters select relevance, never permission.','Confirm missing facts and authority before proposing or performing work.']};
}
module.exports={ORIGIN,validKac,validId,MODES,ACTIONS,configuredActions,projectPassport};
