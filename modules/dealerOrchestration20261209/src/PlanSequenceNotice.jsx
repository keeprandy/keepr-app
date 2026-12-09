import React,{useState} from 'react';
import {View,Text,TouchableOpacity} from 'react-native';
import {dayLabel} from './orchestration.mjs';
export default function PlanSequenceNotice({assessment,onOpenStep}){
 const [earlier,setEarlier]=useState(false),a=assessment;
 return <View style={{padding:20,gap:10,backgroundColor:'#eef7f3',borderWidth:1,borderColor:'#c3dfd3',borderRadius:14,marginVertical:12}}>
  <Text style={{fontSize:11,letterSpacing:1,color:'#456d60'}}>KAI · CARE OUTLOOK · AS OF {dayLabel(a.asOf)}</Text>
  <Text accessibilityRole="header" style={{fontSize:25,fontWeight:'800',color:'#183e41'}}>{a.phase}</Text>
  {!!a.phaseBasis&&<Text style={{fontSize:12,color:'#526776'}}>{a.phaseBasis}</Text>}
  <Text style={{fontSize:17,fontWeight:'700',color:'#204c50'}}>{a.nextLabel}: {a.next?.title||'Timing to agree'}{a.nextDay?' · '+dayLabel(a.nextDay):''}</Text>
  <Text>{a.actionNow}.</Text>
  {a.planningDay&&<View style={{padding:13,gap:7,backgroundColor:'white',borderRadius:9}}><Text style={{fontWeight:'700'}}>Start coordinating around {dayLabel(a.planningDay)}</Text><Text>{a.ownerPrompt}</Text><Text style={{fontSize:12,color:'#526776'}}>{a.planningSource} · {a.leadMonths} months before planned care. The planned date is not a confirmed appointment.</Text></View>}
  {a.blocked&&<Text>Readiness depends on an unfinished linked step. Coordinate that dependency before confirming service.</Text>}
  {a.next&&onOpenStep&&<TouchableOpacity accessibilityRole="button" onPress={()=>onOpenStep(a.next)} style={{padding:12,backgroundColor:'#dceee7',borderRadius:8}}><Text style={{fontWeight:'700',color:'#245b50'}}>Review next planned care</Text></TouchableOpacity>}
  {!!a.reviews.length&&<><TouchableOpacity accessibilityRole="button" onPress={()=>setEarlier(v=>!v)}><Text style={{fontSize:12,color:'#6d6b57'}}>{earlier?'Hide':'Review'} {a.reviews.length} earlier record {a.reviews.length===1?'gap':'gaps'}</Text></TouchableOpacity>{earlier&&a.reviews.map(r=><View key={r.id}><Text style={{fontWeight:'700'}}>{r.title} · {dayLabel(r.day)}</Text><Text>{r.reason}</Text></View>)}</>}
 </View>;
}
