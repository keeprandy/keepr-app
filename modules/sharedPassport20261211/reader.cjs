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
async function readPublicSourceManifest(kac){
 const response=await fetch('https://app.keeprhome.com/k/'+encodeURIComponent(kac)+'/source.json',{redirect:'error',signal:AbortSignal.timeout(6000),headers:{Accept:'application/json'}});
 if(!response.ok)throw Error('public_sources_unavailable');
 return response.json();
}
async function readPublicPassport(kac,client,options={}){
 if(!validKac(kac))return null;
 const live=!client;
 client=client||publicClient();
 const {data,error}=await client.from('public_asset_story_summary')
 .select('asset_id,kac_id,name,type,year,make,model,length_feet,hero_placement_id,public_config,legacy_config:extra_metadata->publicConfig,narrative:extra_metadata->>publicStoryNarrative')
 .eq('kac_id',kac).maybeSingle();
 if(error)throw Error('public_reader_unavailable');
 if(!data||data.kac_id!==kac)return null;
 const settings=data.public_config||data.legacy_config||{},story=settings.story||{};
 const result={identity:data,settings,narrative:data.narrative||'',timeline:[],resources:[],systems:[],gallery:[],availability:{gallery:'hidden',timeline:'hidden',systems:'not_shared',resources:'not_shared'}};
 if(story.enabled!==true)return result;
 // Reuse the existing anonymous source manifest. Never forward a session or its nested metadata.
 const sourceJob=(async()=>{if(story.showSystems!==false||story.showProof===true){
  const fetchSources=options.readSourceManifest||(live?readPublicSourceManifest:null);
  if(fetchSources){try{const manifest=await fetchSources(kac);
   if(manifest?.asset?.id!==data.asset_id||manifest.asset.kac!==kac||manifest.access?.authenticated!==false||manifest.access?.source_urls_include_private!==false)throw Error('wrong_source_projection');
   if(story.showSystems!==false){
    result.systems=(Array.isArray(manifest.systems)?manifest.systems:[]).slice(0,100).map(s=>({asset_id:data.asset_id,id:s.id,name:s.name,system_type:s.type,status:s.status}));
    result.availability.systems='available';
   }
   // A source's presence in legacy context is not proof of permission to publish it.
   // Keep resources empty until their explicit publication/sensitivity grant is available.
   if(story.showProof===true)result.availability.resources='not_shared';
  }catch{if(story.showSystems!==false)result.availability.systems='unavailable';}}
 }})();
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
 await sourceJob;
 return result;
}
module.exports={DATABASE,publicClient,readPublicPassport,readPublicSourceManifest};
