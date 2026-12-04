// One-shot loopback operator setup. No credential logging, analytics, CORS or persistence outside private config.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {randomBytes,timingSafeEqual} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const port=Number(process.env.KAI_SETUP_PORT||8222),origin='http://localhost:'+port,nonce=randomBytes(32).toString('hex');
const candidate=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..'),target=path.join(candidate,'.local-env/gmail-private.env');
const server=http.createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store');res.setHeader('Referrer-Policy','same-origin');res.setHeader('X-Content-Type-Options','nosniff');
 res.setHeader('Content-Security-Policy',"default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");
 if(req.headers.host!=='localhost:'+port){res.writeHead(403);return res.end('Invalid host');}
 if(req.method==='GET'&&req.url==='/setup'){
  res.setHeader('Set-Cookie',`kai_operator=${nonce}; HttpOnly; SameSite=Strict; Path=/; Max-Age=600`);
  res.writeHead(200,{'Content-Type':'text/html'});return res.end(`<!doctype html><html><meta name="viewport" content="width=device-width,initial-scale=1"><title>Keepr private server setup</title><body style="font:16px system-ui;padding:32px;color:#19344d;max-width:680px;margin:auto"><h1>Keepr private server setup</h1><p>One-time server credential transfer for the approved private Gmail test. This does not connect or monitor a mailbox.</p><form method="POST" action="/save" autocomplete="off"><input type="hidden" name="nonce" value="${nonce}"><label>Production Supabase server key <input aria-label="Production Supabase server key" type="password" name="key" autocomplete="off" required style="display:block;padding:12px;margin:12px 0;width:95%"></label><button style="padding:12px" type="submit">Validate and save privately</button></form><p>The key is not displayed or logged. It is checked against the approved production project and stored outside source control with owner-only permissions.</p></body></html>`);
 }
 if(req.method!=='POST'||req.url!=='/save'||req.headers.origin!==origin){res.writeHead(403);return res.end('Setup request rejected');}
 let stage='request_binding';
 try{
  let raw='';for await(const part of req){raw+=part;if(raw.length>16384)throw Error();}
  const body=new URLSearchParams(raw),provided=body.get('nonce')||'',cookie=req.headers.cookie?.match(/(?:^|;\s*)kai_operator=([a-f0-9]+)/)?.[1];
  if(provided.length!==nonce.length||cookie!==nonce||!timingSafeEqual(Buffer.from(provided),Buffer.from(nonce)))throw Error();
  stage='credential_format';const key=(body.get('key')||'').trim();if(key.split('.').length!==3)throw Error();
  const claims=JSON.parse(Buffer.from(key.split('.')[1],'base64url').toString());
  stage='project_role';if(claims.ref!=='jjzjuqxysucqutgjnrkk'||claims.role!=='service_role')throw Error();
  // Validate against the actual project without returning any customer rows.
  stage='project_api';const check=await fetch('https://jjzjuqxysucqutgjnrkk.supabase.co/rest/v1/assets?select=id&limit=0',{headers:{apikey:key,Authorization:'Bearer '+key},signal:AbortSignal.timeout(15000)});
  if(!check.ok){stage='project_api_http_'+check.status;throw Error();}
  stage='private_file';
  const before=fs.existsSync(target)?fs.readFileSync(target,'utf8').split('\n').filter(l=>!l.startsWith('KEEPR_MAILBOX_SERVICE_ROLE_KEY=')).join('\n'):'';
  fs.mkdirSync(path.dirname(target),{recursive:true,mode:0o700});fs.writeFileSync(target,before.trim()+'\nKEEPR_MAILBOX_SERVICE_ROLE_KEY='+key+'\n',{mode:0o600});fs.chmodSync(target,0o600);
  res.setHeader('Set-Cookie','kai_operator=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0');res.writeHead(200,{'Content-Type':'text/html'});res.end('<!doctype html><title>Private setup saved</title><h1>Private server credential saved</h1><p>Mailbox access and monitoring remain off until you separately authorize them. You can close this setup tab.</p>');server.close();
 }catch{res.writeHead(400,{'Content-Type':'text/plain'});res.end('Private setup failed at '+stage+'. Nothing was saved.');}
});
server.listen(port,'127.0.0.1',()=>console.log('One-time private credential setup: '+origin+'/setup'));
setTimeout(()=>server.close(),600000).unref();
