// Local-only review harness. Uses the production components and candidate SQL;
// actor switching is a fixture convenience, never an authentication mechanism.
import React,{useMemo,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {View,Text,Pressable,ScrollView} from 'react-native';
import {AdminUpdatesView,UpdatesView} from './UpdatesViews';
import {offlineService} from './preview-offline';

const methods={feed:['feed',before=>({p_before:before||null})],submit:['submit_feedback',v=>({p_request_id:v.requestId,p_kind:v.kind,p_title:v.title,p_message:v.message})],
  post:['post',id=>({p_id:id})],retryAlert:['admin_retry_alert',id=>({p_id:id})],
  markRead:['mark_read',id=>({p_post_id:id})],setEmail:['set_email',enabled=>({p_enabled:enabled})],feedback:['admin_feedback',before=>({p_before:before||null})],
  setStatus:['admin_status',(id,status,previous)=>({p_id:id,p_status:status,p_previous_status:previous})],posts:['admin_posts',()=>({})],
  save:['admin_save',v=>({p_title:v.title,p_body:v.body,p_id:v.id||null,p_version:v.version||null})],publish:['admin_publish',(id,version)=>({p_id:id,p_version:version})],notify:['admin_notify',(id,queue=false)=>({p_id:id,p_queue:queue})]};
function App(){
  const [actor,setActor]=useState('owner'),[tab,setTab]=useState('owner');
  const service=useMemo(()=>process.env.KEEPR_OFFLINE_REVIEW==='true'?offlineService(actor):Object.fromEntries(Object.entries(methods).map(([method,[rpc,args]])=>[method,async(...values)=>{
    const response=await fetch('/rpc',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({actor,rpc,args:args(...values)})});
    const result=await response.json();if(result.error){const e=Error(result.error);e.code=result.code;throw e;}return result.data;
  }])),[actor]);
  return <View style={{height:'100%',backgroundColor:'#f5f6f8'}}>
    <View style={{backgroundColor:'#fff8e7',padding:12,borderBottomWidth:1,borderColor:'#ecd7a6'}}><Text style={{fontSize:13,color:'#6b4e0d',textAlign:'center'}}>Local review · synthetic users and data · no real emails or production changes</Text></View>
    <View style={{flexDirection:'row',flexWrap:'wrap',justifyContent:'center',gap:12,padding:12,backgroundColor:'white'}}>
      {[['owner','Owner preview'],['admin','Keepr Admin'],['other','Other user']].map(([key,label])=><Pressable accessibilityRole="button" key={key} onPress={()=>{setActor(key);setTab(key==='admin'?'admin':'owner');}} style={{minHeight:44,padding:12,borderRadius:10,backgroundColor:actor===key?'#131a44':'#eef1f5'}}><Text style={{color:actor===key?'white':'#131a44',fontWeight:'600'}}>{label}</Text></Pressable>)}
    </View>
    {tab==='admin'?<ScrollView contentContainerStyle={{padding:20,maxWidth:940,width:'100%',alignSelf:'center'}}><Text accessibilityRole="header" style={{fontSize:28,fontWeight:'800',color:'#131a44',marginVertical:15}}>Keepr Admin · Updates & feedback</Text><AdminUpdatesView key={actor} service={service}/></ScrollView>:<UpdatesView key={actor} service={service} postId={new URLSearchParams(location.search).get('postId')}/>}
  </View>;
}
createRoot(document.getElementById('root')).render(<App/>);
