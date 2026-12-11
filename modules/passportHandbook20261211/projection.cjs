const KAC='BOAT-2008-3BOZ95',ASSET_ID='9733c254-579b-47ab-8b51-593b1d44f8fa';
const LINK=`https://app.keeprhome.com/k/${KAC}`;
const APPROVED_HERO='ad71431e-6061-4b33-aab1-ac406b16c058';
const MODES={inquiry:'Informational Inquiry',for_sale:'For Sale',for_rent:'For Rent',current_story:'Current Story',system_story:'System Story',builder:'Builder'};
const ACTIONS={request_info:{label:'Ask a question',description:'Start with the exact boat already identified.'},request_service:{label:'Request service',description:'Describe what you need in the existing Keepr request flow.'},submit_quote:{label:'Submit a quote',description:'Open the existing quote submission for this boat.'},submit_proposal:{label:'Submit a proposal',description:'Open the existing proposal submission for this boat.'},pay_rent:{label:'Pay rent',description:'Payment is not available in this preview.'}};
const ALIASES={answer_question:'request_info',capture_event_inbox:'request_service'};
const safe=v=>typeof v==='string'?v.trim():'';
function projectPassport(input){
 if(!input||input.identity?.asset_id!==ASSET_ID||input.identity?.kac_id!==KAC)return null;
 const {identity:i,settings={},timeline=[],resources=[]}=input,story=settings.story||{},actions=settings.actions||{},sharing=settings.sharing||{};
 if(story.enabled!==true)return null;
 const mode=Object.hasOwn(MODES,actions.mode)?actions.mode:'inquiry';
 const allowed=actions.enabled===true&&Array.isArray(actions.actionsEnabled)?[...new Set(actions.actionsEnabled.map(k=>ALIASES[k]||k))].filter(k=>Object.hasOwn(ACTIONS,k)):[];
 const records=story.showTimeline==='highlights_only'?timeline.filter(r=>r.asset_id===ASSET_ID&&r.public_share?.allowed===true&&r.public_share.scope==='highlight'&&r.public_share.asset_id===ASSET_ID&&safe(r.public_share.title)&&r.performed_at&&Array.isArray(r.public_share.sensitivity)&&r.public_share.sensitivity.every(k=>({financials:story.showFinancials,location:story.showLocation,person:story.showOwnerName,attachment:story.showProof}[k]===true))).map(r=>({id:r.id,title:safe(r.public_share.title),date:r.performed_at,source:safe(r.public_share.source_label)||'Shared record',verified:false})):[];
 const permittedResources=story.showProof===true?resources.filter(r=>r.asset_id===ASSET_ID&&r.public_share?.allowed===true&&r.public_share.scope==='resource'&&r.public_share.asset_id===ASSET_ID&&r.public_share.sensitivity?.length===0).map(r=>({title:safe(r.public_share.title),source:safe(r.public_share.source_label)})):[];
 const identity={asset_id:ASSET_ID,kac_id:KAC,name:safe(i.name)||'Harris Kayot',year:i.year||null,make:safe(i.make),model:safe(i.model),length_feet:typeof i.length_feet==='number'?i.length_feet:null};
 return {schema:'keepr.passport.public.v2',preview:true,viewer:'public visitor',purpose:mode,modeLabel:MODES[mode],dataSource:input.dataSource||'synthetic test',identity,keeprLink:LINK,
  hero:story.showHero!==false&&i.hero_placement_id===APPROVED_HERO?`https://app.keeprhome.com/api/public-media/${APPROVED_HERO}`:null,
  narrative:story.showNarrative!==false?safe(input.narrative):'',records,resources:permittedResources,
  sharing:{copy:sharing.enabled===true&&sharing.allowCopyLink!==false,qr:sharing.enabled===true&&story.showQrShare!==false},
  actions:allowed.map(key=>({key,...ACTIONS[key],destination:key==='pay_rent'?null:`${LINK}/actions?actionType=${key}&view=public`})),
  sources:[{label:'Existing Keepr asset record',scope:'Identity',authority:'Recorded; not independently verified'},{label:'Saved Public Settings',scope:'Purpose, visibility and enabled Actions',authority:'Configuration; not an access grant'}],
  gaps:['No item-level public history grant was established by this reader.','No individual resource publication grant was established by this reader.','This visitor view does not establish factory verification or a complete care history.'],
  contextRules:['Use only this public projection for this visitor.','Distinguish recorded facts, source statements and missing information.','A KAC, URL mode or session does not itself grant private access.','Proposals require review; changes require the existing authorized process.']};
}
module.exports={KAC,ASSET_ID,LINK,APPROVED_HERO,MODES,ACTIONS,projectPassport};
