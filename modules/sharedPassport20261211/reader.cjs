const {validKac,validId}=require('./projection.cjs');
const DATABASE='jjzjuqxysucqutgjnrkk';
function publicClient(){
 const {createClient}=require('@supabase/supabase-js');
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
 .select('asset_id,kac_id,name,type,year,make,model,length_feet,hero_placement_id,public_config,legacy_config:extra_metadata->publicConfig,narrative:extra_metadata->>publicStoryNarrative')
 .eq('kac_id',kac).maybeSingle();
 if(error)throw Error('public_reader_unavailable');
 if(!data||data.kac_id!==kac)return null;
 const settings=data.public_config||data.legacy_config||{},story=settings.story||{};
 const result={identity:data,settings,narrative:data.narrative||'',timeline:[],resources:[],gallery:[],availability:{gallery:'hidden',timeline:'hidden'}};
 if(story.enabled!==true)return result;
 if(story.showGallery!==false){
  result.availability.gallery='unavailable';
  try{const {data:media,error:mediaError}=await client.functions.invoke('public-story-media',{body:{kac}});
   if(!mediaError&&Array.isArray(media?.media)){
    result.gallery=media.media.filter(m=>m.is_showcase===true).map(m=>({asset_id:data.asset_id,kac_id:kac,public_media_id:m.public_media_id,is_showcase:true,sort_order:m.sort_order}));
    result.availability.gallery='available';
   }
  }catch{}
 }
 if(story.showTimeline==='highlights_only'){
  result.availability.timeline='available';
  const grants=(Array.isArray(story.passportHighlights)?story.passportHighlights:[]).filter(g=>g.publication==='owner_reviewed_highlight_v1'&&validId(g.recordId)).slice(0,30);
  if(grants.length){
   try{const {data:rows,error:historyError}=await client.from('public_asset_story_timeline')
    .select('id,asset_id,kac_id,performed_at,document_count,photo_count').eq('kac_id',kac).eq('asset_id',data.asset_id).in('id',grants.map(g=>g.recordId)).order('performed_at',{ascending:false});
    if(historyError)result.availability.timeline='unavailable';
    else result.timeline=(rows||[]).filter(r=>r.asset_id===data.asset_id&&r.kac_id===kac).map(r=>{
     const grant=grants.find(g=>g.recordId===r.id);
     return {...r,public_share:{...grant,asset_id:data.asset_id,allowed:true,scope:'highlight',source_label:'Owner-selected timeline record'}};
    });
   }catch{result.availability.timeline='unavailable';}
  }
 }
 return result;
}
module.exports={DATABASE,publicClient,readPublicPassport};
