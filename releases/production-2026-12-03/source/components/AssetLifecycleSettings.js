import React,{useEffect,useMemo,useRef,useState}from'react';
import {ActivityIndicator,StyleSheet,Text,TextInput,TouchableOpacity,View}from'react-native';
import{ARCHIVE_REASONS}from'../lib/assetPortfolioProjection.mjs';
import{createAssetArchiveService}from'../lib/assetArchiveService.mjs';
import{supabase}from'../lib/supabaseClient';
import{colors}from'../styles/theme';
const isoToday=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const inputDate=d=>d?`${d.slice(5,7)}-${d.slice(8,10)}-${d.slice(0,4)}`:'';
export default function AssetLifecycleSettings({assetId,onSaved,onBusyChange,whileOwned=false}){
 const service=useMemo(()=>createAssetArchiveService(supabase),[]);
 const pending=useRef(false);
 const[row,setRow]=useState(null),[loading,setLoading]=useState(true),[busy,setBusy]=useState(false),[reason,setReason]=useState('sold'),[date,setDate]=useState(()=>inputDate(isoToday())),[error,setError]=useState(''),[notice,setNotice]=useState(''),[confirm,setConfirm]=useState(false);
 useEffect(()=>{let cancelled=false;setLoading(true);setError('');setConfirm(false);service.read(assetId).then(r=>{if(!cancelled){setRow(r);setReason(r.extra_metadata?.ownershipLifecycle?.archive?.reason||'sold');setDate(inputDate(r.extra_metadata?.ownershipLifecycle?.archive?.date||isoToday()))}}).catch(e=>{if(!cancelled)setError(e.message)}).finally(()=>{if(!cancelled)setLoading(false)});return()=>{cancelled=true}},[assetId,service]);
 async function save(archived){
  if(pending.current)return;
  pending.current=true;
  setBusy(true);
  onBusyChange?.(true);
  setError('');
  setNotice('');
  try{
   const match=/^(\d{2})-(\d{2})-(\d{4})$/.exec(date);
   if(archived&&!match)throw Error('Enter the date as MM-DD-YYYY.');
   const updated=await service.save(assetId,{
    archived,reason:whileOwned?'no_longer_tracking':reason,
    date:match?`${match[3]}-${match[1]}-${match[2]}`:null,
    expectedVersion:row.record_version,expectedStatus:row.status||'active',
   });
   setRow(updated);
   setConfirm(false);
   setNotice(archived?'Archived. Open it from Archived to see the same full Keepr Story.':'Restored to your active assets.');
   onSaved?.(updated);
  }catch(e){setError(e.message)}
  finally{
   pending.current=false;
   setBusy(false);
   onBusyChange?.(false);
  }
 }
 return <View style={s.card}><Text style={s.title}>Ownership status</Text>{loading?<ActivityIndicator color={colors.brandBlue}/>:<>
 {error?<Text accessibilityRole="alert"style={s.error}>{error}</Text>:null}{notice?<Text accessibilityRole="alert"style={s.success}>{notice}</Text>:null}
 {row?<><Text style={s.status}>{row.status==='archived'?'Archived':row.status==='active'||!row.status?'Active':row.status.replaceAll('_',' ')}</Text><Text style={s.text}>Archive keeps this asset and its full Keepr Story. It does not transfer ownership, change Public Settings or close Plans and Actions.</Text>
 {row.status==='archived'?<TouchableOpacity accessibilityRole="button"disabled={busy}onPress={()=>save(false)}style={s.secondary}><Text style={s.secondaryText}>Restore to Active</Text></TouchableOpacity>:row.status==='active'||!row.status?<>
 {!confirm?<TouchableOpacity accessibilityRole="button"onPress={()=>setConfirm(true)}style={s.secondary}><Text style={s.secondaryText}>Archive this asset</Text></TouchableOpacity>:<>
 {!whileOwned&&<><Text style={s.label}>Why are you archiving it?</Text><View style={s.wrap}>{ARCHIVE_REASONS.map(([key,label])=><TouchableOpacity key={key}accessibilityRole="radio"accessibilityState={{checked:reason===key}}disabled={busy}onPress={()=>setReason(key)}style={[s.reason,reason===key&&s.selected]}><Text style={{color:reason===key?'#fff':colors.textSecondary,fontSize:13}}>{label}</Text></TouchableOpacity>)}</View></>}
 <Text style={s.label}>Date · MM-DD-YYYY</Text><TextInput accessibilityLabel="Archive date"value={date}onChangeText={setDate}editable={!busy}style={s.input}/><View style={s.wrap}><TouchableOpacity accessibilityRole="button"disabled={busy}onPress={()=>save(true)}style={s.primary}><Text style={s.primaryText}>{busy?'Saving…':'Archive and keep records'}</Text></TouchableOpacity><TouchableOpacity accessibilityRole="button"disabled={busy}onPress={()=>setConfirm(false)}style={s.secondary}><Text style={s.secondaryText}>Cancel</Text></TouchableOpacity></View>
 </>}</>:<Text style={s.text}>Resolve this ownership state before changing archive status.</Text>}</>:null}
 </>}</View>;
}
const s=StyleSheet.create({card:{backgroundColor:'#fff',padding:16,borderWidth:1,borderColor:colors.border,borderRadius:14,gap:12,marginVertical:12},title:{fontSize:17,fontWeight:'700',color:colors.brandNavy},status:{fontSize:14,fontWeight:'600',color:colors.brandBlue},text:{fontSize:13,lineHeight:20,color:colors.textMuted},label:{fontSize:13,fontWeight:'600',color:colors.textPrimary},wrap:{flexDirection:'row',flexWrap:'wrap',gap:8},reason:{padding:10,borderWidth:1,borderColor:colors.border,borderRadius:9},selected:{backgroundColor:colors.brandNavy,borderColor:colors.brandNavy},input:{borderWidth:1,borderColor:colors.border,borderRadius:9,padding:12,fontSize:14,minHeight:44},primary:{backgroundColor:colors.brandBlue,padding:12,borderRadius:9,minHeight:44,justifyContent:'center'},primaryText:{color:'#fff',fontSize:13,fontWeight:'600',textAlign:'center'},secondary:{padding:12,borderRadius:9,borderWidth:1,borderColor:colors.border,minHeight:44,justifyContent:'center'},secondaryText:{color:colors.brandNavy,fontSize:13,fontWeight:'600',textAlign:'center'},error:{color:'#A12127',fontSize:13},success:{color:'#166534',fontSize:13}});
