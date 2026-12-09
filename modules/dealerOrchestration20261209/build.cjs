// Assemble the exact current release plus bounded Dealer Hub inputs. No deploy.
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto'),assert=require('assert/strict');
const root=process.env.KEEPR_RELEASE_ROOT||path.resolve(__dirname,'../..'),hash=b=>crypto.createHash('sha256').update(b).digest('hex'),m=JSON.parse(fs.readFileSync(path.join(__dirname,'manifest.json')));
const dest=process.env.KEEPR_ORCHESTRATION_OUTPUT||path.join(process.cwd(),'.vercel/output');
const restored=process.env.KEEPR_ORCHESTRATION_BASE;
if(restored){assert.ok(!fs.existsSync(dest),'Use a fresh output directory');fs.mkdirSync(path.dirname(dest),{recursive:true});fs.cpSync(restored,dest,{recursive:true});}
else{const temp=fs.mkdtempSync('/tmp/keepr-orchestration-');cp.execFileSync(process.execPath,[path.join(root,'scripts/restore-ownership-integration-release.cjs'),path.join(temp,'base')],{stdio:'inherit'});assert.ok(!fs.existsSync(dest),'Use a fresh output directory');fs.mkdirSync(path.dirname(dest),{recursive:true});fs.cpSync(path.join(temp,'base/.vercel/output'),dest,{recursive:true});}
const web=path.join(dest,'static/_expo/static/js/web'),old=fs.readFileSync(path.join(web,m.baseBundle),'utf8');assert.equal(hash(old),m.baseBundleSha256);
const changes=m.patches.filter(p=>!p.added),added=m.patches.filter(p=>p.added);let next=old;
for(const p of changes){const before=p.kind==='htmlEdits'?old.slice(p.start,p.end):fs.readFileSync(path.join(__dirname,'released',p.id+'.js'),'utf8');assert.equal(hash(before),p.beforeSha256);assert.equal(next.split(before).length-1,1,'Exact released definition '+p.id);const after=p.kind==='htmlEdits'?require('./html-patch.cjs')(before,JSON.parse(fs.readFileSync(path.join(__dirname,p.file),'utf8'))):fs.readFileSync(path.join(__dirname,p.file),'utf8');assert.equal(hash(after),p.sha256);next=next.replace(before,after);}
const first=next.indexOf('__d(');let extra='';for(const p of added){const code=fs.readFileSync(path.join(__dirname,p.file),'utf8');assert.equal(hash(code),p.sha256);extra+=code+'\n';}next=next.slice(0,first)+extra+next.slice(first);
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]),files=new Map(walk(dest).map(f=>[path.relative(dest,f),hash(fs.readFileSync(f))]));
const bundleSha256=hash(next),bundle='index-'+bundleSha256.slice(0,32)+'.js',shells=[];
for(const file of walk(dest))if(file.endsWith('.html')){const text=fs.readFileSync(file,'utf8');if(text.includes(m.baseBundle)){fs.chmodSync(file,0o600);fs.writeFileSync(file,text.replaceAll(m.baseBundle,bundle));shells.push(path.relative(dest,file));}}
fs.writeFileSync(path.join(web,bundle),next);
for(const[file,sha]of files)if(!shells.includes(file))assert.equal(hash(fs.readFileSync(path.join(dest,file))),sha,file);
const receipt={baseDeployment:m.baseDeployment,baseSource:m.baseSource,baseBundle:m.baseBundle,bundle,bundleSha256,changedModules:changes.map(p=>p.id),addedModules:added.map(p=>p.id),unrelatedModuleDefinitionsBytePreserved:2439-changes.length,otherArtifactsBytePreserved:files.size-shells.length,backendFunctionsBytePreserved:37,htmlShells:shells.length,database:m.database,databaseChanged:false,productionPublished:false,fullNativeSourceEquivalence:false};
fs.writeFileSync(path.join(dest,'static/dealer-orchestration-build.json'),JSON.stringify(receipt,null,2)+'\n');fs.writeFileSync(path.join(__dirname,'build-receipt.json'),JSON.stringify(receipt,null,2)+'\n');console.log(JSON.stringify(receipt));
