import fs from 'node:fs';
import path from 'node:path';
import {Worker} from 'node:worker_threads';
import {fileURLToPath,pathToFileURL} from 'node:url';

export const actors={owner:'10000000-0000-4000-8000-000000000001',other:'10000000-0000-4000-8000-000000000002',admin:'10000000-0000-4000-8000-000000000003'};
export const quote=value=>value===null||value===undefined?'null':typeof value==='boolean'?String(value):typeof value==='number'?String(value):`'${String(value).replaceAll("'","''")}'`;
export function startDatabase(){
  const packagePath=process.env.KEEPR_PRODUCT_PGLITE||fileURLToPath(new URL('../../.local-env/updates-feedback-tools/pglite/dist/index.js',import.meta.url));
  if(!fs.existsSync(packagePath))throw Error('Install @electric-sql/pglite for the local test runner and set KEEPR_PRODUCT_PGLITE to its dist/index.js.');
  const worker=new Worker(new URL('./pglite-worker.mjs',import.meta.url),{workerData:{packageUrl:pathToFileURL(packagePath).href}});
  function command(sql,close=false){
    const buffer=new SharedArrayBuffer(4*1024*1024),status=new Int32Array(buffer,0,2);
    worker.postMessage({sql,buffer,close});
    if(Atomics.wait(status,0,0,30000)==='timed-out')throw Error('Local PostgreSQL test runtime timed out.');
    if(!status[1])return '';
    const result=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,8,status[1])));
    if(result.error){const error=Error(result.error);error.code=result.code;throw error;}
    return result.output.trim();
  }
  const sql=statement=>command(statement);
  const actorSql=(actor,statement,role='authenticated')=>sql(`begin; set local role ${role}; select set_config('request.jwt.claim.sub',${quote(actors[actor]||actor||'')},true) is not null; ${statement}; commit;`).split('\n').filter(Boolean).slice(1).join('\n');
  sql(`create role anon;create role authenticated;create role service_role;create schema auth;
    create function auth.uid()returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
    grant usage on schema auth to authenticated,anon,service_role;grant execute on function auth.uid() to authenticated,anon,service_role;
    create table auth.users(id uuid primary key,email text,email_confirmed_at timestamptz,deleted_at timestamptz,is_anonymous boolean,banned_until timestamptz);
    create table public.keepr_internal_admins(user_id uuid,status text,revoked_at timestamptz);
    insert into auth.users(id,email,email_confirmed_at)values ${Object.entries(actors).map(([name,id])=>`(${quote(id)},${quote(name+'@example.test')},now())`).join(',')};
    insert into public.keepr_internal_admins(user_id,status)values(${quote(actors.admin)},'active');`);
  sql(fs.readFileSync(new URL('./candidate.sql',import.meta.url),'utf8'));
  const signatures={
    submit_feedback:['p_request_id','p_kind','p_title','p_message'],feed:['p_before'],post:['p_id'],mark_read:['p_post_id'],set_email:['p_enabled'],unread:[],
    admin_feedback:['p_before'],admin_status:['p_id','p_status','p_previous_status'],admin_retry_alert:['p_id'],admin_posts:[],admin_save:['p_title','p_body','p_id','p_version'],admin_publish:['p_id','p_version'],admin_notify:['p_id','p_queue'],
    claim_email:['p_limit','p_updates_enabled'],finish_email:['p_id','p_lease_id','p_state','p_provider_id'],unsubscribe:['p_token'],
  };
  function rpc(actor,name,args={},role='authenticated'){
    const key=name.replace(/^keepr_product_/,'');if(!signatures[key])throw Error('Unknown RPC');
    const values=signatures[key].filter(k=>args[k]!==undefined).map(k=>`${k}=>${quote(args[k])}`);
    const output=actorSql(actor,`select coalesce(to_json(public.keepr_product_${key}(${values.join(',')})),'null'::json)::text`,role);
    return output===''?null:JSON.parse(output);
  }
  return{sql,actorSql,rpc,stop(){command(null,true);worker.terminate();}};
}
