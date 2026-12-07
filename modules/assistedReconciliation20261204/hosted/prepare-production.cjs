// Preparation only. Never deploys, reads secrets or changes environment/Google settings.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),candidate=path.dirname(root),baseline=path.join(candidate,'.local-env/baseline');
const target=process.env.KEEPR_PRODUCTION_PACKAGE||path.join(candidate,'.local-env/production-origin-package');if(fs.existsSync(target))throw Error('Use a fresh output path; preserve previous candidate.');
fs.cpSync(baseline,target,{recursive:true});
const out=path.join(target,'.vercel/output'),manifest=JSON.parse(fs.readFileSync(path.join(root,'assembly.json'))),hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const bundle=fs.readFileSync(path.join(candidate,'mailbox-output',manifest.bundle));assert.equal(hash(bundle),manifest.bundleSha256);
const changed=[],preserved=[];function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);}
// Public renderers also embed SPA shells. Update only their bundle references.
for(const file of walk(out)){const relative=path.relative(out,file),bytes=fs.readFileSync(file);if(file.endsWith('.html')){const text=bytes.toString(),next=text.replace(/index-[a-f0-9]{32}\.js/g,manifest.bundle);if(next!==text){fs.chmodSync(file,0o600);fs.writeFileSync(file,next);changed.push({path:relative,before:hash(bytes),after:hash(Buffer.from(next))});continue;}}preserved.push({path:relative,sha256:hash(bytes)});}
fs.writeFileSync(path.join(out,'static/_expo/static/js/web',manifest.bundle),bundle);
const func=path.join(out,'functions/api/kai-mailbox.func');if(fs.existsSync(func))throw Error('Mailbox function collision');fs.mkdirSync(func,{recursive:true});
for(const directory of ['api','mailbox','hosted']){fs.mkdirSync(path.join(func,directory),{recursive:true});for(const file of fs.readdirSync(path.join(root,directory))){if(/\.mjs$/.test(file)&&!file.endsWith('.test.mjs'))fs.copyFileSync(path.join(root,directory,file),path.join(func,directory,file));}}
fs.copyFileSync(path.join(root,'hosted/public-config.generated.json'),path.join(func,'hosted/public-config.generated.json'));
fs.writeFileSync(path.join(func,'package.json'),JSON.stringify({type:'module'}));
fs.cpSync(path.join(root,'node_modules'),path.join(func,'node_modules'),{recursive:true});
// npm executable symlinks are build-only and can point outside the function.
function removeBuildBins(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const file=path.join(dir,entry.name);if(entry.name==='.bin')fs.rmSync(file,{recursive:true,force:true});else if(entry.isDirectory())removeBuildBins(file);else if(entry.isSymbolicLink())throw Error('Review runtime dependency symlink');}}
removeBuildBins(path.join(func,'node_modules'));
fs.writeFileSync(path.join(func,'.vc-config.json'),JSON.stringify({runtime:'nodejs24.x',handler:'api/index.mjs',launcherType:'Nodejs',shouldAddHelpers:true,maxDuration:300}));
const configPath=path.join(out,'config.json'),config=JSON.parse(fs.readFileSync(configPath));
config.routes.unshift({src:'^/api/kai-mailbox/(status|connect|callback|monitor|pause|disconnect|cron)/?$',dest:'/api/kai-mailbox?_kaiRoute=$1'});
config.crons=[...(config.crons||[]),{path:'/api/kai-mailbox/cron',schedule:'*/15 * * * *'}];fs.chmodSync(configPath,0o600);fs.writeFileSync(configPath,JSON.stringify(config,null,2));
for(const file of preserved){if(file.path==='config.json')continue;assert.equal(hash(fs.readFileSync(path.join(out,file.path))),file.sha256,'Unrelated production artifact changed');}
const receipt={productionBaseline:'dpl_454gLSgUiq6BkuKrWQ3hrPkH4H6m',database:'jjzjuqxysucqutgjnrkk',targetOrigin:'https://app.keeprhome.com',preparedOnly:true,deployed:false,googleSettingsChanged:false,environmentConfigured:false,allUserReady:false,mailboxFunctionAdded:'api/kai-mailbox',existingFunctionsPreserved:36,baselineFilesPreserved:preserved.length-1,htmlShellsUpdated:changed,bundle:manifest.bundle,bundleSha256:manifest.bundleSha256,output:'candidate .local-env/production-origin-package',blocking:['Google testing audience and restricted-scope verification/security assessment','Production runtime environment access, tokens/state and single-runner migration','Multi-user isolation/load, live domain mail/replay and app-origin OAuth verification']};
fs.writeFileSync(path.join(root,'production-preparation.json'),JSON.stringify(receipt,null,2)+'\n');console.log(JSON.stringify({...receipt,htmlShellsUpdated:changed.length}));
