const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const handler=require('./handler.cjs');
const moduleDir=__dirname,base=process.env.KEEPR_PASSPORT_BASE_STATIC;
http.createServer(async(req,res)=>{const u=new URL(req.url,'http://localhost');req.query=Object.fromEntries(u.searchParams);res.status=function(s){this.statusCode=s;return this};res.json=function(v){this.setHeader('Content-Type','application/json');this.end(JSON.stringify(v))};res.send=function(v){this.end(v)};
 const staticFile=['/passport-preview.css','/passport-preview.js','/passport-keeprcode.svg'].includes(u.pathname)?path.join(moduleDir,u.pathname.slice(1)):u.pathname==='/assets/assets/app_logo_icon.21a9fbefc466c086c05c7b449a20f9e7.png'?path.join(base,u.pathname):null;
 if(staticFile){res.setHeader('Content-Type',u.pathname.endsWith('.css')?'text/css':u.pathname.endsWith('.js')?'text/javascript':u.pathname.endsWith('.svg')?'image/svg+xml':'image/png');return fs.createReadStream(staticFile).pipe(res);}
 if(!/^\/(?:k\/BOAT-2008-3BOZ95(?:\/ai)?|api\/k\/BOAT-2008-3BOZ95\/(?:context|ai)|PublicConfig)\/?$/.test(u.pathname))return res.status(404).json({error:'not_found'});
 try{await handler(req,res)}catch{res.status(500).json({error:'preview_unavailable'})}
}).listen(8234,'127.0.0.1',()=>console.log('Passport preview ready on http://127.0.0.1:8234/k/BOAT-2008-3BOZ95?view=public'));
