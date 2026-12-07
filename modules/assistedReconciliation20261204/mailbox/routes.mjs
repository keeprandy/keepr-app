import {companyDomain,suggestedDomains} from './scope.mjs';
import {randomBytes} from 'node:crypto';
const safeErrors=new Set(['gmail_not_configured','sign_in_required','provider_email_required','oauth_state_rejected','oauth_code_rejected','oauth_scope_rejected','refresh_token_required','reconnect_required','context_unavailable','company_domain_required','relationship_limit_reached']);
export class MailboxRoutes {
 constructor({store,gmail,repository,baseUrl}){Object.assign(this,{store,gmail,repository,baseUrl});this.sessions=new Map();}
 async handle(req,res,url){if(!url.pathname.startsWith('/api/kai-mailbox/'))return false;
  const json=(status,value)=>{res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(value));};
  res.setHeader('Cache-Control','no-store');res.setHeader('Referrer-Policy','no-referrer');
  try{
   const callback=url.pathname==='/api/kai-mailbox/callback';
   if(callback){
    const cookie=req.headers.cookie?.match(/(?:^|;\s*)kai_gmail_state=([a-f0-9]{64})/)?.[1],session=this.sessions.get(cookie);
    if(!session||session.expires<Date.now())throw Error('oauth_state_rejected');
    this.sessions.delete(cookie);
    const owner=await this.repository.authenticate(session.token);if(owner!==session.owner)throw Error('oauth_state_rejected');
    const result=await this.gmail.callback({state:url.searchParams.get('state'),code:url.searchParams.get('code'),browserBinding:cookie,owner});
    this.store.connect(owner,result.email,result.tokens);res.setHeader('Set-Cookie','kai_gmail_state=; HttpOnly; SameSite=Lax; Path=/api/kai-mailbox; Max-Age=0'+(this.baseUrl.startsWith('https:')?'; Secure':''));
    res.writeHead(303,{Location:'/pros'});res.end();return true;
   }
   if(!['GET','POST'].includes(req.method)){json(405,{error:'method_not_allowed'});return true;}
   if(req.method==='POST'&&req.headers.origin!==this.baseUrl){json(403,{error:'origin_rejected'});return true;}
   const token=req.headers.authorization?.match(/^Bearer ([A-Za-z0-9._-]+)$/)?.[1],owner=await this.repository.authenticate(token);
   let body={};if(req.method==='POST'){let raw='';for await(const chunk of req){raw+=chunk;if(raw.length>4096)throw Error('request_rejected');}body=JSON.parse(raw||'{}');}
   if(Object.keys(body).some(k=>!['providerId','emails','monitorConsent','scopeType','domain'].includes(k)))throw Error('request_rejected');
   const provider=url.searchParams.get('provider')||body.providerId;
   if(url.pathname.endsWith('/status')&&req.method==='GET'){
    const context=provider?await this.repository.context(owner,provider,this.repository.userClient(token)):null;
    json(200,{connection:this.store.status(owner),usage:this.usage||null,gmailConfigured:this.gmail.ready,backgroundReady:this.repository.ready,
     relationship:context?{id:context.provider.id,name:context.provider.name,emails:context.emails,domains:suggestedDomains(context),existingRecords:context.records.length,existingActions:context.actions.map(a=>({id:a.id,title:a.title})),systems:context.systems.filter(s=>context.actions.some(a=>a.asset_id===s.asset_id)&&/^(pool|swimming pool)$/i.test(s.name)).map(s=>({id:s.id,name:s.name,asset:s.asset_id}))}:null});return true;
   }
   if(url.pathname.endsWith('/connect')&&req.method==='POST'){
    const binding=randomBytes(32).toString('hex');
    for(const [key,value] of this.sessions)if(value.expires<Date.now())this.sessions.delete(key);
    this.sessions.set(binding,{owner,token,expires:Date.now()+600000});
    const authorizationUrl=this.gmail.begin(owner,binding);
    res.setHeader('Set-Cookie',`kai_gmail_state=${binding}; HttpOnly; SameSite=Lax; Path=/api/kai-mailbox; Max-Age=600${this.baseUrl.startsWith('https:')?'; Secure':''}`);json(200,{authorizationUrl});return true;
   }
   if(url.pathname.endsWith('/monitor')&&req.method==='POST'){
    if(!this.repository.ready)throw Error('context_unavailable');
    const context=await this.repository.context(owner,provider,this.repository.userClient(token));
    let scopes;
    if(body.scopeType==='domain'){if(body.monitorConsent!=='read-new-provider-domain-mail-and-create-inbox-reviews'||body.emails!==undefined)throw Error('provider_email_required');scopes=['@'+companyDomain(body.domain)];}
    else{if(body.scopeType&&body.scopeType!=='address'||body.domain!==undefined||body.monitorConsent!=='read-new-provider-mail-and-create-inbox-reviews'||!Array.isArray(body.emails)||body.emails.some(e=>!context.emails.includes(e)))throw Error('provider_email_required');scopes=body.emails;}
    this.store.grant(owner,provider,scopes,Date.now());json(200,{ok:true});return true;
   }
   if(url.pathname.endsWith('/pause')&&req.method==='POST'){this.store.pause(owner,provider);json(200,{ok:true});return true;}
   if(url.pathname.endsWith('/disconnect')&&req.method==='POST'){this.store.disconnect(owner);json(200,{ok:true});return true;}
   json(404,{error:'not_found'});return true;
  }catch(error){json(error.message==='sign_in_required'?401:400,{error:safeErrors.has(error.message)?error.message:'mailbox_request_failed'});return true;}
 }
}
