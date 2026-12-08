const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict'),os=require('node:os');
const root=process.env.KEEPR_RELEASE_ROOT||path.resolve(__dirname,'../..');
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
cp.execFileSync(process.execPath,['--test',path.join(__dirname,'test.cjs')],{stdio:'inherit'});
const scratch=fs.mkdtempSync(path.join(os.tmpdir(),'keepr-system-hero-'));
cp.execFileSync(process.execPath,[path.join(root,'scripts/restore-ownership-integration-release.cjs'),path.join(scratch,'restore')],{stdio:'inherit'});
const output=path.join(scratch,'restore/.vercel/output'),web=path.join(output,'static/_expo/static/js/web');
const baseBundle='index-171c2aa8117250d113f53c40a75fd783.js';
const old=fs.readFileSync(path.join(web,baseBundle),'utf8');
assert.equal(hash(old),'f95dcc04057219571651fb432ae6f3d709ca502ae27c504cdcbf84706723ba01');
const manifest=JSON.parse(fs.readFileSync(path.join(__dirname,'manifest.json'),'utf8'));
let next=old;
for(const change of manifest.changes){
 const before=fs.readFileSync(path.join(__dirname,'released',change.id+'.js'),'utf8');
 const after=fs.readFileSync(path.join(__dirname,'modules',change.id+'.js'),'utf8');
 assert.equal(hash(before),change.beforeSha256);assert.equal(hash(after),change.sha256);
 assert.equal(next.split(before).length-1,1,'Exact released module must match once');
 next=next.replace(before,after);
}
const nextSha=hash(next),bundle='index-'+nextSha.slice(0,32)+'.js';
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);
const beforeFiles=new Map(walk(output).map(f=>[path.relative(output,f),hash(fs.readFileSync(f))]));
const changed=[];
for(const file of walk(output))if(file.endsWith('.html')){
 const text=fs.readFileSync(file,'utf8'),updated=text.replaceAll(baseBundle,bundle);
 if(text!==updated){fs.chmodSync(file,0o600);fs.writeFileSync(file,updated);changed.push(path.relative(output,file));}
}
fs.writeFileSync(path.join(web,bundle),next);
for(const [file,sha]of beforeFiles)if(!changed.includes(file))assert.equal(hash(fs.readFileSync(path.join(output,file))),sha,file);
const receipt={baseDeployment:'dpl_8z4WQWG6NbrMgTxdcPNJwyw5q79v',baseSource:manifest.baseSource,baseBundle,bundle,bundleSha256:nextSha,changedModules:[1629,806],otherArtifactsBytePreserved:beforeFiles.size-changed.length,htmlShellsUpdated:changed.length,database:'jjzjuqxysucqutgjnrkk',databaseChanged:false,tests:8,rollback:'dpl_8z4WQWG6NbrMgTxdcPNJwyw5q79v',fullNativeSourceEquivalence:false};
fs.writeFileSync(path.join(output,'static/system-hero-build.json'),JSON.stringify(receipt,null,2)+'\n');
const dest=path.join(process.cwd(),'.vercel/output');
if(fs.existsSync(dest))fs.renameSync(dest,dest+'-prior-'+Date.now());
fs.mkdirSync(path.dirname(dest),{recursive:true});fs.cpSync(output,dest,{recursive:true});
console.log(JSON.stringify(receipt));
