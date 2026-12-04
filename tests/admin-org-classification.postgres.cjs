const fs=require('node:fs'),assert=require('node:assert/strict');
(async()=>{
 const {PGlite}=await import(process.env.KEEPR_PGLITE_MODULE||'/tmp/keepr-pglite-runtime/package/dist/index.js');
 const db=new PGlite();const admin='aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',member='bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',org='cccccccc-cccc-cccc-cccc-cccccccccccc',personal='dddddddd-dddd-dddd-dddd-dddddddddddd';
 let checks=0;const check=(actual,expected)=>{assert.deepEqual(actual,expected);checks++;};
 const run=async(type='org',metadata={})=>(await db.query('select public.update_keepr_admin_org_classification($1,$2,$3::jsonb) as result',[org,type,JSON.stringify(metadata)])).rows[0].result;
 try{
 await db.exec(`create role anon;create role authenticated;create schema auth;
 create function auth.uid() returns uuid language sql as $$select nullif(current_setting('test.actor',true),'')::uuid$$;
 create function public.is_keepr_internal_admin(uuid) returns boolean language sql as $$select $1='${admin}'::uuid$$;
 grant usage on schema auth to authenticated;grant execute on function auth.uid() to authenticated;
 create table orgs(id uuid primary key,organization_type text,org_type text,workspace_type text,workspace_capabilities jsonb,updated_at timestamptz,metadata jsonb);
 create table keepr_admin_audit_events(id uuid default gen_random_uuid(),actor_user_id uuid,action text not null,organization_id uuid,object_type text not null,object_id text,result text not null,metadata jsonb not null,created_at timestamptz default now());
 create table org_members(org_id uuid,user_id uuid,role text);create table org_activations(organization_id uuid,workspace_type text,capabilities jsonb);create table asset_relationships(organization_id uuid,asset_id uuid);create table reminders(id uuid,title text);
 insert into orgs values('${org}','oem','manufacturer','keeproem','["existing"]','2026-01-01','{"industry":"pool"}'),('${personal}','personal','personal','personal','[]',now(),'{}');
 insert into org_members values('${org}','${member}','admin');insert into org_activations values('${org}','keeproem','["existing"]');insert into asset_relationships values('${org}','${personal}');insert into reminders values('${personal}','Future appointment');`);
 const protectedState=async()=>JSON.stringify(await Promise.all(['org_members','org_activations','asset_relationships','reminders'].map(t=>db.query('select * from '+t).then(r=>r.rows))));
 const before=await protectedState();
 await db.exec(fs.readFileSync('supabase/migrations/20261204143000_restore_admin_org_classification.sql','utf8'));
 check((await db.query("select has_function_privilege('anon','public.update_keepr_admin_org_classification(uuid,text,jsonb)','execute') as allowed")).rows[0].allowed,false);
 await db.exec(`set role authenticated;set test.actor='${member}';`);
 await assert.rejects(run(),/not authorized/);checks++;
 await db.exec("set test.actor='';");await assert.rejects(run(),/not authorized/);checks++;
 await db.exec(`set test.actor='${admin}';`);
 const result=await run('org',{source:'test',workspace_type:'spoof',organization_type:'spoof'});
 check(result.organization.organization_type,'org');check(result.organization.org_type,'org');check(result.organization.workspace_type,'keeproem');check(result.workspace_changed,false);
 await db.exec('reset role;');check(await protectedState(),before);
 const saved=(await db.query('select metadata,workspace_capabilities from orgs where id=$1',[org])).rows[0];check(saved.metadata,{industry:'pool'});check(saved.workspace_capabilities,['existing']);
 const audit=(await db.query('select * from keepr_admin_audit_events')).rows;check(audit.length,1);check(audit[0].actor_user_id,admin);check(audit[0].metadata.previous_organization_type,'oem');check(audit[0].metadata.organization_type,'org');check(audit[0].metadata.workspace_type,'keeproem');
 await db.exec(`set role authenticated;set test.actor='${admin}';`);check((await run()).changed,false);
 for(const invalid of ['',null,'keeprpro','realtor','made_up']){await assert.rejects(run(invalid),/unsupported organization_type/);checks++;}
 await assert.rejects(run('org',[]),/metadata must be an object/);checks++;
 await assert.rejects(db.query('select public.update_keepr_admin_org_classification($1,$2)',[null,'org']),/organization_id is required/);checks++;
 await assert.rejects(db.query('select public.update_keepr_admin_org_classification($1,$2)',[admin,'org']),/organization not found/);checks++;
 await assert.rejects(db.query('select public.update_keepr_admin_org_classification($1,$2)',[personal,'org']),/personal organizations/);checks++;
 for(const type of ['dealer','member_team','parent_company','oem']){const r=await run(type);check(r.organization.org_type,type==='oem'?'manufacturer':type);}
 await db.exec("reset role;alter table keepr_admin_audit_events add constraint reject_next_audit check(action <> 'organization.classification.updated') not valid;");
 await db.exec(`set role authenticated;set test.actor='${admin}';`);await assert.rejects(run('org'),/reject_next_audit/);checks++;
 await db.exec('reset role;');check((await db.query('select organization_type from orgs where id=$1',[org])).rows[0].organization_type,'oem');check(await protectedState(),before);
 console.log(JSON.stringify({passed:true,checks,environment:'isolated synthetic PostgreSQL; no staging or production writes',workspaceAndAppointmentsPreserved:true,auditFailureRollsBack:true}));
 }finally{await db.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
