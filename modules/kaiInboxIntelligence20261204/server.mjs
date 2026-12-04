import http from 'node:http';
import { readFileSync, existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomBytes } from 'node:crypto';
import { Intelligence, OWNERS } from './engine.mjs';

const root=path.dirname(fileURLToPath(import.meta.url));
export function createPreview({dbPath=':memory:',port=0,pollMs=2000,baseline=path.resolve(root,'../../.local-env/restored-production-checkpoint-20261203/.vercel/output/static')}={}) {
  const engine=new Intelligence(dbPath),sessions=new Map(); let origin;
  const timer=setInterval(()=>{for(const owner of OWNERS){try{engine.poll(owner);}catch{/* No raw mail, tokens, source text or provider errors in logs. */}}},pollMs);timer.unref();
  const server=http.createServer(async(req,res)=>{
    res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');
    res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; connect-src 'self'; img-src 'self' data:; frame-ancestors 'none'; form-action 'self'; base-uri 'none'");
    const json=(code,value)=>{res.writeHead(code,{'Content-Type':'application/json'});res.end(JSON.stringify(value));};
    try{
      const url=new URL(req.url,origin),route=url.pathname;
      const cookie=req.headers.cookie?.match(/(?:^|;\s*)kai_preview=([a-f0-9]+)/)?.[1],session=sessions.get(cookie);
      let body={};
      if(req.method==='POST') {
        if(req.headers.origin!==origin) return json(403,{error:'Origin rejected'});
        let raw='';for await(const chunk of req){raw+=chunk;if(raw.length>4096)return json(413,{error:'Request too large'});}body=JSON.parse(raw||'{}');
      }
      if(route==='/kai-intelligence/api/session'&&req.method==='POST'){
        if(!OWNERS.includes(body.account))return json(403,{error:'Synthetic account unavailable'});
        if(cookie)sessions.delete(cookie);
        const token=randomBytes(32).toString('hex'),csrf=randomBytes(24).toString('hex');
        sessions.set(token,{owner:body.account,csrf});res.setHeader('Set-Cookie',`kai_preview=${token}; HttpOnly; SameSite=Strict; Path=/kai-intelligence`);return json(200,{ok:true});
      }
      if(route.startsWith('/kai-intelligence/api/')||route.startsWith('/kai-intelligence/source/')){
        if(!session)return json(401,{error:'Choose a synthetic Keepr account'});
        const owner=session.owner;
        if(req.method==='POST'&&req.headers['x-csrf-token']!==session.csrf)return json(403,{error:'Session confirmation required'});
        if(route==='/kai-intelligence/api/state'&&req.method==='GET')return json(200,{...engine.state(owner),csrf:session.csrf});
        if(route.startsWith('/kai-intelligence/source/')&&req.method==='GET')return json(200,engine.source(owner,route.split('/').pop()));
        if(req.method!=='POST')return json(404,{error:'Not found'});
        if(Object.keys(body).some(k=>!['thread','scenario','forwarded','id'].includes(k)))return json(400,{error:'Unsupported field'});
        if(route==='/kai-intelligence/api/connect')engine.connect(owner);
        else if(route==='/kai-intelligence/api/select-thread')engine.selectThread(owner,body.thread);
        else if(route==='/kai-intelligence/api/disconnect')engine.disconnect(owner);
        else if(route==='/kai-intelligence/api/deliver')return json(200,{message_id:engine.deliver(owner,body.scenario,{forwarded:body.forwarded===true})});
        else if(route==='/kai-intelligence/api/replay')return json(200,engine.poll(owner));
        else if(route==='/kai-intelligence/api/undo')engine.undo(owner,body.id);
        else return json(404,{error:'Not found'});
        return json(200,{ok:true});
      }
      if(req.method!=='GET')return json(405,{error:'Read only'});
      if(route==='/kai-intelligence'||route==='/kai-intelligence/'){
        res.writeHead(200,{'Content-Type':'text/html'});return res.end(readFileSync(path.join(root,'index.html')));
      }
      if(route==='/kai-intelligence/ui.mjs'){
        res.writeHead(200,{'Content-Type':'text/javascript'});return res.end(readFileSync(path.join(root,'ui.mjs')));
      }
      // Mount the byte-exact recovered Keepr shell, with one local preview entry point.
      // CSP blocks all production connections; no Supabase/runtime secrets are loaded.
      const resolved=path.resolve(baseline,'.'+route);
      if(!resolved.startsWith(baseline+path.sep)&&resolved!==baseline)return json(404,{error:'Not found'});
      const file=existsSync(resolved)&&path.extname(resolved)?resolved:path.join(baseline,'index.html');
      if(!existsSync(file))return json(404,{error:'Recovered Keepr shell unavailable'});
      let data=readFileSync(file);const ext=path.extname(file);
      const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.json':'application/json','.ttf':'font/ttf'};
      if(ext==='.html')data=Buffer.from(data.toString().replace('</body>','<a href="/kai-intelligence" style="position:fixed;top:8px;right:8px;z-index:999999;background:white;border:2px solid #1759aa;padding:12px;color:#1759aa">Private preview · KAI Inbox Intelligence</a></body>'));
      res.writeHead(200,{'Content-Type':types[ext]||'application/octet-stream'});res.end(data);
    }catch(error){jsonSafe(res,error);}
  });
  function jsonSafe(res,error){if(!res.headersSent){res.writeHead(400,{'Content-Type':'application/json'});res.end(JSON.stringify({error:/authorized|unavailable|mismatch|rejected|changed|newer|Connect first|Unsupported/i.test(error.message)?error.message:'Preview operation failed'}));}}
  return {engine,server,start:()=>new Promise(resolve=>server.listen(port,'127.0.0.1',()=>{origin=`http://localhost:${server.address().port}`;resolve(origin);})),close:()=>new Promise(resolve=>{clearInterval(timer);server.close(()=>{engine.close();resolve();});})};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  const stateDir=path.resolve(root,'../../.local-env/kai-inbox-intelligence-20261204');mkdirSync(stateDir,{recursive:true});
  const preview=createPreview({dbPath:path.join(stateDir,'staging.sqlite'),port:Number(process.env.PORT||8215)});
  const origin=await preview.start();console.log(`Private fixture preview: ${origin}/kai-intelligence`);
}
