// Owner-bound browser writes reuse systems.metadata.standard.relationships.keepr_pro_ids.
const object=value=>value&&typeof value==='object'&&!Array.isArray(value)?value:{};
exports.systemProviderIds=row=>{const m=object(row.metadata),s=object(m.standard),r=object(s.relationships);return Array.isArray(r.keepr_pro_ids)?r.keepr_pro_ids.filter(x=>typeof x==='string'):[];};
exports.loadSystemSelection=async function(client,assetIds,providerIds){
 const user=await client.auth.getUser();if(user.error||!user.data?.user?.id)throw Error('Sign in to Keepr again.');const owner=user.data.user.id;
 if(!providerIds?.length)throw Error('This company needs a saved Keepr Pro identity before Systems can be selected.');
 const providers=await client.from('keepr_pros').select('id').eq('user_id',owner).in('id',providerIds);if(providers.error||!providers.data.length)throw Error('Open the System editor to manage this shared company relationship.');providerIds=providers.data.map(p=>p.id);
 if(!assetIds.length)return {owner,rows:[],providerIds};
 const assets=await client.from('assets').select('id').eq('owner_id',owner).in('id',assetIds);if(assets.error)throw Error('Could not verify your Assets.');
 if(!assets.data.length)return {owner,rows:[],providerIds};
 const systems=await client.from('systems').select('id,asset_id,name,metadata').in('asset_id',assets.data.map(a=>a.id));if(systems.error)throw Error('Could not load your Systems.');
 return {owner,rows:systems.data,providerIds};
};
exports.saveSystemSelection=async function(client,snapshot,selected){
 const chosen=new Set(selected),known=new Set(snapshot.rows.map(s=>s.id));if([...chosen].some(id=>!known.has(id)))throw Error('Selection contains a System outside your Assets.');
 const results={saved:[],failed:[]};
 for(const row of snapshot.rows){
  if(row.legacyLocked)continue;
  const ids=exports.systemProviderIds(row),before=ids.some(id=>snapshot.providerIds.includes(id)),after=chosen.has(row.id);if(before===after)continue;
  try{
   const u=await client.auth.getUser();if(u.error||u.data?.user?.id!==snapshot.owner)throw Error('Your session changed. Reload before saving.');
   const provider=await client.from('keepr_pros').select('id').eq('user_id',snapshot.owner).eq('id',snapshot.providerIds[0]).maybeSingle();if(provider.error||!provider.data)throw Error('This saved provider relationship is no longer available.');
   const owned=await client.from('assets').select('id').eq('owner_id',snapshot.owner).eq('id',row.asset_id).maybeSingle();if(owned.error||!owned.data)throw Error('This Asset is no longer owned by your account.');
   const m=object(row.metadata),standard=object(m.standard),relationships=object(standard.relationships);
   const nextIds=ids.filter(id=>!snapshot.providerIds.includes(id));if(after)nextIds.push(snapshot.providerIds[0]);
   const metadata={...m,standard:{...standard,relationships:{...relationships,keepr_pro_ids:[...new Set(nextIds)]}}};
   let q=client.from('systems').update({metadata}).eq('id',row.id).eq('asset_id',row.asset_id);
   q=row.metadata==null?q.is('metadata',null):q.eq('metadata',JSON.stringify(row.metadata));
   const result=await q.select('id').maybeSingle();if(result.error)throw Error('Could not save this System.');if(!result.data)throw Error('This System changed elsewhere. Reload before saving.');
   results.saved.push(row.id);
  }catch(e){results.failed.push({id:row.id,name:row.name,error:e.message});}
 }
 return results;
};
