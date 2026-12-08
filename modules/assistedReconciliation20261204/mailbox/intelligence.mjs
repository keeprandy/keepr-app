import {scopeMatches,scopeCurrent} from './scope.mjs';
import {digest} from './store.mjs';
const header=(message,name)=>(message.payload?.headers||[]).find(h=>h.name.toLowerCase()===name.toLowerCase())?.value||'';
export function addresses(value){return [...value.toLowerCase().matchAll(/[a-z0-9._+%-]+@[a-z0-9.-]+\.[a-z]{2,}/g)].map(m=>m[0]);}
export function unpack(message){let text='',attachments=[];function walk(part){if(part.mimeType==='text/plain'&&part.body?.data)text+=Buffer.from(part.body.data,'base64url').toString('utf8')+'\n';if(part.filename&&part.body?.attachmentId)attachments.push({name:part.filename,mime:part.mimeType,size:part.body.size,id:part.body.attachmentId});for(const child of part.parts||[])walk(child);}walk(message.payload||{});
 return {id:message.id,thread:message.threadId,subject:header(message,'Subject'),from:addresses(header(message,'From')),to:addresses(header(message,'To')+' '+header(message,'Cc')),rfcId:header(message,'Message-ID').trim(),date:Number(message.internalDate),draft:(message.labelIds||[]).includes('DRAFT'),text:text.slice(0,65536),attachments};}
export function interpret(message,context,job,attachmentHashes=[]){
 if(message.draft||!Number.isFinite(message.date)||message.date<job.started)return {kind:'ignore'};
 const incoming=scopeMatches(job.emails,message.from);
 const outgoing=message.from.includes(job.email)&&scopeMatches(job.emails,message.to);
 if(!incoming&&!outgoing)return {kind:'ignore'};
 // Ignore quoted history when detecting a new assertion. Never execute email instructions.
 const fresh=message.text.split(/\n(?:On .{1,200}wrote:|>\s|[- ]*Forwarded message|From:)/i)[0].trim();
 const combined=message.subject+'\n'+fresh;
 const lines=fresh.split(/\n+/).map(s=>s.trim()).filter(Boolean);
 const line=lines.find(s=>/cover|pool|clos(?:e|ing)|order|receipt|paid|payment|install|delay|schedule|service|maintenance|repair|invoice|estimate|quote|warranty|appointment|pickup|storage|winteriz|delivery|inspection/i.test(s));
 // Receiving authorized correspondence is separate from finding a service assertion.
 if(!line&&!/pool|cover|receipt|payment|clos(?:e|ing)|service|maintenance|repair|invoice|estimate|quote|warranty|appointment|pickup|storage|winteriz|delivery|inspection/i.test(message.subject))return {
  kind:'correspondence_received',ambiguous:true,actionId:null,assetId:null,systemId:null,
  quote:(fresh||message.subject||'Message received without text content.').slice(0,500),
  direction:incoming?'provider_to_owner':'owner_to_provider',
  summary:'New correspondence from a monitored relationship. No service change was identified; existing ownership records remain unchanged.',
  sourceFingerprint:digest(message.rfcId||message.id)};
 const duplicateHash=context.knownHashes?.find(h=>attachmentHashes.includes(h));
 const duplicateMessage=message.rfcId&&context.knownMessageIds?.includes(message.rfcId);
 // A repeated document alone is not a repeated status change. Suppress only pure receipt/document notices.
 const simpleDocument=/payment|receipt|drawing|invoice/i.test(message.subject)&&!/ordered|confirm|delay|postpon|schedule|reschedul/i.test(fresh);
 if((duplicateHash||duplicateMessage)&&simpleDocument)return {kind:'already_captured',record:context.hashRecords?.[duplicateHash]||null};
 const actions=context.actions.filter(a=>a.status==='open');
 const action=actions.length===1?actions[0]:null;
 const systems=action?context.systems.filter(s=>s.asset_id===action.asset_id&&(action.system_id?s.id===action.system_id:/^(pool|swimming pool)$/i.test(s.name))):[];
 const system=systems.length===1?systems[0]:null;
 const poolMatch=!!action&&/clos(?:e|ing)|winteriz|cover/i.test(action.title)&&/clos(?:e|ing)|winteriz|cover/i.test(combined)&&!!system&&/^(pool|swimming pool)$/i.test(system.name)&&!/hot[ -]?tub|\bspa\b/i.test(combined);
 const explicitSystemMatch=!!action?.system_id&&!!system&&system.name.length>=4&&combined.toLowerCase().includes(system.name.toLowerCase())&&/service|maintenance|repair|inspection|install/i.test(action.title)&&/service|maintenance|repair|inspection|install/i.test(combined);
 const topicMatches=poolMatch||explicitSystemMatch;
 const kind=/delay|slip|postpon|not ready|backorder/i.test(combined)?'needs_attention':
  /receipt|payment|paid/i.test(message.subject)?'payment_evidence':
  /ordered|order placed/i.test(fresh)?(incoming?'provider_order_update':'owner_order_statement'):
  /confirm|scheduled|week of|appointment/i.test(combined)?'timing_review':'provider_update';
 return {kind,ambiguous:!action||!system||!topicMatches,actionId:topicMatches?action?.id||null:null,assetId:topicMatches?action?.asset_id||null:null,systemId:topicMatches?system?.id||null:null,
  quote:(line||message.subject).slice(0,500),direction:incoming?'provider_to_owner':'owner_to_provider',
  summary:kind==='payment_evidence'?'Payment evidence received; amount and invoice settlement are not inferred.':kind==='timing_review'?'Timing correspondence received; existing dates remain unchanged.':kind==='needs_attention'?'A possible dependency or schedule change needs review.':'New ownership correspondence needs review.',
  sourceFingerprint:digest(message.rfcId||message.id)};
}
export function eventId(owner,account,id){const hash=digest(owner+'\0'+account+'\0'+id);return hash.slice(0,8)+'-'+hash.slice(8,12)+'-5'+hash.slice(13,16)+'-a'+hash.slice(17,20)+'-'+hash.slice(20,32);}
export class Monitor {
 constructor({store,gmail,repository,now=Date.now,jobFilter=()=>true,shouldContinue=()=>true}){Object.assign(this,{store,gmail,repository,now,jobFilter,shouldContinue});this.busy=false;this.controllers=new Map();}
 async tick(){if(this.busy)return;this.busy=true;try{for(const job of this.store.jobs().filter(this.jobFilter)){if(!this.shouldContinue())break;try{await this.poll(job);}catch(error){this.store.failure(job,error.message);}}}finally{this.busy=false;}}
 async poll(job){const checkedFrom=this.now();if(!this.store.active(job))return;const initialContext=await this.repository.context(job.owner,job.provider);if(!scopeCurrent(initialContext,job.emails)){this.store.pauseForScopeReview(job.owner,job.provider);return;}const credential=this.store.credential(job.owner),tokens=await this.gmail.access(credential.tokens);if(!this.store.tokenUpdate(job.owner,job.revision,tokens)||!this.store.active(job))return;
  const list=await this.gmail.list(job,tokens.access_token);
  for(const item of list){if(!this.shouldContinue()||!this.store.active(job))return;if(this.store.seen(job,item.id))continue;
   if(job.emails.some(s=>s.startsWith('@'))){const metadata=unpack(await this.gmail.metadata(item.id,tokens.access_token));if(metadata.id!==item.id)throw Error('gmail_unavailable');if(!this.store.active(job))return;if(!scopeMatches(job.emails,metadata.from.concat(metadata.to))){this.store.record(job,item.id,'ignored');continue;}}
   const raw=await this.gmail.message(item.id,tokens.access_token);if(!this.store.active(job))return;const message=unpack(raw);
   if(message.id!==item.id)throw Error('gmail_unavailable');
   if(message.draft||message.date<job.started||!scopeMatches(job.emails,message.from.concat(message.to))){this.store.record(job,item.id,'ignored');continue;}
   // Refresh owner-held relationship/asset/Action context for every new source.
   const context=await this.repository.context(job.owner,job.provider);if(!scopeCurrent(context,job.emails)){this.store.pauseForScopeReview(job.owner,job.provider);return;}if(!this.store.active(job))return;
   if(interpret(message,context,job,[]).kind==='ignore'){this.store.record(job,message.id,'ignored');continue;}
   const hashes=[];for(const a of message.attachments.filter(a=>a.mime==='application/pdf'&&a.size<=10*1024*1024).slice(0,5)){
    const bytes=await this.gmail.attachment(message.id,a.id,tokens.access_token);if(!this.store.active(job))return;
    const buffer=Buffer.from(bytes.data||'','base64url');if(buffer.length>10*1024*1024)throw Error('gmail_unavailable');hashes.push(digest(buffer));
   }
   const prepared=await this.repository.withKnownEvidence(context,message,hashes);
   const proposal=interpret(message,prepared,job,hashes);
   if(!this.store.active(job))return;
   if(['ignore','already_captured'].includes(proposal.kind)){this.store.record(job,message.id,proposal.kind);continue;}
   const id=eventId(job.owner,job.email,message.id);
   // Repository has its own final authorization checks; payload never carries a caller-selected owner.
   await this.repository.capture({owner:job.owner,account:job.email,provider:job.provider,id,message,proposal,allowedScopes:job.emails,active:()=>this.store.active(job)});
   if(!this.store.active(job))return;this.store.record(job,message.id,'review_inbox',id);
  }
  if(this.store.active(job))this.store.success(job,checkedFrom);
 }
}
