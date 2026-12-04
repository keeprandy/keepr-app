import {randomBytes,createCipheriv,createDecipheriv} from 'node:crypto';
// One private pilot state object. CAS serializes OAuth, monitoring and disconnect
// across function instances. No source mail or uploaded PDFs are stored here.
export class DurableState {
 constructor({blob,key,now=Date.now,path='kai/private-state-v1.json',leaseMs=360000}){if(!Buffer.isBuffer(key)||key.length!==32)throw Error('state_not_configured');Object.assign(this,{blob,key,now,path,leaseMs});}
 encrypt(value){const iv=randomBytes(12),c=createCipheriv('aes-256-gcm',this.key,iv);c.setAAD(Buffer.from('keepr-kai-hosted-state-v1'));const data=Buffer.concat([c.update(JSON.stringify(value)),c.final()]);return Buffer.concat([iv,c.getAuthTag(),data]).toString('base64');}
 decrypt(value){const b=Buffer.from(value,'base64'),c=createDecipheriv('aes-256-gcm',this.key,b.subarray(0,12));c.setAAD(Buffer.from('keepr-kai-hosted-state-v1'));c.setAuthTag(b.subarray(12,28));return JSON.parse(Buffer.concat([c.update(b.subarray(28)),c.final()]).toString());}
 async read(){return this.blob.read(this.path);}
 async inspect(){const current=await this.read();return current?this.decrypt(current.value.data):{rows:{mailbox:[],grants:[],processed:[]},sessions:[],oauth:[]};}
 async acquire(){let current=await this.read();if(!current){try{await this.blob.write(this.path,{version:1,data:this.encrypt({rows:{mailbox:[],grants:[],processed:[]},sessions:[],oauth:[]}),lease:null},null);}catch{/* A competing initialization is retried once through origin read. */}current=await this.read();}
  if(!current||current.value.version!==1)throw Error('state_unavailable');if(current.value.lease?.until>this.now())throw Error('state_busy');
  const id=randomBytes(32).toString('hex'),lease={id,until:this.now()+this.leaseMs};
  try{await this.blob.write(this.path,{...current.value,lease},current.etag);}catch(error){if(error.constructor?.name==='BlobPreconditionFailedError')throw Error('state_busy');throw error;}
  return {id,state:this.decrypt(current.value.data),until:lease.until};
 }
 async assertLease(lease){const current=await this.read();if(!current||current.value.lease?.id!==lease.id||current.value.lease.until<=this.now())throw Error('state_lease_lost');return current;}
 async finish(lease,state){const current=await this.assertLease(lease);await this.blob.write(this.path,{version:1,data:this.encrypt(state),lease:null},current.etag);}
 // If a process crashes, the unchanged last committed state is recovered after
 // lease expiry. Inbox IDs are deterministic, so retries cannot duplicate writes.
 async run(work){const lease=await this.acquire();try{const result=await work(lease.state,()=>this.assertLease(lease));await this.finish(lease,lease.state);return result;}catch(error){try{await this.finish(lease,lease.state);}catch{/* Remain fail-closed until lease expiry. */}throw error;}}
}
export async function vercelBlobAdapter(sdk,token=process.env.BLOB_READ_WRITE_TOKEN){const {get,head,put}=sdk||await import('@vercel/blob'),auth=token?{token}:{};return {
 async read(path){
  // Conditional writes use the storage metadata ETag returned by head(), not
  // a transfer/CDN ETag from the download response. Bracket the uncached read
  // with metadata checks so the bytes and canonical write version agree.
  for(let attempt=0;attempt<3;attempt++){
   let before;try{before=await head(path,auth);}catch(error){if(error.constructor?.name==='BlobNotFoundError')return null;throw error;}
   const r=await get(path,{...auth,access:'private',useCache:false});if(!r)continue;
   if(r.statusCode!==200||!before.etag)throw Error('state_unavailable');
   const value=JSON.parse(await new Response(r.stream).text()),after=await head(path,auth);
   if(before.etag===after.etag)return {value,etag:after.etag};
  }
  throw Error('state_busy');
 },
 async write(path,value,etag){await put(path,JSON.stringify(value),{...auth,access:'private',addRandomSuffix:false,allowOverwrite:etag!==null,cacheControlMaxAge:60,...(etag?{ifMatch:etag}:{})});}
};}
