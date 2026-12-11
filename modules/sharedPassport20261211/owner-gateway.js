// Authored addition inside the released AssetEnablementCard factory (module 1562).
// Existing React Native imports, hooks, KAC resolver and URL opener are reused.
function PassportGateway(props) {
  const asset=props.asset||{},kac=(0,p.assetKacId)(asset),auth=(0,h.useAuth)();
  const [expanded,setExpanded]=(0,n.useState)(false),[message,setMessage]=(0,n.useState)('');
  const isOwner=!!auth.user?.id&&asset.owner_id===auth.user.id;
  const initialConfig=asset.public_config||asset.extra_metadata?.publicConfig||{};
  const [config,setConfig]=(0,n.useState)(initialConfig);
  (0,o.useFocusEffect)((0,n.useCallback)(()=>{
    let cancelled=false;
    if(asset.id&&auth.user?.id)(async()=>{
      const result=await r(407).supabase.from('assets').select('public_config:extra_metadata->publicConfig').eq('id',asset.id).maybeSingle();
      if(!cancelled&&!result.error&&result.data)setConfig(result.data.public_config||{});
    })().catch(()=>{});
    return()=>{cancelled=true;};
  },[asset.id,auth.user?.id]));
  const publicOn=config.story?.enabled===true;
  const name=asset.name||'This asset',kind=asset.type||'other';
  const canonical=kac?'https://app.keeprhome.com/k/'+encodeURIComponent(kac):'';
  const labelStyle={fontSize:12,fontWeight:'600',color:'#243d51'};
  function button(label,fn,primary=false,disabled=false){return(0,T.jsx)(f.default,{accessibilityRole:'button',accessibilityLabel:label,onPress:fn,disabled,style:{paddingHorizontal:13,paddingVertical:11,borderWidth:1,borderColor:primary?'#183147':'#dbe2e7',borderRadius:8,backgroundColor:primary?'#183147':'#fff',opacity:disabled ? 0.45 : 1},children:(0,T.jsx)(u.default,{style:{...labelStyle,color:primary?'#fff':labelStyle.color},children:label})},label);}
  async function copyLink(){try{if(typeof navigator==='undefined'||!navigator.clipboard?.writeText)throw Error('clipboard_unavailable');await navigator.clipboard.writeText(canonical);setMessage('KeeprLink copied.');}catch{setMessage('KeeprLink: '+canonical);}}
  return(0,T.jsxs)(x.default,{style:{marginTop:12,marginBottom:20,borderWidth:1,borderColor:'#e0e5e9',borderTopWidth:3,borderTopColor:'#b59a60',borderRadius:12,backgroundColor:'#fff',padding:20,gap:13},children:[
    (0,T.jsxs)(x.default,{style:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',gap:12,flexWrap:'wrap'},children:[
      (0,T.jsxs)(x.default,{children:[(0,T.jsx)(u.default,{style:{fontSize:9,letterSpacing:1.5,fontWeight:'700',color:'#8d753d'},children:'KEEPR PASSPORT'}),(0,T.jsx)(u.default,{style:{fontSize:19,fontWeight:'700',color:'#183147',marginTop:4},children:name})]}),
      (0,T.jsx)(u.default,{style:{fontSize:11,color:'#627584'},children:publicOn?'Visitor view on':'Visitor view off'})]}),
    (0,T.jsx)(u.default,{style:{fontSize:12,lineHeight:18,color:'#647684'},children:kac?'Open the Passport, share its KeeprLink, or choose what visitors can see and do.':'This asset needs a Keepr Asset Code before its Passport can be linked.'}),
    (0,T.jsxs)(x.default,{style:{flexDirection:'row',flexWrap:'wrap',gap:8},children:[
      button('Open Passport',()=>C('/k/'+encodeURIComponent(kac)+'?view=public'),true,!kac),
      button('Copy KeeprLink',copyLink,false,!kac),
      button('Show KeeprCode',()=>C('/k/'+encodeURIComponent(kac)+'/code.svg'),false,!kac||!publicOn||config.sharing?.enabled!==true||config.story?.showQrShare===false),
      button('Open AI Context',()=>C('/asset/'+encodeURIComponent(asset.id)+'/ai-context?assetKind='+encodeURIComponent(kind)+'&assetName='+encodeURIComponent(name)),false,!asset.id),
      isOwner&&button('Public Settings',()=>C('/PublicConfig?assetId='+encodeURIComponent(asset.id)+'&assetName='+encodeURIComponent(name)),false,!asset.id)
    ]}),
    !publicOn&&(0,T.jsx)(u.default,{style:{fontSize:11,color:'#647684'},children:'Visitors cannot open private information from this link. Public visibility is controlled separately.'}),
    !!message&&(0,T.jsx)(u.default,{accessibilityLiveRegion:'polite',style:{fontSize:11,color:'#3b6851'},children:message}),
    (0,T.jsxs)(x.default,{style:{flexDirection:'row',flexWrap:'wrap',gap:10,alignItems:'center'},children:[
      props.onAskKai&&button('Ask KAI',props.onAskKai),
      (0,T.jsx)(f.default,{accessibilityRole:'button',accessibilityLabel:expanded?'Hide asset details':'What Keepr knows',accessibilityState:{expanded},onPress:()=>setExpanded(v=>!v),style:{paddingVertical:10,paddingHorizontal:4},children:(0,T.jsx)(u.default,{style:{fontSize:12,color:'#647684'},children:expanded?'Hide asset details ↑':'What Keepr knows ↓'})})
    ]}),
    expanded&&(0,T.jsx)(I,props)
  ]});
}
