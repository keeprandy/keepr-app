const {createClient}=require('@supabase/supabase-js');
const {KAC,ASSET_ID}=require('./projection.cjs');
const DATABASE='jjzjuqxysucqutgjnrkk';
// Anonymous public view only. Never forward an incoming session or use a service key.
function publicClient(){
 const url=process.env.EXPO_PUBLIC_SUPABASE_URL||process.env.SUPABASE_URL;
 const key=process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY||process.env.SUPABASE_ANON_KEY;
 if(url!==`https://${DATABASE}.supabase.co`||!key)throw Error('public_reader_not_configured');
 let role;try{role=JSON.parse(Buffer.from(key.split('.')[1],'base64url')).role}catch{}
 if(role!=='anon')throw Error('public_reader_not_configured');
 return createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});
}
async function readPublicPassport(client=publicClient()){
 const {data,error}=await client.from('public_asset_story_summary')
  .select('asset_id,kac_id,name,type,year,make,model,length_feet,hero_placement_id,public_config,legacy_config:extra_metadata->publicConfig,narrative:extra_metadata->>publicStoryNarrative')
  .eq('kac_id',KAC).maybeSingle();
 if(error)throw Error('public_reader_unavailable');
 if(!data||data.asset_id!==ASSET_ID||data.kac_id!==KAC)return null;
 const settings=data.public_config||data.legacy_config||{};
 // Legacy timeline/public AI rows do not establish item-level publication consent.
 // Do not fetch history, relationships or attachments merely to hide them later.
 return {identity:data,settings,narrative:data.narrative||'',timeline:[],resources:[],dataSource:'live public summary and saved public configuration; no private history read'};
}
module.exports={DATABASE,publicClient,readPublicPassport};
