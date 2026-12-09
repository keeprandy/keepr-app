const fs=require('fs'),vm=require('vm'),test=require('node:test'),assert=require('assert/strict');
function renderPlan(){
 const React={__esModule:true,Fragment:'fragment',useState:v=>[typeof v==='function'?v():v,()=>{}],useRef:v=>({current:v}),useEffect:()=>{},useCallback:f=>f,createElement:(type,props,...children)=>({type,props:{...props,children:children.length===1?children[0]:children}})};React.default=React;
 const jsx=(type,props)=>({type,props}),defs={},cache={},ctx={Date,Intl,Map,Set,URLSearchParams,__d:(factory,id,deps)=>defs[id]={factory,deps}};
 for(const id of [7800,7804,1177])vm.runInNewContext(fs.readFileSync(__dirname+'/compiled/'+id+'.js','utf8'),ctx);
 const rn={View:'view',Text:'text',TouchableOpacity:'button'};
 const load=id=>{if(id===11)return React;if(id===202)return {jsx,jsxs:jsx,Fragment:'fragment'};if(id===7802)return rn;if([79,281,480,272,314,170,806,3860,1181].includes(id))return {__esModule:true,default:()=>null};if(id===86)return {__esModule:true,default:{create:v=>v}};if(id===481)return {useFocusEffect:()=>{}};if(id===1179)return {planReturnParams:()=>({})};if(id===1182)return {projectPlanWorkOverview:()=>({label:'In progress'})};if(id===407)return {supabase:{}};if(cache[id])return cache[id].exports;if(!defs[id])return {};const m={exports:{}};cache[id]=m;defs[id].factory({},load,()=>{},()=>{},m,m.exports,defs[id].deps);return m.exports;};
 // Preserve RN host strings while stubbing unrelated attachment/approval widgets.
 const originalLoad=load;
 const steps=[{id:'call',position:3,title:'Arrange October pickup',status:'planned',due_date:'2026-10-22',action_id:'a3'},{id:'handoff',position:5,title:'Transfer of stewardship',status:'complete'},{id:'spring',position:7,title:'Spring commission',status:'planned',due_date:'2027-04-16',action_id:'a7'},{id:'pickup',position:8,title:'Pickup boat',status:'open',action_id:'a8'}];
 // JSX host imports must remain inspectable in the compiled component.
 for(const id of [79,281,480])cache[id]={exports:{__esModule:true,default:id===79?'view':id===281?'text':'button'}};
 const get=id=>cache[id]?.exports||originalLoad(id);
 // Reload compiled Plan with host mappings, leaving the helper loader intact.
 const m={exports:{}};defs[1177].factory({},get,()=>{},()=>{},m,m.exports,defs[1177].deps);
 const tree=m.exports.default({plan:{id:'p',name:'Winter storage and care',status:'active',steps},asset:{id:'b',name:'Example boat'},partnerMode:true,stepProgress:steps.map(s=>({id:s.id,state:s.status==='complete'?'complete':s.id==='spring'?'unlinked':s.id==='call'?'private':'open',due_date:s.due_date})),partnerNextMoves:[{action_id:'a8',actor:'owner',first_shared:true}],navigation:{},onBack(){},onEdit(){},onPartnerAction(){}});
 const expand=n=>{if(!n||typeof n!=='object')return n;if(Array.isArray(n))return n.map(expand);return typeof n.type==='function'?expand(n.type(n.props)):{...n,props:{...n.props,children:expand(n.props.children)}};};
 const text=n=>typeof n==='string'||typeof n==='number'?String(n):Array.isArray(n)?n.map(text).join(' '):n&&typeof n==='object'?text(n.props.children):'';
 return text(expand(tree));
}
test('actual compiled Plan view foregrounds April care and February preparation, not the old first shared Action',()=>{const text=renderPlan();assert.match(text,/Winter storage care/);assert.match(text,/Feb 16, 2027/);assert.match(text,/Apr 16, 2027/);assert.match(text,/NEXT PLANNED CARE/);assert.doesNotMatch(text,/NEXT \/ CURRENT WORK/);assert.doesNotMatch(text,/Shared Plan · Waiting on owner/);});
