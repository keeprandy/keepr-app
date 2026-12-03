import {coordinates} from './marineEnvironment.mjs';
import {environmentAssetType} from './assetEnvironment.mjs';
export const placeKinds={home:'Home',marina:'Marina',dealer:'Dealer',oem_hq:'OEM HQ',service:'Service facility',storage:'Storage site',garage:'Garage',slip:'Slip / berth',bay:'Storage bay',other:'Other place'};
export const placeUseStates={in_use:'In use',seasonal:'Seasonal use',closed:'Closed for the season',unknown:'Not confirmed'};
const uuid=/^[a-f\d]{8}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{12}$/i;
export function placePayload(input){
 const result={};for(const key of ['name','address','parent_place_id','source_asset_id','exposure','place_kind','use_status','routine_context'])result[key]=input[key]==null||String(input[key]).trim()===''?null:String(input[key]).trim();
 if(/^https?:\/\//i.test(result.name||''))throw Error('Give the Place a name; paste map links under the map reference.');
 if(!result.name||result.name.length>160)throw Error('Give this place a name under 160 characters.');
 result.place_kind=result.source_asset_id?'home':result.place_kind||'other';if(!Object.hasOwn(placeKinds,result.place_kind))throw Error('Choose a Place type.');if(result.use_status&&!Object.hasOwn(placeUseStates,result.use_status))throw Error('Choose a Place usage status.');
 if(result.routine_context?.length>2000)throw Error('Keep Place routine and reference notes under 2,000 characters.');
 if(result.address?.length>500)throw Error('Keep the address under 500 characters.');
 for(const key of ['parent_place_id','source_asset_id'])if(result[key]&&!uuid.test(result[key]))throw Error('Choose a saved place or home.');
 if(result.parent_place_id&&result.source_asset_id)throw Error('A spot belongs to a Place; link the home on the main Place.');
 if(result.source_asset_id||result.parent_place_id)result.address=null; // No duplicated address on a linked home or its spots.
 if(result.exposure&&!['outdoors','covered','indoor_unheated','indoor_heated','unknown'].includes(result.exposure))throw Error('Choose a listed protection option.');
 const lat=input.latitude==null||input.latitude===''?null:input.latitude,lon=input.longitude==null||input.longitude===''?null:input.longitude;
 if((lat===null)!==(lon===null))throw Error('Add both coordinates, or clear both.');const point=coordinates(lat,lon);result.latitude=point?.latitude??null;result.longitude=point?.longitude??null;
 return result;
}
// Project existing homes without copying their address into a new source of truth.
// Deterministic IDs match the additive SQL backfill; the projection itself never writes.
export function homePlaces(assets,stored=[]){
 const result=[...stored];for(const asset of assets){if(environmentAssetType(asset.type)!=='home'||asset.deleted_at||!asset.location?.trim())continue;if(result.some(p=>p.source_asset_id===asset.id))continue;result.push({id:asset.id,owner_id:asset.owner_id,source_asset_id:asset.id,name:asset.name||'Home',place_kind:'home',use_status:null,parent_place_id:null,address:null,latitude:null,longitude:null,exposure:null,source:'home_asset_projection'});}return result;
}
export function resolvePlace(id,places,assets){
 if(!id)return null;const visited=new Set(),chain=[];let next=id;
 while(next){if(visited.has(next)||chain.length>=8)return {id,unavailable:true,label:'Place needs checking',address:null,latitude:null,longitude:null};visited.add(next);const p=places.find(p=>p.id===next);if(!p)return {id,unavailable:true,label:'Place unavailable',address:null,latitude:null,longitude:null};chain.push(p);next=p.parent_place_id;}
 const leaf=chain[0],source=chain.find(p=>p.source_asset_id);const asset=source?assets.find(a=>a.id===source.source_asset_id&&!a.deleted_at&&(!source.owner_id||a.owner_id===source.owner_id)):null;
 if(source&&!asset)return {id,unavailable:true,label:'Linked home unavailable',address:null,latitude:null,longitude:null};
 const point=chain.find(p=>p.latitude!=null&&p.longitude!=null);
 return {id,name:leaf.name,routine_context:leaf.routine_context||null,place_kind:leaf.place_kind||'other',use_status:leaf.use_status||chain.find(p=>p.use_status)?.use_status||null,use_status_inherited:!leaf.use_status&&chain.some(p=>p.use_status),label:[...chain].reverse().map(p=>p.name).join(' › '),address:source?asset.location||null:chain.find(p=>p.address)?.address||null,latitude:point?.latitude??null,longitude:point?.longitude??null,coordinate_source_id:point?.id||null,exposure:leaf.place_kind==='home'&&!leaf.parent_place_id?null:leaf.exposure||null,source_asset_id:source?.source_asset_id||null,inherited:chain.length>1,unavailable:false};
}
export function resolveAssetEnvironment(asset,record,places,assets){
 const raw={...(record||{})};const home=places.find(p=>p.source_asset_id===asset.id);
 if(!record&&home){raw.asset_id=asset.id;raw.current_place_id=home.id;raw.home_place_id=home.id;raw.source='home_asset_projection';}
 const out={...raw,_raw:raw};for(const role of ['current','home']){
  const id=raw[role+'_place_id'];if(!id)continue;const p=resolvePlace(id,places,assets);out[role+'_place']=p?.label||'Place unavailable';out[role+'_address']=p?.address||null;out[role+'_reference']=p;out[role==='current'?'latitude':'home_latitude']=p?.latitude??null;out[role==='current'?'longitude':'home_longitude']=p?.longitude??null;
  if(role==='current'&&!raw.exposure){out.exposure=p?.exposure||null;out.exposure_source=p?.exposure?'place':'unconfirmed';}
 }
 if(environmentAssetType(asset.type)==='home'&&out.current_reference?.source_asset_id===asset.id){out._fixed_home=true;out.property_exposure_legacy=out.exposure||null;out.exposure=null;out.exposure_source='space_specific';out.space_conditions=places.filter(p=>p.id!==out.current_place_id&&resolvePlace(p.id,places,assets)?.source_asset_id===asset.id).map(p=>({place_id:p.id,name:p.name,exposure:p.exposure||null}));}
 return Object.keys(raw).length?out:null;
}

// Filter the visible list only; keep the complete hierarchy for address resolution and editing.
export function filterEnvironmentPlaces(places,assets,records,{kind='all',query=''}={}){
 const terms=String(query).trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
 const assetNames=new Map(assets.map(a=>[a.id,a.name||'']));
 return places.filter(place=>{
  if(kind==='spaces'?!place.parent_place_id:kind!=='all'&&(place.place_kind||'other')!==kind)return false;
  if(!terms.length)return true;
  const resolved=resolvePlace(place.id,places,assets);
  const linked=records.filter(r=>r.current_place_id===place.id||r.home_place_id===place.id).map(r=>assetNames.get(r.asset_id));
  const text=[place.name,resolved?.label,resolved?.address,placeKinds[place.place_kind||'other'],...linked].filter(Boolean).join(' ').toLocaleLowerCase();
  return terms.every(term=>text.includes(term));
 });
}
