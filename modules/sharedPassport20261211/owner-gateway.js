// Authored addition inside the released AssetEnablementCard factory (module 1562).
// Existing React Native imports, hooks, KAC resolver and URL opener are reused.
function PassportGateway(props) {
  const asset=props.asset||{},kac=(0,p.assetKacId)(asset),auth=(0,h.useAuth)();
  const navigation=(0,o.useNavigation)();
  const [expanded,setExpanded]=(0,n.useState)(false),[message,setMessage]=(0,n.useState)('');
  const [codeOpen,setCodeOpen]=(0,n.useState)(false);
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
  function open(path){if(typeof window!=='undefined'&&window.location?.origin){window.open(window.location.origin+path,'_blank','noopener,noreferrer');}else C(path);}
  const labelStyle={fontSize:12,fontWeight:'600',color:'#243d51'};
  function button(label,fn,primary=false,disabled=false){return(0,T.jsx)(f.default,{accessibilityRole:'button',accessibilityLabel:label,onPress:fn,disabled,style:{paddingHorizontal:13,paddingVertical:11,borderWidth:1,borderColor:primary?'#183147':'#dbe2e7',borderRadius:8,backgroundColor:primary?'#183147':'#fff',opacity:disabled ? 0.45 : 1},children:(0,T.jsx)(u.default,{style:{...labelStyle,color:primary?'#fff':labelStyle.color},children:label})},label);}
  async function copyLink(){try{if(typeof navigator==='undefined'||!navigator.clipboard?.writeText)throw Error('clipboard_unavailable');await navigator.clipboard.writeText(canonical);setMessage('KeeprLink copied.');return true;}catch{setMessage('KeeprLink: '+canonical);return false;}}
  return(0,T.jsxs)(x.default,{style:{marginTop:12,marginBottom:20,borderWidth:1,borderColor:'#e0e5e9',borderTopWidth:3,borderTopColor:'#b59a60',borderRadius:12,backgroundColor:'#fff',padding:20,gap:13},children:[
    (0,T.jsxs)(x.default,{style:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',gap:12,flexWrap:'wrap'},children:[
      (0,T.jsxs)(x.default,{children:[(0,T.jsx)(u.default,{style:{fontSize:9,letterSpacing:1.5,fontWeight:'700',color:'#8d753d'},children:'KEEPR PASSPORT'}),(0,T.jsx)(u.default,{style:{fontSize:19,fontWeight:'700',color:'#183147',marginTop:4},children:name})]}),
      (0,T.jsx)(u.default,{style:{fontSize:11,color:'#627584'},children:publicOn?'Visitor view on':'Visitor view off'})]}),
    (0,T.jsx)(u.default,{style:{fontSize:12,lineHeight:18,color:'#647684'},children:kac?'Open the Passport, share its KeeprLink, or choose what visitors can see and do.':'This asset needs a Keepr Asset Code before its Passport can be linked.'}),
    (0,T.jsxs)(x.default,{style:{flexDirection:'row',flexWrap:'wrap',gap:8},children:[
      button('Open Passport',()=>open('/k/'+encodeURIComponent(kac)+'?view=public'),true,!kac),
      button('Copy KeeprLink',copyLink,false,!kac),
      button('Show KeeprCode',()=>setCodeOpen(true),false,!kac||!publicOn||config.sharing?.enabled!==true||config.story?.showQrShare===false),
      button('Open AI Context',()=>navigation.navigate('AssetAIContext',{assetId:asset.id,assetKind:kind,assetName:name}),false,!asset.id),
      isOwner&&button('Public Settings',()=>navigation.navigate('PublicConfig',{assetId:asset.id,assetName:name}),false,!asset.id)
    ]}),
    !publicOn&&(0,T.jsx)(u.default,{style:{fontSize:11,color:'#647684'},children:'Visitors cannot open private information from this link. Public visibility is controlled separately.'}),
    !!message&&(0,T.jsx)(u.default,{accessibilityLiveRegion:'polite',style:{fontSize:11,color:'#3b6851'},children:message}),
    (0,T.jsxs)(x.default,{style:{flexDirection:'row',flexWrap:'wrap',gap:10,alignItems:'center'},children:[
      props.onAskKai&&button('Ask KAI',props.onAskKai),
      (0,T.jsx)(f.default,{accessibilityRole:'button',accessibilityLabel:expanded?'Hide asset details':'What Keepr knows',accessibilityState:{expanded},onPress:()=>setExpanded(v=>!v),style:{paddingVertical:10,paddingHorizontal:4},children:(0,T.jsx)(u.default,{style:{fontSize:12,color:'#647684'},children:expanded?'Hide asset details ↑':'What Keepr knows ↓'})})
    ]}),
    expanded&&(0,T.jsx)(I,props),
    (0,T.jsx)(PassportCodeModal,{visible:codeOpen,onClose:()=>setCodeOpen(false),asset,config,kac,canonical,onCopy:copyLink,onSave:()=>open('/k/'+encodeURIComponent(kac)+'/code.svg?download=1')})
  ]});
}

function PassportCodeModal({visible,onClose,asset,config,kac,canonical,onCopy,onSave}){
  const Modal=r(761).default,Image=r(272).default,Scroll=r(170).default,Code=r(1349).default;
  const [status,setStatus]=(0,n.useState)('');
  const [heroAspect,setHeroAspect]=(0,n.useState)(1.5);
  const hero=config.story?.showHero!==false&&/^[0-9a-f-]{36}$/i.test(asset.hero_placement_id||'')?'https://app.keeprhome.com/api/public-media/'+asset.hero_placement_id:null;
  (0,n.useEffect)(()=>{
    let cancelled=false;
    if(visible&&hero){
      setHeroAspect(1.5);
      Image.getSize(hero,(width,height)=>{const ratio=width/height;if(!cancelled&&Number.isFinite(ratio)&&ratio>=0.3&&ratio<=6)setHeroAspect(ratio);},()=>{});
    }
    return()=>{cancelled=true;};
  },[visible,hero]);
  const text=(value,style)=>(0,T.jsx)(u.default,{style,children:value});
  const control=(label,onPress,primary=false)=>(0,T.jsx)(f.default,{accessibilityRole:'button',accessibilityLabel:label,onPress,style:{padding:13,borderRadius:8,borderWidth:1,borderColor:primary?'#183147':'#d7c698',backgroundColor:primary?'#183147':'#fff',alignItems:'center',flex:1},children:text(label,{fontSize:12,fontWeight:'600',color:primary?'white':'#183147'})});
  return(0,T.jsx)(Modal,{visible,transparent:true,animationType:'fade',onRequestClose:onClose,children:(0,T.jsx)(x.default,{style:{flex:1,backgroundColor:'rgba(15,33,49,0.7)',alignItems:'center',justifyContent:'center',padding:20},children:(0,T.jsx)(Scroll,{style:{width:'100%',maxWidth:430,maxHeight:'92%',backgroundColor:'#fff',borderRadius:18,borderWidth:1,borderColor:'#b59a60',flexGrow:0},contentContainerStyle:{paddingBottom:22},children:(0,T.jsxs)(x.default,{children:[
    (0,T.jsxs)(x.default,{style:{backgroundColor:'#183147',borderBottomWidth:2,borderBottomColor:'#b59a60',padding:20,flexDirection:'row',alignItems:'center',gap:12},children:[
      (0,T.jsx)(Image,{source:r(752),resizeMode:'contain',style:{width:35,height:40}}),
      (0,T.jsxs)(x.default,{style:{flex:1},children:[text('KEEPR DIGITAL PASSPORT',{color:'#d5c18c',fontSize:9,fontWeight:'700',letterSpacing:1.4}),text('KeeprCode',{color:'white',fontSize:22,fontWeight:'700',marginTop:4})]}),
      (0,T.jsx)(f.default,{accessibilityRole:'button',accessibilityLabel:'Close KeeprCode',onPress:onClose,style:{padding:10},children:text('×',{fontSize:27,color:'#fff'})})]}),
    hero&&(0,T.jsx)(Image,{source:{uri:hero},resizeMode:'contain',style:{width:'100%',aspectRatio:heroAspect,backgroundColor:'#edf1f3'}}),
    (0,T.jsxs)(x.default,{style:{paddingHorizontal:22,paddingTop:18},children:[
      text(asset.name||'Keepr asset',{fontSize:22,lineHeight:28,fontWeight:'700',color:'#183147'}),
      text([asset.year,asset.make,asset.model].filter(Boolean).join(' · '),{fontSize:11,color:'#647684',marginTop:6}),
      text('KAC: '+kac,{fontSize:11,fontWeight:'600',color:'#8d753d',marginTop:10}),
      (0,T.jsx)(Image,{accessibilityLabel:'Keepr Enabled',source:{uri:'https://app.keeprhome.com/assets/assets/public/keepr-enabled-mark-180.4c7b3fe90ab245f6e0291966628bba16.png'},resizeMode:'contain',style:{width:112,height:30,marginTop:12}}),
    (0,T.jsx)(x.default,{style:{backgroundColor:'white',alignSelf:'center',padding:16,marginTop:20,marginBottom:8},children:(0,T.jsx)(PassportQRBoundary,{value:canonical,children:(0,T.jsx)(Code,{value:canonical,size:200,quietZone:28,ecl:'M',backgroundColor:'white',color:'black'})})}),
    text('Scan to open this Passport',{fontSize:11,color:'#647684',textAlign:'center',marginBottom:18}),
      (0,T.jsx)(u.default,{selectable:true,style:{fontSize:10,lineHeight:16,color:'#647684',marginTop:14},children:canonical}),
      (0,T.jsxs)(x.default,{style:{flexDirection:'row',gap:9,marginTop:20},children:[config.sharing?.allowCopyLink!==false&&control('Copy KeeprLink',async()=>setStatus(await onCopy()?'KeeprLink copied.':'Select the KeeprLink above to copy it.'),true),control('Save QR',onSave)]}),
      !!status&&text(status,{fontSize:11,color:'#3b6851',marginTop:10}),
      text('Same asset. Same KeeprLink.',{fontSize:10,color:'#8c99a3',textAlign:'center',marginTop:17})
    ]})
  ]})})})});
}

class PassportQRBoundary extends n.Component {
  state={failed:false};
  static getDerivedStateFromError(){return{failed:true};}
  componentDidUpdate(previous){if(previous.value!==this.props.value&&this.state.failed)this.setState({failed:false});}
  render(){return this.state.failed?(0,T.jsx)(u.default,{style:{fontSize:12,color:'#647684',padding:20},children:'QR unavailable. Copy the KeeprLink below.'}):this.props.children;}
}
function RequestedAssetUnavailable({onBack}){
 return(0,T.jsxs)(x.default,{style:{flex:1,padding:36,backgroundColor:'#fff',gap:16},children:[
  (0,T.jsx)(u.default,{style:{fontSize:23,fontWeight:'700',color:'#183147'},children:'This asset is not available in this account.'}),
  (0,T.jsx)(u.default,{style:{fontSize:14,lineHeight:22,color:'#647684'},children:'Use an account with access to this asset, or return to its public Passport. Keepr has not switched you to a different asset.'}),
  (0,T.jsx)(f.default,{accessibilityRole:'button',accessibilityLabel:'Back from unavailable asset',onPress:onBack,style:{alignSelf:'flex-start',padding:12,borderWidth:1,borderColor:'#b59a60',borderRadius:8},children:(0,T.jsx)(u.default,{children:'Back',style:{color:'#183147',fontWeight:'600'}})})
 ]});
}
