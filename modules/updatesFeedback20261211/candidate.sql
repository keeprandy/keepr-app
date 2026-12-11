-- Additive candidate only. Apply in a transaction after release review.
begin;

create table public.keepr_product_feedback (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  request_id uuid not null,
  kind text not null check (kind in ('feature','bug','general')),
  title text not null check (char_length(title) between 1 and 160),
  message text not null check (char_length(message) between 1 and 6000),
  status text not null default 'new' check (status in ('new','reviewing','planned','resolved')),
  created_at timestamptz not null default clock_timestamp(),
  updated_at timestamptz not null default clock_timestamp(),
  unique(user_id, request_id)
);
create table public.keepr_product_updates (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 160),
  body text not null check (char_length(body) between 1 and 12000),
  author_id uuid references auth.users(id) on delete set null,
  version integer not null default 1,
  created_at timestamptz not null default clock_timestamp(),
  published_at timestamptz
);
create table public.keepr_product_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email_enabled boolean not null default false,
  last_read_at timestamptz,
  last_email_attempt_at timestamptz,
  unsubscribe_token text not null unique default replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '')
);
create table public.keepr_product_email_outbox (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('feedback','update')),
  source_id uuid not null,
  user_id uuid references auth.users(id) on delete cascade,
  state text not null default 'queued' check (state in ('queued','sending','sent','failed','uncertain','skipped')),
  lease_id uuid,
  attempts integer not null default 0,
  last_error text,
  provider_id text,
  created_at timestamptz not null default clock_timestamp(),
  attempted_at timestamptz,
  unique nulls not distinct(kind, source_id, user_id)
);
create index on public.keepr_product_feedback(created_at desc);
create index on public.keepr_product_updates(published_at desc) where published_at is not null;
create index on public.keepr_product_email_outbox(created_at) where state = 'queued';

alter table public.keepr_product_feedback enable row level security;
alter table public.keepr_product_updates enable row level security;
alter table public.keepr_product_preferences enable row level security;
alter table public.keepr_product_email_outbox enable row level security;
revoke all on public.keepr_product_feedback, public.keepr_product_updates,
  public.keepr_product_preferences, public.keepr_product_email_outbox from public, anon, authenticated, service_role;

create function public.keepr_product_require_user() returns uuid
language plpgsql stable security definer set search_path = pg_catalog, public as $$
declare actor uuid := auth.uid();
begin
  if actor is null or not exists(select from auth.users where id=actor and deleted_at is null and is_anonymous is not true and (banned_until is null or banned_until < now())) then
    raise exception 'Sign in to Keepr to continue.' using errcode='42501';
  end if;
  return actor;
end $$;
create function public.keepr_product_require_admin() returns uuid
language plpgsql stable security definer set search_path = pg_catalog, public as $$
declare actor uuid := public.keepr_product_require_user();
begin
  if not exists(select from public.keepr_internal_admins where user_id=actor and status='active' and revoked_at is null) then
    raise exception 'Keepr Admin required.' using errcode='42501';
  end if;
  return actor;
end $$;

create function public.keepr_product_submit_feedback(p_request_id uuid, p_kind text, p_title text, p_message text) returns uuid
language plpgsql security definer set search_path = pg_catalog, public as $$
declare actor uuid := public.keepr_product_require_user(); saved public.keepr_product_feedback;
begin
  if p_request_id is null or p_kind is null or p_kind not in ('feature','bug','general') or char_length(btrim(coalesce(p_title,''))) not between 1 and 160 or char_length(btrim(coalesce(p_message,''))) not between 1 and 6000 then
    raise exception 'Choose a type and enter a title and message.' using errcode='22023';
  end if;
  perform pg_advisory_xact_lock(hashtextextended('product-feedback:'||actor::text, 0));
  select * into saved from public.keepr_product_feedback where user_id=actor and request_id=p_request_id;
  if found then
    if saved.kind <> p_kind or saved.title <> btrim(p_title) or saved.message <> btrim(p_message) then
      raise exception 'This submission was already saved. Start a new message.' using errcode='23505';
    end if;
    return saved.id;
  end if;
  if (select count(*) from public.keepr_product_feedback where user_id=actor and created_at > now()-interval '1 hour') >= 10 then
    raise exception 'You have sent several messages. Please try again later.' using errcode='54000';
  end if;
  insert into public.keepr_product_feedback(user_id,request_id,kind,title,message)
    values(actor,p_request_id,p_kind,btrim(p_title),btrim(p_message)) returning * into saved;
  insert into public.keepr_product_email_outbox(kind,source_id) values('feedback',saved.id);
  return saved.id;
end $$;

create function public.keepr_product_feed(p_before timestamptz default null) returns jsonb
language plpgsql stable security definer set search_path = pg_catalog, public as $$
declare actor uuid := public.keepr_product_require_user();
begin
  return jsonb_build_object(
    'posts',coalesce((select jsonb_agg(to_jsonb(x) order by x.published_at desc) from
      (select id,title,body,published_at from public.keepr_product_updates where published_at is not null and (p_before is null or published_at < p_before) order by published_at desc limit 30) x),'[]'::jsonb),
    'email_enabled',coalesce((select email_enabled from public.keepr_product_preferences where user_id=actor),false),
    'unread_count',(select count(*) from public.keepr_product_updates where published_at > coalesce((select last_read_at from public.keepr_product_preferences where user_id=actor),'-infinity'::timestamptz)),
    'latest_published_at',(select max(published_at) from public.keepr_product_updates));
end $$;
create function public.keepr_product_unread() returns integer
language plpgsql stable security definer set search_path = pg_catalog, public as $$
declare actor uuid := public.keepr_product_require_user();
begin
  return (select count(*)::integer from public.keepr_product_updates where published_at > coalesce((select last_read_at from public.keepr_product_preferences where user_id=actor),'-infinity'::timestamptz));
end $$;
create function public.keepr_product_post(p_id uuid) returns jsonb
language plpgsql stable security definer set search_path = pg_catalog, public as $$
begin
  perform public.keepr_product_require_user();
  return (select jsonb_build_object('id',id,'title',title,'body',body,'published_at',published_at) from public.keepr_product_updates where id=p_id and published_at is not null);
end $$;
create function public.keepr_product_mark_read(p_post_id uuid) returns void
language plpgsql security definer set search_path = pg_catalog, public as $$
declare actor uuid := public.keepr_product_require_user(); stamp timestamptz;
begin
  select published_at into stamp from public.keepr_product_updates where id=p_post_id;
  if stamp is null then raise exception 'Published update not found.'; end if;
  insert into public.keepr_product_preferences(user_id,last_read_at) values(actor,stamp)
    on conflict(user_id) do update set last_read_at=greatest(keepr_product_preferences.last_read_at,excluded.last_read_at);
end $$;
create function public.keepr_product_set_email(p_enabled boolean) returns void
language plpgsql security definer set search_path = pg_catalog, public as $$
declare actor uuid := public.keepr_product_require_user();
begin
  if p_enabled is null then raise exception 'Choose an email preference.'; end if;
  insert into public.keepr_product_preferences(user_id,email_enabled) values(actor,p_enabled)
    on conflict(user_id) do update set email_enabled=excluded.email_enabled;
  if not p_enabled then update public.keepr_product_email_outbox set state='skipped' where user_id=actor and kind='update' and state='queued'; end if;
end $$;

create function public.keepr_product_admin_feedback(p_before timestamptz default null) returns jsonb
language plpgsql stable security definer set search_path = pg_catalog, public as $$
begin
  perform public.keepr_product_require_admin();
  return coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from (
    select f.*,u.email as submitter_email,
      (select state from public.keepr_product_email_outbox where kind='feedback' and source_id=f.id) as email_state
    from public.keepr_product_feedback f join auth.users u on u.id=f.user_id
    where p_before is null or f.created_at < p_before order by f.created_at desc limit 50
  ) x),'[]'::jsonb);
end $$;
create function public.keepr_product_admin_status(p_id uuid,p_status text,p_previous_status text) returns void
language plpgsql security definer set search_path = pg_catalog, public as $$
begin
  perform public.keepr_product_require_admin();
  if p_status is null or p_status not in ('new','reviewing','planned','resolved') then raise exception 'Invalid status.'; end if;
  update public.keepr_product_feedback set status=p_status,updated_at=clock_timestamp() where id=p_id and status=p_previous_status;
  if not found then raise exception 'This feedback changed. Refresh and try again.' using errcode='40001'; end if;
end $$;
create function public.keepr_product_admin_posts() returns jsonb
language plpgsql stable security definer set search_path = pg_catalog, public as $$
begin
  perform public.keepr_product_require_admin();
  return coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from
    (select * from public.keepr_product_updates order by created_at desc limit 100) x),'[]'::jsonb);
end $$;
create function public.keepr_product_admin_retry_alert(p_id uuid) returns void
language plpgsql security definer set search_path = pg_catalog, public as $$
begin
  perform public.keepr_product_require_admin();
  update public.keepr_product_email_outbox set state='queued',last_error=null where kind='feedback' and source_id=p_id and state='failed';
  if not found then raise exception 'Only an alert rejected by the email service can be retried. Refresh this inbox.' using errcode='40001'; end if;
end $$;
create function public.keepr_product_admin_save(p_title text,p_body text,p_id uuid default null,p_version integer default null) returns jsonb
language plpgsql security definer set search_path = pg_catalog, public as $$
declare actor uuid := public.keepr_product_require_admin(); saved public.keepr_product_updates;
begin
  if char_length(btrim(coalesce(p_title,''))) not between 1 and 160 or char_length(btrim(coalesce(p_body,''))) not between 1 and 12000 then raise exception 'Enter a title and update text.'; end if;
  if p_id is null then
    insert into public.keepr_product_updates(title,body,author_id) values(btrim(p_title),btrim(p_body),actor) returning * into saved;
  else
    update public.keepr_product_updates set title=btrim(p_title),body=btrim(p_body),version=version+1
      where id=p_id and version=p_version and published_at is null returning * into saved;
    if not found then raise exception 'Draft changed or was published. Refresh before editing.' using errcode='40001'; end if;
  end if;
  return to_jsonb(saved);
end $$;
create function public.keepr_product_admin_publish(p_id uuid,p_version integer) returns jsonb
language plpgsql security definer set search_path = pg_catalog, public as $$
declare saved public.keepr_product_updates;
begin
  perform public.keepr_product_require_admin();
  select * into saved from public.keepr_product_updates where id=p_id for update;
  if not found then raise exception 'Update not found.'; end if;
  if saved.published_at is not null then return to_jsonb(saved); end if;
  if saved.version <> p_version or p_version is null then raise exception 'Draft changed. Preview it again.' using errcode='40001'; end if;
  update public.keepr_product_updates set published_at=clock_timestamp(),version=version+1 where id=p_id returning * into saved;
  return to_jsonb(saved);
end $$;

create function public.keepr_product_admin_notify(p_id uuid,p_queue boolean default false) returns jsonb
language plpgsql security definer set search_path = pg_catalog, public as $$
declare post public.keepr_product_updates; eligible integer; queued integer := 0;
begin
  perform public.keepr_product_require_admin();
  select * into post from public.keepr_product_updates where id=p_id and published_at is not null;
  if not found then raise exception 'Publish the update before notifying users.'; end if;
  select count(*) into eligible from public.keepr_product_preferences p join auth.users u on u.id=p.user_id
    where p.email_enabled and u.email_confirmed_at is not null and u.email is not null and u.deleted_at is null and u.is_anonymous is not true and (u.banned_until is null or u.banned_until < now())
    and (p.last_email_attempt_at is null or p.last_email_attempt_at <= now()-interval '7 days')
    and not exists(select from public.keepr_product_email_outbox o where o.kind='update' and o.source_id=p_id and o.user_id=p.user_id);
  if p_queue then
    insert into public.keepr_product_email_outbox(kind,source_id,user_id)
    select 'update',p_id,p.user_id from public.keepr_product_preferences p join auth.users u on u.id=p.user_id
      where p.email_enabled and u.email_confirmed_at is not null and u.email is not null and u.deleted_at is null and u.is_anonymous is not true and (u.banned_until is null or u.banned_until < now())
      and (p.last_email_attempt_at is null or p.last_email_attempt_at <= now()-interval '7 days')
      on conflict(kind,source_id,user_id) do nothing;
    get diagnostics queued = row_count;
  end if;
  return jsonb_build_object('eligible',eligible,'queued',queued,'title',post.title,'body',post.body);
end $$;

-- Only a server-side worker can obtain addresses and unsubscribe tokens.
create function public.keepr_product_claim_email(p_limit integer default 10,p_updates_enabled boolean default false) returns jsonb
language plpgsql security definer set search_path = pg_catalog, public as $$
declare item public.keepr_product_email_outbox; pref public.keepr_product_preferences; recipient auth.users;
  title_text text; body_text text; answer jsonb := '[]'::jsonb;
begin
  -- A worker crash after handing a message to Postmark is ambiguous. Never auto-resend it.
  update public.keepr_product_email_outbox set state='uncertain',last_error='Delivery interrupted; inspect provider logs before retrying.' where state='sending' and attempted_at < now()-interval '10 minutes';
  for item in select * from public.keepr_product_email_outbox where state='queued' and (kind='feedback' or p_updates_enabled) order by created_at limit least(greatest(p_limit,1),20) for update skip locked loop
    if item.kind='update' then
      select * into pref from public.keepr_product_preferences where user_id=item.user_id for update;
      select * into recipient from auth.users where id=item.user_id;
      if pref.user_id is null or not pref.email_enabled or recipient.email_confirmed_at is null or recipient.email is null or recipient.deleted_at is not null or recipient.is_anonymous is true or recipient.banned_until > now()
        or pref.last_email_attempt_at > now()-interval '7 days' then
        update public.keepr_product_email_outbox set state='skipped' where id=item.id; continue;
      end if;
      select title,body into title_text,body_text from public.keepr_product_updates where id=item.source_id and published_at is not null;
      if not found then update public.keepr_product_email_outbox set state='skipped' where id=item.id; continue; end if;
      update public.keepr_product_preferences set last_email_attempt_at=clock_timestamp() where user_id=item.user_id;
    else
      select title,kind into title_text,body_text from public.keepr_product_feedback where id=item.source_id;
      if not found then update public.keepr_product_email_outbox set state='skipped' where id=item.id; continue; end if;
    end if;
    update public.keepr_product_email_outbox set state='sending',lease_id=gen_random_uuid(),attempts=attempts+1,attempted_at=clock_timestamp() where id=item.id returning * into item;
    answer := answer || jsonb_build_array(jsonb_build_object('id',item.id,'lease_id',item.lease_id,'kind',item.kind,'source_id',item.source_id,
      'email',case when item.kind='update' then recipient.email end,'unsubscribe_token',case when item.kind='update' then pref.unsubscribe_token end,'title',title_text,'body',body_text));
  end loop;
  return answer;
end $$;
create function public.keepr_product_finish_email(p_id uuid,p_lease_id uuid,p_state text,p_provider_id text default null) returns void
language plpgsql security definer set search_path = pg_catalog, public as $$
begin
  if p_state is null or p_state not in ('sent','failed','uncertain') then raise exception 'Invalid delivery state.'; end if;
  update public.keepr_product_email_outbox set state=p_state,provider_id=left(p_provider_id,120),last_error=case when p_state='sent' then null else 'Inspect provider delivery before retrying.' end
    where id=p_id and lease_id=p_lease_id and state='sending';
  if not found then raise exception 'Delivery lease no longer active.' using errcode='40001'; end if;
end $$;
create function public.keepr_product_unsubscribe(p_token text) returns void
language plpgsql security definer set search_path = pg_catalog, public as $$
declare actor uuid;
begin
  if p_token is null or p_token !~ '^[0-9a-f]{64}$' then raise exception 'Invalid unsubscribe link.' using errcode='22023'; end if;
  update public.keepr_product_preferences set email_enabled=false where unsubscribe_token=p_token returning user_id into actor;
  if actor is not null then update public.keepr_product_email_outbox set state='skipped' where user_id=actor and kind='update' and state='queued'; end if;
end $$;

-- Explicit allowlist; security-definer helpers are never exposed as RPCs.
do $$ declare f record; begin
  for f in select p.oid::regprocedure signature,p.proname from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' and starts_with(p.proname,'keepr_product_') loop
    execute format('revoke all on function %s from public, anon, authenticated, service_role',f.signature);
    if f.proname in ('keepr_product_claim_email','keepr_product_finish_email','keepr_product_unsubscribe') then
      execute format('grant execute on function %s to service_role',f.signature);
    elsif f.proname not in ('keepr_product_require_user','keepr_product_require_admin') then
      execute format('grant execute on function %s to authenticated',f.signature);
    end if;
  end loop;
end $$;
commit;
