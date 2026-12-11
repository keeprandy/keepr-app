const {validKac,projectPassport}=require('./projection.cjs');
const {buildContext,publicKeeprLinkContext}=require('./context.cjs');
const {renderStory,renderAi,renderUnavailable}=require('./render.cjs');
function makeHandler(read,qr){return async function handler(req,res){
 res.setHeader('Cache-Control','private, no-store');res.setHeader('X-Robots-Tag','noindex, nofollow');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('X-Keepr-Projection','keepr-link-context-v2');
 res.setHeader('Content-Security-Policy',"default-src 'none'; img-src 'self' https://app.keeprhome.com; style-src 'self'; script-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'self'");
 if(!['GET','HEAD'].includes(req.method)){res.setHeader('Allow','GET, HEAD');return res.status(405).json({error:'method_not_allowed'});}
 const url=new URL(req.url,'https://preview.invalid'),match=url.pathname.match(/^\/(?:api\/)?k\/([^/]+)(?:\/(ai|context|code\.svg))?\/?$/);
 const raw=match?.[1],kac=raw?decodeSafe(raw):req.query?.kac;
 if(!validKac(kac))return res.status(404).json({error:'not_found'});
 const surface=req.query?._passportSurface||match?.[2]||'story';
 // Never trust a query KAC over a KAC in the route. No assetId/session fallback.
 let p;try{p=projectPassport(await read(kac),kac);}catch{return res.status(503).json({error:'public_context_unavailable'});}
 if(!p){res.setHeader('Content-Type','text/html; charset=utf-8');return res.status(404).send(renderUnavailable('It may be private or no longer shared. Its visibility settings have not been changed.'));}
 if(surface==='code.svg'||surface==='code'){
  if(!p.sharing.qr)return res.status(404).json({error:'not_found'});
  if(url.searchParams.get('download')==='1'||req.query?.download==='1')res.setHeader('Content-Disposition',`attachment; filename="KeeprCode-${kac}.svg"`);
  res.setHeader('Content-Type','image/svg+xml');return res.status(200).send(qr(p.keeprLink));
 }
 let c;try{c=buildContext(p,req.query?.action||url.searchParams.get('action')||null);}catch{return res.status(400).json({error:'action_unavailable'});}
 res.setHeader('Link',`</k/${encodeURIComponent(kac)}/ai>; rel="alternate"; type="text/html", </api/k/${encodeURIComponent(kac)}/context?purpose=llm_context>; rel="alternate"; type="application/json"`);
 if(surface==='story')res.setHeader('Vary','Accept');
 const acceptsJson=surface==='story'&&String(req.headers?.accept||'').includes('application/json')&&!String(req.headers?.accept||'').includes('text/html');
 if(acceptsJson){return res.status(200).json(publicKeeprLinkContext(c,'llm_context'));}
 if(surface==='context'){const requested=req.query?.purpose||url.searchParams.get('purpose')||'understand';if(requested==='keepr_enablement')return res.status(401).json({error:'authentication_required'});const purpose=['understand','self_service','llm_context'].includes(requested)?requested:'understand';return res.status(200).json(publicKeeprLinkContext(c,purpose));}
 res.setHeader('Content-Type','text/html; charset=utf-8');return res.status(200).send(surface==='ai'?renderAi(p,c):renderStory(p));
};}
function decodeSafe(v){try{return decodeURIComponent(v)}catch{return '';}}
module.exports=makeHandler(kac=>require('./reader.cjs').readPublicPassport(kac),link=>require('./qr.cjs').svg(link));module.exports.makeHandler=makeHandler;
