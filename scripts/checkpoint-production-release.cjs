// Preserve an exact prebuilt release without treating the dirty workspace as its source.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const zlib = require('node:zlib');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const target = path.join(root, 'releases/production-2026-12-03');
const receipt = JSON.parse(fs.readFileSync(path.join(root, 'docs/releases/2026-12-03/environment-map-candidate.json')));
const promotion = JSON.parse(fs.readFileSync(path.join(root, 'docs/releases/2026-12-03/production-promotion.json')));
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
assert.equal(receipt.deployment.id, promotion.deploymentId);
assert.equal(sha(fs.readFileSync(path.join(receipt.output, 'static/_expo/static/js/web', promotion.bundle))), promotion.bundleSha256);
assert.ok(!fs.existsSync(path.join(target, 'artifact-manifest.json')), 'Checkpoint already exists');
fs.mkdirSync(target, {recursive:true});
const objects = new Map();
const files = [];
function add(full, relative) {
  const stat = fs.lstatSync(full);
  assert.ok(!stat.isSymbolicLink(), 'Review symlink before packaging: ' + relative);
  const bytes = fs.readFileSync(full), digest = sha(bytes);
  if (!objects.has(digest)) objects.set(digest, bytes);
  files.push({path:relative, sha256:digest, size:bytes.length, mode:stat.mode & 0o777});
}
function walk(directory, prefix) {
  for (const entry of fs.readdirSync(directory, {withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))) {
    const relative = path.posix.join(prefix, entry.name), full = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(full, relative); else add(full, relative);
  }
}
walk(receipt.output, '.vercel/output');
add(path.join(receipt.directory,'.vercel/project.json'), '.vercel/project.json');
walk(path.join(receipt.directory,'assets'), 'assets');
// Reject embedded privileged JWTs and private keys. Public browser anon keys are expected.
for (const [digest, bytes] of objects) {
  const text = bytes.toString('utf8');
  assert.ok(!/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/.test(text), 'Private key in ' + digest);
  for (const token of text.match(/eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/g) || []) {
    const jwt = JSON.parse(Buffer.from(token.split('.')[1], 'base64url').toString());
    assert.equal(jwt.role, 'anon', 'Non-public JWT in ' + digest);
  }
}
const ordered = [...objects].sort(([a],[b])=>a.localeCompare(b));
const header = Buffer.from(JSON.stringify(ordered.map(([digest,b])=>({sha256:digest,size:b.length}))));
const length = Buffer.alloc(4); length.writeUInt32BE(header.length);
const packed = zlib.gzipSync(Buffer.concat([Buffer.from('KEEPR_RELEASE_V1\n'),length,header,...ordered.map(([,b])=>b)]), {level:9});
const chunks = [];
fs.mkdirSync(path.join(target,'artifact'),{recursive:true});
for (let offset=0;offset<packed.length;offset+=4*1024*1024) {
  const bytes=packed.subarray(offset,offset+4*1024*1024), file='artifact/release.gz.part'+String(chunks.length).padStart(3,'0');
  fs.writeFileSync(path.join(target,file),bytes); chunks.push({file,size:bytes.length,sha256:sha(bytes)});
}
const manifest = {format:'keepr.release.v1',deploymentId:promotion.deploymentId,liveUrl:promotion.liveUrl,bundle:promotion.bundle,bundleSha256:promotion.bundleSha256,sourceHead:promotion.sourceHead,rollbackDeploymentId:promotion.rollbackDeploymentId,archiveSha256:sha(packed),archiveBytes:packed.length,uniqueObjects:objects.size,files,chunks,excludes:['Runtime secrets and environment files','Live database records and Storage objects','Unrelated dirty workspace changes','Owner Hub planning work']};
fs.writeFileSync(path.join(target,'artifact-manifest.json'),JSON.stringify(manifest,null,2)+'\n');
console.log(JSON.stringify({target,files:files.length,uniqueObjects:objects.size,archiveBytes:packed.length,chunks:chunks.length,bundleVerified:true}));
