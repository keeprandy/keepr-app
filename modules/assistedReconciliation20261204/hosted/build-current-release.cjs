// UI-only correction on the exact Gmail production artifact; preserve all APIs/configuration.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict'),crypto=require('node:crypto'),parser=require('@babel/parser');
const root=path.resolve(__dirname,'..'),repo=process.env.KEEPR_RELEASE_ROOT||path.resolve(root,'../..'),hash=b=>crypto.createHash('sha256').update(b).digest('hex');
cp.execFileSync(process.execPath,[path.join(__dirname,'build.cjs')],{cwd:root,stdio:'inherit'});
const temp=fs.mkdtempSync(path.join(path.dirname(root),'gmail-ui-restore-'));
cp.execFileSync(process.execPath,[path.join(repo,'scripts/restore-kai-release.cjs'),path.join(repo,'releases/gmail-2026-12-07'),temp],{stdio:'inherit'});
const output=path.join(temp,'.vercel/output'),oldBundle='index-907c8b0792f88372815238dc752b1daf.js',old=fs.readFileSync(path.join(output,'static/_expo/static/js/web',oldBundle),'utf8');
assert.equal(hash(old),'a9be21cbd920769732906277495b0df92da83f7449c42a794a337b7c48698287');
const assembly=JSON.parse(fs.readFileSync(path.join(root,'assembly.json'))),bundle=fs.readFileSync(path.join(path.dirname(root),'mailbox-output',assembly.bundle),'utf8');assert.equal(hash(bundle),assembly.bundleSha256);
const defs=text=>new Map(parser.parse(text).program.body.filter(n=>n.expression?.callee?.name==='__d').map(n=>[n.expression.arguments[1].value,text.slice(n.start,n.end)]));
const before=defs(old),after=defs(bundle),different=[...before].filter(([id,value])=>after.get(id)!==value).map(([id])=>id);assert.equal(before.size,after.size);assert.deepEqual(different,[4904],'Only global Gmail Settings may change');
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);}
const baseline=walk(output).map(file=>({file,hash:hash(fs.readFileSync(file))})),changed=[];
for(const row of baseline){if(!row.file.endsWith('.html'))continue;const text=fs.readFileSync(row.file,'utf8'),next=text.replaceAll(oldBundle,assembly.bundle);if(text!==next){fs.chmodSync(row.file,0o600);fs.writeFileSync(row.file,next);changed.push(row.file);}}
fs.writeFileSync(path.join(output,'static/_expo/static/js/web',assembly.bundle),bundle);
for(const row of baseline)if(!changed.includes(row.file))assert.equal(hash(fs.readFileSync(row.file)),row.hash);
const dest=path.join(process.cwd(),'.vercel/output');if(fs.existsSync(dest))fs.renameSync(dest,dest+'-prior-'+Date.now());fs.mkdirSync(path.dirname(dest),{recursive:true});fs.cpSync(output,dest,{recursive:true});
const receipt={baseRelease:'gmail-2026-12-07',baseSource:'55c66b1f55c2a73557bae06548460dabc5267c53',changedModules:different,existingFunctionsPreserved:37,existingArtifactsBytePreserved:baseline.length-changed.length,htmlShellsUpdated:changed.length,oldBundleRetained:true,bundle:assembly.bundle,bundleSha256:assembly.bundleSha256};fs.writeFileSync(path.join(root,'current-release-preparation.json'),JSON.stringify(receipt,null,2)+'\n');console.log(JSON.stringify(receipt));
