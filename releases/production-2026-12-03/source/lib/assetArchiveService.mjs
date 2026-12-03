import {archiveStatusPatch}from'./assetPortfolioProjection.mjs';
// Uses the existing canonical assets row and ordinary owner RLS. No new ownership model.
export function createAssetArchiveService(db){
 async function actor(){const{data,error}=await db.auth.getUser();if(error||!data?.user?.id)throw Error('Sign in to manage this asset.');return data.user.id}
 async function read(assetId){const id=await actor();const{data,error}=await db.from('assets').select('id,name,type,owner_id,status,record_version,extra_metadata').eq('id',assetId).eq('owner_id',id).is('deleted_at',null).maybeSingle();if(error)throw error;if(!data)throw Error('Current owner access is required.');return data}
 async function save(assetId,options){const id=await actor();const current=await read(assetId);
  if(options.expectedVersion!==current.record_version||options.expectedStatus!==(current.status||'active'))throw Error('This asset changed. Reload before saving.');
  const patch=archiveStatusPatch(current,{...options,actorId:id});
  let query=db.from('assets').update(patch).eq('id',assetId).eq('owner_id',id).eq('record_version',current.record_version).eq('status',current.status||'active').is('deleted_at',null);
  query=current.extra_metadata==null?query.is('extra_metadata',null):query.eq('extra_metadata',JSON.stringify(current.extra_metadata));
  const{data,error}=await query.select('id,name,type,owner_id,status,record_version,extra_metadata').maybeSingle();if(error)throw error;if(!data)throw Error('This asset changed. Reload before saving.');return data;
 }
 return{read,save};
}
