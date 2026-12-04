import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createMailboxRuntime} from './mailbox/runtime.mjs';
const root=path.dirname(fileURLToPath(import.meta.url)),candidate=path.dirname(root),baseline=path.join(candidate,'.local-env/baseline/.vercel/output/static'),output=path.join(candidate,'mailbox-output');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'assembly.json')));
const types={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.json':'application/json','.ttf':'font/ttf','.woff2':'font/woff2'};
const mailbox=createMailboxRuntime(candidate);
const server=http.createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('X-Content-Type-Options','nosniff');
 // Mailbox credentials stay server-side. Existing app sign-in remains unchanged.
 res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; connect-src 'self' https://jjzjuqxysucqutgjnrkk.supabase.co wss://jjzjuqxysucqutgjnrkk.supabase.co; img-src 'self' data: blob: https://jjzjuqxysucqutgjnrkk.supabase.co; font-src 'self' data:; frame-src 'self' blob: https://jjzjuqxysucqutgjnrkk.supabase.co; frame-ancestors 'none'; object-src 'none'; base-uri 'self'");
 try{if(await mailbox.handle(req,res,new URL(req.url,'http://localhost:'+Number(process.env.PORT||8220))))return;}catch{res.writeHead(503);res.end('Mailbox service unavailable');return;}
 if(req.method!=='GET'){res.writeHead(405);return res.end('Read only static server');}
 let pathname;try{pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);}catch{res.writeHead(400);return res.end();}
 if(pathname.includes('..')||pathname.includes('\\')){res.writeHead(404);return res.end();}
 let file;
 if(pathname.endsWith('/'+manifest.bundle))file=path.join(output,manifest.bundle);
 else {const proposed=path.resolve(baseline,'.'+pathname);file=proposed.startsWith(baseline+path.sep)&&fs.existsSync(proposed)&&fs.statSync(proposed).isFile()?proposed:path.join(output,'index.html');}
 res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});res.end(fs.readFileSync(file));
});
server.listen(Number(process.env.PORT||8220),'127.0.0.1',()=>console.log('Private Keepr mailbox candidate: http://localhost:'+server.address().port+'/pros'));
