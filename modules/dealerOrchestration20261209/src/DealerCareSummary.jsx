import FleetAttention from './FleetAttention';
import React,{useEffect,useState} from 'react';
import {View,Text,TouchableOpacity} from 'react-native';
import {supabase} from '../lib/supabaseClient';
import {readOrchestration,dayLabel} from './orchestration.mjs';
export default function DealerCareSummary({organizationId:org,assetId=null,navigation}){
 const [snapshot,setSnapshot]=useState(null),[error,setError]=useState('');
 useEffect(()=>{let active=true;setSnapshot(null);setError('');readOrchestration((n,a)=>supabase.rpc(n,a),org,{asset:assetId}).then(data=>{if(active)setSnapshot({org,assetId,data});}).catch(e=>{if(active)setError(e.message);});return()=>{active=false;};},[org,assetId]);
 const data=snapshot?.org===org&&snapshot?.assetId===assetId?snapshot.data:null;
 const go=plan=>navigation.navigate('KeeprSpaceModule',{screen:'KeeprSpacePlaybooks',params:{organizationId:org,workspaceId:'org:'+org,assetId:plan.asset_id,playbookId:plan.plan_id}});
 return <View><FleetAttention organizationId={org} navigation={navigation}/><View style={{padding:20,gap:12,borderRadius:14,backgroundColor:'#eef7f3',borderWidth:1,borderColor:'#c3dfd3'}}><Text accessibilityRole="header" style={{fontSize:21,fontWeight:'800',color:'#20494c'}}>KAI · Fleet care outlook</Text>{!data&&!error&&<Text>Reading care phases and planning windows…</Text>}{!!error&&<Text accessibilityRole="alert">{error}</Text>}{data&&<><Text>{data.plans.filter(p=>p.care.bucket==='active').length} active care · {data.plans.filter(p=>p.care.bucket==='planning').length} planning windows open · {data.plans.filter(p=>p.care.bucket==='upcoming').length} future care</Text>{data.plans.slice(0,5).map(plan=><TouchableOpacity key={plan.plan_id} accessibilityRole="button" onPress={()=>go(plan)} style={{padding:13,gap:5,borderRadius:9,backgroundColor:'white'}}><Text style={{fontWeight:'700'}}>{plan.asset_name} · {plan.care.phase}</Text><Text>{plan.care.nextLabel}: {plan.care.next?.title||'Timing to agree'} · {dayLabel(plan.care.nextDay)}</Text>{plan.care.planningDay&&<Text>Start coordinating around {dayLabel(plan.care.planningDay)} · {plan.care.actionNow}</Text>}</TouchableOpacity>)}<Text style={{fontSize:12,color:'#526776'}}>Reviewing {data.boats.length} of {data.fleet_total} connected boats{data.has_more?' · open the Hub for more':''}. Status is based on recorded care context.</Text></>}</View></View>;
}
