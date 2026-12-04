// Secure operator setup from an approved, downloaded Google client file.
// No credential values are printed or committed. Does not grant mailbox access.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const candidate=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const [kind,input]=process.argv.slice(2),target=path.join(candidate,'.local-env/gmail-private.env');
if(!['google-client','keepr-server-key'].includes(kind)||!input)throw Error('Usage: configure-private.mjs google-client <downloaded-json-path> | keepr-server-key <private-key-file-path>');
let entries=[];
if(kind==='google-client'){
 const client=JSON.parse(fs.readFileSync(input,'utf8')).web;
 if(!client?.client_id||!client.client_secret||client.project_id!=='keepr-493911'||!client.redirect_uris?.includes('http://localhost:8220/api/kai-mailbox/callback'))throw Error('Approved Google project/client/callback mismatch');
 entries=[['KEEPR_GMAIL_CLIENT_ID',client.client_id],['KEEPR_GMAIL_CLIENT_SECRET',client.client_secret]];
}else{
 const key=fs.readFileSync(input,'utf8').trim();
 if(key.split('.').length===3){const claims=JSON.parse(Buffer.from(key.split('.')[1],'base64url').toString());if(claims.ref!=='jjzjuqxysucqutgjnrkk'||claims.role!=='service_role')throw Error('Wrong production project or role');}
 else if(!/^sb_secret_[A-Za-z0-9_-]{20,}$/.test(key))throw Error('A production server key is required');
 entries=[['KEEPR_MAILBOX_SERVICE_ROLE_KEY',key]];
}
const keys=new Set(entries.map(([key])=>key));const previous=fs.existsSync(target)?fs.readFileSync(target,'utf8').split('\n').filter(line=>!keys.has(line.split('=')[0])).join('\n'):'';
fs.mkdirSync(path.dirname(target),{recursive:true,mode:0o700});fs.writeFileSync(target,previous.trim()+'\n'+entries.map(([key,value])=>key+'='+value).join('\n')+'\n',{mode:0o600});fs.chmodSync(target,0o600);
console.log('Private '+kind+' configuration saved; mailbox consent and monitoring remain separate.');
