import React,{useEffect,useState} from 'react';
import {View,Text} from 'react-native';
import {supabase} from '../lib/supabaseClient';
import OriginalIdentity from './OriginalIdentity';
export default function ActionIdentity(props){
 const org=props.organizationId,id=props.assetId||props.asset?.id,[snapshot,setSnapshot]=useState(null),[failed,setFailed]=useState(false);
 useEffect(()=>{let active=true;setSnapshot(null);setFailed(false);if(org&&id)supabase.rpc('fleet_ops_read',{p_org:org,p_view:'fleet',p_filter:{asset_id:id},p_limit:1}).then(({data,error})=>{if(!active)return;if(error){setFailed(true);return;}const boat=data?.items?.find(b=>b.id===id);if(boat)setSnapshot({org,id,boat});},()=>{if(active)setFailed(true);});return()=>{active=false;};},[org,id]);
 const boat=snapshot?.org===org&&snapshot?.id===id?snapshot.boat:null;
 return <View style={{gap:10}}><OriginalIdentity {...props}/>{boat&&<View style={{padding:16,borderRadius:12,backgroundColor:'#edf6f4',gap:5}}><Text style={{fontSize:16,fontWeight:'700',color:'#183d51'}}>{boat.name} · {boat.owner_name||'Owner not recorded'}</Text><Text style={{color:'#526776'}}>{[boat.kac_id,boat.serial_number&&'HIN '+boat.serial_number,typeof boat.location==='string'&&boat.location].filter(Boolean).join(' · ')}</Text><Text style={{fontSize:12,color:'#526776'}}>Care stays connected to this boat and its owner.</Text></View>}{failed&&<Text style={{fontSize:12,color:'#8a5722'}}>Boat relationship details could not be refreshed.</Text>}</View>;
}
