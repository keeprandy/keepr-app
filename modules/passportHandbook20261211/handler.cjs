const {KAC,ASSET_ID,projectPassport}=require('./projection.cjs');
const {renderStory,renderAi,renderUnavailable,renderConfig}=require('./render.cjs');
const {buildContext}=require('./context.js');
function makeHandler(read){return async function handler(req,res){
 res.setHeader('Cache-Control','private, no-store');res.setHeader('X-Robots-Tag','noindex, nofollow');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');
 res.setHeader('X-Keepr-Projection','passport-public-allowlist');
 res.setHeader('Content-Security-Policy',"default-src 'none'; img-src 'self' https://app.keeprhome.com; style-src 'self'; script-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'self'");
 if(!['GET','HEAD'].includes(req.method)){res.setHeader('Allow','GET, HEAD');return res.status(405).json({error:'read_only_preview'});}
 const url=new URL(req.url,'https://preview.invalid'),path=url.pathname,surface=req.query?._passportSurface;
 const config=surface==='config'||path==='/PublicConfig';
 const kac=req.query?.kac||path.match(/\/(?:k|api\/k)\/([^/]+)/)?.[1];
 if(config?(url.searchParams.get('assetId')||req.query?.assetId)!==ASSET_ID:kac!==KAC)return res.status(404).json({error:'not_found'});
 let p;try{p=projectPassport(await read());}catch{res.setHeader('Content-Type','text/html; charset=utf-8');return res.status(503).send(renderUnavailable('Public context is temporarily unavailable. No private data has been substituted.'));}
 if(!p){res.setHeader('Content-Type','text/html; charset=utf-8');return res.status(404).send(renderUnavailable('This boat’s public Story is private or unavailable. Its sharing settings have not been changed.'));}
 let context;try{context=buildContext(p,req.query?.job||url.searchParams.get('job')||'history',req.query?.subtask||url.searchParams.get('subtask')||null);}catch{return res.status(400).json({error:'unknown_context_scope'});}
 if(surface==='context'||(!surface&&path.endsWith('/context')))return res.status(200).json(context);
 res.setHeader('Content-Type','text/html; charset=utf-8');
 return res.status(200).send(config?renderConfig(p):surface==='ai'||(!surface&&path.endsWith('/ai'))?renderAi(p,context):renderStory(p));
};}
module.exports=makeHandler(()=>require('./reader.cjs').readPublicPassport());module.exports.makeHandler=makeHandler;
