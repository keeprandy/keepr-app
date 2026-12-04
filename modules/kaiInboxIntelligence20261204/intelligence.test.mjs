import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync,rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {Intelligence,fixtureMessages} from './engine.mjs';
import {createPreview} from './server.mjs';
import {readSelectedGmailThread,CONNECTION_KINDS} from './gmailAdapter.mjs';
const owner='demo-andy',second='demo-second';
const setup=()=>{const e=new Intelligence();e.connect(owner);e.selectThread(owner,`${owner}:pool-thread`);return e;};
test('receipt attaches payment evidence to one existing Action without settlement or completion',()=>{
 const e=setup();e.deliver(owner,'receipt');e.poll(owner);const s=e.state(owner);
 assert.equal(s.evidence.length,1);assert.equal(s.evidence[0].amount_paid_cents,50000);assert.equal(s.evidence[0].invoice_balance,'unknown');assert.equal(s.action.status,'open');assert.equal(s.action.extra_metadata.invoice_settled,false);assert.equal(s.action.due_at,'2026-12-31');e.close();
});
test('proposed week stays tentative; confirmed date projects to Hub without changing deadline',()=>{
 const e=setup();e.deliver(owner,'tentative');e.poll(owner);assert.equal(e.action(owner).extra_metadata.scheduled_at,undefined);assert.equal(e.state(owner).hub[0].day,null);
 e.deliver(owner,'confirmed');e.poll(owner);const s=e.state(owner);assert.equal(s.action.extra_metadata.schedule_state,'provider_confirmed');assert.equal(s.hub[0].day,'2026-12-10');assert.equal(s.action.due_at,'2026-12-31');assert.equal(s.changes.length,2);assert.ok(e.source(owner,s.changes[0].source_id).body.includes('confirms'));e.close();
});
test('replay, repeated delivery and forwarded copy create no duplicate evidence, alerts or Actions',()=>{
 const e=setup();for(const scenario of ['receipt','slip','ambiguous']){e.deliver(owner,scenario);e.poll(owner);e.deliver(owner,scenario);e.deliver(owner,scenario,{forwarded:true});}
 e.poll(owner);e.poll(owner);const s=e.state(owner);assert.equal(s.evidence.length,1);assert.equal(s.events.length,2);assert.equal(s.changes.length,3);assert.equal(e.db.prepare('SELECT count(*) n FROM reminders WHERE owner_id=?').get(owner).n,1);e.close();
});
test('delay preserves provider date and ambiguous update goes to existing event_inbox projection',()=>{
 const e=setup();e.deliver(owner,'confirmed');e.poll(owner);e.deliver(owner,'slip');e.deliver(owner,'ambiguous');e.poll(owner);const s=e.state(owner);
 assert.equal(s.action.extra_metadata.scheduled_at,'2026-12-10T10:00:00-05:00');assert.equal(s.events.length,2);assert.equal(s.inbox.filter(i=>i.type==='event'&&i.state==='Needs You').length,2);e.close();
});
test('unrelated content and instruction injection do not mutate Action; raw ignored body is discarded',()=>{
 const e=setup();const before=e.action(owner);e.deliver(owner,'unrelated');e.deliver(owner,'injection');e.poll(owner);assert.deepEqual(e.action(owner),before);assert.equal(e.state(owner).events.length,0);assert.equal(e.db.prepare("SELECT count(*) n FROM mailbox WHERE body<>''").get().n,0);e.close();
});
test('disconnect stops reads; reconnect resumes without duplication and other threads are excluded',()=>{
 const e=setup();e.deliver(owner,'receipt',{thread:`${owner}:other-thread`});e.poll(owner);assert.equal(e.state(owner).evidence.length,0);
 e.disconnect(owner);e.deliver(owner,'confirmed');assert.equal(e.poll(owner).status,'stopped');assert.equal(e.action(owner).revision,0);e.connect(owner);e.poll(owner);assert.equal(e.action(owner).revision,1);assert.equal(e.state(owner).evidence.length,0);e.close();
});
test('undo is visible, revision-safe and does not cause replay to reapply the source',()=>{
 const e=setup();e.deliver(owner,'receipt');e.poll(owner);e.deliver(owner,'confirmed');e.poll(owner);const changes=e.state(owner).changes;
 assert.throws(()=>e.undo(owner,changes[1].id),/Newer/);e.undo(owner,changes[0].id);assert.equal(e.action(owner).extra_metadata.scheduled_at,undefined);e.poll(owner);assert.equal(e.action(owner).extra_metadata.scheduled_at,undefined);assert.equal(e.state(owner).changes[0].undone,1);e.close();
});
test('owner, target, allowed fields, source quote and stale revision are validated before writes',()=>{
 const e=setup();const id=e.deliver(owner,'confirmed'),m=e.db.prepare('SELECT * FROM mailbox WHERE id=?').get(id),p=e.proposal(owner,m);
 for(const change of [{owner:second},{action_id:`${second}:close`},{asset_id:'other'},{system_id:'other'},{status:'completed'},{quote:'invented'},{scheduled_at:'2030-01-01'},{expected_revision:999}])assert.throws(()=>e.apply(owner,m,{...p,...change}),/rejected/);
 assert.throws(()=>e.apply(second,m,p),/owner mismatch/);assert.equal(e.action(owner).revision,0);assert.throws(()=>e.selectThread(owner,`${second}:pool-thread`),/authorized/);e.close();
});
test('failed write rolls back evidence, revision, message receipt and history atomically',()=>{
 const e=setup();e.deliver(owner,'receipt');e.db.exec("CREATE TRIGGER fail_history BEFORE INSERT ON changes BEGIN SELECT RAISE(ABORT,'test failure'); END;");
 assert.throws(()=>e.poll(owner));assert.equal(e.action(owner).revision,0);assert.equal(e.state(owner).evidence.length,0);assert.equal(e.state(owner).outcomes.length,0);e.db.exec('DROP TRIGGER fail_history');e.poll(owner);assert.equal(e.state(owner).evidence.length,1);e.close();
});
test('staging persistence survives reload and process restart',()=>{
 const dir=mkdtempSync(path.join(os.tmpdir(),'kai-inbox-')),file=path.join(dir,'fixture.sqlite');let e=new Intelligence(file);e.connect(owner);e.selectThread(owner,`${owner}:pool-thread`);e.deliver(owner,'confirmed');e.poll(owner);e.close();e=new Intelligence(file);assert.equal(e.state(owner).hub[0].day,'2026-12-10');assert.equal(e.poll(owner).processed,0);e.close();rmSync(dir,{recursive:true});
});
test('Gmail seam uses one GET on approved thread; no write scopes or live credentials',async()=>{
 const calls=[];await readSelectedGmailThread({selectedThread:'approved',approvedThread:'approved',accessToken:'synthetic-test-only'},async(url,options)=>{calls.push({url,options});return {ok:true,json:async()=>({id:'approved',messages:[]})};});
 assert.equal(calls.length,1);assert.match(calls[0].url,/users\/me\/threads\/approved\?format=full$/);assert.equal(calls[0].options.method,'GET');assert.match(CONNECTION_KINDS.gmail.scope,/gmail.readonly$/);assert.equal(CONNECTION_KINDS.google_calendar.implemented,false);
 await assert.rejects(readSelectedGmailThread({selectedThread:'other',approvedThread:'approved',accessToken:'synthetic'}),/required/);
});
test('HTTP session enforces isolation, CSRF and automatic background ingestion without Sync',async()=>{
 const preview=createPreview({pollMs:30}),origin=await preview.start();
 try{
  const call=async(route,{cookie,csrf,body}={})=>{const r=await fetch(origin+'/kai-intelligence/api/'+route,{method:body?'POST':'GET',headers:{...(body?{'Content-Type':'application/json',Origin:origin}:{}),...(cookie?{Cookie:cookie}:{}),...(csrf?{'X-CSRF-Token':csrf}:{})},body:body?JSON.stringify(body):undefined});return {status:r.status,data:await r.json(),cookie:r.headers.get('set-cookie')?.split(';')[0]};};
  const a=await call('session',{body:{account:owner}}),b=await call('session',{body:{account:second}}),s=await call('state',{cookie:a.cookie}),aOpts={cookie:a.cookie,csrf:s.data.csrf};
  assert.equal((await call('state')).status,401);assert.equal((await call('connect',{cookie:a.cookie,body:{}})).status,403);
  await call('connect',{...aOpts,body:{}});await call('select-thread',{...aOpts,body:{thread:`${owner}:pool-thread`}});
  await call('deliver',{...aOpts,body:{scenario:'confirmed'}});
  await new Promise(resolve=>setTimeout(resolve,100));const updated=await call('state',{cookie:a.cookie});assert.equal(updated.data.action.extra_metadata.schedule_state,'provider_confirmed');
  const bs=await call('state',{cookie:b.cookie});assert.equal(bs.data.action.revision,0);assert.equal(bs.data.changes.length,0);
  const bad=await call('undo',{cookie:b.cookie,csrf:bs.data.csrf,body:{id:updated.data.changes[0].id}});assert.equal(bad.status,400);
  assert.equal((await call('select-thread',{cookie:b.cookie,csrf:bs.data.csrf,body:{thread:`${owner}:pool-thread`}})).status,400);
  assert.equal((await call('connect',{...aOpts,body:{owner}})).status,400);
  const source=await fetch(origin+'/kai-intelligence/source/'+updated.data.changes[0].source_id,{headers:{Cookie:b.cookie}});assert.equal(source.status,400);
 }finally{await preview.close();}
});
