// Bounded assembly against the exact recovered release. Never rebuild the dirty checkout.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto'),vm=require('node:vm');
const parser=require('@babel/parser'),traverse=require('@babel/traverse').default,generate=require('@babel/generator').default,babel=require('@babel/core');
const root=__dirname,candidate=path.dirname(root),baseline=path.join(candidate,'.local-env/baseline/.vercel/output/static');
const expected='630ff219fac75f1935953d9bc79e88fd78477a4898760f0ce487eb9ac0348962';
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const input=path.join(baseline,'_expo/static/js/web/index-05cf029e2be9241aab3a7a6f847c595f.js');
const original=fs.readFileSync(input,'utf8');assert.equal(hash(original),expected);
const defs=s=>parser.parse(s).program.body.filter(n=>n.expression?.callee?.name==='__d');
const companyModule=defs(original).find(n=>n.expression.arguments[1].value===1615);assert.ok(companyModule);
const companyAst=parser.parse(original.slice(companyModule.start,companyModule.end));
companyAst.program.body[0].expression.arguments[0].body.body.splice(1,0,parser.parse('const ProviderMailboxPanel=_r(4902).createMailboxPanel(_r(11)), RelationshipSystems=_r(4903).createRelationshipSystems(_r(11),_r(4903));').program.body[0]);
let mailboxMounted=0;
traverse(companyAst,{ObjectExpression(p){const props=p.node.properties,kids=props.find(n=>n.key?.name==='children');
 const isCompanyHeader=el=>el?.type==='CallExpression'&&el.arguments[1]?.type==='ObjectExpression'&&el.arguments[1].properties.some(n=>n.key?.name==='eyebrow'&&n.value?.value==='COMPANIES IN YOUR KEEPR');
 if(kids?.value?.type==='ArrayExpression'&&kids.value.elements.some(isCompanyHeader)){
  const index=kids.value.elements.findIndex(isCompanyHeader);
  kids.value.elements.splice(index+1,0,parser.parseExpression("'work'===ae&&(0,D.jsx)(ProviderMailboxPanel,{client:w.supabase,provider:St,navigation:e,onEditContacts:()=>ne('contacts')})"));mailboxMounted++;
 }
}});assert.equal(mailboxMounted,1,'Current company Work mount changed');
const contextProps="work:{assets:ye.assets,systems:ye.systems,services:ye.services,actions:Wt,plans:Dt},assignedSystems:ye.systems.filter(Lt).map(s=>s.id),assignedAssets:ye.assets.filter(Lt).map(a=>a.id),loading:ge,error:je,onOpenAsset:Vt,onOpenSystem:(a,s)=>e.navigate('EditSystemEnrichment',{assetId:a.id,assetName:a.name,assetType:a.type,systemId:s.id,systemName:s.name}),onManage:()=>ne('assets'),client:w.supabase,providerIds:St.legacyIds,onSaved:yt";
let assetsReplaced=0,contextSummaryMounted=0,labelsLinked=0;
traverse(companyAst,{CallExpression(p){
 const obj=p.node.arguments[1];if(obj?.type!=='ObjectExpression')return;
 const children=obj.properties.find(n=>n.key?.name==='children')?.value;
 if(children?.type==='ArrayExpression'&&children.elements.some(el=>el?.arguments?.[1]?.properties?.some(prop=>prop.key?.name==='children'&&prop.value?.value==='Assets connected through your records'))){
  p.replaceWith(parser.parseExpression(`(0,D.jsx)(RelationshipSystems,{${contextProps}})`));assetsReplaced++;p.skip();return;
 }
 if(p.node.arguments[0]?.type==='MemberExpression'&&p.node.arguments[0].property?.name==='RelationshipLabels'){
  obj.properties.push(parser.parseExpression('({onManageTags:()=>Ke(true)})').properties[0]);labelsLinked++;
  const parent=p.parentPath;if(parent.isArrayExpression()){
   const ix=parent.node.elements.indexOf(p.node);parent.node.elements.splice(ix,0,parser.parseExpression(`'assets'!==ae&&(0,D.jsx)(RelationshipSystems,{${contextProps},summary:true})`));contextSummaryMounted++;
  }
 }
},StringLiteral(p){if(p.node.value==='Assets'&&p.parentPath.isObjectProperty()&&p.parentPath.node.key?.name==='assets')p.node.value='Assets & Systems';}});
let prominentEdit=0;
traverse(companyAst,{ArrayExpression(p){const more=p.node.elements.findIndex(el=>el?.arguments?.[1]?.properties?.some(prop=>prop.key?.name==='children'&&prop.value?.value==='More'));if(more<0)return;
 if(p.node.elements.some(el=>el?.arguments?.[1]?.properties?.some(prop=>prop.key?.name==='children'&&prop.value?.value==='Create Action'))){p.node.elements.splice(more,0,parser.parseExpression('(0,D.jsx)(M,{onPress:()=>Te(true),children:"Edit company"})'));prominentEdit++;}
}});assert.equal(prominentEdit,1,'Primary company edit entry point');
assert.equal(assetsReplaced,1);assert.equal(contextSummaryMounted,1);assert.equal(labelsLinked,1);
traverse(companyAst,{ReferencedIdentifier(p){if(['RelationshipSystems','ProviderMailboxPanel'].includes(p.node.name))assert.ok(p.scope.getBinding(p.node.name),'Injected component must have a lexical binding: '+p.node.name);}});
let result=original.slice(0,companyModule.start)+generate(companyAst,{compact:true}).code+original.slice(companyModule.end);
// Allow distinct people to share a company mailbox or switchboard.
const contactDef=defs(result).find(n=>n.expression.arguments[1].value===798);assert.ok(contactDef);
const contactAst=parser.parse(result.slice(contactDef.start,contactDef.end));
const duplicateRule=require('./contact-policy.cjs').isDuplicateContact.toString();
let contactRulePatched=0;
traverse(contactAst,{CallExpression(p){
 if(p.node.callee?.property?.name==='find'&&generate(p.node,{compact:true}).code.includes('t.id!==a.id')&&generate(p.node,{compact:true}).code.includes('t.email')){
  p.node.arguments=[parser.parseExpression(`t=>(${duplicateRule})(t,a)`)];contactRulePatched++;
 }
}});assert.equal(contactRulePatched,1,'Contact duplicate guard changed');
result=result.slice(0,contactDef.start)+generate(contactAst,{compact:true}).code+result.slice(contactDef.end);

// Reuse existing owner-private directory configuration for custom tags.
const labelsDef=defs(result).find(n=>n.expression.arguments[1].value===1623);assert.ok(labelsDef);
const labelsAst=parser.parse(result.slice(labelsDef.start,labelsDef.end));let tagShortcut=0;
traverse(labelsAst,{AssignmentExpression(p){if(p.node.left?.property?.name!=='RelationshipLabels')return;
 const fn=p.node.right;fn.params[0].properties.push(parser.parseExpression('({onManageTags:configureTags})').properties[0]);
 p.traverse({ObjectExpression(q){const kids=q.node.properties.find(n=>n.key?.name==='children');if(kids?.value?.type!=='ArrayExpression')return;
 if(kids.value.elements.some(el=>el?.arguments?.[1]?.properties?.some(n=>n.key?.name==='children'&&n.value?.value==='Your relationship'))){
  kids.value.elements.push(parser.parseExpression("configureTags&&(0,b.jsx)(x,{disabled:c,onPress:configureTags,children:'Add or manage tags'})"));tagShortcut++;
 }
 }});
},StringLiteral(p){if(p.node.value==='Tags · Asset categories')p.node.value='Tags';}});assert.equal(tagShortcut,1);
result=result.slice(0,labelsDef.start)+generate(labelsAst,{compact:true}).code+result.slice(labelsDef.end);

// Add optional mailbox access in Settings, separately from sign-in controls.
const settingsDef=defs(result).find(n=>n.expression.arguments[1].value===2297);assert.ok(settingsDef);
const settingsAst=parser.parse(result.slice(settingsDef.start,settingsDef.end));
settingsAst.program.body[0].expression.arguments[0].body.body.splice(1,0,parser.parse('const GlobalGmailSettings=r(4904).createGmailSettings(r(11),r(4902).createMailboxPanel);').program.body[0]);
let settingsMounts=0;
traverse(settingsAst,{ObjectExpression(p){const kids=p.node.properties.find(n=>n.key?.name==='children');if(kids?.value?.type!=='ArrayExpression')return;
 const index=kids.value.elements.findIndex(el=>el?.arguments?.[1]?.properties?.some(prop=>prop.key?.name==='children'&&prop.value?.value==='Security'));
 if(index>=0){kids.value.elements.push(parser.parseExpression('(0,S.jsx)(GlobalGmailSettings,{client:j.supabase,navigation:e,inboxName:G,openInboxSetup:()=>r(1303).navigationRef.navigate(\"Profile\"),loadProviders:()=>r(797).loadRelationships(j.supabase,r(796).mapKpcToKeeprPro,{resolveMedia:false})})'));settingsMounts++;}
}});assert.equal(settingsMounts,1);
result=result.slice(0,settingsDef.start)+generate(settingsAst,{compact:true}).code+result.slice(settingsDef.end);

const mailboxUi=babel.transformSync(fs.readFileSync(path.join(root,'MailboxPanel.jsx'),'utf8'),{configFile:false,babelrc:false,plugins:[['@babel/plugin-transform-react-jsx',{runtime:'classic'}]],compact:true}).code;
const relationshipUi=babel.transformSync(fs.readFileSync(path.join(root,'RelationshipSystems.jsx'),'utf8'),{configFile:false,babelrc:false,plugins:[['@babel/plugin-transform-react-jsx',{runtime:'classic'}]],compact:true}).code;
const relationshipModel=fs.readFileSync(path.join(root,'relationship-context.cjs'),'utf8')+'\n'+fs.readFileSync(path.join(root,'system-selection.cjs'),'utf8');
const gmailSettingsUi=babel.transformSync(fs.readFileSync(path.join(root,'GmailSettings.jsx'),'utf8'),{configFile:false,babelrc:false,plugins:[['@babel/plugin-transform-react-jsx',{runtime:'classic'}]],compact:true}).code;
const extra=`\n__d(function(g,r,i,a,module,exports,d){${mailboxUi}},4902,[]);\n__d(function(g,r,i,a,module,exports,d){${relationshipModel}\n${relationshipUi}},4903,[]);\n__d(function(g,r,i,a,module,exports,d){${gmailSettingsUi}},4904,[]);\n`;
const lastDef=defs(result).at(-1);result=result.slice(0,lastDef.end)+extra+result.slice(lastDef.end);
new vm.Script(result);
const kept=s=>defs(s).filter(n=>![798,1615,1623,2297,4902,4903,4904].includes(n.expression.arguments[1].value)).map(n=>s.slice(n.start,n.end));assert.deepEqual(kept(original),kept(result));
const output=path.join(candidate,'mailbox-output');fs.mkdirSync(output,{recursive:true});
const filename='index-'+crypto.createHash('md5').update(result).digest('hex')+'.js';fs.writeFileSync(path.join(output,filename),result);
const html=fs.readFileSync(path.join(baseline,'index.html'),'utf8').replaceAll(path.basename(input),filename);
fs.writeFileSync(path.join(output,'index.html'),html);
const receipt={baselineDeployment:'dpl_454gLSgUiq6BkuKrWQ3hrPkH4H6m',baselineSha256:expected,databaseTarget:'jjzjuqxysucqutgjnrkk',sourceEquivalence:'exact recovered artifact plus bounded authored overlay; no full Expo source equivalence',changedModules:[798,1615,1623,2297],addedModules:[4902,4903,4904],unrelatedModulesPreserved:kept(result).length,bundle:filename,bundleSha256:hash(result),writeFunctionsInstalled:false,productionDeployed:false};
fs.writeFileSync(path.join(root,'assembly.json'),JSON.stringify(receipt,null,2)+'\n');
console.log(JSON.stringify(receipt));
