const {KAC,ASSET_ID,projectPassport}=require('./projection.cjs');
const {renderStory,renderAi,renderConfig}=require('./render.cjs');
module.exports=async function handler(req,res){
 res.setHeader('Cache-Control','private, no-store');
 res.setHeader('X-Robots-Tag','noindex, nofollow');
 res.setHeader('X-Keepr-Data-Source','synthetic-fixture-approved-identity');
 res.setHeader('X-Content-Type-Options','nosniff');
 res.setHeader('Referrer-Policy','no-referrer');
 res.setHeader('Content-Security-Policy',"default-src 'none'; img-src 'self' https://app.keeprhome.com; style-src 'self'; script-src 'self'; base-uri 'none'; frame-ancestors 'self'; form-action 'none'; connect-src 'self'");
 if(!['GET','HEAD'].includes(req.method)){res.setHeader('Allow','GET, HEAD');return res.status(405).json({error:'read_only_preview'});}
 const url=new URL(req.url,'https://preview.invalid');
 const path=url.pathname;
 const kac=req.query?.kac||path.match(/\/(?:k|api\/k)\/([^/]+)/)?.[1];
 const surface=req.query?._passportSurface;
 const config=path==='/PublicConfig'||surface==='config';
 if((config&&url.searchParams.get('assetId')!==ASSET_ID)||(!config&&kac!==KAC))return res.status(404).json({error:'not_found'});
 // No query parameter or bearer token participates in authorization or fixture selection.
 const p=projectPassport();
 if(!p)return res.status(404).json({error:'not_found'});
 if(surface==='context'||(!surface&&path.endsWith('/context')))return res.status(200).json(p);
 res.setHeader('Content-Type','text/html; charset=utf-8');
 return res.status(200).send(config?renderConfig():surface==='ai'||(!surface&&path.endsWith('/ai'))?renderAi(p):renderStory(p));
};
