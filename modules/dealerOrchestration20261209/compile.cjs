const fs=require('fs'),path=require('path'),assert=require('assert/strict'),babel=require('@babel/core'),parser=require('@babel/parser'),gen=require('@babel/generator').default,crypto=require('crypto');
const root=__dirname,hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const alias={react:11,'react-native':7802,'../lib/supabaseClient':407,'./orchestration.mjs':7800,'./OriginalIdentity':3853,'./AssetKaiConversation':2347,'./ownerCare.mjs':7805,'./PlanSequenceNotice':7804,'./FleetAttention':7807,'./DealerHubCalendar':3864,'./PartnerConnectionRequests':3829};
function compile(file,id){let source=fs.readFileSync(path.join(root,'src',file),'utf8');let code=babel.transformSync(source,{babelrc:false,configFile:false,plugins:[['@babel/plugin-transform-react-jsx',{runtime:'classic'}],'@babel/plugin-transform-modules-commonjs']}).code;const deps=[];code=code.replace(/require\("([^"]+)"\)/g,(_,name)=>{assert.ok(alias[name],name);let n=deps.indexOf(alias[name]);if(n<0){n=deps.length;deps.push(alias[name]);}return `r(d[${n}])`;});return `__d(function(g,r,i,a,module,exports,d){\n${code}\n},${id},${JSON.stringify(deps)});`;}
let patches=new Map([[7800,compile('orchestration.mjs',7800)],[3864,compile('DealerHubCalendar.jsx',3864)],[7803,compile('ActionIdentity.jsx',7803)],[7804,compile('PlanSequenceNotice.jsx',7804)],[7805,compile('ownerCare.mjs',7805)],[7806,compile('DealerCareSummary.jsx',7806)],[7807,compile('FleetAttention.jsx',7807)],[3865,compile('DealerHubHome.jsx',3865)]]);
const rn={View:79,Text:281,TextInput:314,TouchableOpacity:480,StyleSheet:86,ActivityIndicator:761,Modal:272,ScrollView:170,useWindowDimensions:406,Platform:17};patches.set(7802,`__d(function(g,r,i,a,m,e,d){Object.defineProperty(e,'__esModule',{value:true});${Object.entries(rn).map(([k,v],n)=>`e.${k}=r(d[${n}]).default;`).join('')}},7802,${JSON.stringify(Object.values(rn))});`);
for(const id of [3834,2347,1604,1177,603,605]){
 const src=fs.readFileSync(path.join(root,'released',id+'.js'),'utf8');const ast=parser.parse(src),call=ast.program.body[0].expression,fn=call.arguments[0];
 if(id===3834){let count=0;const walk=n=>{if(!n||typeof n!=='object')return;if(n.type==='ObjectExpression'&&n.properties.some(p=>p.key?.name==='day'&&p.value?.name==='lt')&&n.properties.some(p=>p.key?.name==='onOpen')){for(const [k,v]of [['organizationId','N'],['assetId','ht'],['navigation','e'],['refreshToken','ye']]){};count++;n.properties.push(...parser.parseExpression('({organizationId:N,assetId:tt,navigation:e,refreshToken:Ft})').properties);}for(const v of Object.values(n))if(Array.isArray(v))v.forEach(walk);else if(v&&typeof v==='object')walk(v);};
 // Resolve actual scope names from the unchanged component's schedule RPC and refresh closure.
 const readable=gen(ast).code;const asset=readable.match(/p_day: lt,\s*p_after:[\s\S]*?p_asset: (\w+)/)?.[1];const refresh=readable.match(/const (\w+) = \(\) => \{\s*Ie\(null\),[\s\S]*?\((\w+) => \2 \+ 1\)/);
 assert.ok(asset,'boat scope');walk(fn);assert.equal(count,1);
 let out=gen(ast).code;out=out.replace('assetId: tt,\n          navigation: e,\n          refreshToken: Ft','assetId: '+asset+',\n          navigation: e,\n          refreshToken: '+(/\[([A-Za-z]+), ([A-Za-z]+)\] = \(0, d.useState\)\(0\)/.exec(readable)?.[1]||'0'));
 assert.ok(!out.includes('refreshToken: Ft'));out=out.replaceAll("['work', 'schedule'].includes(M) && Lt","false && Lt");out=out.replace("'work' === M && (0, P.jsx)(R, {","'work' === M && (0,P.jsx)(_r(7806).default,{organizationId:N,assetId:tt,navigation:e}), 'work' === M && (0, P.jsx)(R, {");patches.set(id,out);continue;
 }
 if(id===2347){
 const traverse=require('@babel/traverse').default;
 traverse(ast,{VariableDeclarator(p){if(p.node.id?.name==='wantsDraft')p.node.init=parser.parseExpression("C&&/\\bdraft\\b/i.test(e)&&/\\b(message|email|text|follow[ -]?up)\\b/i.test(e)");}});
 call.arguments[2].elements.push({type:'NumericLiteral',value:7800});const index=call.arguments[2].elements.length-1;
 for(const stmt of fn.body.body){if(stmt.type==='FunctionDeclaration'&&stmt.id?.name==='dealerKaiIntent')stmt.body.body.unshift(...parser.parse("if (!/\\b(draft.*follow[ -]?up|follow[ -]?up.*draft)\\b/i.test(message) && /\\b(plan|plans|wilcare|storage|winter|planning|orchestrat\\w*|spring|readiness|next moves?|timing gaps?|care)\\b/i.test(message) && !/\\b(today|tomorrow|this week|(?:January|February|March|April|May|June|July|August|September|October|November|December)\\s+\\d{1,2}|\\d{4}-\\d{2}-\\d{2})\\b/i.test(message)) return {kind:'orchestration'};", {allowReturnOutsideFunction:true}).program.body);
 if(stmt.type==='FunctionDeclaration'&&stmt.id?.name==='readDealerKai')stmt.body.body.unshift(...parser.parse(`if(intent.kind==='orchestration'||intent.kind==='schedule'&&!intent.calls)return _r(d[${index}]).readOrchestrationKai(rpc,org,asset,intent);`, {allowReturnOutsideFunction:true}).program.body);}
 }
 if(id===603){
  let output=gen(ast).code;
  output=output.replace('playbook_steps(action_id,position,responsible_party)', 'playbook_steps(id,title,status,due_date,metadata,action_id,position,responsible_party,depends_on_step_id)');
  output=output.replace('organizationId: t.organization_id,\n        actionIds:',"organizationId: t.organization_id,\n        metadata:t.metadata, steps:(t.playbook_steps||[]).map(step=>({...step,action:b.find(action=>action.id===step.action_id)})),\n        actionIds:");
  assert.ok(output.includes('metadata:t.metadata, steps:'));patches.set(id,output);continue;
 }
 if(id===605){
  const index=call.arguments[2].elements.length;call.arguments[2].elements.push(parser.parseExpression('7805'));
  let output=gen(ast).code;
  output=output.replace('return Object.assign({}, t, {','return r(d['+index+']).careForRow(Object.assign({}, t, {');
  output=output.replace("nextInPlan: !!s && (s.actionIds || []).find(t => u.has(t)) === t.id\n      });", "nextInPlan: !!s && (s.actionIds || []).find(t => u.has(t)) === t.id\n      }),n.plans||[],n.today||new Intl.DateTimeFormat('en-CA',{timeZone:'America/Detroit'}).format(new Date()));");
  output=output.replace('const o = t.planMove;','const advice=r(d['+index+']).careAttention(t,n,a);if(advice!==null)return advice;const o = t.planMove;');
  assert.ok(output.includes('careForRow'));new Function('__d',output);patches.set(id,output);continue;
 }
 if(id===1177){
  const traverse=require('@babel/traverse').default;
  const modelIndex=call.arguments[2].elements.length;call.arguments[2].elements.push(parser.parseExpression('7800'));const noticeIndex=call.arguments[2].elements.length;call.arguments[2].elements.push(parser.parseExpression('7804'));
  fn.body.body.splice(1,0,...parser.parse(`var careModel=r(d[${modelIndex}]),careNotice=r(d[${noticeIndex}]);`).program.body);
  let current='';
  traverse(ast,{FunctionDeclaration:{enter(p){current=p.node.id?.name;},exit(){current='';}},VariableDeclarator(p){
   const name=p.node.id.name;
   if(name==='n'&&p.getFunctionParent()?.node.id?.name==='E')p.node.init=parser.parseExpression("(e.steps||[]).filter(step=>!['complete','completed','skipped','cancelled','canceled'].includes(step.progress||step.action?.status||step.status))");
   if(name==='be'){
    const source=gen(p.node.init).code.replace('progress: t.state,','plan_due_date: e.due_date, progress: t.state,');p.node.init=parser.parseExpression(source);
    p.parentPath.node.declarations.splice(p.parentPath.node.declarations.indexOf(p.node)+1,0,...parser.parse('const careSequence=careModel.assessPlanSequence(be,undefined,e);').program.body[0].declarations);
   }
   if(name==='Se')p.node.init=parser.parseExpression('careSequence.next');
   if(name==='Pe')p.node.init=parser.parseExpression("careSequence.bucket==='active'&&we?.actor?ve.find(step=>step.action_id===we.action_id&&step.id===careSequence.next?.id):null");
   if(name==='ke')p.node.init=parser.parseExpression('Object.assign({},e,{steps:be})');
   if(name==='Ae')p.node.init=parser.parseExpression("(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(careNotice.default,{assessment:careSequence,onOpenStep:step=>v?N(step):step.action&&ye(step.action)}),(0,P.jsx)(E,{plan:ke,onOpenStep:step=>v?N(step):step.action&&ye(step.action)})]})");
  },StringLiteral(p){if(p.node.value==='NEXT / CURRENT WORK')p.replaceWith(parser.parseExpression("careSequence.nextDay&&careSequence.nextDay>careSequence.asOf?'NEXT PLANNED CARE':'CURRENT COORDINATION'"));}});
  let output=gen(ast).code;
  output=output.replace("due_date: e.action ?", "due_date: e.plan_due_date || (e.action ?").replace(" : e.due_date\n      })).filter(e => e.due_date)"," : e.due_date)\n      })).filter(e => e.due_date && String(e.due_date).slice(0,10)>=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Detroit'}).format(new Date()))");
  output=output.replace('" with planned dates \\xb7 "', '" upcoming planned dates \\xb7 "');
  output=output.replace('n.length - s.length, " awaiting dates"', "n.filter(step=>!step.plan_due_date&&!step.due_date).length, \" dates to agree\"");
  new Function('__d',output);patches.set(id,output);continue;
 }
 if(id===1604){assert.equal(call.arguments[2].elements[1].value,3853);call.arguments[2].elements[1].value=7803;const walk=n=>{if(!n||typeof n!=='object')return;if(n.type==='ConditionalExpression'&&n.consequent?.value==='Back to Dealer Hub'&&n.alternate?.value==='Back to Work Queue')n.alternate.value='Back to previous view';for(const v of Object.values(n))if(Array.isArray(v))v.forEach(walk);else if(v&&typeof v==='object')walk(v);};walk(fn);}
 patches.set(id,gen(ast).code);
}
const originalHtml=require('./recover-html-module.cjs')(root),htmlEdits=JSON.parse(fs.readFileSync(path.join(root,'owner-hub-edits.json'))),patchedHtml=require('./html-patch.cjs')(originalHtml,htmlEdits);
const htmlBase=fs.readFileSync(process.env.KEEPR_ORCHESTRATION_BASE_BUNDLE||path.resolve(root,'../../.local-env/dealer-orchestration-20261209/fresh-base/.vercel/output/static/_expo/static/js/web/index-171c2aa8117250d113f53c40a75fd783.js'),'utf8'),htmlOffset=htmlBase.indexOf(originalHtml);
assert.ok(htmlOffset>=0);fs.mkdirSync(path.join(root,'generated'),{recursive:true});fs.writeFileSync(path.join(root,'generated/604.js'),patchedHtml);
for(const[id,code]of patches){new Function('__d',code);fs.writeFileSync(path.join(root,'compiled',id+'.js'),code+'\n');}
const manifest={baseDeployment:'dpl_8z4WQWG6NbrMgTxdcPNJwyw5q79v',baseSource:'e7aa6e562f175a862139698ddb74c3c39b6b6fef',baseBundle:'index-171c2aa8117250d113f53c40a75fd783.js',baseBundleSha256:'f95dcc04057219571651fb432ae6f3d709ca502ae27c504cdcbf84706723ba01',database:'jjzjuqxysucqutgjnrkk',databaseChanged:false,patches:[{id:604,kind:"htmlEdits",file:"owner-hub-edits.json",start:htmlOffset,end:htmlOffset+originalHtml.length,beforeSha256:hash(originalHtml),sha256:hash(patchedHtml)},...[...patches].map(([id,code])=>({id,file:'compiled/'+id+'.js',sha256:hash(code+'\n'),...(id<7800?{beforeSha256:hash(fs.readFileSync(path.join(root,'released',id+'.js')))}:{added:true})}))]};fs.writeFileSync(path.join(root,'manifest.json'),JSON.stringify(manifest,null,2)+'\n');console.log(JSON.stringify(manifest));
