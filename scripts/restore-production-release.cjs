// Restore and verify the exact approved artifact; never deploy or mutate a database.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const zlib = require('node:zlib');
const assert = require('node:assert/strict');
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const release = path.resolve(process.argv[2] || path.join(__dirname,'../releases/production-2026-12-03'));
const destination = process.argv[3] && path.resolve(process.argv[3]);
const manifest = JSON.parse(fs.readFileSync(path.join(release,'artifact-manifest.json')));
const archive = Buffer.concat(manifest.chunks.map(c=>{const b=fs.readFileSync(path.join(release,c.file));assert.equal(sha(b),c.sha256,'Corrupt archive chunk '+c.file);return b;}));
assert.equal(sha(archive),manifest.archiveSha256);
const bytes=zlib.gunzipSync(archive),magic=Buffer.from('KEEPR_RELEASE_V1\n');
assert.ok(bytes.subarray(0,magic.length).equals(magic));
let offset=magic.length;const size=bytes.readUInt32BE(offset);offset+=4;
const entries=JSON.parse(bytes.subarray(offset,offset+size).toString());offset+=size;
const objects=new Map();for(const entry of entries){const b=bytes.subarray(offset,offset+entry.size);offset+=entry.size;assert.equal(sha(b),entry.sha256);objects.set(entry.sha256,b);}
assert.equal(offset,bytes.length);
if(destination){assert.ok(!fs.existsSync(destination)||fs.readdirSync(destination).length===0,'Restore into a new/empty directory');fs.mkdirSync(destination,{recursive:true});}
for(const f of manifest.files){assert.ok(!path.isAbsolute(f.path)&&!f.path.split('/').includes('..'));const b=objects.get(f.sha256);assert.ok(b);assert.equal(b.length,f.size);if(destination){const out=path.join(destination,f.path);fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,b,{mode:f.mode});assert.equal(sha(fs.readFileSync(out)),f.sha256);}}
const bundle=manifest.files.find(f=>f.path==='.vercel/output/static/_expo/static/js/web/'+manifest.bundle);assert.equal(bundle?.sha256,manifest.bundleSha256);
const sources=JSON.parse(fs.readFileSync(path.join(release,'source-manifest.json'))).files;
for(const source of sources)assert.equal(sha(fs.readFileSync(path.join(release,'source',source.file))),source.sha256,'Source evidence mismatch: '+source.file);
console.log(JSON.stringify({verified:true,deploymentId:manifest.deploymentId,files:manifest.files.length,authoredInputs:sources.length,bundleSha256:manifest.bundleSha256,restoredTo:destination||null,deployed:false,databaseChanged:false}));
