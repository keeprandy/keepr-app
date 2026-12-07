import {scopeMatches,scopeCurrent} from './scope.mjs';
import {createClient} from '@supabase/supabase-js';
import {addresses} from './intelligence.mjs';
import {digest} from './store.mjs';
const fail=()=>{throw Error('context_unavailable');};
export class KeeprRepository {
 constructor({url,anonKey,serviceKey,fetcher=fetch}){if(url!=='https://jjzjuqxysucqutgjnrkk.supabase.co')throw Error('Unexpected Keepr database target');Object.assign(this,{url,anonKey,serviceKey,fetcher});this.network=(input,init={})=>fetcher(input,{...init,signal:init.signal?AbortSignal.any([init.signal,AbortSignal.timeout(15000)]):AbortSignal.timeout(15000)});this.service=serviceKey?createClient(url,serviceKey,{global:{fetch:this.network},auth:{persistSession:false,autoRefreshToken:false}}):null;}
 get ready(){return !!this.service;}
 userClient(token){return createClient(this.url,this.anonKey,{global:{fetch:this.network,headers:{Authorization:'Bearer '+token}},auth:{persistSession:false,autoRefreshToken:false}});}
 async authenticate(token){if(!token||token.length>8192)throw Error('sign_in_required');const user=this.userClient(token),result=await user.auth.getUser(token);if(result.error||!result.data.user)throw Error('sign_in_required');return result.data.user.id;}
 async context(owner,provider,client=this.service){if(!client)fail();
  const [p,a,r]=await Promise.all([
   client.from('keepr_pros').select('id,user_id,name,email,website').eq('user_id',owner).eq('id',provider).maybeSingle(),
   client.from('assets').select('id,name').eq('owner_id',owner),
   client.from('profile_kpc_relationships').select('metadata,status').eq('profile_id',owner).eq('keepr_pro_id',provider),
  ]);
  if(p.error||a.error||r.error||!p.data)fail();
  const assetIds=a.data.map(x=>x.id);if(!assetIds.length)fail();
  const [records,actions,systems]=await Promise.all([
   client.from('service_records').select('id,asset_id,system_id,keepr_pro_id,title,extra_metadata').in('asset_id',assetIds).eq('keepr_pro_id',provider).limit(200),
   client.from('reminders').select('id,asset_id,system_id,title,status,extra_metadata').eq('owner_id',owner).eq('status','open').limit(200),
   client.from('systems').select('id,name,asset_id').in('asset_id',assetIds),
  ]);if([records,actions,systems].some(x=>x.error))fail();
  const meta=r.data.filter(x=>['active','paused'].includes(x.status)).map(x=>x.metadata?.keepr_relationship_v1||{});
  const emails=[...new Set(addresses([p.data.email,...meta.map(x=>x.companyDetails?.email),...meta.flatMap(x=>(x.contacts||[]).map(c=>c.email))].filter(Boolean).join(' ')))];
  return {owner,provider:p.data,emails,assets:a.data,systems:systems.data,records:records.data,
   actions:actions.data.filter(x=>assetIds.includes(x.asset_id)&&x.extra_metadata?.provider_target?.id===provider),
   knownMessageIds:records.data.flatMap(x=>[x.extra_metadata?.original_message_id,x.extra_metadata?.gmail_rfc_message_id]).filter(Boolean)};
 }
 async withKnownEvidence(context,message,newHashes){
  if(!newHashes.length||!context.records.length)return context;
  const ids=context.records.map(r=>r.id),placed=await this.service.from('attachment_placements').select('attachment_id,target_id').eq('target_type','service_record').in('target_id',ids);
  if(placed.error)fail();const attachmentIds=[...new Set(placed.data.map(p=>p.attachment_id))];if(!attachmentIds.length)return context;
  const attachments=await this.service.from('attachments').select('id,file_name,mime_type,bucket,storage_path,source_context').eq('owner_user_id',context.owner).in('id',attachmentIds);
  if(attachments.error)fail();
  const candidates=attachments.data.filter(a=>a.mime_type==='application/pdf'||/\.pdf$/i.test(a.file_name||''));
  if(candidates.length>20)fail();
  const knownHashes=[],hashRecords={};
  for(const a of candidates){let hash=a.source_context?.sha256;
   if(!hash){if(!a.bucket||!a.storage_path||a.storage_path.includes('..')||a.storage_path.startsWith('http'))continue;
    const {data,error}=await this.service.storage.from(a.bucket).createSignedUrl(a.storage_path,30);if(error||!data?.signedUrl)fail();
    const url=new URL(data.signedUrl);if(url.origin!==this.url)fail();
    const response=await this.fetcher(url,{signal:AbortSignal.timeout(15000)});if(!response.ok||Number(response.headers.get('content-length')||0)>10*1024*1024)fail();
    const chunks=[];let size=0;for await(const chunk of response.body){size+=chunk.length;if(size>10*1024*1024)fail();chunks.push(chunk);}hash=digest(Buffer.concat(chunks));
   }
   knownHashes.push(hash);hashRecords[hash]=placed.data.find(p=>p.attachment_id===a.id)?.target_id;
  }
  return {...context,knownHashes,hashRecords};
 }
 async capture({owner,account,provider,id,message,proposal,allowedScopes,active}){
  // Re-check ownership with current database state, independently of the classifier.
  const context=await this.context(owner,provider);if(!active())return;
  const action=context.actions.find(a=>a.id===proposal.actionId);
  const system=context.systems.find(s=>s.id===proposal.systemId&&s.asset_id===action?.asset_id);
  const scoped=!!action&&!!system&&action.asset_id===proposal.assetId&&!proposal.ambiguous;
  const scopes=allowedScopes||context.emails;if(!scopeCurrent(context,scopes)||!scopeMatches(scopes,message.from.concat(message.to)))fail();
  const sourceUrl='https://mail.google.com/mail/u/?authuser='+encodeURIComponent(account)+'#all/'+message.id;
  const event={id,owner_id:owner,status:'draft',title:proposal.ambiguous?'KAI · Ownership context needs review':'KAI · '+message.subject.slice(0,180),
   notes:proposal.summary,asset_id:scoped?action.asset_id:null,system_id:scoped?system.id:null,keepr_pro_id:provider,
   message_id:'gmail:'+digest(owner+'\0'+message.id),
   context:{source:'gmail',ki_summary:proposal.summary,original_message_id:message.rfcId.slice(0,256),original_email:{subject:message.subject.slice(0,180),from:message.from.join(', '),excerpt_only:true,raw_text:'Gmail source: '+sourceUrl+'\nEvidence excerpt (not the full email):\n'+proposal.quote},kai_mailbox_review:{version:1,kind:proposal.kind,requires_approval:true,
    action_id:scoped?action.id:null,provider_id:provider,source_message_id:message.id,source_thread_id:message.thread,
    source_url:sourceUrl,source_quote:proposal.quote,
    summary:proposal.summary,ambiguous:!scoped,automatic_action_updates:false}}};
  if(!active())return;
  // Deterministic owner/account/message ID makes a retried INSERT safe without a new schema/RPC.
  const result=await this.service.from('event_inbox').upsert(event,{onConflict:'id',ignoreDuplicates:true});if(result.error)fail();
 }
}
