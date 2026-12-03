const fs=require('fs'),path=require('path'),crypto=require('crypto'),assert=require('assert/strict'),vm=require('vm');
const parser=require('@babel/parser'),gen=require('@babel/generator').default,traverse=require('@babel/traverse').default,babel=require('@babel/core');
const parent=JSON.parse(fs.readFileSync('docs/releases/2026-12-02/auth-entry-candidate.json'));
const source=fs.readFileSync(path.join(parent.output,parent.bundle),'utf8');const sha=x=>crypto.createHash('sha256').update(x).digest('hex');assert.equal(sha(source),parent.bundleSha256);
const ast=parser.parse(source),defs=ast.program.body.filter(n=>n.expression?.callee?.name==='__d'),byId=new Map(defs.map(n=>[n.expression.arguments[1].value,n])),changes=new Map(),add=[];
const configured=require('dotenv').parse(fs.readFileSync('.env.local'));
const key=configured.EXPO_PUBLIC_POSTHOG_KEY,host=configured.EXPO_PUBLIC_POSTHOG_HOST;
assert.ok(key && host && key!=='[SENSITIVE]' && host!=='[SENSITIVE]','Use verified environment configuration, never redacted placeholders');

function compile(file,id,map){let code=babel.transformSync(fs.readFileSync(file,'utf8'),{filename:file,babelrc:false,configFile:false,presets:[[require.resolve('@babel/preset-react'),{runtime:'automatic'}]],plugins:[require.resolve('@babel/plugin-transform-modules-commonjs')]}).code;
 code=code.replaceAll('process.env.EXPO_PUBLIC_POSTHOG_KEY',JSON.stringify(key)).replaceAll('process.env.EXPO_PUBLIC_POSTHOG_HOST',JSON.stringify(host));
 for(const m of code.matchAll(/require\("([^"]+)"\)/g))assert.ok(map[m[1]],m[1]);
 const module=`__d(function(__keeprGlobal,__keeprRequire,__keeprImportDefault,__keeprImportAll,__keeprModule,__keeprExports,__keeprDeps){var exports=__keeprExports;function require(name){return __keeprRequire((${JSON.stringify(map)})[name]);}\n${code}\n},${id},[]);`;new vm.Script(module);return module;}
changes.set(980,compile('lib/analytics.web.js',980,{'posthog-js/dist/module.no-external':3901,'./marketingAttribution':3900,'@react-native-async-storage/async-storage':430}));
add.push(compile(require.resolve('posthog-js/dist/module.no-external'),3901,{}));
// Execute the real compiled SDK export: its minified declarations must not shadow wrapper arguments.
let sdkFactory;vm.runInNewContext(add[0],{__d:factory=>{sdkFactory=factory;}});
const sdkExports={};sdkFactory({},()=>{},null,null,{exports:sdkExports},sdkExports,[]);
assert.equal(typeof sdkExports.default?.init,'function','Compiled SDK must export its real browser instance');
add.push(compile('lib/signupAnalytics.mjs',3902,{}));
add.push(compile('lib/signupAnalyticsClient.js',3903,{'@react-native-async-storage/async-storage':430,'./supabaseClient':407,'./analytics':980,'./marketingAttribution':3900,'./signupAnalytics.mjs':3902}));
add.push(compile('components/AdminAnalyticsStatus.js',3904,{'react':11,'react/jsx-runtime':202,'../lib/supabaseClient':407,'../context/AuthContext':602,'../lib/analytics':980}));
const adminAst=parser.parse(gen(byId.get(1524)).code);let adminPatched=0;
traverse(adminAst,{ObjectExpression(p){if(!p.node.properties.some(x=>x.key?.name==='className'&&x.value?.value==='ka-owner'))return;assert.equal(p.parentPath.node.type,'CallExpression');p.parentPath.node.arguments.splice(2,0,parser.parseExpression('r(11).createElement(r(3904).default)')); adminPatched++;}});assert.equal(adminPatched,1);changes.set(1524,gen(adminAst).code);
let auth=gen(byId.get(2307)).code;
function replaceOnce(text,old,next){assert.equal(text.split(old).length,2,old);return text.replace(old,next);}
auth=replaceOnce(auth,'if (t) return void Be(O(t));\n          const n =','if (t) return void Be(O(t));\n          await r(3903).recordSignupResponse(e?.user || e?.session?.user,"email",e?.session);\n          const n =');
auth=replaceOnce(auth,'await ut(n.id, {','if("signup"===l && Z(n)) await r(3903).recordSignupResponse(n,"oauth",e);\n        await ut(n.id, {');
auth=auth.replace('Account created. Sign in to continue your Hub invitation.','Check your email to confirm your account, then sign in.');
const authAst=parser.parse(auth);let capturesRemoved=0;traverse(authAst,{CallExpression(p){if(p.node.arguments[0]?.value==='user_signed_up'){p.replaceWith(parser.parseExpression('void 0'));capturesRemoved++;}}});assert.equal(capturesRemoved,1);changes.set(2307,gen(authAst).code);
let context=gen(byId.get(602)).code;context=replaceOnce(context,'    const y = (0, n.useMemo)',`    const keeprAnalyticsUser=(0,n.useRef)(null);
    (0,n.useEffect)(()=>{if(S)return;if(!o?.id){if(keeprAnalyticsUser.current)r(980).resetAnalytics();keeprAnalyticsUser.current=null;return;}keeprAnalyticsUser.current=o.id;void r(980).identifyUser(o.id,{email:o.email||null,name:o.user_metadata?.display_name||null});void r(3903).finishPendingSignup(h);},[S,o?.id,o?.email,h?.access_token]);
    const y = (0, n.useMemo)`);changes.set(602,context);
let result=source;for(const [id,text]of [...changes].sort((a,b)=>byId.get(b[0]).start-byId.get(a[0]).start)){const n=byId.get(id);result=result.slice(0,n.start)+text+result.slice(n.end);}
const firstStart=parser.parse(result).program.body.find(n=>n.expression?.callee?.name==='__r');result=result.slice(0,firstStart.start)+add.join('\n')+'\n'+result.slice(firstStart.start);new vm.Script(result);
const unchanged=s=>parser.parse(s).program.body.filter(n=>n.expression?.callee?.name==='__d'&&![980,602,2307,1524,3901,3902,3903,3904].includes(n.expression.arguments[1].value)).map(n=>s.slice(n.start,n.end));assert.deepEqual(unchanged(result),unchanged(source));
const output=path.resolve('.local-env/posthog-20261202');fs.mkdirSync(output,{recursive:true});const bundle='index-'+crypto.createHash('md5').update(result).digest('hex')+'.js';fs.writeFileSync(path.join(output,bundle),result);
const manifest={...parent,output,bundle,bundleSha256:sha(result),bundleBytes:Buffer.byteLength(result),deployment:null,status:'assembled-not-deployed',posthog:{changedModules:[...changes.keys()],addedModules:[3901,3902,3903,3904],nativeSdkPreserved:true,legacyClientSignupCapturesRemoved:capturesRemoved,unchangedDefinitions:unchanged(result).length}};
fs.writeFileSync('docs/releases/2026-12-02/posthog-candidate.json',JSON.stringify(manifest,null,2)+'\n');console.log(JSON.stringify({bundle,sha256:manifest.bundleSha256,changedModules:[...changes.keys()],unchangedDefinitions:manifest.posthog.unchangedDefinitions}));
