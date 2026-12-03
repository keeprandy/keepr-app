-- Additive reviewed owner-to-owner boat handoffs. All boats start disabled.
-- Enable explicitly only after verifying the target asset and the host's file readers.
begin;

create schema keepr_reviewed_handoff;
create table keepr_reviewed_handoff.enabled_boats (
 asset_id uuid primary key references public.assets(id),
 enabled_at timestamptz not null default now()
);
alter table keepr_reviewed_handoff.enabled_boats enable row level security;

create table keepr_reviewed_handoff.chapters (
 id uuid primary key default gen_random_uuid(), asset_id uuid not null, user_id uuid not null,
 chapter_kind text not null check(chapter_kind in ('ownership','reported_preparation')),
 snapshot jsonb not null, closed_at timestamptz not null default now(), request_id uuid unique
);
create table keepr_reviewed_handoff.library (
 user_id uuid not null,asset_id uuid not null,state text not null check(state in ('active','archived')),
 reason text check(reason in ('sold','transferred','totaled','donated','no_longer_tracking')),
 effective_date date,version bigint not null default 0,chapter_id uuid references keepr_reviewed_handoff.chapters,
 primary key(user_id,asset_id)
);
create table keepr_reviewed_handoff.reviews (
 request_id uuid primary key,asset_id uuid not null,
 sender_id uuid not null,recipient_id uuid not null,recipient_org_id uuid,
 mode text not null check(mode in ('ownership_transfer','dealer_acquisition','prepared_for_owner')),
 attachment_ids uuid[] not null,service_ids uuid[] not null,timeline_ids uuid[] not null,package jsonb not null,source_fingerprint text not null
);
create table keepr_reviewed_handoff.record_custody (
 asset_id uuid not null,attachment_id uuid primary key,request_id uuid not null,approved boolean not null
);
create table keepr_reviewed_handoff.audit (
 id uuid primary key default gen_random_uuid(),actor_id uuid not null,asset_id uuid not null,
 event text not null,request_id uuid,details jsonb not null default '{}',at timestamptz not null default now()
);
alter table keepr_reviewed_handoff.chapters enable row level security;
alter table keepr_reviewed_handoff.library enable row level security;
alter table keepr_reviewed_handoff.reviews enable row level security;
alter table keepr_reviewed_handoff.record_custody enable row level security;
alter table keepr_reviewed_handoff.audit enable row level security;
create policy reviewed_handoff_chapter_self on keepr_reviewed_handoff.chapters for select to authenticated using(user_id=auth.uid());
create policy reviewed_handoff_library_self on keepr_reviewed_handoff.library for select to authenticated using(user_id=auth.uid());
create policy reviewed_handoff_audit_self on keepr_reviewed_handoff.audit for select to authenticated using(actor_id=auth.uid());
grant usage on schema keepr_reviewed_handoff to authenticated;
grant select on keepr_reviewed_handoff.chapters,keepr_reviewed_handoff.library,keepr_reviewed_handoff.audit to authenticated;
-- No direct writes, even to one's own chapter or audit trail.

create function keepr_reviewed_handoff.identity(p_asset uuid) returns jsonb language sql stable security definer set search_path=pg_catalog,public as $$
 select jsonb_build_object('id',id,'name',name,'type',type,'make',make,'model',model,'year',year,'kac_id',kac_id) from public.assets where id=p_asset;
$$;
create function keepr_reviewed_handoff.source_fingerprint(p_asset uuid,p_ids uuid[],p_service uuid[],p_timeline uuid[]) returns text language sql stable security definer set search_path=pg_catalog,public as $$
 select md5(jsonb_build_object('identity',keepr_reviewed_handoff.identity(p_asset),
 'metadata',(select jsonb_build_array(extra_metadata,ai_metadata) from public.assets where id=p_asset),
 'systems',(select coalesce(jsonb_agg(to_jsonb(s) order by s.id),'[]') from public.systems s where s.asset_id=p_asset),
 'placements',(select coalesce(jsonb_agg(to_jsonb(p) order by p.id),'[]') from public.attachment_placements p where p.target_type='asset' and p.target_id=p_asset),
 'attachments',
 (select coalesce(jsonb_agg(to_jsonb(a) order by a.id),'[]') from public.attachments a where a.asset_id=p_asset and a.id=any(p_ids)),
 'service',(select coalesce(jsonb_agg(to_jsonb(x) order by x.id),'[]')from public.service_records x where x.asset_id=p_asset and x.id=any(p_service)),
 'timeline',(select coalesce(jsonb_agg(to_jsonb(x) order by x.id),'[]')from public.timeline_records x where x.asset_id=p_asset and x.id=any(p_timeline)))::text);
$$;

create function keepr_reviewed_handoff.reviewable_metadata(p_extra jsonb,p_ai jsonb)
returns boolean language sql immutable set search_path = pg_catalog as $$
 select coalesce(jsonb_typeof(p_extra),'object')='object'
   and (coalesce(p_extra,'{}') - array[
       'publicConfig','publicStoryNarrative','ownershipLifecycle','asset_keepr_pro',
       'asset_mode','canonical_asset_mode','demo','demo_purpose','keepr_pro_label',
       'last_keeprspace_edit_at','last_keeprspace_edit_by_org_id',
       'last_keeprspace_edit_by_user_id','standard','template_key',
       'oem','model','model_year','source','pricing','configuration','stewardship_context'
   ]) = '{}'::jsonb
   and coalesce(p_ai,'{}')='{}'::jsonb
   and not exists(select 1 from jsonb_each(coalesce(p_extra,'{}')) m(k,v)
     where k in ('oem','model') and (jsonb_typeof(v)<>'string' or length(v#>>'{}')>200))
   and (not coalesce(p_extra,'{}') ? 'model_year' or
     (jsonb_typeof(p_extra->'model_year')='number' and (p_extra->>'model_year') ~ '^[0-9]{4}$'))
   and (not coalesce(p_extra,'{}') ? 'configuration' or
     (jsonb_typeof(p_extra->'configuration')='object'
       and ((p_extra->'configuration') - array['drives','drive_type','engine_package','joystick_piloting','stabilization'])='{}'
       and not exists(select 1 from jsonb_each(case when jsonb_typeof(p_extra->'configuration')='object' then p_extra->'configuration' else '{}' end) c(k,v)
         where case when k='joystick_piloting' then jsonb_typeof(v)<>'boolean'
           when k='stabilization' then jsonb_typeof(v)<>'array' or exists(select 1 from jsonb_array_elements(case when jsonb_typeof(v)='array' then v else '[]' end) e where jsonb_typeof(e)<>'string' or length(e#>>'{}')>200)
           else jsonb_typeof(v)<>'string' or length(v#>>'{}')>200 end)));
$$;

create function keepr_reviewed_handoff.transferable_metadata(p_extra jsonb,p_asset_mode text)
returns jsonb language sql immutable set search_path=pg_catalog as $$
 select coalesce(jsonb_object_agg(k,v),'{}') from jsonb_each(coalesce(p_extra,'{}')) m(k,v)
 where k in ('oem','model','model_year','configuration')
   or (k='demo' and jsonb_typeof(v)='boolean')
   or (k in ('asset_mode','canonical_asset_mode') and v=to_jsonb(p_asset_mode));
$$;

create function keepr_reviewed_handoff.require_enabled_boat(p_asset uuid)
returns void language plpgsql stable security definer set search_path = pg_catalog, public as $$
begin
  if not exists (select 1 from keepr_reviewed_handoff.enabled_boats where asset_id=p_asset) then
    raise exception 'Reviewed transfer is not enabled for this boat.' using errcode='55000';
  end if;
  if exists (select 1 from public.asset_stewardships s join public.assets a on a.id=s.asset_id
      where a.id=p_asset and s.active and s.user_id is not null and s.user_id is distinct from a.owner_id)
    or exists (select 1 from public.asset_relationships r join public.assets a on a.id=r.asset_id
      where a.id=p_asset and r.status='active' and r.user_id is not null and r.user_id is distinct from a.owner_id) then
    raise exception 'Review the current personal sharing arrangements before transferring.' using errcode='55000';
  end if;
  if exists (select 1 from public.attachments t join storage.buckets b on b.id=t.bucket
      where t.asset_id=p_asset and t.deleted_at is null and b.public
        and nullif(t.storage_path,'') is not null and t.privacy is distinct from 'moves_with_asset') then
    raise exception 'A private record is stored publicly. Make its file private before transferring.' using errcode='55000';
  end if;
  if exists(select 1 from public.systems s where s.asset_id=p_asset and
    (nullif(s.metadata#>>'{standard,identity,notes}','') is not null or nullif(s.metadata#>>'{identity,notes}','') is not null)) then
    raise exception 'Review private system notes before transferring this boat.' using errcode='55000';
  end if;
end;
$$;

-- Uses the existing inbox request as the authoritative transfer lifecycle.
create function keepr_reviewed_handoff.prepare(p_asset uuid,p_recipient uuid,p_org uuid default null,p_ids uuid[] default '{}',p_mode text default 'ownership_transfer',p_service uuid[] default '{}',p_timeline uuid[] default '{}')
returns uuid language plpgsql security definer set search_path=pg_catalog,public as $$
declare actor uuid:=auth.uid();req uuid;package jsonb;begin
 perform 1 from public.assets where id=p_asset and owner_id=actor and deleted_at is null for update;
 if actor is null or not found then raise exception 'Current owner required' using errcode='42501';end if;
 perform keepr_reviewed_handoff.require_enabled_boat(p_asset);
 if exists(select 1 from public.assets where id=p_asset and not keepr_reviewed_handoff.reviewable_metadata(extra_metadata,ai_metadata)) then raise exception 'Legacy metadata needs field-by-field privacy review' using errcode='55000';end if;
 if p_recipient is null or p_recipient=actor then raise exception 'Different recipient required' using errcode='22023';end if;
 if p_mode is distinct from 'ownership_transfer' or p_org is not null then raise exception 'Confirm transfer purpose and company' using errcode='22023';end if;
 if p_org is not null and not public.activator_user_can_act_for_org(p_recipient,p_org) then raise exception 'Authorized company representative required' using errcode='42501';end if;
 if exists(select 1 from public.inbox_items where type='asset_transfer' and status='pending' and payload->>'asset_id'=p_asset::text) then raise exception 'Transfer already pending' using errcode='55000';end if;
 if p_ids is null or exists(select 1 from unnest(p_ids) x where x is null) or cardinality(p_ids)<>(select count(distinct x) from unnest(p_ids)x) then raise exception 'Invalid selection' using errcode='22023';end if;
 if (select count(*) from public.attachments where id=any(p_ids) and asset_id=p_asset and privacy='moves_with_asset' and deleted_at is null)<>cardinality(p_ids) then raise exception 'Only reviewed transferable attachments may be selected' using errcode='42501';end if;
 if exists(select 1 from public.attachments t join storage.buckets b on b.id=t.bucket
   where t.asset_id=p_asset and t.deleted_at is null and b.public and nullif(t.storage_path,'') is not null
     and not(t.id=any(p_ids))) then
   raise exception 'Include all already-public files, or make them private before excluding them.' using errcode='55000';
 end if;
 if p_service is null or p_timeline is null or (select count(distinct id)from public.service_records where asset_id=p_asset and id=any(p_service))<>cardinality(p_service) or (select count(distinct id)from public.timeline_records where asset_id=p_asset and id=any(p_timeline))<>cardinality(p_timeline) then raise exception 'Invalid history selection' using errcode='42501';end if;
 package:=jsonb_build_object('identity',keepr_reviewed_handoff.identity(p_asset),'model_configuration',(select keepr_reviewed_handoff.transferable_metadata(extra_metadata,asset_mode::text) from public.assets where id=p_asset),'documents',
 (select coalesce(jsonb_agg(jsonb_build_object('id',id,'title',title,'kind',kind,'file_name',file_name,'privacy',privacy,'already_public',exists(select 1 from storage.buckets b where b.id=attachments.bucket and b.public and nullif(attachments.storage_path,'') is not null)) order by id),'[]') from public.attachments where id=any(p_ids)),
 'service_history',(select coalesce(jsonb_agg(jsonb_build_object('id',id,'title',title,'performed_at',performed_at,'source_type',source_type,'recorded_verification_status',verification_status,'attribution','Recorded in outgoing ownership chapter; not independently verified by this transfer') order by id),'[]')from public.service_records where id=any(p_service)),
 'timeline_history',(select coalesce(jsonb_agg(jsonb_build_object('id',id,'title',title,'occurred_on',occurred_on,'type',type,'source_type',source_type) order by id),'[]')from public.timeline_records where id=any(p_timeline)),
 'excluded',jsonb_build_array('Personal asset notes and financial fields','Prior Public View and archive settings','Unselected, linked-only and owner-only documents','Private conversations','Environment locations and access instructions','Unselected service and timeline records; private notes, cost, locations and source files within selected events'),
 'mode',p_mode,'recipient_user_id',p_recipient,'recipient_organization_id',p_org);
 insert into public.inbox_items(from_user_id,to_user_id,to_email,type,status,payload)
 values(actor,p_recipient,(select email from auth.users where id=p_recipient),'asset_transfer','pending',
  jsonb_build_object('asset_id',p_asset,'asset_identity',package->'identity',
   'asset_name',package#>>'{identity,name}','asset_type',package#>>'{identity,type}','lifecycle_review_version',1) ||
  case when p_mode='ownership_transfer' and p_org is null and package#>>'{identity,type}'='boat'
   then '{"reviewed_owner_handoff":1}'::jsonb else '{}'::jsonb end)
 returning id into req;
 insert into keepr_reviewed_handoff.reviews values(req,p_asset,actor,p_recipient,p_org,p_mode,p_ids,p_service,p_timeline,package,keepr_reviewed_handoff.source_fingerprint(p_asset,p_ids,p_service,p_timeline));
 insert into keepr_reviewed_handoff.audit(actor_id,asset_id,event,request_id)values(actor,p_asset,'transfer_requested',req);
 return req;
end;$$;

create function keepr_reviewed_handoff.read_package(p_request uuid) returns jsonb language plpgsql stable security definer set search_path=pg_catalog,public as $$
declare r keepr_reviewed_handoff.reviews%rowtype;begin
 select * into r from keepr_reviewed_handoff.reviews where request_id=p_request;
 if auth.uid() is null or r.request_id is null or (auth.uid()<>r.sender_id and auth.uid()<>r.recipient_id and not coalesce(public.activator_user_can_act_for_org(auth.uid(),r.recipient_org_id),false)) then raise exception 'Transfer participant required' using errcode='42501';end if;
 return r.package;
end;$$;

create function keepr_reviewed_handoff.withdraw(p_request uuid) returns void language plpgsql security definer set search_path=pg_catalog,public as $$
declare a uuid;begin
 select (payload->>'asset_id')::uuid into a from public.inbox_items where id=p_request and from_user_id=auth.uid() and type='asset_transfer' and status='pending' for update;
 if a is null then raise exception 'Pending sender request required' using errcode='42501';end if;
 insert into keepr_reviewed_handoff.audit(actor_id,asset_id,event,request_id,details)
 values(auth.uid(),a,'transfer_withdrawn',p_request,jsonb_build_object('transaction',txid_current()));
 update public.inbox_items set status='cancelled',responded_at=now() where id=p_request;
end;$$;

-- Reviewed inbox rows can only be settled by the reviewed RPC in the same transaction.
create function keepr_reviewed_handoff.guard_request()
returns trigger language plpgsql security definer set search_path = pg_catalog, public as $$
begin
  if tg_op='DELETE' then
    if old.payload->>'reviewed_owner_handoff'='1' and old.status='pending' then
      raise exception 'Respond to the pending handoff before removing it.' using errcode='42501';
    end if;
    return old;
  end if;
  if old.payload->>'reviewed_owner_handoff' is distinct from '1' then return new; end if;
  if new.id is distinct from old.id or new.from_user_id is distinct from old.from_user_id
    or new.to_user_id is distinct from old.to_user_id or new.to_email is distinct from old.to_email
    or new.type is distinct from old.type or new.payload is distinct from old.payload then
    raise exception 'Reviewed handoff identity is immutable.' using errcode='42501';
  end if;
  if new.status is distinct from old.status and not exists (
    select 1 from keepr_reviewed_handoff.audit a where a.request_id=old.id
      and a.actor_id=auth.uid() and a.details->>'transaction'=txid_current()::text
      and a.event=case new.status when 'accepted' then 'transfer_accepted'
        when 'declined' then 'transfer_declined' when 'cancelled' then 'transfer_withdrawn' end
  ) then
    raise exception 'Use the reviewed handoff to respond.' using errcode='42501';
  end if;
  return new;
end;
$$;
create trigger reviewed_handoff_inbox_guard before update or delete on public.inbox_items
for each row execute function keepr_reviewed_handoff.guard_request();

create function keepr_reviewed_handoff.accept_reviewed(p_inbox_item_id uuid,p_user_id uuid) returns void language plpgsql security definer set search_path=pg_catalog,public as $$
declare actor uuid:=auth.uid();i public.inbox_items%rowtype;r keepr_reviewed_handoff.reviews%rowtype;a public.assets%rowtype;chapter uuid;snapshot jsonb;begin
 if actor is null or actor is distinct from p_user_id then raise exception 'Authenticated recipient required' using errcode='42501';end if;
 select * into i from public.inbox_items where id=p_inbox_item_id and type='asset_transfer' for update;
 if i.id is null or i.to_user_id is distinct from actor then raise exception 'Recipient required' using errcode='42501';end if;
 if i.status is distinct from 'pending' then raise exception 'Request is not pending' using errcode='55000';end if;
 select * into r from keepr_reviewed_handoff.reviews where request_id=i.id;
 if r.request_id is null then raise exception 'Review package required; legacy request must be reviewed again' using errcode='55000';end if;
 select * into a from public.assets where id=r.asset_id and deleted_at is null for update;
 if a.id is null or a.owner_id is distinct from r.sender_id or i.from_user_id is distinct from r.sender_id or i.to_user_id is distinct from r.recipient_id or i.payload->>'asset_id' is distinct from a.id::text then raise exception 'Ownership or request changed' using errcode='42501';end if;
 if r.recipient_org_id is not null and not public.activator_user_can_act_for_org(actor,r.recipient_org_id) then raise exception 'Company authority no longer active' using errcode='42501';end if;
 perform keepr_reviewed_handoff.require_enabled_boat(a.id);
 if not keepr_reviewed_handoff.reviewable_metadata(a.extra_metadata,a.ai_metadata) then raise exception 'Legacy metadata needs field-by-field privacy review' using errcode='55000';end if;
 if r.source_fingerprint<>keepr_reviewed_handoff.source_fingerprint(a.id,r.attachment_ids,r.service_ids,r.timeline_ids) then raise exception 'Source changed; review again' using errcode='40001';end if;
 -- Snapshot is private to the outgoing participant. It never includes future-owner activity.
 snapshot:=jsonb_build_object('original_asset',to_jsonb(a),'identity',keepr_reviewed_handoff.identity(a.id),'asset_notes',a.notes,'purchase_price',a.purchase_price,
 'systems',(select coalesce(jsonb_agg(to_jsonb(s) order by s.id),'[]') from public.systems s where s.asset_id=a.id),
 'asset_placements',(select coalesce(jsonb_agg(to_jsonb(p) order by p.id),'[]') from public.attachment_placements p where p.target_type='asset' and p.target_id=a.id),
 'attachments',(select coalesce(jsonb_agg(to_jsonb(x) order by x.id),'[]') from public.attachments x where x.asset_id=a.id and x.deleted_at is null and
  (x.owner_user_id=r.sender_id or (x.privacy='moves_with_asset' and coalesce((select approved from keepr_reviewed_handoff.record_custody where attachment_id=x.id),true)))),
 'service_records',(select coalesce(jsonb_agg(to_jsonb(x) order by x.id),'[]') from public.service_records x where x.asset_id=a.id and
  not exists(select 1 from keepr_reviewed_handoff.chapters c where c.asset_id=a.id and (x.created_at is null or x.created_at<=c.closed_at))),
 'timeline_records',(select coalesce(jsonb_agg(to_jsonb(x) order by x.id),'[]') from public.timeline_records x where x.asset_id=a.id and
  not exists(select 1 from keepr_reviewed_handoff.chapters c where c.asset_id=a.id and (x.created_at is null or x.created_at<=c.closed_at))));
 insert into keepr_reviewed_handoff.chapters(asset_id,user_id,chapter_kind,snapshot,request_id) values(a.id,r.sender_id,case when r.mode='prepared_for_owner' then 'reported_preparation' else 'ownership' end,snapshot,i.id) returning id into chapter;
 insert into keepr_reviewed_handoff.library(user_id,asset_id,state,reason,effective_date,version,chapter_id) values(r.sender_id,a.id,'archived','transferred',current_date,1,chapter)
 on conflict(user_id,asset_id)do update set state='archived',reason='transferred',effective_date=current_date,chapter_id=chapter,version=keepr_reviewed_handoff.library.version+1;
 insert into keepr_reviewed_handoff.record_custody select a.id,x.id,i.id,x.id=any(r.attachment_ids) from public.attachments x where x.asset_id=a.id on conflict(attachment_id)do update set request_id=excluded.request_id,approved=excluded.approved;
 -- Retire unreviewed direct links, retaining placement history in the private outgoing snapshot.
 delete from public.attachment_placements p where p.target_type='asset' and p.target_id=a.id
   and not (p.attachment_id=any(r.attachment_ids));
 -- Retire access from the outgoing owner; independent provider sharing is not rewritten.
 update public.asset_relationships set status='ended',effective_to=greatest(clock_timestamp(),effective_from+interval '1 microsecond'),updated_at=now() where asset_id=a.id and user_id=r.sender_id and status='active';
 update public.asset_stewardships set active=false,ends_at=now() where asset_id=a.id and user_id=r.sender_id and active;
 insert into public.asset_relationships(asset_id,user_id,organization_id,relationship_type,status,access_scope,claim_state,initiated_by_user_id,metadata)
 values(a.id,case when r.recipient_org_id is null then actor end,r.recipient_org_id,'owner','active','owner_full','accepted',actor,jsonb_build_object('transfer_request_id',i.id));
 if r.recipient_org_id is not null then
 insert into public.asset_relationships(asset_id,organization_id,relationship_type,status,access_scope,claim_state,initiated_by_user_id)values(a.id,r.recipient_org_id,'selling_dealer','active','dealer_sales_workspace','accepted',actor);
 end if;
 insert into public.asset_stewardships(asset_id,org_id,user_id,access_role,active)values(a.id,r.recipient_org_id,case when r.recipient_org_id is null then actor end,'steward',true);
 update public.assets set owner_id=case when r.recipient_org_id is null then actor end,status='active',notes=null,location=null,purchase_price=null,estimated_value=null,purchase_date=null,plate_number=null,registration_number=null,commercial_entity=null,hero_image_url=null,hero_thumb_url=null,hero_placement_id=null,
 extra_metadata=keepr_reviewed_handoff.transferable_metadata(a.extra_metadata,a.asset_mode::text)
  || '{"publicConfig":{"story":{"enabled":false}}}'::jsonb
 where id=a.id;
 insert into keepr_reviewed_handoff.audit(actor_id,asset_id,event,request_id,details)
 values(actor,a.id,'transfer_accepted',i.id,jsonb_build_object('transaction',txid_current()));
 update public.inbox_items set status='accepted',responded_at=now() where id=i.id;
end;$$;
-- Restrictions are inert for assets and attachments outside the reviewed workflow.
-- The production metadata audit runs AFTER the owner changes and assigns its
-- receipt to the recipient. Its before_state would otherwise include the
-- seller's notes, prices, location and private metadata. Keep that full state
-- only in the seller's retained chapter, never in the recipient's Activity.
create function keepr_reviewed_handoff.guard_activity_receipt()
returns trigger language plpgsql security definer set search_path=pg_catalog,public as $$
begin
 if new.target_type='asset'
   and new.before_state->>'owner_id' is distinct from new.after_state->>'owner_id'
   and exists (
     select 1 from keepr_reviewed_handoff.chapters c
     join keepr_reviewed_handoff.reviews r on r.request_id=c.request_id
     where c.asset_id=new.asset_id and c.user_id=r.sender_id
       and c.user_id::text=new.before_state->>'owner_id'
       and r.recipient_id=new.owner_user_id
       and r.recipient_id::text=new.after_state->>'owner_id'
   ) then
   new.before_state:=jsonb_build_object('id',new.asset_id,'ownership_changed',true);
 end if;
 return new;
end;
$$;
do $$ begin
 if to_regclass('public.ownership_mutation_audit') is not null then
   execute 'create trigger reviewed_handoff_activity_privacy before insert on public.ownership_mutation_audit for each row execute function keepr_reviewed_handoff.guard_activity_receipt()';
 end if;
end $$;

create function keepr_reviewed_handoff.attachment_allowed(p_id uuid,p_author uuid,p_org uuid)
returns boolean language sql stable security definer set search_path = pg_catalog, public as $$
 select not exists(select 1 from keepr_reviewed_handoff.record_custody c where c.attachment_id=p_id)
  or (auth.uid() is not null and (
    p_author=auth.uid()
    or (p_org is not null and public.activator_user_can_act_for_org(auth.uid(),p_org))
    or exists(select 1 from keepr_reviewed_handoff.record_custody c
      join public.assets a on a.id=c.asset_id and a.owner_id=auth.uid()
      where c.attachment_id=p_id and c.approved)
  ));
$$;
create policy reviewed_handoff_attachment_boundary on public.attachments as restrictive
for select to anon,authenticated using(keepr_reviewed_handoff.attachment_allowed(id,owner_user_id,org_id));

create function keepr_reviewed_handoff.received_approved_attachment(p_id uuid)
returns boolean language sql stable security definer set search_path = pg_catalog, public as $$
 select exists(
   select 1 from keepr_reviewed_handoff.record_custody c
   join public.assets a on a.id=c.asset_id and a.owner_id=auth.uid()
   where c.attachment_id=p_id and c.approved and a.deleted_at is null
 );
$$;
create policy reviewed_handoff_approved_attachment on public.attachments
for select to authenticated using(keepr_reviewed_handoff.received_approved_attachment(id));

create function keepr_reviewed_handoff.storage_allowed(p_bucket text,p_name text)
returns boolean language sql stable security definer set search_path = pg_catalog, public as $$
 select not exists (
    select 1 from public.attachments a
    join keepr_reviewed_handoff.record_custody c on c.attachment_id=a.id
    where a.bucket=p_bucket and p_name in (a.storage_path,a.thumb_160_path,a.thumb_320_path,a.thumb_640_path)
      and not keepr_reviewed_handoff.attachment_allowed(a.id,a.owner_user_id,a.org_id)
 );
$$;
create function keepr_reviewed_handoff.received_approved_file(p_bucket text,p_name text)
returns boolean language sql stable security definer set search_path = pg_catalog, public as $$
 select auth.uid() is not null and exists (
    select 1 from public.attachments a
    join keepr_reviewed_handoff.record_custody c on c.attachment_id=a.id and c.approved
    join public.assets b on b.id=c.asset_id and b.owner_id=auth.uid()
    where a.deleted_at is null and a.bucket=p_bucket
      and p_name in (a.storage_path,a.thumb_160_path,a.thumb_320_path,a.thumb_640_path)
 );
$$;
create policy reviewed_handoff_storage_boundary on storage.objects as restrictive
for select to anon,authenticated using(keepr_reviewed_handoff.storage_allowed(bucket_id,name));
create policy reviewed_handoff_approved_file on storage.objects
for select to authenticated using(keepr_reviewed_handoff.received_approved_file(bucket_id,name));

create function keepr_reviewed_handoff.old_record(p_asset uuid,p_created timestamptz)returns boolean language sql stable security definer set search_path=pg_catalog,public as $$
 select exists(select 1 from keepr_reviewed_handoff.chapters where asset_id=p_asset and (p_created is null or p_created<=closed_at));
$$;
create policy reviewed_handoff_service_boundary on public.service_records as restrictive for select to anon,authenticated using(not keepr_reviewed_handoff.old_record(asset_id,created_at));
create policy reviewed_handoff_timeline_boundary on public.timeline_records as restrictive for select to anon,authenticated using(not keepr_reviewed_handoff.old_record(asset_id,created_at));
-- Preserve the exact evidence agreed at handoff. Revisions must be new records.
create function keepr_reviewed_handoff.guard_attachment() returns trigger language plpgsql security definer set search_path=pg_catalog,public as $$begin
 if tg_op='INSERT' then
 if auth.uid() is not null and exists(select 1 from keepr_reviewed_handoff.chapters where asset_id=new.asset_id) and new.owner_user_id is distinct from auth.uid() then raise exception 'New record must identify its authenticated author' using errcode='42501';end if;
 return new;
 end if;
 if exists(select 1 from keepr_reviewed_handoff.record_custody where attachment_id=old.id) then raise exception 'Retained evidence is frozen; add a new revision' using errcode='55000';end if;
 if tg_op='DELETE' then return old;end if;return new;
end;$$;
create trigger reviewed_handoff_attachment_revision before insert or update or delete on public.attachments for each row execute function keepr_reviewed_handoff.guard_attachment();

create function keepr_reviewed_handoff.owner_handoff_choices(p_asset_id uuid)
returns table(id uuid, kind text, title text, already_public boolean, required boolean)
language sql stable security definer set search_path = pg_catalog, public as $$
  select a.id, 'attachment'::text, coalesce(nullif(a.title, ''), a.file_name, 'Attachment'),
    coalesce(b.public and nullif(a.storage_path,'') is not null,false),
    coalesce(b.public and nullif(a.storage_path,'') is not null,false)
  from public.attachments a
  left join storage.buckets b on b.id=a.bucket
  left join keepr_reviewed_handoff.record_custody c on c.attachment_id = a.id
  where a.asset_id = p_asset_id and a.deleted_at is null and a.privacy = 'moves_with_asset'
    and (a.owner_user_id = auth.uid() or c.approved)
  union all
  select s.id, 'service', coalesce(nullif(s.title, ''), 'Service record'),false,false
  from public.service_records s
  where s.asset_id = p_asset_id and not keepr_reviewed_handoff.old_record(p_asset_id, s.created_at)
  union all
  select t.id, 'timeline', coalesce(nullif(t.title, ''), 'Timeline record'),false,false
  from public.timeline_records t
  where t.asset_id = p_asset_id and not keepr_reviewed_handoff.old_record(p_asset_id, t.created_at);
$$;

create function public.review_owner_handoff_v1(p_asset_id uuid)
returns jsonb
language plpgsql stable security definer set search_path = pg_catalog, public as $$
declare
  asset public.assets%rowtype;
  existing jsonb;
  records jsonb;
  version text;
begin
  select * into asset from public.assets
  where id = p_asset_id and deleted_at is null and type = 'boat' and owner_id = auth.uid();
  if asset.id is null then
    raise exception 'Only the current owner can transfer this boat.' using errcode = '42501';
  end if;
  select jsonb_build_object('id', i.id, 'email', u.email)
  into existing
  from public.inbox_items i
  join keepr_reviewed_handoff.reviews r on r.request_id = i.id
  join auth.users u on u.id = r.recipient_id
  where r.asset_id = p_asset_id and r.sender_id = auth.uid()
    and i.status = 'pending' and i.payload->>'reviewed_owner_handoff' = '1';
  if existing is not null then return jsonb_build_object('pending', existing); end if;

  if asset.status is distinct from 'active' or nullif(asset.kac_id, '') is null then
    raise exception 'The boat must be active and have a Keepr Code before it can be transferred.' using errcode = '55000';
  end if;
  perform keepr_reviewed_handoff.require_enabled_boat(p_asset_id);
  if not keepr_reviewed_handoff.reviewable_metadata(asset.extra_metadata,asset.ai_metadata) then
    raise exception 'This boat has saved fields that need privacy review before transfer.' using errcode = '55000';
  end if;
  select coalesce(jsonb_agg(to_jsonb(c) order by c.kind, c.title, c.id), '[]'),
    keepr_reviewed_handoff.source_fingerprint(p_asset_id,
      coalesce(array_agg(c.id) filter (where c.kind = 'attachment'), '{}'),
      coalesce(array_agg(c.id) filter (where c.kind = 'service'), '{}'),
      coalesce(array_agg(c.id) filter (where c.kind = 'timeline'), '{}'))
  into records, version from keepr_reviewed_handoff.owner_handoff_choices(p_asset_id) c;
  return jsonb_build_object('version', version, 'records', records,
    'model_configuration',keepr_reviewed_handoff.transferable_metadata(asset.extra_metadata,asset.asset_mode::text),
    'active_partner_count',(select count(distinct organization_id) from public.asset_relationships
      where asset_id=p_asset_id and organization_id is not null and status='active'
      and relationship_type in ('oem','manufacturer','delivery_dealer','selling_dealer','assigned_dealer')),
    'pending_partner_count',(select count(distinct organization_id) from public.asset_relationships
      where asset_id=p_asset_id and organization_id is not null and status='pending'));
end;
$$;

create function public.send_owner_handoff_v1(
  p_asset_id uuid, p_email text, p_review_version text,
  p_attachment_ids uuid[], p_service_ids uuid[], p_timeline_ids uuid[]
)
returns jsonb
language plpgsql security definer set search_path = pg_catalog, public as $$
declare
  recipient uuid;
  recipient_email text := lower(trim(p_email));
  review jsonb;
  request uuid;
begin
  perform 1 from public.assets where id = p_asset_id and owner_id = auth.uid() for update;
  if not found then raise exception 'Only the current owner can send this handoff.' using errcode = '42501'; end if;
  if p_attachment_ids is null or p_service_ids is null or p_timeline_ids is null
    or cardinality(p_attachment_ids) + cardinality(p_service_ids) + cardinality(p_timeline_ids) > 100 then
    raise exception 'Select up to 100 eligible records.' using errcode = '22023';
  end if;

  -- Preserve the versions of selected rows through the final sender check and package write.
  perform id from public.attachments where asset_id = p_asset_id and id = any(p_attachment_ids) for share;
  perform id from public.service_records where asset_id = p_asset_id and id = any(p_service_ids) for share;
  perform id from public.timeline_records where asset_id = p_asset_id and id = any(p_timeline_ids) for share;
  review := public.review_owner_handoff_v1(p_asset_id);
  if review ? 'pending' then raise exception 'A handoff is already pending. Reopen Transfer to see it.' using errcode = '55000'; end if;
  if review->>'version' is distinct from p_review_version then
    raise exception 'Boat or record information changed. Return to the email step and review again.' using errcode = '40001';
  end if;
  if exists (
    select 1
    from (
      select unnest(p_attachment_ids) as id, 'attachment' as kind
      union all select unnest(p_service_ids), 'service'
      union all select unnest(p_timeline_ids), 'timeline'
    ) selected
    where not exists (
      select 1 from keepr_reviewed_handoff.owner_handoff_choices(p_asset_id) eligible
      where eligible.id = selected.id and eligible.kind = selected.kind
    )
  ) then raise exception 'One or more records cannot be transferred.' using errcode = '42501'; end if;

  select u.id into recipient from auth.users u
  where lower(u.email) = recipient_email and u.email_confirmed_at is not null and u.id <> auth.uid();
  if recipient is null then
    raise exception 'Enter a different Keepr account with a verified email.' using errcode = '22023';
  end if;
  request := keepr_reviewed_handoff.prepare(
    p_asset_id, recipient, null, p_attachment_ids, 'ownership_transfer', p_service_ids, p_timeline_ids
  );
  return jsonb_build_object('id', request, 'email', recipient_email);
end;
$$;

create function public.read_owner_handoff_v1(p_request_id uuid)
returns jsonb
language sql stable security definer set search_path = pg_catalog, public as $$
  select r.package from keepr_reviewed_handoff.reviews r
  join public.inbox_items i on i.id = r.request_id
  where i.id = p_request_id and i.status = 'pending' and i.payload->>'reviewed_owner_handoff' = '1'
    and r.recipient_id = auth.uid() and i.to_user_id = auth.uid();
$$;

create function public.respond_owner_handoff_v1(p_request_id uuid, p_response text)
returns void
language plpgsql security definer set search_path = pg_catalog, public as $$
declare
  request public.inbox_items%rowtype;
  review keepr_reviewed_handoff.reviews%rowtype;
  actor uuid := auth.uid();
begin
  select * into request from public.inbox_items
  where id = p_request_id and type = 'asset_transfer' and status = 'pending'
    and payload->>'reviewed_owner_handoff' = '1' for update;
  if actor is null or request.id is null then
    raise exception 'This handoff is no longer pending.' using errcode = '55000';
  end if;
  select * into review from keepr_reviewed_handoff.reviews where request_id = p_request_id;
  if review.request_id is null or review.mode <> 'ownership_transfer' or review.recipient_org_id is not null then
    raise exception 'A reviewed owner handoff is required.' using errcode = '42501';
  end if;
  if p_response = 'withdraw' and review.sender_id = actor then
    perform keepr_reviewed_handoff.withdraw(p_request_id);
  elsif review.recipient_id = actor and request.to_user_id = actor then
    if p_response = 'accept' then
      perform 1 from public.assets where id = review.asset_id for update;
      perform id from public.attachments where asset_id = review.asset_id and id = any(review.attachment_ids) for share;
      perform id from public.service_records where asset_id = review.asset_id and id = any(review.service_ids) for share;
      perform id from public.timeline_records where asset_id = review.asset_id and id = any(review.timeline_ids) for share;
      perform keepr_reviewed_handoff.accept_reviewed(p_request_id, actor);
    elsif p_response = 'decline' then
      insert into keepr_reviewed_handoff.audit(actor_id, asset_id, event, request_id,details)
        values (actor, review.asset_id, 'transfer_declined', p_request_id,jsonb_build_object('transaction',txid_current()));
      update public.inbox_items set status = 'declined', responded_at = now() where id = p_request_id;
    else
      raise exception 'Unsupported handoff response.' using errcode = '22023';
    end if;
  else
    raise exception 'This account cannot respond to the handoff.' using errcode = '42501';
  end if;
end;
$$;

revoke all on all functions in schema keepr_reviewed_handoff from public,anon,authenticated;
grant usage on schema keepr_reviewed_handoff to anon;
grant execute on function keepr_reviewed_handoff.attachment_allowed(uuid,uuid,uuid),
  keepr_reviewed_handoff.storage_allowed(text,text),
  keepr_reviewed_handoff.old_record(uuid,timestamptz) to anon,authenticated;
grant execute on function keepr_reviewed_handoff.received_approved_file(text,text),
  keepr_reviewed_handoff.received_approved_attachment(uuid) to authenticated;
revoke all on function public.review_owner_handoff_v1(uuid),
  public.send_owner_handoff_v1(uuid,text,text,uuid[],uuid[],uuid[]),
  public.read_owner_handoff_v1(uuid), public.respond_owner_handoff_v1(uuid,text) from public, anon;
grant execute on function public.review_owner_handoff_v1(uuid),
  public.send_owner_handoff_v1(uuid,text,text,uuid[],uuid[],uuid[]),
  public.read_owner_handoff_v1(uuid), public.respond_owner_handoff_v1(uuid,text) to authenticated;

notify pgrst, 'reload schema';
commit;
