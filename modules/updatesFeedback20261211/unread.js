import React, { useEffect, useState } from 'react';
import { AppState, Text } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { supabase } from '../../lib/supabaseClient';

// Shared in-memory request per account; persisted read state lives in Postgres.
let cached={userId:null,count:0,at:0},pending=null;
const listeners=new Set();
export async function refreshProductUnread(userId,force=true){
  if(!userId){cached={userId:null,count:0,at:0};listeners.forEach(fn=>fn(cached));return;}
  if(!force&&cached.userId===userId&&Date.now()-cached.at<60000)return;
  if(pending?.userId===userId)return pending.promise;
  const promise=(async()=>{
    const {data,error}=await supabase.rpc('keepr_product_unread');
    const {data:session}=await supabase.auth.getSession();
    if(!error&&session?.session?.user?.id===userId){cached={userId,count:Number(data)||0,at:Date.now()};listeners.forEach(fn=>fn(cached));}
  })().catch(()=>{}).finally(()=>{if(pending?.promise===promise)pending=null;});
  pending={userId,promise};return promise;
}
export function ProductUpdatesBadge(){
  const {user}=useAuth();const [state,setState]=useState(cached);
  useEffect(()=>{
    listeners.add(setState);refreshProductUnread(user?.id,false);
    const subscription=AppState.addEventListener('change',next=>{if(next==='active')refreshProductUnread(user?.id,false);});
    return()=>{listeners.delete(setState);subscription.remove();};
  },[user?.id]);
  if(!user?.id||state.userId!==user.id||!state.count)return null;
  return <Text accessibilityLabel="New Keepr updates" style={{color:'#8ad5bf',fontSize:11,fontWeight:'700',marginLeft:8}}>●</Text>;
}
