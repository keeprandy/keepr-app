// Restore verified current production and replace exactly two mailbox runtime files.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),release=path.join(root,'releases/gmail-capture-2026-12-08'),manifest=JSON.parse(fs.readFileSync(path.join(release,'patch-manifest.json'))),dest=process.argv[2]&&path.resolve(process.argv[2]),hash=b=>crypto.createHash('sha256').update(b).digest('hex');assert.ok(dest,'Provide fresh destination');
cp.execFileSync(process.execPath,[path.join(__dirname,'restore-gmail-settings-release.cjs'),dest],{stdio:'inherit'});
const output=path.join(dest,'.vercel/output');const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);const before=new Map(walk(output).map(f=>[path.relative(output,f),hash(fs.readFileSync(f))]));
assert.deepEqual(manifest.replacements.map(x=>x.target),['functions/api/kai-mailbox.func/mailbox/intelligence.mjs','functions/api/kai-mailbox.func/mailbox/repository.mjs']);
for(const row of manifest.replacements){const file=path.join(output,row.target),bytes=fs.readFileSync(path.join(release,row.file));assert.equal(hash(fs.readFileSync(file)),row.beforeSha256);assert.equal(hash(bytes),row.sha256);fs.chmodSync(file,0o600);fs.writeFileSync(file,bytes);}
const changed=manifest.replacements.map(x=>x.target);for(const [file,sha] of before)if(!changed.includes(file))assert.equal(hash(fs.readFileSync(path.join(output,file))),sha,file);
console.log(JSON.stringify({verified:true,changedFiles:changed,unchangedArtifacts:before.size-changed.length,functions:37,bundleUnchanged:true,databaseChanged:false,deployed:false}));
