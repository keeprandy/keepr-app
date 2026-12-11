import test from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {startDatabase,actors,quote} from './test-database.mjs';
import {deliverProductEmails,productEmail} from './email.mjs';

test('Postgres feedback, publishing, privacy and notification lifecycle',async t=>{
  const db=startDatabase();t.after(()=>db.stop());
  const rpc=(actor,name,args)=>db.rpc(actor,name,args);
  const service=(name,args)=>db.rpc(null,name,args,'service_role');
  const feedback={p_request_id:randomUUID(),p_kind:'feature',p_title:'Show care history',p_message:'A clearer view of what I have done.'};
  let id,post,second,token;
  await t.test('feedback is durable, replay safe and private',()=>{
    id=rpc('owner','submit_feedback',feedback);assert.equal(rpc('owner','submit_feedback',feedback),id);
    assert.throws(()=>rpc('owner','submit_feedback',{...feedback,p_message:'Changed after save'}),/23505/);
    assert.equal(Number(db.sql('select count(*) from public.keepr_product_feedback')),1);
    assert.equal(Number(db.sql('select count(*) from public.keepr_product_email_outbox')),1);
    for(const actor of ['owner','other']){
      assert.throws(()=>rpc(actor,'admin_feedback'),/42501/);
      assert.throws(()=>db.actorSql(actor,'select * from public.keepr_product_feedback'),/42501/);
      assert.throws(()=>db.actorSql(actor,'select * from public.keepr_product_email_outbox'),/42501/);
    }
    assert.throws(()=>db.rpc(null,'submit_feedback',feedback,'anon'),/42501/);
    assert.throws(()=>rpc('owner','submit_feedback',{...feedback,p_request_id:randomUUID(),p_title:' '}),/22023/);
    const rows=rpc('admin','admin_feedback');assert.equal(rows[0].submitter_email,'owner@example.test');assert.equal(rows[0].email_state,'queued');
    rpc('admin','admin_status',{p_id:id,p_status:'planned',p_previous_status:'new'});
    assert.equal(rpc('admin','admin_feedback')[0].status,'planned');
    assert.throws(()=>rpc('admin','admin_status',{p_id:id,p_status:'resolved',p_previous_status:'new'}),/40001/);
  });
  await t.test('drafts are admin only; publishing does not send email',()=>{
    assert.throws(()=>rpc('owner','admin_save',{p_title:'Title',p_body:'Text'}),/42501/);
    post=rpc('admin','admin_save',{p_title:'A clearer ownership history',p_body:'Review your care history in Keepr.\n\nFind your next step.'});
    assert.equal(rpc('owner','feed').posts.length,0);
    assert.equal(rpc('owner','post',{p_id:post.id}),null);
    assert.throws(()=>rpc('admin','admin_publish',{p_id:post.id,p_version:999}),/40001/);
    post=rpc('admin','admin_publish',{p_id:post.id,p_version:post.version});
    assert.equal(rpc('admin','admin_publish',{p_id:post.id,p_version:1}).published_at,post.published_at);
    assert.equal(rpc('owner','feed').posts[0].id,post.id);
    assert.equal(rpc('owner','post',{p_id:post.id}).id,post.id);
    assert.equal(Number(db.sql("select count(*) from public.keepr_product_email_outbox where kind='update'")),0);
    assert.throws(()=>rpc('admin','admin_save',{p_id:post.id,p_title:'Changed',p_body:'Body',p_version:post.version}),/40001/);
  });
  await t.test('read state persists per account and cannot mark unseen later posts',()=>{
    assert.equal(rpc('owner','unread'),1);rpc('owner','mark_read',{p_post_id:post.id});assert.equal(rpc('owner','unread'),0);assert.equal(rpc('other','unread'),1);
    second=rpc('admin','admin_save',{p_title:'Another update',p_body:'More changes'});
    assert.throws(()=>rpc('owner','mark_read',{p_post_id:second.id}),/Published update not found/);
    second=rpc('admin','admin_publish',{p_id:second.id,p_version:second.version});assert.equal(rpc('owner','unread'),1);
    rpc('owner','mark_read',{p_post_id:post.id});assert.equal(rpc('owner','unread'),1);
  });
  await t.test('opt-in, preview, queue idempotency and seven-day cap',()=>{
    assert.equal(rpc('owner','feed').email_enabled,false);
    assert.equal(rpc('admin','admin_notify',{p_id:post.id,p_queue:false}).eligible,0);
    rpc('owner','set_email',{p_enabled:true});
    assert.equal(rpc('admin','admin_notify',{p_id:post.id,p_queue:false}).eligible,1);
    assert.equal(rpc('admin','admin_notify',{p_id:post.id,p_queue:true}).queued,1);
    assert.equal(rpc('admin','admin_notify',{p_id:post.id,p_queue:true}).queued,0);
    assert.equal(rpc('admin','admin_notify',{p_id:second.id,p_queue:true}).queued,1);
    const claimed=service('claim_email',{p_limit:10,p_updates_enabled:true});assert.equal(claimed.filter(row=>row.kind==='update').length,1);
    const update=claimed.find(row=>row.kind==='update');token=update.unsubscribe_token;
    assert.equal(update.email,'owner@example.test');assert.equal(token.length,64);
    assert.throws(()=>rpc('other','claim_email',{p_limit:1,p_updates_enabled:true}),/42501/);
    assert.throws(()=>service('finish_email',{p_id:update.id,p_lease_id:randomUUID(),p_state:'sent'}),/40001/);
    service('finish_email',{p_id:update.id,p_lease_id:update.lease_id,p_state:'sent',p_provider_id:'test-message'});
    assert.equal(Number(db.sql("select count(*) from public.keepr_product_email_outbox where kind='update' and state='skipped'")),1);
    assert.equal(rpc('admin','admin_notify',{p_id:second.id,p_queue:false}).eligible,0);
  });
  await t.test('unsubscribe disables only product emails and clears pending notices',()=>{
    db.sql("update public.keepr_product_preferences set last_email_attempt_at=now()-interval '8 days'");
    const third=rpc('admin','admin_save',{p_title:'Third',p_body:'Third update'});rpc('admin','admin_publish',{p_id:third.id,p_version:third.version});
    assert.equal(rpc('admin','admin_notify',{p_id:third.id,p_queue:true}).queued,1);
    service('unsubscribe',{p_token:token});service('unsubscribe',{p_token:token});
    assert.equal(rpc('owner','feed').email_enabled,false);
    assert.equal(Number(db.sql("select count(*) from public.keepr_product_email_outbox where kind='update' and state='queued'")),0);
    assert.equal(rpc('other','feed').email_enabled,false);
    assert.throws(()=>service('unsubscribe',{p_token:'bad'}),/22023/);
  });
  await t.test('provider-ambiguous messages are held, never reclaimed automatically',()=>{
    db.sql("update public.keepr_product_email_outbox set attempted_at=now()-interval '20 minutes' where state='sending'");
    service('claim_email',{p_limit:10,p_updates_enabled:true});
    assert.equal(Number(db.sql("select count(*) from public.keepr_product_email_outbox where kind='feedback' and state='uncertain'")),1);
    assert.equal(service('claim_email',{p_limit:10,p_updates_enabled:true}).length,0);
  });
  await t.test('email switch is separate; opted-out or unverified users are not sent updates',()=>{
    rpc('owner','set_email',{p_enabled:true});
    const fourth=rpc('admin','admin_save',{p_title:'Fourth',p_body:'Fourth update'});rpc('admin','admin_publish',{p_id:fourth.id,p_version:fourth.version});
    rpc('admin','admin_notify',{p_id:fourth.id,p_queue:true});
    assert.equal(service('claim_email',{p_limit:10,p_updates_enabled:false}).length,0);
    db.sql(`update auth.users set email_confirmed_at=null where id=${quote(actors.owner)}`);
    assert.equal(service('claim_email',{p_limit:10,p_updates_enabled:true}).length,0);
  });
  await t.test('revoked admins and direct writes are rejected',()=>{
    assert.throws(()=>db.actorSql('owner',`update public.keepr_product_preferences set email_enabled=true`),/42501/);
    db.sql(`update public.keepr_internal_admins set revoked_at=now() where user_id=${quote(actors.admin)}`);
    assert.throws(()=>rpc('admin','admin_posts'),/42501/);
  });
});

test('delivery acknowledges success and holds timeout/unknown outcomes without retries',async()=>{
  for(const scenario of ['success','rejected','timeout','invalid','server-error']){
    const calls=[];const db={rpc:async(name,args)=>{calls.push({name,args});return name==='keepr_product_claim_email'?{data:[{id:'notice',lease_id:'lease',kind:'feedback',source_id:'feedback',body:'bug'}]}:{data:null};}};
    const fetchImpl=async()=>{if(scenario==='timeout')throw Error('timeout');return{ok:scenario==='success'||scenario==='invalid',status:scenario==='rejected'?422:scenario==='server-error'?503:200,json:async()=>scenario==='invalid'?{unknown:true}:{ErrorCode:0,MessageID:'provider-id'}};};
    const result=await deliverProductEmails({db,token:'test',from:'Keepr <hello@example.test>',adminEmail:'admin@example.test',appUrl:'https://app.example.test',fetchImpl});
    const state=scenario==='success'?'sent':scenario==='rejected'?'failed':'uncertain';assert.equal(calls[1].args.p_state,state);assert.equal(result[state],1);assert.equal(calls.length,2);
  }
});
test('emails link to the post, include unsubscribe and exclude private feedback text',()=>{
  const settings={from:'hello@example.test',adminEmail:'admin@example.test',appUrl:'https://app.example.test',updateStream:'broadcast-test'};
  const admin=productEmail({kind:'feedback',body:'bug',title:'Private title',message:'Private body'},settings);
  assert.equal(admin.To,settings.adminEmail);assert.ok(!admin.TextBody.includes('Private'));assert.match(admin.TextBody,/section=feedback/);
  const update=productEmail({kind:'update',source_id:'post-id',title:'Hello\nworld',body:'Shipped improvement',email:'owner@example.test',unsubscribe_token:'a'.repeat(64)},settings);
  assert.match(update.TextBody,/postId=post-id/);assert.match(update.TextBody,/unsubscribe\?token=/);assert.equal(update.MessageStream,'broadcast-test');assert.ok(!update.Subject.includes('\n'));
});
