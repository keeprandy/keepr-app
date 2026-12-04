const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const root=path.resolve(__dirname,'..'),candidate=path.dirname(root),repo=process.env.KEEPR_RELEASE_ROOT||path.resolve(root,'../..');
const baseline=path.join(candidate,'.local-env/baseline');
if(!fs.existsSync(path.join(baseline,'.vercel/output/static/index.html'))){fs.mkdirSync(path.dirname(baseline),{recursive:true});cp.execFileSync(process.execPath,[path.join(repo,'scripts/restore-production-release.cjs'),path.join(repo,'releases/production-2026-12-03'),baseline],{stdio:'inherit'});}
cp.execFileSync(process.execPath,[path.join(root,'assemble.cjs')],{stdio:'inherit'});
const out=path.join(__dirname,'public');fs.mkdirSync(out,{recursive:true});fs.cpSync(path.join(baseline,'.vercel/output/static'),out,{recursive:true});
const manifest=JSON.parse(fs.readFileSync(path.join(root,'assembly.json'))),assembled=path.join(candidate,'mailbox-output');
fs.copyFileSync(path.join(assembled,manifest.bundle),path.join(out,'_expo/static/js/web',manifest.bundle));fs.copyFileSync(path.join(assembled,'index.html'),path.join(out,'index.html'));
console.log('Built exact baseline overlay for private hosted project; no credentials bundled.');
