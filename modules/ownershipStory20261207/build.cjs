const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..'),manifest=JSON.parse(fs.readFileSync(path.join(__dirname,'manifest.json')));
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const restore=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'keepr-ownership-restore-'));
cp.execFileSync(process.execPath,[path.join(root,'scripts/restore-production-release.cjs'),path.join(root,'releases/production-2026-12-03'),restore],{stdio:'inherit'});
const output=path.resolve(process.env.KEEPR_OWNERSHIP_OUTPUT||path.join(process.cwd(),'.vercel/output'));
assert(!fs.existsSync(output),'Build into an empty directory; never overlay cached or mixed output');
fs.mkdirSync(path.dirname(output),{recursive:true});fs.cpSync(path.join(restore,'.vercel/output'),output,{recursive:true});
const original=fs.readFileSync(path.join(output,'static/_expo/static/js/web',manifest.baselineBundle),'utf8');assert.equal(hash(original),manifest.baselineSha256);
let candidate=original;
for(const change of [...manifest.changedModules].sort((a,b)=>b.start-a.start)){
 assert.equal(hash(original.slice(change.start,change.end)),change.beforeSha256);
 const replacement=fs.readFileSync(path.join(__dirname,change.file),'utf8');assert.equal(hash(replacement),change.afterSha256);
 candidate=candidate.slice(0,change.start)+replacement+candidate.slice(change.end);
}
const bundle='index-'+crypto.createHash('md5').update(candidate).digest('hex')+'.js';
fs.writeFileSync(path.join(output,'static/_expo/static/js/web',bundle),candidate);
const oldShell=fs.readFileSync(path.join(output,'static/index.html'),'utf8');const shell=oldShell.replaceAll(manifest.baselineBundle,bundle);assert.notEqual(shell,oldShell);
let shells=0;function synchronize(folder){for(const e of fs.readdirSync(folder,{withFileTypes:true})){if(e.name==='node_modules')continue;const f=path.join(folder,e.name);if(e.isDirectory())synchronize(f);else if(e.name==='index.html'){fs.chmodSync(f,0o644);fs.writeFileSync(f,shell);shells++;}}}
// Public renderers prefer their embedded dist/index.html. Synchronize every
// app shell to the same tested candidate, preserving all server function code.
synchronize(path.join(output,'static'));synchronize(path.join(output,'functions'));
const baseline=JSON.parse(fs.readFileSync(path.join(root,'releases/production-2026-12-03/artifact-manifest.json')));
let preserved=0,htmlUpdated=0;for(const f of baseline.files){if(!f.path.startsWith('.vercel/output/'))continue;const rel=f.path.slice('.vercel/output/'.length);const target=path.join(output,rel);if(path.basename(target)==='index.html'){assert.equal(fs.readFileSync(target,'utf8'),shell);htmlUpdated++;}else{assert.equal(hash(fs.readFileSync(target)),f.sha256,'Unrelated output changed: '+rel);preserved++;}}
const fixtures=path.join(output,'static/ownership-fixtures');fs.mkdirSync(fixtures,{recursive:true});
for(const file of ['wide-transparent.png','landscape.jpg','portrait.jpg'])fs.copyFileSync(path.join(__dirname,'fixtures',file),path.join(fixtures,file));
assert(candidate.endsWith('__r(0);'));fs.writeFileSync(path.join(fixtures,'runtime.js'),candidate.slice(0,-7));
fs.copyFileSync(path.join(__dirname,'fixture.html'),path.join(output,'static/ownership-hero-fixture.html'));
const receipt={baselineDeployment:manifest.baselineDeployment,baselineCheckpointCommit:manifest.baselineCheckpointCommit,bundle,bundleSha256:hash(candidate),changedModules:manifest.changedModules.map(c=>c.id),unchangedModules:manifest.unchangedModules,preservedFiles:preserved,synchronizedShells:htmlUpdated,functions:fs.readdirSync(path.join(output,'functions'),{recursive:true}).filter(p=>p.endsWith('.vc-config.json')).length,sourceStatus:manifest.sourceStatus,databaseTarget:'jjzjuqxysucqutgjnrkk',databaseChanged:false,deployed:false};
fs.writeFileSync(path.join(output,'static/ownership-story-build.json'),JSON.stringify(receipt,null,2)+'\n');
console.log(JSON.stringify(receipt));
