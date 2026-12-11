import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {startDatabase} from './test-database.mjs';

const root=fileURLToPath(new URL('../..',import.meta.url)),source=path.dirname(fileURLToPath(import.meta.url));
const require=createRequire(path.join(root,'package.json'));
const esbuild=require(process.env.KEEPR_PRODUCT_ESBUILD||path.join(root,'.local-env/policy-website-current/node_modules/esbuild'));
const output=path.join(root,'.local-env/updates-feedback20261211/preview');fs.mkdirSync(output,{recursive:true});
await esbuild.build({entryPoints:[path.join(source,'preview-entry.jsx')],bundle:true,outfile:path.join(output,'app.js'),platform:'browser',format:'iife',
  target:'es2022',loader:{'.js':'jsx'},define:{'process.env.NODE_ENV':'"production"','__DEV__':'false','process.env.KEEPR_OFFLINE_REVIEW':JSON.stringify(process.argv.includes('--offline')?'true':'false')},
  plugins:[{name:'native-web',setup(build){build.onResolve({filter:/^react-native$/},()=>({path:require.resolve('react-native-web')}));}}]});
const html='<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Keepr · Updates & feedback review</title><style>html,body,#root{height:100%;margin:0}*{box-sizing:border-box}button,input,textarea{font:inherit}</style><div id="root"></div><script src="/app.js"></script></html>';
if(process.argv.includes('--offline')){
  const artifact=path.join(root,'output/updates-feedback20261211/review.html');fs.mkdirSync(path.dirname(artifact),{recursive:true});
  fs.writeFileSync(artifact,html.replace('<script src="/app.js"></script>','<script>'+fs.readFileSync(path.join(output,'app.js'),'utf8').replaceAll('</script','<\\/script')+'</script>'));
  console.log(JSON.stringify({built:true,offlineReview:artifact,syntheticDataOnly:true}));process.exit(0);
}
if(process.argv.includes('--build-only')){console.log(JSON.stringify({built:true,bundle:path.join(output,'app.js')}));process.exit(0);}
const db=startDatabase();
let seed=db.rpc('admin','admin_save',{p_title:'Your weekly Keepr update',p_body:'Example post for this local review.\n\nShare the improvements that shipped, explain why they help, and give owners a useful next step.\n\nPublish to What’s new first. Choose separately whether to notify subscribers.'});
db.rpc('admin','admin_publish',{p_id:seed.id,p_version:seed.version});
const apiAllowed=new Set(['feed','post','submit_feedback','mark_read','set_email','admin_feedback','admin_status','admin_retry_alert','admin_posts','admin_save','admin_publish','admin_notify','unread']);
const server=http.createServer(async(req,res)=>{
  res.setHeader('Cache-Control','no-store');
  if(req.url==='/rpc'&&req.method==='POST'){
    let input='';for await(const chunk of req){input+=chunk;if(input.length>40000){res.writeHead(413).end();return;}}
    try{const body=JSON.parse(input);if(!['owner','other','admin'].includes(body.actor)||!apiAllowed.has(body.rpc))throw Error('Invalid local fixture request');
      const data=db.rpc(body.actor,body.rpc,body.args);res.setHeader('Content-Type','application/json');res.end(JSON.stringify({data}));
    }catch(e){res.statusCode=400;res.setHeader('Content-Type','application/json');res.end(JSON.stringify({error:e.message,code:e.code}));}return;
  }
  if(req.url==='/app.js'){res.setHeader('Content-Type','text/javascript');res.end(fs.readFileSync(path.join(output,'app.js')));return;}
  res.setHeader('Content-Type','text/html; charset=utf-8');res.end(html);
});
server.on('error',error=>{console.error(`Local preview unavailable: ${error.code}`);db.stop();process.exit(1);});
server.listen(8244,'127.0.0.1',()=>console.log('Local-only SQL-backed review: http://127.0.0.1:8244/'));
for(const event of ['SIGINT','SIGTERM'])process.on(event,()=>{server.close();db.stop();process.exit(0);});
