// Presentation of already-authorized assets. This module never grants access or changes records.
export const PORTFOLIO_VIEWS = [
 {key:'active',label:'Active'}, {key:'archived',label:'Archived'},
 {key:'handoffs',label:'Handoffs'}, {key:'collaborations',label:'Collaborations'},
];
export function normalizePortfolioView(value){return PORTFOLIO_VIEWS.some(x=>x.key===value)?value:'active'}
export function authorizedAssetRow(row){
 if(!row?.asset?.id)return null;
 return {...row.asset,keepr_access:{indicator:row.access_indicator||null,organization_id:row.access_org_id||null,organization_name:row.access_org_name||null}};
}
export function assetPortfolioProjection(asset={},userId){
 const owned=!!userId&&asset.owner_id===userId;
 const access=asset.keepr_access||{};
 const collaborated=!!userId&&!owned&&['direct_steward','org_steward'].includes(access.indicator);
 const status=String(asset.status||'active').toLowerCase();
 const mode=asset.extra_metadata?.publicConfig?.actions?.mode||'inquiry';
 return {id:asset.id,status,owned,collaborated,
  active:owned&&status!=='archived'&&!asset.deleted_at,
  archived:owned&&status==='archived'&&!asset.deleted_at,
  collaborations:collaborated&&!asset.deleted_at,
  // A status is not evidence of an incoming/outgoing request. Requests come from the existing handoff readers.
  handoffs:false,publicPurpose:mode,assetUse:asset.asset_mode||'personal',
  role:owned?'owner':collaborated?(access.indicator==='org_steward'?'team_or_organization':'steward'):'unclassified',
  archiveReason:status==='archived'?asset.extra_metadata?.ownershipLifecycle?.archive?.reason||null:null,
 };
}
export function portfolioAssets(assets,userId,view='active'){
 const key=normalizePortfolioView(view);
 return (assets||[]).filter(a=>assetPortfolioProjection(a,userId)[key]);
}
export function portfolioCounts(assets,userId){return Object.fromEntries(PORTFOLIO_VIEWS.map(({key})=>[key,portfolioAssets(assets,userId,key).length]))}
export const ARCHIVE_REASONS=[['sold','Sold'],['totaled','Totaled'],['transferred','Transferred'],['donated','Donated'],['no_longer_tracking','No longer tracking']];
export function archiveStatusPatch(asset,{archived,reason,date,actorId}){
 if(!actorId||asset.owner_id!==actorId)throw Error('Only the current owner can change this asset’s archive status.');
 if(!['active','archived'].includes(asset.status||'active'))throw Error('Resolve the current ownership or handoff state before archiving.');
 if(archived&&(!ARCHIVE_REASONS.some(x=>x[0]===reason)||!/^\d{4}-\d{2}-\d{2}$/.test(date||'')))throw Error('Choose an archive reason and date.');
 if(archived){const d=new Date(`${date}T12:00:00Z`);if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==date)throw Error('Choose a valid archive date.');}
 const metadata=asset.extra_metadata||{};
 if(typeof metadata!=='object'||Array.isArray(metadata))throw Error('This asset’s saved settings need review before archiving.');
 const lifecycle=metadata.ownershipLifecycle||{};
 return {status:archived?'archived':'active',extra_metadata:{...metadata,ownershipLifecycle:{...lifecycle,
  ...(archived?{archive:{reason,date,reported_by:actorId}}:{last_archive:lifecycle.archive||lifecycle.last_archive||null,archive:null})}}};
}
