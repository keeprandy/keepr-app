// One allowlisted public projection. A URL, session or mode is never a grant.
const KAC = 'BOAT-2008-3BOZ95';
const ASSET_ID = '9733c254-579b-47ab-8b51-593b1d44f8fa';
const LINK = `https://app.keeprhome.com/k/${KAC}`;
const IDENTITY = Object.freeze({asset_id:ASSET_ID,kac_id:KAC,name:'2009 Harris Kayot',year:2009,make:'Harris',model:'Kayot V220i',length_feet:22});
const HERO = 'https://app.keeprhome.com/api/public-media/ad71431e-6061-4b33-aab1-ac406b16c058';
// Read-only preview snapshot of controls observed December 10. Not an asset update.
const SETTINGS = Object.freeze({story:{enabled:true,showHero:true,showNarrative:true,showGallery:true,showSystems:true,showProof:false,showProofBadges:true,showQrShare:true,showFooterCta:true,showLocation:true,showFinancials:false,showTimeline:'hidden'},actions:{enabled:true,mode:'current_story',actionsEnabled:['request_info','request_service','submit_quote']},sharing:{enabled:true,allowPrintSticker:true,allowCopyLink:true,allowShareLink:true}});
// Deliberately hostile synthetic timeline fixtures; never presented as this boat's history.
const FIXTURE_ROWS = [
 {id:'synthetic-private-billing',asset_id:ASSET_ID,title:'SYNTHETIC billing deposit',performed_at:'2026-01-01',record_scope:'current',notes:'SYNTHETIC private details',verified:true},
 {id:'synthetic-private-pickup',asset_id:ASSET_ID,title:'SYNTHETIC pickup location',performed_at:'2026-01-02',record_scope:'current'},
];
function projectPassport({identity=IDENTITY,settings=SETTINGS,timeline=FIXTURE_ROWS,hero=HERO}={}) {
 const story=settings?.story||{},sharing=settings?.sharing||{};
 if(story.enabled!==true)return null;
 const records=[];
 // This legacy timeline view has no per-record audience assertion. Do not infer
 // publication from record_scope=current, verification, evidence or asset ownership.
 // An adapter may supply this assertion ONLY after an existing grant is checked.
 if(story.showTimeline==='highlights_only')for(const row of timeline){
  if(row.asset_id!==identity.asset_id||row.public_share?.allowed!==true||row.public_share?.scope!=='highlight'||row.public_share?.asset_id!==identity.asset_id)continue;
  if(!row.public_share?.title||!row.performed_at)continue;
  // Field-specific permission is mandatory, including metadata in titles.
  if(row.public_share.sensitivity?.some(kind=>({financials:story.showFinancials,location:story.showLocation,person:story.showOwnerName,attachment:story.showProof}[kind]!==true)))continue;
  records.push({id:row.id,title:row.public_share.title,date:row.performed_at,source:row.public_share.source_label||'Shared timeline record',verified:false});
 }
 return {schema:'keepr.passport.public.v1',preview:true,data:'approved identity and hero; synthetic hidden records',purpose:'current_story',viewer:'visitor',identity:{asset_id:identity.asset_id,kac_id:identity.kac_id,name:identity.name,year:identity.year,make:identity.make,model:identity.model,length_feet:identity.length_feet},keeprLink:LINK,hero:story.showHero===true?hero:null,records,sharing:{qr:story.showQrShare===true&&sharing.enabled===true,copy:sharing.enabled===true&&sharing.allowCopyLink===true},actions:settings.actions?.enabled===true?(settings.actions.actionsEnabled||[]).filter(key=>['request_info','request_service','submit_quote','submit_proposal','pay_rent'].includes(key)).map(key=>({key,label:({request_info:'Ask a question',request_service:'Request service',submit_quote:'Submit a quote',submit_proposal:'Submit a proposal',pay_rent:'Pay rent'})[key],availableInPreview:false})):[],limitations:['Current preview has no owner-approved public timeline highlights.','Visitor preview uses the same public projection regardless of session or URL parameters.']};
}
module.exports={KAC,ASSET_ID,LINK,IDENTITY,HERO,SETTINGS,FIXTURE_ROWS,projectPassport};
