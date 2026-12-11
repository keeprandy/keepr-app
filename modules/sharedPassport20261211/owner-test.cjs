const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {patchOwner}=require('./owner-patch.cjs');
const original=fs.readFileSync(path.join(__dirname,'released/1562.js'),'utf8');
function render(asset,user='owner'){
 let factory;vm.runInNewContext(original,{__d:f=>factory=f});
 const fixture=patchOwner(fs.readFileSync(path.join(__dirname,'released/1548.js'),'utf8')+original).bundle;
 let gatewayFactory;vm.runInNewContext(fixture,{__d:(f,id)=>{if(id===1562)gatewayFactory=f}});
 const noop=()=>{},jsx=(type,props,key)=>({type,props,key}),linkCalls=[],states=[];
 const hook={useState:v=>[v,x=>states.push(x)],useCallback:fn=>fn};
 const values={811:{Ionicons:'Icon'},481:{useFocusEffect:noop},11:hook,405:'Spinner',801:{openURL:v=>linkCalls.push(v)},17:{},86:'StyleSheet',281:'Text',480:'Button',79:'View',1563:{},1502:{assetKacId:a=>a.kac_id},602:{useAuth:()=>({user:{id:user}})},609:{},601:{},783:{colors:{},spacing:{},radius:{},shadows:{subtle:{}}},202:{jsx,jsxs:jsx}};
 values[86]={create:v=>v};const exports={};gatewayFactory({},id=>values[id],null,null,{},exports,[811,481,11,405,801,17,86,281,480,79,1563,1502,602,609,601,783,202]);
 const node=exports.default({asset,onAskKai:noop});return {node,linkCalls,states};
}
function flatten(node){if(!node||typeof node!=='object')return[];const children=node.props?.children;return[node,...(Array.isArray(children)?children:[children]).flatMap(flatten)];}
const asset={id:'00000000-0000-4000-8000-000000000001',owner_id:'owner',kac_id:'KPR-TEST-0001',name:'Synthetic asset',type:'vehicle',extra_metadata:{publicConfig:{story:{enabled:true},sharing:{enabled:true}}}};
test('shared owner gateway gives exact asset five direct entry points',()=>{const r=render(asset),nodes=flatten(r.node);for(const label of ['Open Passport','Copy KeeprLink','Show KeeprCode','Open AI Context','Public Settings'])assert(nodes.some(n=>n.props?.accessibilityLabel===label));nodes.find(n=>n.props?.accessibilityLabel==='Open Passport').props.onPress();assert.equal(r.linkCalls[0],'https://app.keeprhome.com/k/KPR-TEST-0001?view=public');nodes.find(n=>n.props?.accessibilityLabel==='Open AI Context').props.onPress();assert.match(r.linkCalls[1],/\/asset\/00000000-0000-4000-8000-000000000001\/ai-context\?assetKind=vehicle/);});
test('provider identity cannot acquire owner settings from gateway props',()=>{const nodes=flatten(render(asset,'unrelated').node);assert(!nodes.some(n=>n.props?.accessibilityLabel==='Public Settings'));assert(nodes.some(n=>n.props?.accessibilityLabel==='Open Passport'));});
test('private assets keep entry point but do not auto-enable visitor access or QR',()=>{const a={...asset,extra_metadata:{publicConfig:{story:{enabled:false}}}},nodes=flatten(render(a).node);assert(nodes.some(n=>n.props?.children==='Visitor view off'));assert(nodes.find(n=>n.props?.accessibilityLabel==='Show KeeprCode').props.disabled);assert.equal(a.extra_metadata.publicConfig.story.enabled,false);});
test('larger diagnostic component is not mounted until explicitly expanded',()=>{const nodes=flatten(render(asset).node);assert(nodes.some(n=>n.props?.accessibilityLabel==='What Keepr knows'));assert(!nodes.some(n=>typeof n.type==='function'));});
test('shared overview lifts gateway before owner content and removes buried duplicate',()=>{const r=patchOwner(fs.readFileSync(path.join(__dirname,'released/1548.js'),'utf8')+original);assert.equal(r.changes.length,2);assert.match(r.bundle,/children: \[D, y\.jsxs/);assert(!r.bundle.includes('Keepr Context & enrichment'));assert(!r.bundle.includes('children: [!showPublicView && E'));});
