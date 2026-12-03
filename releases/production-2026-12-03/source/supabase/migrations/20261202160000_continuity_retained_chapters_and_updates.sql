-- Requires 20261130190000_reviewed_owner_handoff.sql. Does not enable any boat.
begin;

alter table keepr_reviewed_handoff.library add column removed_at timestamptz;

create function public.list_retained_ownership_chapters_v1()
returns jsonb language sql stable security definer set search_path=pg_catalog,public as $$
 select coalesce(jsonb_agg(jsonb_build_object(
  'id',c.id,'asset_id',c.asset_id,'identity',c.snapshot->'identity',
  'closed_at',c.closed_at,'reason',l.reason,'historical_only',true,
  'current_chapter',l.chapter_id=c.id) order by c.closed_at desc),'[]')
 from keepr_reviewed_handoff.chapters c
 join keepr_reviewed_handoff.library l on l.asset_id=c.asset_id and l.user_id=c.user_id
 where auth.uid() is not null and c.user_id=auth.uid() and l.removed_at is null;
$$;

create function public.read_retained_ownership_chapter_v1(p_chapter_id uuid)
returns jsonb language sql stable security definer set search_path=pg_catalog,public as $$
 select jsonb_build_object('id',c.id,'asset_id',c.asset_id,'closed_at',c.closed_at,
  'historical_only',true,'snapshot',c.snapshot)
 from keepr_reviewed_handoff.chapters c
 join keepr_reviewed_handoff.library l on l.asset_id=c.asset_id and l.user_id=c.user_id
 where c.id=p_chapter_id and c.user_id=auth.uid() and l.removed_at is null;
$$;

-- Personal listing only: never delete the canonical asset or another owner's evidence.
create function public.set_retained_ownership_visibility_v1(p_asset_id uuid,p_visible boolean)
returns void language plpgsql security definer set search_path=pg_catalog,public as $$
begin
 if auth.uid() is null or p_visible is null then raise exception 'Authenticated former owner required' using errcode='42501'; end if;
 update keepr_reviewed_handoff.library
 set removed_at=case when p_visible then null else now() end,version=version+1
 where user_id=auth.uid() and asset_id=p_asset_id and chapter_id is not null;
 if not found then raise exception 'Your retained ownership chapter was not found' using errcode='42501'; end if;
 insert into keepr_reviewed_handoff.audit(actor_id,asset_id,event,details)
 values(auth.uid(),p_asset_id,case when p_visible then 'retained_listing_restored' else 'retained_listing_removed' end,
 jsonb_build_object('canonical_asset_changed',false));
end;$$;

-- Retained file access is bounded by the authenticated person's frozen chapter.
create function keepr_reviewed_handoff.retained_file_allowed(p_bucket text,p_name text)
returns boolean language sql stable security definer set search_path=pg_catalog,public as $$
 select auth.uid() is not null and exists(
  select 1 from keepr_reviewed_handoff.chapters c
  join keepr_reviewed_handoff.library l on l.asset_id=c.asset_id and l.user_id=c.user_id
  cross join lateral jsonb_array_elements(coalesce(c.snapshot->'attachments','[]')) a
  where c.user_id=auth.uid() and l.removed_at is null and a->>'bucket'=p_bucket
  and p_name in(a->>'storage_path',a->>'thumb_160_path',a->>'thumb_320_path',a->>'thumb_640_path')
 );
$$;
create policy reviewed_handoff_retained_file on storage.objects for select to authenticated
 using(keepr_reviewed_handoff.retained_file_allowed(bucket_id,name));

-- The existing restrictive policy must also recognize the retained entitlement,
-- including an approved document originally authored by an earlier owner.
create or replace function keepr_reviewed_handoff.storage_allowed(p_bucket text,p_name text)
returns boolean language sql stable security definer set search_path=pg_catalog,public as $$
 select keepr_reviewed_handoff.retained_file_allowed(p_bucket,p_name) or not exists(
  select 1 from public.attachments a
  join keepr_reviewed_handoff.record_custody c on c.attachment_id=a.id
  where a.bucket=p_bucket and p_name in(a.storage_path,a.thumb_160_path,a.thumb_320_path,a.thumb_640_path)
  and not keepr_reviewed_handoff.attachment_allowed(a.id,a.owner_user_id,a.org_id)
 );
$$;

-- A retained chapter must keep the agreed bytes, not merely frozen database
-- labels pointing at a file that an earlier author can overwrite or delete.
create function keepr_reviewed_handoff.frozen_file(p_bucket text,p_name text)
returns boolean language sql stable security definer set search_path=pg_catalog,public as $$
 select exists(select 1 from public.attachments a
   join keepr_reviewed_handoff.record_custody c on c.attachment_id=a.id
   where a.bucket=p_bucket and p_name in(a.storage_path,a.thumb_160_path,a.thumb_320_path,a.thumb_640_path));
$$;
create policy reviewed_handoff_frozen_file_insert on storage.objects as restrictive
 for insert to anon,authenticated with check(not keepr_reviewed_handoff.frozen_file(bucket_id,name));
create policy reviewed_handoff_frozen_file_update on storage.objects as restrictive
 for update to anon,authenticated using(not keepr_reviewed_handoff.frozen_file(bucket_id,name))
 with check(not keepr_reviewed_handoff.frozen_file(bucket_id,name));
create policy reviewed_handoff_frozen_file_delete on storage.objects as restrictive
 for delete to anon,authenticated using(not keepr_reviewed_handoff.frozen_file(bucket_id,name));
revoke all on function keepr_reviewed_handoff.frozen_file(text,text) from public,anon;
grant execute on function keepr_reviewed_handoff.frozen_file(text,text) to anon,authenticated;

create function public.read_received_ownership_history_v1(p_asset_id uuid)
returns jsonb language sql stable security definer set search_path=pg_catalog,public as $$
 select r.package from keepr_reviewed_handoff.reviews r
 join public.inbox_items i on i.id=r.request_id and i.status='accepted'
 join public.assets a on a.id=r.asset_id and a.owner_id=auth.uid() and a.deleted_at is null
 where r.asset_id=p_asset_id and r.recipient_id=auth.uid()
 order by i.responded_at desc limit 1;
$$;

create table keepr_reviewed_handoff.updates(
 id uuid primary key default gen_random_uuid(),request_id uuid not null references public.inbox_items(id),
 asset_id uuid not null,recipient_user_id uuid,recipient_org_id uuid,
 event text not null check(event in('handoff_pending','handoff_accepted','handoff_declined','handoff_cancelled')),
 identity jsonb not null,new_owner_id uuid,created_at timestamptz not null default now(),
 check((recipient_user_id is null)<>(recipient_org_id is null))
);
create unique index reviewed_updates_user_once on keepr_reviewed_handoff.updates(request_id,event,recipient_user_id) where recipient_user_id is not null;
create unique index reviewed_updates_org_once on keepr_reviewed_handoff.updates(request_id,event,recipient_org_id) where recipient_org_id is not null;
alter table keepr_reviewed_handoff.updates enable row level security;
-- No direct grants: public reader rechecks active partner authority and relationship.

create table keepr_reviewed_handoff.email_outbox(
 id uuid primary key default gen_random_uuid(),update_id uuid not null unique references keepr_reviewed_handoff.updates(id),
 recipient_user_id uuid not null,attempts integer not null default 0,
 lease_until timestamptz,sent_at timestamptz,last_error text,created_at timestamptz not null default now()
);
alter table keepr_reviewed_handoff.email_outbox enable row level security;

create function keepr_reviewed_handoff.queue_email()
returns trigger language plpgsql security definer set search_path=pg_catalog,public as $$
begin
 -- Individual participants receive email. Company updates remain in their
 -- authorized workspace; do not guess a company contact or email an entire org.
 if new.recipient_user_id is not null then
  insert into keepr_reviewed_handoff.email_outbox(update_id,recipient_user_id)
  values(new.id,new.recipient_user_id) on conflict do nothing;
 end if;
 return new;
end;$$;
create trigger reviewed_handoff_queue_email after insert on keepr_reviewed_handoff.updates
 for each row execute function keepr_reviewed_handoff.queue_email();

create function public.claim_handoff_notice_emails_v1(p_limit integer default 10)
returns table(id uuid,email text,event text,asset_name text,is_sender boolean)
language sql security definer set search_path=pg_catalog,public as $$
 with ready as (
  select o.id from keepr_reviewed_handoff.email_outbox o
  where o.sent_at is null and o.attempts<8 and (o.lease_until is null or o.lease_until<now())
  order by o.created_at for update skip locked limit greatest(1,least(coalesce(p_limit,10),25))
 ), claimed as (
  update keepr_reviewed_handoff.email_outbox o set attempts=o.attempts+1,lease_until=now()+interval '5 minutes'
  from ready where o.id=ready.id returning o.*
 )
 select o.id,u.email::text,n.event,coalesce(n.identity->>'name','Your asset'),r.sender_id=o.recipient_user_id
 from claimed o join keepr_reviewed_handoff.updates n on n.id=o.update_id
 join keepr_reviewed_handoff.reviews r on r.request_id=n.request_id
 join auth.users u on u.id=o.recipient_user_id and u.email_confirmed_at is not null;
$$;
create function public.finish_handoff_notice_email_v1(p_id uuid,p_delivered boolean,p_error text default null)
returns void language sql security definer set search_path=pg_catalog,public as $$
 update keepr_reviewed_handoff.email_outbox set
 sent_at=case when p_delivered then now() else sent_at end,
 last_error=case when p_delivered then null else left(coalesce(p_error,'Delivery failed'),200) end,
 lease_until=case when p_delivered then null else now()+interval '5 minutes' end
 where id=p_id and sent_at is null;
$$;
revoke all on function public.claim_handoff_notice_emails_v1(integer),public.finish_handoff_notice_email_v1(uuid,boolean,text) from public,anon,authenticated;
grant execute on function public.claim_handoff_notice_emails_v1(integer),public.finish_handoff_notice_email_v1(uuid,boolean,text) to service_role;
revoke all on function keepr_reviewed_handoff.queue_email() from public,anon,authenticated;

create function keepr_reviewed_handoff.publish_update()
returns trigger language plpgsql security definer set search_path=pg_catalog,public as $$
declare r keepr_reviewed_handoff.reviews%rowtype;e text;
begin
 if new.type<>'asset_transfer' or new.payload->>'reviewed_owner_handoff' is distinct from '1' then return new;end if;
 if tg_op='UPDATE' and new.status is not distinct from old.status then return new;end if;
 select * into r from keepr_reviewed_handoff.reviews where request_id=new.id;
 if r.request_id is null then return new;end if;
 e:=case new.status when 'pending' then 'handoff_pending' when 'accepted' then 'handoff_accepted'
 when 'declined' then 'handoff_declined' when 'cancelled' then 'handoff_cancelled' end;
 if e is null then return new;end if;
 insert into keepr_reviewed_handoff.updates(request_id,asset_id,recipient_user_id,event,identity,new_owner_id)
 select new.id,r.asset_id,uid,e,r.package->'identity',case when new.status='accepted' then r.recipient_id end
 from unnest(array[r.sender_id,r.recipient_id]) uid on conflict do nothing;
 if new.status='accepted' then
  -- The canonical owner changes in accept_reviewed. Preserve partner roles/scopes;
  -- publish only asset identity and the new owner ID, never email, notes or documents.
  insert into keepr_reviewed_handoff.updates(request_id,asset_id,recipient_org_id,event,identity,new_owner_id)
  select distinct new.id,r.asset_id,ar.organization_id,e,r.package->'identity',r.recipient_id
  from public.asset_relationships ar where ar.asset_id=r.asset_id and ar.status='active'
  and ar.organization_id is not null and ar.relationship_type in('oem','manufacturer','assigned_dealer','selling_dealer','delivery_dealer')
  on conflict do nothing;
 end if;
 return new;
end;$$;
-- prepare() inserts the review after its Inbox row, so pending publication happens
-- after the review is written, using a deferred constraint trigger at commit.
create constraint trigger reviewed_handoff_updates after insert or update on public.inbox_items
 deferrable initially deferred for each row execute function keepr_reviewed_handoff.publish_update();

create function public.list_ownership_updates_v1()
returns jsonb language sql stable security definer set search_path=pg_catalog,public as $$
 select coalesce(jsonb_agg(to_jsonb(x) order by x.created_at desc),'[]') from (
  select u.id,u.request_id,u.asset_id,u.event,u.identity,u.new_owner_id,u.created_at,
   u.recipient_org_id as organization_id,
   case when u.new_owner_id is not null then coalesce(nullif(to_jsonb(p)->>'display_name',''),nullif(to_jsonb(p)->>'full_name',''),'Keepr owner') end as new_owner_name
  from keepr_reviewed_handoff.updates u left join public.profiles p on p.id=u.new_owner_id
  where auth.uid() is not null and (u.recipient_user_id=auth.uid() or (
   u.recipient_org_id is not null and public.activator_user_can_act_for_org(auth.uid(),u.recipient_org_id)
   and exists(select 1 from public.asset_relationships ar where ar.asset_id=u.asset_id
     and ar.organization_id=u.recipient_org_id and ar.status='active'
     and ar.relationship_type in('oem','manufacturer','assigned_dealer','selling_dealer','delivery_dealer'))))
  order by u.created_at desc limit 100
 ) x;
$$;

revoke all on function public.list_retained_ownership_chapters_v1(),public.read_retained_ownership_chapter_v1(uuid),
 public.set_retained_ownership_visibility_v1(uuid,boolean),public.list_ownership_updates_v1(),public.read_received_ownership_history_v1(uuid) from public,anon;
grant execute on function public.list_retained_ownership_chapters_v1(),public.read_retained_ownership_chapter_v1(uuid),
 public.set_retained_ownership_visibility_v1(uuid,boolean),public.list_ownership_updates_v1(),public.read_received_ownership_history_v1(uuid) to authenticated;
revoke all on function keepr_reviewed_handoff.retained_file_allowed(text,text),keepr_reviewed_handoff.publish_update() from public,anon,authenticated;
grant execute on function keepr_reviewed_handoff.retained_file_allowed(text,text) to authenticated;
notify pgrst,'reload schema';
-- Service-role public resolvers bypass RLS, so they must explicitly consult this
-- immutable boundary and apply it before reading historical service notes.
create function public.public_asset_ownership_boundary_v1(p_asset_id uuid)
returns timestamptz language sql stable security definer set search_path=pg_catalog,public as $$
 select max(closed_at) from keepr_reviewed_handoff.chapters where asset_id=p_asset_id;
$$;
revoke all on function public.public_asset_ownership_boundary_v1(uuid) from public,anon,authenticated;
grant execute on function public.public_asset_ownership_boundary_v1(uuid) to service_role;

commit;
