const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const root=path.resolve(__dirname,'..'),candidate=path.dirname(root),repo=process.env.KEEPR_RELEASE_ROOT||path.resolve(root,'../..');
const baseline=path.join(candidate,'.local-env/baseline');
if(!fs.existsSync(path.join(baseline,'.vercel/output/static/index.html'))){fs.mkdirSync(path.dirname(baseline),{recursive:true});cp.execFileSync(process.execPath,[path.join(repo,'scripts/restore-production-release.cjs'),path.join(repo,'releases/production-2026-12-03'),baseline],{stdio:'inherit'});}
cp.execFileSync(process.execPath,[path.join(root,'assemble.cjs')],{stdio:'inherit'});
const out=path.join(__dirname,'public');
function writable(folder){if(!fs.existsSync(folder))return;for(const e of fs.readdirSync(folder,{withFileTypes:true})){const p=path.join(folder,e.name);if(e.isDirectory())writable(p);else fs.chmodSync(p,0o600);}fs.chmodSync(folder,0o700);}
// Repeated builds may inherit read-only release modes in this generated output.
writable(out);fs.mkdirSync(out,{recursive:true});fs.cpSync(path.join(baseline,'.vercel/output/static'),out,{recursive:true});writable(out);
const manifest=JSON.parse(fs.readFileSync(path.join(root,'assembly.json'))),assembled=path.join(candidate,'mailbox-output');
// These are the app's already-public settings, recovered from the verified bundle.
// Server secrets are never read during build or written to static output.
const original=fs.readFileSync(path.join(baseline,'.vercel/output/static/_expo/static/js/web/index-05cf029e2be9241aab3a7a6f847c595f.js'),'utf8');
const anonKeys=[...new Set((original.match(/eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/g)||[]).filter(token=>{try{const claims=JSON.parse(Buffer.from(token.split('.')[1],'base64url').toString());return claims.ref==='jjzjuqxysucqutgjnrkk'&&claims.role==='anon';}catch{return false;}}))];
if(anonKeys.length!==1)throw Error('Verified public Supabase configuration is ambiguous');
fs.writeFileSync(path.join(__dirname,'public-config.generated.json'),JSON.stringify({url:'https://jjzjuqxysucqutgjnrkk.supabase.co',anonKey:anonKeys[0]}));

fs.copyFileSync(path.join(assembled,manifest.bundle),path.join(out,'_expo/static/js/web',manifest.bundle));fs.copyFileSync(path.join(assembled,'index.html'),path.join(out,'index.html'));
console.log('Built exact baseline overlay for private hosted project; no credentials bundled.');
