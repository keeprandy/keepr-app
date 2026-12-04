import fs from 'node:fs';
import path from 'node:path';
import {randomBytes} from 'node:crypto';
import {MailboxStore} from './store.mjs';
import {Gmail} from './gmail.mjs';
import {KeeprRepository} from './repository.mjs';
import {Monitor} from './intelligence.mjs';
import {MailboxRoutes} from './routes.mjs';
function readEnv(file){if(!fs.existsSync(file))return {};return Object.fromEntries(fs.readFileSync(file,'utf8').split('\n').filter(l=>/^[A-Z_0-9]+=/.test(l)).map(l=>{const i=l.indexOf('=');return [l.slice(0,i),l.slice(i+1).trim().replace(/^['"]|['"]$/g,'')];}));}
export function createMailboxRuntime(candidate){
 const repo=path.resolve(candidate,'../..');
 // Explicit private file, never public/bundled. Existing login configuration is not modified.
 const config={...readEnv(path.join(repo,'.local-env/production.env')),...readEnv(path.join(candidate,'.local-env/gmail-private.env')),...process.env};
 const stateDir=path.join(candidate,'.local-env/mailbox-state-'+Number(process.env.PORT||8220));fs.mkdirSync(stateDir,{recursive:true,mode:0o700});
 const keyFile=path.join(stateDir,'key');if(!fs.existsSync(keyFile))fs.writeFileSync(keyFile,randomBytes(32),{mode:0o600,flag:'wx'});
 const store=new MailboxStore(path.join(stateDir,'mailbox.sqlite'),fs.readFileSync(keyFile));
 const baseUrl='http://localhost:'+Number(process.env.PORT||8220);
 const gmail=new Gmail({clientId:config.KEEPR_GMAIL_CLIENT_ID,clientSecret:config.KEEPR_GMAIL_CLIENT_SECRET,baseUrl});
 const repository=new KeeprRepository({url:config.EXPO_PUBLIC_SUPABASE_URL,anonKey:config.EXPO_PUBLIC_SUPABASE_ANON_KEY,serviceKey:config.KEEPR_MAILBOX_SERVICE_ROLE_KEY});
 const monitor=new Monitor({store,gmail,repository}),routes=new MailboxRoutes({store,gmail,repository,baseUrl});
 // One-time private setup can be completed without copying credentials through chat
 // or restarting the user's signed-in candidate. Never hot-switch a connected client.
 function refreshSetup(){const next={...readEnv(path.join(candidate,'.local-env/gmail-private.env')),...process.env};
  if(!gmail.ready&&next.KEEPR_GMAIL_CLIENT_ID&&next.KEEPR_GMAIL_CLIENT_SECRET){gmail.clientId=next.KEEPR_GMAIL_CLIENT_ID;gmail.clientSecret=next.KEEPR_GMAIL_CLIENT_SECRET;}
  if(!repository.ready&&next.KEEPR_MAILBOX_SERVICE_ROLE_KEY)repository.service=new KeeprRepository({url:config.EXPO_PUBLIC_SUPABASE_URL,anonKey:config.EXPO_PUBLIC_SUPABASE_ANON_KEY,serviceKey:next.KEEPR_MAILBOX_SERVICE_ROLE_KEY}).service;
 }
 const timer=setInterval(()=>{refreshSetup();monitor.tick().catch(()=>{});},30000);timer.unref();
 return {handle:(...args)=>{refreshSetup();return routes.handle(...args);},close:()=>{clearInterval(timer);store.close();}};
}
