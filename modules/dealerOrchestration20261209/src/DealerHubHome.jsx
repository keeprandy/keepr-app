import React,{useEffect,useState} from 'react';
import {ScrollView,View,Text,TouchableOpacity} from 'react-native';
import DealerHubCalendar from './DealerHubCalendar';
import PartnerConnectionRequests from './PartnerConnectionRequests';
import {supabase} from '../lib/supabaseClient';
import {dayLabel} from './orchestration.mjs';
export default function DealerHubHome({navigation,workspace,route}){
 const org=route?.params?.organizationId||workspace?.organization_id||workspace?.org_id;
 const [day,setDay]=useState(()=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/Detroit'}).format(new Date()));
 const [asset,setAsset]=useState(route?.params?.assetId||null),[agenda,setAgenda]=useState(null),scope={organizationId:org,workspaceId:'org:'+org};
 useEffect(()=>{let active=true;setAgenda(null);supabase.rpc('fleet_ops_plan_schedule',{p_org:org,p_day:day,p_asset:asset}).then(({data,error})=>{if(active&&!error)setAgenda({org,day,asset,data});});return()=>{active=false;};},[org,day,asset]);
 const open=(screen,params={})=>navigation.navigate('KeeprSpaceModule',{screen,params:{...scope,...params}});
 const links=[['Work queue','KeeprSpaceFleet',{fleetOpsView:'work'}],['Fleet & owners','KeeprSpaceFleet',{fleetOpsView:'cx'}],['People','KeeprSpaceFleet',{fleetOpsView:'people'}],['Messages','KeeprSpaceMessages',{}],['Plans','KeeprSpacePlaybooks',{}]];
 return <ScrollView style={{flex:1,backgroundColor:'#f5f8f9'}} contentContainerStyle={{padding:20,gap:17}}>
  <View style={{gap:6}}><Text style={{fontSize:12,letterSpacing:1,color:'#557480'}}>KEEPR · OWNERSHIP HUB</Text><Text accessibilityRole="header" style={{fontSize:29,fontWeight:'800',color:'#183f50'}}>{workspace?.display_name||workspace?.name||'Dealer Hub'}</Text><Text style={{color:'#526776'}}>Your boats. Your team. Your owners. The care you lead, together.</Text><Text style={{fontSize:12,color:'#526776'}}>As of {dayLabel(new Intl.DateTimeFormat('en-CA',{timeZone:'America/Detroit'}).format(new Date()))}</Text></View>
  <View style={{flexDirection:'row',flexWrap:'wrap',gap:8}}>{links.map(([label,screen,params])=><TouchableOpacity key={label} accessibilityRole="button" onPress={()=>open(screen,params)} style={{padding:12,minHeight:44,backgroundColor:'white',borderWidth:1,borderColor:'#d4e3e5',borderRadius:9}}><Text style={{fontWeight:'700',color:'#245c68'}}>{label}</Text></TouchableOpacity>)}</View>
  <DealerHubCalendar organizationId={org} navigation={navigation} assetId={asset} day={day} onDay={setDay} schedule={agenda?.org===org&&agenda?.day===day&&agenda?.asset===asset?agenda.data:null} onOpen={item=>open('KeeprProActionDetail',{assetId:item.asset_id,actionId:item.action_id,sharedPlanId:item.plan_id,fromDealerHub:true})}/>
  <PartnerConnectionRequests organizationId={org}/>
 </ScrollView>;
}
