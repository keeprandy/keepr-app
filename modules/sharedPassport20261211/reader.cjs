const {createClient}=require('@supabase/supabase-js');
const {validKac}=require('./projection.cjs');
const DATABASE='jjzjuqxysucqutgjnrkk';
function publicClient(){
 const url=process.env.EXPO_PUBLIC_SUPABASE_URL||process.env.SUPABASE_URL,key=process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY||process.env.SUPABASE_ANON_KEY;
 if(url!==`https://${DATABASE}.supabase.co`||!key)throw Error('public_reader_not_configured');
 let role;try{role=JSON.parse(Buffer.from(key.split('.')[1],'base64url')).role}catch{}
 if(role!=='anon')throw Error('public_reader_not_configured');
 return createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});
}
async function readPublicPassport(kac,client){
 if(!validKac(kac))return null;
 client=client||publicClient();
 const {data,error}=await client.from('public_asset_story_summary')
 .select('asset_id,kac_id,name,type,year,make,model,length_feet,hero_placement_id,allowed_actions,public_config,legacy_config:extra_metadata->publicConfig,narrative:extra_metadata->>publicStoryNarrative')
 .eq('kac_id',kac).maybeSingle();
 if(error)throw Error('public_reader_unavailable');
 if(!data||data.kac_id!==kac)return null;
 return {identity:data,settings:data.public_config||data.legacy_config||{},narrative:data.narrative||'',timeline:[],resources:[]};
}
module.exports={DATABASE,publicClient,readPublicPassport};
