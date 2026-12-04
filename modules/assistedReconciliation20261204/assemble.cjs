// Bounded assembly against the exact recovered release. Never rebuild the dirty checkout.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto'),vm=require('node:vm');
const parser=require('@babel/parser'),traverse=require('@babel/traverse').default,generate=require('@babel/generator').default,babel=require('@babel/core');
const root=__dirname,candidate=path.dirname(root),baseline=path.join(candidate,'.local-env/baseline/.vercel/output/static');
const expected='630ff219fac75f1935953d9bc79e88fd78477a4898760f0ce487eb9ac0348962';
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const input=path.join(baseline,'_expo/static/js/web/index-05cf029e2be9241aab3a7a6f847c595f.js');
const original=fs.readFileSync(input,'utf8');assert.equal(hash(original),expected);
const defs=s=>parser.parse(s).program.body.filter(n=>n.expression?.callee?.name==='__d');
const mod=defs(original).find(n=>n.expression.arguments[1].value===1626);assert.ok(mod);
const ast=parser.parse(original.slice(mod.start,mod.end));
const body=ast.program.body[0].expression.arguments[0].body.body;
body.splice(1,0,parser.parse('const OwnerReceiptReview=_r(4900).createReview(_r(11),_r(4901));').program.body[0]);
let inserted=0;
traverse(ast,{ObjectExpression(p){const props=p.node.properties;
 if(props.some(n=>n.key?.name==='contentContainerStyle'&&n.value?.object?.name==='W'&&n.value?.property?.name==='container')){
  const kids=props.find(n=>n.key?.name==='children');assert.equal(kids.value.type,'ArrayExpression');
  kids.value.elements.splice(1,0,parser.parseExpression('!M&&N?.id&&(0,P.jsx)(OwnerReceiptReview,{client:j.supabase,provider:N,navigation:s})'));inserted++;
 }
}});assert.equal(inserted,1);
const newModule=generate(ast,{compact:true}).code;
let result=original.slice(0,mod.start)+newModule+original.slice(mod.end);
const domain=fs.readFileSync(path.join(root,'domain.cjs'),'utf8');
const ui=babel.transformSync(fs.readFileSync(path.join(root,'Review.jsx'),'utf8'),{configFile:false,babelrc:false,plugins:[['@babel/plugin-transform-react-jsx',{runtime:'classic'}]],compact:true}).code;
const extra=`\n__d(function(g,r,i,a,module,exports,d){${domain}},4901,[]);\n__d(function(g,r,i,a,module,exports,d){${ui}},4900,[]);\n`;
const lastDef=defs(result).at(-1);result=result.slice(0,lastDef.end)+extra+result.slice(lastDef.end);
new vm.Script(result);
const kept=s=>defs(s).filter(n=>![1626,4900,4901].includes(n.expression.arguments[1].value)).map(n=>s.slice(n.start,n.end));assert.deepEqual(kept(original),kept(result));
const output=path.join(candidate,'output');fs.mkdirSync(output,{recursive:true});
const filename='index-'+crypto.createHash('md5').update(result).digest('hex')+'.js';fs.writeFileSync(path.join(output,filename),result);
const html=fs.readFileSync(path.join(baseline,'index.html'),'utf8').replaceAll(path.basename(input),filename);
fs.writeFileSync(path.join(output,'index.html'),html);
const receipt={baselineDeployment:'dpl_454gLSgUiq6BkuKrWQ3hrPkH4H6m',baselineSha256:expected,databaseTarget:'jjzjuqxysucqutgjnrkk',sourceEquivalence:'exact recovered artifact plus bounded authored overlay; no full Expo source equivalence',changedModules:[1626],addedModules:[4900,4901],unrelatedModulesPreserved:kept(result).length,bundle:filename,bundleSha256:hash(result),writeFunctionsInstalled:false,productionDeployed:false};
fs.writeFileSync(path.join(root,'assembly.json'),JSON.stringify(receipt,null,2)+'\n');
console.log(JSON.stringify(receipt));
