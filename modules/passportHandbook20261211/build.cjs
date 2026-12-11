// Preview-only overlay. Restores the exact production recovery chain first.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=process.env.KEEPR_RELEASE_ROOT||path.resolve(__dirname,'../..');
const dest=path.resolve(process.env.KEEPR_PASSPORT_OUTPUT||path.join(process.cwd(),'.vercel/output'));
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'keepr-passport-restore-'));
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);
cp.execFileSync(process.execPath,[path.join(root,'scripts/restore-ownership-integration-release.cjs'),path.join(temp,'base')],{stdio:'inherit'});
const base=path.join(temp,'base/.vercel/output');
const bundle=path.join(base,'static/_expo/static/js/web/index-171c2aa8117250d113f53c40a75fd783.js');
assert.equal(hash(fs.readFileSync(bundle)),'f95dcc04057219571651fb432ae6f3d709ca502ae27c504cdcbf84706723ba01');
const before=new Map(walk(base).map(f=>[path.relative(base,f),hash(fs.readFileSync(f))]));
assert(!fs.existsSync(dest),'Output must be fresh');fs.mkdirSync(path.dirname(dest),{recursive:true});fs.cpSync(base,dest,{recursive:true});
const func='functions/api/k/[kac]/context.func',runtime=path.join(dest,func,'passport');fs.mkdirSync(runtime,{recursive:true});
for(const file of ['handler.cjs','projection.cjs','render.cjs','reader.cjs','context.js'])fs.copyFileSync(path.join(__dirname,file),path.join(runtime,file));
fs.writeFileSync(path.join(dest,func,'passport-binding.mjs'),"import './keepr-production-binding.mjs'; import handler from './passport/handler.cjs'; export default handler;\n");
const vc=path.join(dest,func,'.vc-config.json'),config=JSON.parse(fs.readFileSync(vc));config.handler='passport-binding.mjs';fs.chmodSync(vc,0o600);fs.writeFileSync(vc,JSON.stringify(config,null,2)+'\n');
for(const file of ['passport-preview.css','passport-preview.js','passport-keeprcode.svg'])fs.copyFileSync(path.join(__dirname,file),path.join(dest,'static',file));
fs.copyFileSync(path.join(__dirname,'context.js'),path.join(dest,'static/passport-context.js'));
const routeDest='/api/k/[kac]/context';
// Whitelist the one existing boat destination. All other routes are unavailable in
// this public-reader preview, including the archived write APIs and mailbox cron.
const routes=[
 {src:'^/k/BOAT-2008-3BOZ95/?$',dest:routeDest+'?kac=BOAT-2008-3BOZ95&_passportSurface=story'},
 {src:'^/(?:k/BOAT-2008-3BOZ95/ai|api/k/BOAT-2008-3BOZ95/ai)/?$',dest:routeDest+'?kac=BOAT-2008-3BOZ95&_passportSurface=ai'},
 {src:'^/api/k/BOAT-2008-3BOZ95/context/?$',dest:routeDest+'?kac=BOAT-2008-3BOZ95&_passportSurface=context'},
 {src:'^/api/og/k/BOAT-2008-3BOZ95/?$',dest:routeDest+'?kac=BOAT-2008-3BOZ95&_passportSurface=story'},
 {src:'^/PublicConfig/?$',dest:routeDest+'?_passportSurface=config'},
 {src:'^/passport-(?:preview\\.(?:css|js)|context\\.js|keeprcode\\.svg)$',continue:true},
 {src:'^/assets/assets/app_logo_icon\\.21a9fbefc466c086c05c7b449a20f9e7\\.png$',continue:true},
 {src:'^(?!/passport-(?:preview\\.(?:css|js)|context\\.js|keeprcode\\.svg)$|/assets/assets/app_logo_icon\\.21a9fbefc466c086c05c7b449a20f9e7\\.png$).*$',status:404},
 {handle:'filesystem'},
 {src:'^/.*$',status:404}
];
const configFile=path.join(dest,'config.json');fs.chmodSync(configFile,0o600);fs.writeFileSync(configFile,JSON.stringify({version:3,routes},null,2)+'\n');
const changes=[...before].filter(([f,sha])=>hash(fs.readFileSync(path.join(dest,f)))!==sha).map(([f])=>f);
assert.deepEqual(changes.sort(),['config.json',func+'/.vc-config.json'].sort());
const manifest={baselineSha:'e7aa6e562f175a862139698ddb74c3c39b6b6fef',baselineDeployment:'dpl_8z4WQWG6NbrMgTxdcPNJwyw5q79v',baselineDatabase:'jjzjuqxysucqutgjnrkk',previewDatabase:'jjzjuqxysucqutgjnrkk (anonymous public view; reads only)',baselineBundleSha256:hash(fs.readFileSync(bundle)),modifiedExistingFiles:changes,baselineFilesPreserved:before.size-changes.length,backendImplementationsPreserved:37,previewExecutableHandler:'anonymous public summary reader; no private history query, no writes',crons:[],files:walk(dest).filter(f=>f.includes('/passport')||f.endsWith('/config.json')||f.endsWith('/.vc-config.json')).map(f=>({path:path.relative(dest,f),sha256:hash(fs.readFileSync(f))}))};
fs.writeFileSync(path.join(dest,'passport-build-manifest.json'),JSON.stringify(manifest,null,2)+'\n');
console.log(JSON.stringify({verified:true,baseline:manifest.baselineSha,modifiedExistingFiles:changes,baselineFilesPreserved:manifest.baselineFilesPreserved,previewDatabase:'jjzjuqxysucqutgjnrkk (anonymous public view; reads only)',productionChanged:false}));
