const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
function once(source,before,after){assert.equal(source.split(before).length-1,1,'Expected released pattern exactly once');return source.replace(before,after);}
function settingsBack(navigation,{assetId,assetName,assetType,returnTo,returnParams}){
 if(navigation.canGoBack?.()){navigation.goBack();return;}
 if(returnTo&&returnTo!=='PublicConfig'){navigation.navigate(returnTo,returnParams||{});return;}
 const destinations={boat:['BoatStory','boatId','boatName'],vehicle:['VehicleStory','vehicleId','vehicleName'],home:['HomeStory','homeId','homeName']};
 const [screen,idKey,nameKey]=destinations[assetType]||['OtherAssetStory','assetId','assetName'];
 if(assetId)navigation.navigate(screen,{[idKey]:assetId,[nameKey]:assetName||''});
 else navigation.navigate('Dashboard');
}
function settingsChanged(ref,assetId,loading,assetRecord,fingerprint){
 if(!assetId||loading||!assetRecord?.id)return false;
 if(!ref.current||ref.current.assetId!==assetId){ref.current={assetId,fingerprint};return false;}
 if(ref.current.fingerprint===fingerprint)return false;
 ref.current={assetId,fingerprint};return true;
}
function exactRequestedAsset(rows,id){const list=Array.isArray(rows)?rows:[];return id?list.find(row=>row?.id===id)||null:list[0]||null;}
function patchOwner(bundle){
 const modules={};for(const id of [1545,1548,1562,1579,1602,1641,2305])modules[id]=fs.readFileSync(path.join(__dirname,'released',id+'.js'),'utf8');
 let gateway=once(modules[1562],'get:function(){return I}','get:function(){return PassportGateway}');
 const highlightCode=fs.readFileSync(path.join(__dirname,'publication.cjs'),'utf8').replace('module.exports={passportHighlightSelection};','')+'\n'+fs.readFileSync(path.join(__dirname,'owner-highlights.js'),'utf8');
 gateway=once(gateway,'},1562,[',fs.readFileSync(path.join(__dirname,'owner-gateway.js'),'utf8')+'\n'+highlightCode+'\nObject.defineProperty(_e,"PassportHighlights",{enumerable:true,get:function(){return PassportHighlights}});\nObject.defineProperty(_e,"RequestedAssetUnavailable",{enumerable:true,get:function(){return RequestedAssetUnavailable}});\n},1562,[');
 let overview=once(modules[1548],'children: [showPublicView && E, y.jsxs','children: [D, y.jsxs');
 overview=once(overview,'children: [!showPublicView && E, y.jsxs','children: [y.jsxs');
 overview=once(overview,`H, (0, y.jsx)(c.default, {
                style: v.intelligenceSurface,
                children: (0, y.jsx)(j, {
                  label: "Keepr Context & enrichment",
                  icon: oe ? 'chevron-up' : 'chevron-down',
                  onPress: () => te(!oe)
                })
              })]`,'H]');
 overview=once(overview,`oe && (0, y.jsx)(c.default, {
            style: v.diagnostics,
            children: D
          }), `,'');
 let ai=once(modules[1641],'Platform:n(810),Alert:n(17)','Platform:n(17),Alert:n(810)');
 ai=once(ai,'preview: new URL(`/k/${address}/ai`, origin).href,','canonical: `https://app.keeprhome.com/k/${address}`,\n            preview: new URL(`/k/${address}?view=public`, origin).href,');
 ai=once(ai,'let text = publicLink.preview;','let text = publicLink.canonical;');
 ai=once(ai,'!payload.projection) throw Error("Public context unavailable")','!payload.projection || payload.projection.identity?.asset_id !== assetId || payload.keeprLink !== publicLink.canonical) throw Error("Public context unavailable")');
 ai=once(ai,'onPress: () => _reactNative.Linking.openURL(publicLink.preview).catch(() => setShareStatus("Couldn’t open the public preview."))','onPress: () => {if (typeof window !== "undefined") window.open(publicLink.preview,"_blank","noopener,noreferrer"); else _reactNative.Linking.openURL(publicLink.preview).catch(() => setShareStatus("Couldn’t open the public preview."));}');
 ai=once(ai,'onPress: () => _reactNative.Linking.openURL(url).catch(() => setShareStatus(`Couldn’t open ${label}.`))',"onPress: () => {\n      const prompt = \"Use the shared context in this Keepr Passport: \" + publicLink.preview.split(\"?\")[0] + \"\\nTell me what is documented and what is not shared. Follow the shared AI context link for sources. If you cannot open it, ask me to paste the shared context.\\n\\nMy question: \";\n      const destination = label === \"ChatGPT\" ? \"https://chatgpt.com/?q=\" + encodeURIComponent(prompt) : url;\n      if(typeof window !== \"undefined\") window.open(destination,\"_blank\",\"noopener,noreferrer\");\n      Clipboard.setStringAsync(prompt).then(ok=>setShareStatus(ok ? (label === \"ChatGPT\" ? \"Passport link prepared for ChatGPT. If the prompt is empty, paste to continue.\" : \"Prompt copied. Paste into \" + label + \" to continue.\") : \"Clipboard unavailable. Copy the KeeprLink above and paste it into \" + label + \".\")).catch(()=>setShareStatus(\"Copy the KeeprLink above and paste it into \" + label + \".\"));\n      if(typeof window === \"undefined\") _reactNative.Linking.openURL(destination).catch(()=>setShareStatus(\"Couldn’t open \" + label + \". Copy the KeeprLink above.\"));\n    }");
 let config=once(modules[2305],'window.open(ut,"_blank","noopener,noreferrer")','window.open(new URL(`/k/${encodeURIComponent($e)}?view=public`,window.location.origin).href,"_blank","noopener,noreferrer")');
 config=once(config,'children:"Open"','children:"Preview as visitor"');
 config=once(config,'(0,T.jsxs)(o.default,{style:A.section,children:[(0,T.jsx)(l.default,{style:A.sectionLabel,children:"Save"})','(0,T.jsx)(r(1562).PassportHighlights,{assetId:c}),(0,T.jsxs)(o.default,{style:A.section,children:[(0,T.jsx)(l.default,{style:A.sectionLabel,children:"Save"})');
 // Loading a saved configuration is a read, not an edit. Do not autosave hydration/defaults.
 config=once(config,'if(!c)return;if(!pt.current)return void(pt.current=!0);const e=setTimeout',`if(!(${settingsChanged.toString()})(pt,c,_,Y,JSON.stringify([oe,se,ie,je,Ce,He,Ee,Pe,Re,Fe,ze,We,Ve,qe,Ne,Ke,Qe,Z,te])))return;const e=setTimeout`);
 config=once(config,'[oe,se,ie,je,Ce,He,Ee,Pe,Re,Fe,ze,We,Ve,qe,Ne,Ke,Qe,gt,c]),_?','[oe,se,ie,je,Ce,He,Ee,Pe,Re,Fe,ze,We,Ve,qe,Ne,Ke,Qe,gt,c,_,Y,Z,te]),_?');
 config=once(config,'children:"Public View & Actions"','children:"Public Passport & Actions"');
 config=once(config,'Mode changes the default action set and how this asset behaves publicly.','Mode sets the purpose of the Passport. Choose the visitor Actions below; Visibility controls what visitors can see.');
 config=once(config,'These settings control how your asset appears and behaves publicly.','These settings control your Public Passport and Actions. Changes apply after saving; refresh the visitor preview to see them.');
 config=once(config,'onPress:()=>e.goBack(),style:A.backButton',`accessibilityRole:"button",accessibilityLabel:"Back to asset",onPress:()=>(${settingsBack.toString()})(e,{assetId:c,assetName:M,assetType:U,returnTo:z,returnParams:D}),style:A.backButton`);
 let vehicle=once(modules[1579],'te && 0 !== te.length ? Z ? te.find(e => e.id === Z) || te[0] || null : te[0] : null',`(${exactRequestedAsset.toString()})(te,Z)`);
 vehicle=once(vehicle,'ne = ae || ie','ne = ae?.id === ie?.id ? ae : ie');
 vehicle=once(vehicle,'if (!ne) return (0, U.jsxs)', 'if (!ne && Z) return (0, U.jsx)(_r(1562).RequestedAssetUnavailable,{onBack:()=>e.canGoBack?.()?e.goBack():e.navigate("Dashboard")});\n    if (!ne) return (0, U.jsxs)');
 let home=once(modules[1545],'te && 0 !== te.length ? Z ? te.find(e => e.id === Z) || te[0] || null : te[0] : null',`(${exactRequestedAsset.toString()})(te,Z)`);
 home=once(home,'le = ae || se','le = ae?.id === se?.id ? ae : se');
 home=once(home,'if (!le) return (0, F.jsxs)', 'if (!le && Z) return (0, F.jsx)(_r(1562).RequestedAssetUnavailable,{onBack:()=>e.canGoBack?.()?e.goBack():e.navigate("Dashboard")});\n    if (!le) return (0, F.jsxs)');
 let other=once(modules[1602],'L && 0 !== L.length ? v ? L.find(e => e.id === v) || L[0] || null : L[0] : null',`(${exactRequestedAsset.toString()})(L,v)`);
 other=once(other,'if (!E) return (0, z.jsx)', 'if (!E && v) return (0, z.jsx)(r(1562).RequestedAssetUnavailable,{onBack:()=>e.canGoBack?.()?e.goBack():e.navigate("Dashboard")});\n    if (!E) return (0, z.jsx)');
 let next=bundle;const changes=[];for(const [id,after]of [[1545,home],[1548,overview],[1562,gateway],[1579,vehicle],[1602,other],[1641,ai],[2305,config]]){next=once(next,modules[id],after);changes.push({id,beforeSha256:hash(modules[id]),afterSha256:hash(after)});}
 return {bundle:next,changes};
}
module.exports={patchOwner,settingsBack,settingsChanged,exactRequestedAsset};
