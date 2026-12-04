import { projectOwnershipCalendar } from './ownershipCalendar.mjs';

export const OWNER_HUB_GROUPS = ['all','home','vehicles','boats','others'];
export function assetGroup(type) { return ({home:'home',property:'home',vehicle:'vehicles',car:'vehicles',boat:'boats',marine:'boats'})[type] || 'others'; }
export function ownerHubRows(data) {
  const moves=new Map((data.planNextMoves||[]).map(move=>[move.action_id,move]));
  const assets=new Map(data.assets.map(asset=>[asset.id,asset]));
  const actions=data.actions.filter(action=>assets.has(action.asset_id)).map(action=>({...action,assetLabel:assets.get(action.asset_id).name,category:({home:'home',vehicles:'garage',boats:'boat',others:'other'})[assetGroup(assets.get(action.asset_id).type)]}));
  const scheduledDueAt=action=>action.timing?.state==='estimated'||action.timing?.state==='pending'||action.timing?.state==='not_established'?null:action.due_at;
  const estimatedDueAt=action=>action.timing?.estimated_due_at||null;
  const openIds=new Set(actions.filter(a=>['open','pending','in_progress'].includes(a.status)).map(a=>a.id));
  return projectOwnershipCalendar(actions,{scheduledDueAt,estimatedDueAt,timeZone:data.timeZone||Intl.DateTimeFormat().resolvedOptions().timeZone}).map(row=>{
    const source=actions.find(action=>action.id===row.id);
    const plan=(data.plans||[]).find(p=>p.status==='active'&&(p.actionIds||[]).includes(row.id));
    return {...row,planMove:source.calendarAppointment?null:moves.get(row.id)||null,timing:source.hullVisit?(source.hullVisit.status==='confirmed'?'Confirmed':'Pending confirmation'):source.calendarStatus==='tentative'?'Tentative':row.timing,sourceEventId:source.sourceEventId||null,calendarAppointment:source.calendarAppointment||false,status:source.status,systemId:source.system_id||null,providerLabel:source.providerLabel||null,responsibleLabel:source.responsibleLabel||null,planId:source.calendarPlanId||plan?.id||null,planName:plan?.name||null,planPosition:source.planPosition||(plan?.actionIds||[]).indexOf(row.id)+1||null,nextInPlan:!!plan&&(plan.actionIds||[]).find(id=>openIds.has(id))===row.id};
  });
}
export function ownerHubAttention(rows,today) {
  const rank=row=>row.day&&row.day<today?0:row.status==='in_progress'?1:row.day?2:3;
  return [...rows].sort((a,b)=>rank(a)-rank(b)||(a.day||'9999').localeCompare(b.day||'9999')||(!a.day&&!b.day?String(a.planId||'').localeCompare(String(b.planId||''))||(a.planPosition??1000000)-(b.planPosition??1000000):0)||a.title.localeCompare(b.title));
}
export function ownerHubActionRoute({assetId,day,title='',actionId=null,systemId=null,planId=null}) {
  if(!assetId)throw new Error('Choose an asset');
  const params={assetId};
  if(actionId){params.reminderId=actionId;params.configure=false;if(planId)params.planId=planId;}
  else {
    if(!/^\d{4}-\d{2}-\d{2}$/.test(day)||new Date(`${day}T12:00:00Z`).toISOString().slice(0,10)!==day)throw new Error('Choose a valid date');
    params.prefill=JSON.stringify({asset_id:assetId,...(systemId?{system_id:systemId}:{}),title,due_at:day,has_time:false});
  }
  return '/CreateReminder?'+new URLSearchParams(params);
}
export function ownerHubAssetRoute(asset) {
  if(!asset?.id)throw new Error('Choose an asset');
  const group=assetGroup(asset.type),p=new URLSearchParams();
  if(group==='boats'){p.set('boatName',asset.name);return `/boat/${encodeURIComponent(asset.id)}/story?${p}`;}
  if(group==='home'){p.set('homeId',asset.id);p.set('homeName',asset.name);return '/HomeStory?'+p;}
  p.set(group==='vehicles'?'vehicleId':'assetId',asset.id);p.set(group==='vehicles'?'vehicleName':'assetName',asset.name);
  return (group==='vehicles'?'/VehicleStory?':'/OtherAssetStory?')+p;
}

export function ownerHubNextRows(rows,today,tab='attention') {
  return ownerHubAttention(rows,today).filter(row=>{
    const move=row.planMove;
    if(tab==='waiting')return move?.actor==='organization'&&move.first_shared;
    if(tab==='undated')return !row.day;
    if(tab==='upcoming')return row.day&&row.day>=today;
    if(move?.actor==='organization')return false;
    if(move?.owner_input_requested)return true;
    if(move?.actor==='owner'&&!row.nextInPlan)return false;
    return row.day ? row.day<=today : row.status==='in_progress'||!row.planId||row.nextInPlan;
  });
}

export function ownerHubAttentionTab(value) {
  return ['attention','upcoming','undated','waiting'].includes(value) ? value : 'attention';
}

export function ownerHubToday(timeZone=Intl.DateTimeFormat().resolvedOptions().timeZone,now=new Date()) {
  const parts=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now).map(part=>[part.type,part.value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}
