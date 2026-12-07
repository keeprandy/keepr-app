import test from 'node:test';import assert from 'node:assert/strict';import {randomBytes} from 'node:crypto';import {hostedHandler} from './runtime.mjs';import {Gmail,READ_SCOPE} from '../mailbox/gmail.mjs';
import {snapshot} from './runtime.mjs';import {MailboxStore} from '../mailbox/store.mjs';import {DurableState} from './durable-state.mjs';
const origin='https://keepr-kai-private.vercel.app';
function setup(){let current=null,n=0;const blob={async read(){return current&&structuredClone(current);},async write(path,value,etag){if((etag&&current?.etag!==etag)||(!etag&&current))throw Error('precondition');current={value:structuredClone(value),etag:String(++n)};}};
 const env={KEEPR_MAILBOX_BASE_URL:origin,KEEPR_MAILBOX_ENCRYPTION_KEY:randomBytes(32).toString('base64'),BLOB_READ_WRITE_TOKEN:'fixture',KEEPR_GMAIL_CLIENT_ID:'client',KEEPR_GMAIL_CLIENT_SECRET:'client-secret',KEEPR_MAILBOX_SERVICE_ROLE_KEY:'service-fixture',KEEPR_MAILBOX_ALLOWED_OWNER:'owner-a',CRON_SECRET:'cron-fixture',EXPO_PUBLIC_SUPABASE_URL:'https://jjzjuqxysucqutgjnrkk.supabase.co',EXPO_PUBLIC_SUPABASE_ANON_KEY:'anon-fixture'};
 const repositoryFactory=()=>({ready:true,authenticate:async token=>token==='owner-token'?'owner-a':'owner-b',userClient:()=>({}),capture:async()=>{}});
 const gmailFactory=options=>new Gmail({...options,fetcher:async url=>({ok:true,json:async()=>url.includes('/token')?{access_token:'fixture-access',token_type:'Bearer',refresh_token:'fixture-refresh',scope:READ_SCOPE}:{emailAddress:'a@example.com'}})});
 return {env,blob,repositoryFactory,gmailFactory};}
async function call(options,path,method='GET',body={},headers={}){const req={url:'/api/kai-mailbox/'+path,method,headers:{authorization:'Bearer owner-token',origin,...headers},async *[Symbol.asyncIterator](){yield JSON.stringify(body);}};const result={headers:{}};const res={setHeader:(k,v)=>{result.headers[k]=v;},writeHead:(status,h)=>{result.status=status;Object.assign(result.headers,h);},end:text=>{result.body=text;}};await hostedHandler(req,res,options);return result;}
test('hosted API is disabled without durable storage and encryption configuration',async()=>{const r=await call({env:{KEEPR_MAILBOX_BASE_URL:origin}},'status');assert.equal(r.status,503);assert.match(r.body,/hosted_setup_required/);});
test('connector keeps its verified production database despite unrelated project Preview settings',async()=>{const opts=setup(),factory=opts.repositoryFactory;opts.env.EXPO_PUBLIC_SUPABASE_URL='https://other-project.supabase.co';let target;opts.repositoryFactory=config=>{target=config.url;return factory(config);};assert.equal((await call(opts,'status')).status,200);assert.equal(target,'https://jjzjuqxysucqutgjnrkk.supabase.co');});
test('another Keepr owner is rejected before private state is accessed',async()=>{const opts=setup();opts.blob.read=()=>{throw Error('must not access private state');};const r=await call(opts,'status','GET',{}, {authorization:'Bearer other-token'});assert.equal(r.status,401);});
test('hosted cron rejects missing or incorrect secret before accessing state',async()=>{const opts=setup();opts.blob.read=()=>{throw Error('must not access private state');};const r=await call(opts,'cron');assert.equal(r.status,401);});
test('OAuth state survives a cold start; connection persists without monitoring permission',async()=>{const opts=setup(),start=await call(opts,'connect','POST');assert.equal(start.status,200);assert.match(start.headers['Set-Cookie'],/Secure/);const url=new URL(JSON.parse(start.body).authorizationUrl),cookie=start.headers['Set-Cookie'].split(';')[0];const result=await call(opts,'callback?state='+encodeURIComponent(url.searchParams.get('state'))+'&code=fixture','GET',{}, {cookie});assert.equal(result.status,303);const status=await call(opts,'status');const saved=JSON.parse(status.body);assert.equal(saved.connection.email,'a@example.com');assert.deepEqual(saved.connection.grants,[]);const replay=await call(opts,'callback?state='+encodeURIComponent(url.searchParams.get('state'))+'&code=fixture','GET',{}, {cookie});assert.equal(replay.status,400);assert.match(replay.body,/oauth_state_rejected/);});
test('connection success is never released when durable save fails',async()=>{const opts=setup(),original=opts.blob.write;let writes=0;opts.blob.write=async(...args)=>{if(++writes>2)throw Error('storage down');return original(...args);};const r=await call(opts,'connect','POST');assert.equal(r.status,503);assert.ok(!r.body.includes('authorizationUrl'));});

test('Vercel internal rewrite preserves endpoint authorization and route identity',async()=>{const opts=setup(),request={url:'/api/index?_kaiRoute=status',method:'GET',headers:{authorization:'Bearer owner-token'}},result={};const response={setHeader(){},writeHead(code){result.code=code;},end(body){result.body=body;}};await hostedHandler(request,response,opts);assert.equal(result.code,200);assert.equal(JSON.parse(result.body).connection.state,'disconnected');request.url='/api/index?_kaiRoute=unknown';await hostedHandler(request,response,opts);assert.equal(result.code,404);});

test('UI status polls and idle cron perform no storage writes',async()=>{const opts=setup();opts.blob.write=async()=>{throw Error('read-only paths must not write');};assert.equal((await call(opts,'status')).status,200);assert.equal((await call(opts,'cron','GET',{}, {authorization:'Bearer cron-fixture'})).status,200);});

test('cron meters persisted reads and excludes another owner even if its grant exists',async()=>{
 const opts=setup(),key=Buffer.from(opts.env.KEEPR_MAILBOX_ENCRYPTION_KEY,'base64'),durable=new DurableState({blob:opts.blob,key}),store=new MailboxStore(':memory:',key);
 for(const owner of ['owner-a','owner-b']){store.connect(owner,owner+'@example.com',{access_token:'fixture',expires_at:Date.now()+3600000});store.grant(owner,'provider',['service@example.com'],Date.now());}
 await durable.run(async state=>{state.rows=snapshot(store);});store.close();
 const owners=[];opts.repositoryFactory=()=>({authenticate:async()=> 'owner-a',context:async owner=>{owners.push(owner);return {emails:['service@example.com']};},capture:async()=>{throw Error('unexpected write');}});
 opts.gmailFactory=()=>({get:async()=>({messages:[]}),access:async tokens=>tokens,list:async function(job,token){return (await this.get('messages',token)).messages;}});
 for(let i=0;i<2;i++)assert.equal((await call(opts,'cron','GET',{}, {authorization:'Bearer cron-fixture'})).status,200);
 assert.deepEqual(owners,['owner-a','owner-a']);assert.equal((await durable.inspect()).usageByOwner['owner-a'].readAttempts,2);
 const status=JSON.parse((await call(opts,'status')).body);assert.equal(status.usage.readAttempts,2);assert.equal(status.usage.checkMinutes,15);
});

test('all-user mode isolates mailbox status, usage and disconnect by authenticated owner',async()=>{
 const opts=setup();opts.env.KEEPR_MAILBOX_AUDIENCE='all';
 const key=Buffer.from(opts.env.KEEPR_MAILBOX_ENCRYPTION_KEY,'base64'),durable=new DurableState({blob:opts.blob,key}),store=new MailboxStore(':memory:',key);
 for(const owner of ['owner-a','owner-b']){store.connect(owner,owner+'@example.com',{access_token:owner+'-private'});store.grant(owner,owner+'-provider',['service@example.com'],Date.now());}
 await durable.run(async state=>{state.rows=snapshot(store);state.usageByOwner={'owner-a':{day:new Date().toISOString().slice(0,10),readAttempts:900},'owner-b':{day:new Date().toISOString().slice(0,10),readAttempts:7}};});store.close();
 const b={authorization:'Bearer other-token'},aStatus=JSON.parse((await call(opts,'status')).body),bStatus=JSON.parse((await call(opts,'status','GET',{},b)).body);
 assert.equal(aStatus.connection.email,'owner-a@example.com');assert.equal(aStatus.usage.readAttempts,900);
 assert.equal(bStatus.connection.email,'owner-b@example.com');assert.equal(bStatus.usage.readAttempts,7);assert.ok(!JSON.stringify(bStatus).includes('owner-a'));
 const forged=await call(opts,'disconnect','POST',{owner:'owner-a'},b);assert.equal(forged.status,400);
 assert.equal((await call(opts,'disconnect','POST',{},b)).status,200);
 assert.equal(JSON.parse((await call(opts,'status')).body).connection.state,'connected');
 assert.equal(JSON.parse((await call(opts,'status','GET',{},b)).body).connection.state,'disconnected');
});

test('all-user cron has independent owner budgets; an exhausted user cannot consume another user allowance',async()=>{
 const opts=setup();opts.env.KEEPR_MAILBOX_AUDIENCE='all';
 const key=Buffer.from(opts.env.KEEPR_MAILBOX_ENCRYPTION_KEY,'base64'),durable=new DurableState({blob:opts.blob,key}),store=new MailboxStore(':memory:',key);
 for(const owner of ['owner-a','owner-b']){store.connect(owner,owner+'@example.com',{access_token:owner,expires_at:Date.now()+3600000});store.grant(owner,'provider',['service@example.com'],Date.now());}
 await durable.run(async state=>{state.rows=snapshot(store);state.usageByOwner={'owner-a':{day:new Date().toISOString().slice(0,10),readAttempts:1000}};});store.close();
 opts.repositoryFactory=()=>({context:async()=>({emails:['service@example.com']}),authenticate:async()=> 'owner-a',capture:async()=>{throw Error('unexpected capture');}});
 const reads=[];opts.gmailFactory=()=>({get:async(path,token)=>{reads.push(token);return {messages:[]};},access:async tokens=>tokens,list:async function(job,token){return (await this.get('messages',token)).messages;}});
 assert.equal((await call(opts,'cron','GET',{}, {authorization:'Bearer cron-fixture'})).status,200);
 const state=await durable.inspect();assert.deepEqual(reads,['owner-b']);assert.equal(state.usageByOwner['owner-b'].readAttempts,1);assert.equal(state.usageByOwner['owner-a'].readAttempts,1000);
});
