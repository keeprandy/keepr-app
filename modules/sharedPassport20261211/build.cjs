// Preview-only overlay. Restores the exact production recovery chain first.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=process.env.KEEPR_RELEASE_ROOT||path.resolve(__dirname,'../..');
const dest=path.resolve(process.env.KEEPR_PASSPORT_OUTPUT||path.join(process.cwd(),'.vercel/output'));
cp.execFileSync(process.execPath,['--test',path.join(__dirname,'test.cjs'),path.join(__dirname,'owner-test.cjs')],{stdio:'inherit'});
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'keepr-passport-restore-'));
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);
cp.execFileSync(process.execPath,[path.join(root,'scripts/restore-ownership-integration-release.cjs'),path.join(temp,'base')],{stdio:'inherit'});
const base=path.join(temp,'base/.vercel/output');
const bundle=path.join(base,'static/_expo/static/js/web/index-171c2aa8117250d113f53c40a75fd783.js');
assert.equal(hash(fs.readFileSync(bundle)),'f95dcc04057219571651fb432ae6f3d709ca502ae27c504cdcbf84706723ba01');
const before=new Map(walk(base).map(f=>[path.relative(base,f),hash(fs.readFileSync(f))]));
assert(!fs.existsSync(dest),'Output must be fresh');fs.mkdirSync(path.dirname(dest),{recursive:true});fs.cpSync(base,dest,{recursive:true});
const owner=require('./owner-patch.cjs').patchOwner(fs.readFileSync(bundle,'utf8'));
const ownerSha=hash(owner.bundle),ownerBundle='index-'+ownerSha.slice(0,32)+'.js',ownerHtml=[];
fs.writeFileSync(path.join(dest,'static/_expo/static/js/web',ownerBundle),owner.bundle);
for(const file of walk(dest).filter(f=>f.endsWith('.html'))){const original=fs.readFileSync(file,'utf8'),next=original.replaceAll(path.basename(bundle),ownerBundle);if(next!==original){fs.chmodSync(file,0o600);fs.writeFileSync(file,next);ownerHtml.push(path.relative(dest,file));}}
const func='functions/api/k/[kac]/context.func',runtime=path.join(dest,func,'passport');fs.mkdirSync(runtime,{recursive:true});
for(const file of ['handler.cjs','projection.cjs','render.cjs','reader.cjs','context.cjs','workspace.cjs','qr.cjs','qr-LICENSE.txt'])fs.copyFileSync(path.join(__dirname,file),path.join(runtime,file));
fs.writeFileSync(path.join(dest,func,'passport-binding.mjs'),"import './keepr-production-binding.mjs'; import handler from './passport/handler.cjs'; export default handler;\n");
const vc=path.join(dest,func,'.vc-config.json'),config=JSON.parse(fs.readFileSync(vc));config.handler='passport-binding.mjs';fs.chmodSync(vc,0o600);fs.writeFileSync(vc,JSON.stringify(config,null,2)+'\n');
for(const file of ['passport-preview.css','passport-preview.js'])fs.copyFileSync(path.join(__dirname,file),path.join(dest,'static',file));

const routeDest='/api/k/[kac]/context';
// Shared KAC destinations precede the existing authenticated application routes.
// Mailbox routes and all schedules stay disabled in this preview. Existing settings
// and request flows retain their own current authorization; tests perform no writes.
const routes=[
 {src:'^/k/([A-Z][A-Z0-9]{1,15}-[A-Z0-9]{4}-[A-Z0-9]{4,8})/?$',dest:routeDest+'?kac=$1&_passportSurface=story'},
 {src:'^/(?:api/)?k/([A-Z][A-Z0-9]{1,15}-[A-Z0-9]{4}-[A-Z0-9]{4,8})/ai/?$',dest:routeDest+'?kac=$1&_passportSurface=ai'},
 {src:'^/api/k/([A-Z][A-Z0-9]{1,15}-[A-Z0-9]{4}-[A-Z0-9]{4,8})/context/?$',dest:routeDest+'?kac=$1&_passportSurface=context'},
 {src:'^/k/([A-Z][A-Z0-9]{1,15}-[A-Z0-9]{4}-[A-Z0-9]{4,8})/code[.]svg$',dest:routeDest+'?kac=$1&_passportSurface=code'},
 {src:'^/api/kai-mailbox(?:/.*)?$',status:404},
 ...JSON.parse(fs.readFileSync(path.join(base,'config.json'))).routes

];
const configFile=path.join(dest,'config.json');fs.chmodSync(configFile,0o600);fs.writeFileSync(configFile,JSON.stringify({version:3,routes,crons:[]},null,2)+'\n');
const changes=[...before].filter(([f,sha])=>hash(fs.readFileSync(path.join(dest,f)))!==sha).map(([f])=>f);
assert.deepEqual(changes.sort(),['config.json',func+'/.vc-config.json',...ownerHtml].sort());
const manifest={baselineSha:'e7aa6e562f175a862139698ddb74c3c39b6b6fef',baselineDeployment:'dpl_8z4WQWG6NbrMgTxdcPNJwyw5q79v',baselineDatabase:'jjzjuqxysucqutgjnrkk',previewDatabase:'jjzjuqxysucqutgjnrkk (anonymous public view; reads only)',baselineBundleSha256:hash(fs.readFileSync(bundle)),modifiedExistingFiles:changes,ownerModules:owner.changes,ownerBundle,ownerBundleSha256:ownerSha,ownerHtmlShells:ownerHtml.length,baselineFilesPreserved:before.size-changes.length,backendImplementationsPreserved:37,previewExecutableHandler:'anonymous public summary and scoped Showcase; only owner-selected timeline IDs; no writes',crons:[],files:walk(dest).filter(f=>f.includes('/passport')||f.endsWith('/config.json')||f.endsWith('/.vc-config.json')).map(f=>({path:path.relative(dest,f),sha256:hash(fs.readFileSync(f))}))};
fs.writeFileSync(path.join(dest,'passport-build-manifest.json'),JSON.stringify(manifest,null,2)+'\n');
console.log(JSON.stringify({verified:true,baseline:manifest.baselineSha,modifiedExistingFiles:changes,ownerModules:owner.changes,ownerBundle,ownerBundleSha256:ownerSha,ownerHtmlShells:ownerHtml.length,baselineFilesPreserved:manifest.baselineFilesPreserved,previewDatabase:'jjzjuqxysucqutgjnrkk (anonymous public view; reads only)',productionChanged:false}));

// Reproducible full artifact identity, emitted after manifest creation.
const artifactEntries=walk(dest).map(file=>[path.relative(dest,file),hash(fs.readFileSync(file))]).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);
console.log(JSON.stringify({passportArtifact:{files:artifactEntries.length,sha256:hash(artifactEntries.map(row=>row.join('\t')+'\n').join('')),algorithm:'SHA256 over UTF-16 path-sorted path TAB file-SHA256 LF; includes manifest'}}));
