import fs from 'node:fs';
import {timingSafeEqual} from 'node:crypto';
import {MailboxStore} from '../mailbox/store.mjs';
import {Gmail} from '../mailbox/gmail.mjs';
import {KeeprRepository} from '../mailbox/repository.mjs';
import {MailboxRoutes} from '../mailbox/routes.mjs';
import {Monitor} from '../mailbox/intelligence.mjs';
import {DurableState,vercelBlobAdapter} from './durable-state.mjs';
import {readBudget,usageView} from './usage.mjs';
const tables={mailbox:['owner','email','tokens','revision','state','last_sync','error'],grants:['owner','provider','emails','started','enabled'],processed:['owner','account','message','outcome','event_id']};
export function restore(store,rows){for(const [table,columns] of Object.entries(tables)){for(const row of rows[table]||[])store.db.prepare(`INSERT INTO ${table} (${columns.join(',')}) VALUES (${columns.map(()=>'?').join(',')})`).run(...columns.map(k=>row[k]??null));}}
export function snapshot(store){return Object.fromEntries(Object.keys(tables).map(t=>[t,store.db.prepare('SELECT * FROM '+t).all()]));}
const constantEqual=(a,b)=>typeof a==='string'&&typeof b==='string'&&a.length===b.length&&timingSafeEqual(Buffer.from(a),Buffer.from(b));
export async function hostedHandler(req,res,{env=process.env,blob,repositoryFactory=options=>new KeeprRepository(options),gmailFactory=options=>new Gmail(options)}={}){
 res.setHeader('Cache-Control','no-store');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('X-Content-Type-Options','nosniff');
 const fail=(status,error,supportCode)=>{res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify({error,...(supportCode?{supportCode}:{})}));};
 const origin=env.KEEPR_MAILBOX_BASE_URL;
 if(!/^https:\/\/(?:[a-z0-9-]+\.vercel\.app|app\.keeprhome\.com)$/.test(origin||''))return fail(503,'hosted_setup_required');
 const url=new URL(req.url,origin);
 if(['/api/index','/api/kai-mailbox'].includes(url.pathname)){const route=url.searchParams.get('_kaiRoute');if(!['status','connect','callback','monitor','pause','disconnect','cron'].includes(route))return fail(404,'not_found');url.pathname='/api/kai-mailbox/'+route;}
 const cron=url.pathname==='/api/kai-mailbox/cron';
 if(!url.pathname.startsWith('/api/kai-mailbox/'))return fail(404,'not_found');
 const key=Buffer.from(env.KEEPR_MAILBOX_ENCRYPTION_KEY||'','base64');
 if(key.length!==32||!env.BLOB_READ_WRITE_TOKEN||!env.KEEPR_GMAIL_CLIENT_ID||!env.KEEPR_GMAIL_CLIENT_SECRET||!env.KEEPR_MAILBOX_SERVICE_ROLE_KEY||!env.KEEPR_MAILBOX_ALLOWED_OWNER||!env.CRON_SECRET)return fail(503,'hosted_setup_required');
 let publicConfig={};try{publicConfig=JSON.parse(fs.readFileSync(new URL('./public-config.generated.json',import.meta.url),'utf8'));}catch{}
 const repository=repositoryFactory({url:env.EXPO_PUBLIC_SUPABASE_URL||publicConfig.url,anonKey:env.EXPO_PUBLIC_SUPABASE_ANON_KEY||publicConfig.anonKey,serviceKey:env.KEEPR_MAILBOX_SERVICE_ROLE_KEY});
 const originalAuthenticate=repository.authenticate.bind(repository);
 repository.authenticate=async(token)=>{const owner=await originalAuthenticate(token);if(owner!==env.KEEPR_MAILBOX_ALLOWED_OWNER)throw Error('sign_in_required');return owner;};
 // Authenticate before a client can acquire the global pilot lease.
 try{if(cron){if(req.method!=='GET'||!constantEqual(req.headers.authorization,'Bearer '+env.CRON_SECRET))return fail(401,'sign_in_required');}
  else if(url.pathname!=='/api/kai-mailbox/callback'){await repository.authenticate(req.headers.authorization?.match(/^Bearer ([A-Za-z0-9._-]+)$/)?.[1]);}
 }catch{return fail(401,'sign_in_required');}
 const state=new DurableState({blob:blob||await vercelBlobAdapter(),key});
 // UI polling must never compete with connection changes for a write lease.
 if(req.method==='GET'&&(url.pathname.endsWith('/status')||cron)){
  let view;try{view=await state.inspect();}catch{return fail(503,'mailbox_service_unavailable');}
  const readStore=new MailboxStore(':memory:',key);restore(readStore,view.rows);
  try{if(cron&&!readStore.jobs().length){res.writeHead(200,{'Content-Type':'application/json'});res.end('{"ok":true}');return;}
   if(!cron){const gmail=gmailFactory({clientId:env.KEEPR_GMAIL_CLIENT_ID,clientSecret:env.KEEPR_GMAIL_CLIENT_SECRET,baseUrl:origin});const routes=new MailboxRoutes({store:readStore,gmail,repository,baseUrl:origin});routes.usage=usageView(view.usage);await routes.handle(req,res,url);return;}
  }finally{readStore.close();}
 }

 // Buffer route output: a successful response is released only AFTER durable save.
 let stage='state_open';
 let status=200,headers={},body='';const buffered={setHeader:(k,v)=>{headers[k]=v;},writeHead:(s,h={})=>{status=s;Object.assign(headers,h);},end:(s='')=>{body=String(s);}};
 try{await state.run(async(saved,assertLease)=>{
  stage='state_restore';
  const store=new MailboxStore(':memory:',key);restore(store,saved.rows);
  const gmail=gmailFactory({clientId:env.KEEPR_GMAIL_CLIENT_ID,clientSecret:env.KEEPR_GMAIL_CLIENT_SECRET,baseUrl:origin});gmail.states=new Map(saved.oauth||[]);
  const routes=new MailboxRoutes({store,gmail,repository,baseUrl:origin});routes.sessions=new Map(saved.sessions||[]);
  const originalGet=gmail.get.bind(gmail),originalCapture=repository.capture.bind(repository),consume=cron?readBudget(saved):null;
  gmail.get=async(...args)=>{await assertLease();consume?.();return originalGet(...args);};
  repository.capture=async(args)=>{await assertLease();return originalCapture(args);};
  try{stage='route_execute';if(cron){const monitor=new Monitor({store,gmail,repository,jobFilter:job=>job.owner===env.KEEPR_MAILBOX_ALLOWED_OWNER});await monitor.tick();buffered.writeHead(200,{'Content-Type':'application/json'});buffered.end('{"ok":true}');}
   else await routes.handle(req,buffered,url);
  }finally{const now=Date.now();saved.rows=snapshot(store);saved.sessions=[...routes.sessions].filter(([,v])=>v.expires>now);saved.oauth=[...gmail.states].filter(([,v])=>v.expires>now);store.close();stage='state_persist';}
 });stage='response_write';res.writeHead(status,headers);res.end(body);
 }catch(error){const name=error.constructor?.name||'Error';const safeName=/^(?:Blob[A-Za-z]{0,60}|Error|TypeError|RangeError)$/.test(name)?name:'Error';const supportCode=stage+'_'+safeName;
  // Deliberately omit message, stack, URL, request body, owner and credentials.
  console.warn('kai_mailbox_failure',supportCode);
  fail(error.message==='state_busy'?409:503,error.message==='state_busy'?'mailbox_busy_retry':'mailbox_service_unavailable',supportCode);
 }
}
