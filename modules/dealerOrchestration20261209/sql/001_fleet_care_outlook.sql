-- Additive read only rollup. No customer data, status or schedule mutation.
begin;
create or replace function public.fleet_care_outlook(
 p_org uuid,p_day date default (now() at time zone 'America/Detroit')::date,
 p_filter text default 'attention',p_after uuid default null,p_limit integer default 24
) returns jsonb language plpgsql stable security definer set search_path=public,pg_temp as $$
declare result jsonb; page_size integer:=greatest(1,least(coalesce(p_limit,24),50));
begin
 if auth.uid() is null or public.activator_user_can_act_for_org(auth.uid(),p_org) is not true then
  raise exception 'Organization care outlook not authorized' using errcode='42501';
 end if;
 if p_filter not in ('attention','active','planning','upcoming','review','all') or p_day is null then raise exception 'Invalid care outlook filter';end if;
 with scope as materialized(select asset_id from public.fleet_ops_assets(p_org)),
 plans as materialized(
  select p.id,p.name,p.asset_id,p.metadata,a.name asset_name
  from public.playbooks p join scope sc on sc.asset_id=p.asset_id
  join public.assets a on a.id=p.asset_id and a.deleted_at is null
  where p.organization_id=p_org and p.status='active'
   and p.metadata->>'owner_plan_deleted_at' is null
   and coalesce(p.metadata->>'is_template','false')<>'true'
   and p.metadata->>'playbook_kind' is distinct from 'template'
   and public.keeprspace_user_can_read_playbook(auth.uid(),p.id)
 ), steps as materialized(
  select p.id plan_id,s.id,s.position,s.title,s.due_date,
   case when s.status in ('complete','completed','skipped') then s.status
    when r.status='completed' then 'complete' else coalesce(r.status,s.status) end state
  from plans p join public.playbook_steps s on s.playbook_id=p.id
  left join public.reminders r on r.id=s.action_id and r.asset_id=p.asset_id
   and r.extra_metadata->>'playbook_id'=p.id::text and r.extra_metadata->>'playbook_step_id'=s.id::text
   and r.extra_metadata->>'visibility_org_id'=p_org::text
   and r.extra_metadata->>'visibility_scope' is distinct from 'private'
 ), positions as(select plan_id,max(position) filter(where state in ('complete','completed')) last_complete from steps group by plan_id),
 care as materialized(
  select p.id plan_id,p.name plan_name,p.asset_id,p.asset_name,
   p.metadata#>>'{orchestration,state}' reported_state,
   coalesce((case when p.metadata#>>'{orchestration,planning_lead_months}'~'^[0-9]{1,2}$' then least(12,(p.metadata#>>'{orchestration,planning_lead_months}')::int) end),2) lead_months,
   min(s.due_date) filter(where s.state not in ('complete','completed','skipped','cancelled','canceled','archived','deleted') and s.due_date>p_day) planned_date,
   bool_or(s.state='in_progress' or(s.state not in ('complete','completed','skipped','cancelled','canceled','archived','deleted') and s.due_date<=p_day and (s.position>=coalesce(pos.last_complete,0) or s.title!~*'call|contact|schedule|pickup|takes? boat|transport|deposit|delivery|handoff|stewardship'))) active_work,
   count(*) filter(where s.state not in ('complete','completed','skipped','cancelled','canceled','archived','deleted') and s.due_date<p_day and s.position<coalesce(pos.last_complete,0) and s.title~*'call|contact|schedule|pickup|takes? boat|transport|deposit|delivery|handoff|stewardship') historical_gaps
  from plans p left join steps s on s.plan_id=p.id left join positions pos on pos.plan_id=p.id
  group by p.id,p.name,p.asset_id,p.asset_name,p.metadata
 ), dated as(select care.*,(planned_date-make_interval(months=>lead_months))::date planning_date from care),
 classified as materialized(select dated.*,
  case when reported_state='active_work' or active_work then 'active'
   when planning_date<=p_day then 'planning' when planned_date is not null then 'upcoming' else 'review' end bucket
  from dated),
 boat_buckets as(select asset_id,min(case bucket when 'active' then 1 when 'planning' then 2 when 'review' then 3 else 4 end) rank from classified group by asset_id),
 filtered as materialized(select * from classified where p_filter='all' or bucket=p_filter or(p_filter='attention' and bucket in ('active','planning','review'))),
 page as(select * from filtered where p_after is null or plan_id>p_after order by plan_id limit page_size)
 select jsonb_build_object('as_of',p_day,'organization_id',p_org,'scope','entire_authorized_fleet',
  'connected_boats',(select count(distinct asset_id) from scope),
  'boats_with_plans',(select count(*) from boat_buckets),
  'boats_without_active_plan',(select count(distinct sc.asset_id) from scope sc where not exists(select 1 from boat_buckets b where b.asset_id=sc.asset_id)),
  'counts',jsonb_build_object('active',(select count(*) from boat_buckets where rank=1),'planning',(select count(*) from boat_buckets where rank=2),'review',(select count(*) from boat_buckets where rank=3),'upcoming',(select count(*) from boat_buckets where rank=4)),
  'items',coalesce((select jsonb_agg(to_jsonb(page) order by plan_id) from page),'[]'::jsonb),
  'matching_plans',(select count(*) from filtered),
  'has_more',(select count(*) from filtered where p_after is null or plan_id>p_after)>page_size,
  'next_cursor',(select max(plan_id::text)::uuid from page)) into result;
 return result;
end;$$;
revoke all on function public.fleet_care_outlook(uuid,date,text,uuid,integer) from public,anon;
grant execute on function public.fleet_care_outlook(uuid,date,text,uuid,integer) to authenticated;
comment on function public.fleet_care_outlook(uuid,date,text,uuid,integer) is
 'Date-aware organization-owned Plan rollup; current membership, fleet and Plan read authority required. Upcoming care is not proof of safe storage.';
notify pgrst,'reload schema';
commit;
