-- Restore the existing Admin RPC without the missing legacy audit helper.
-- Classification and workspace product surface remain separate operations.
begin;

create or replace function public.update_keepr_admin_org_classification(
  p_organization_id uuid,
  p_organization_type text,
  p_metadata jsonb default '{}'::jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_actor uuid := auth.uid();
  v_type text := lower(trim(coalesce(p_organization_type, '')));
  v_legacy_type text;
  v_before public.orgs%rowtype;
  v_after public.orgs%rowtype;
begin
  if v_actor is null or public.is_keepr_internal_admin(v_actor) is distinct from true then
    raise exception 'not authorized for Keepr Admin' using errcode = '42501';
  end if;
  if p_organization_id is null then
    raise exception 'organization_id is required' using errcode = '22023';
  end if;
  if v_type not in ('oem', 'dealer', 'member_team', 'parent_company', 'org') then
    raise exception 'unsupported organization_type: %', p_organization_type using errcode = '22023';
  end if;
  if jsonb_typeof(coalesce(p_metadata, '{}'::jsonb)) is distinct from 'object' then
    raise exception 'classification metadata must be an object' using errcode = '22023';
  end if;

  select * into v_before from public.orgs where id = p_organization_id for update;
  if not found then
    raise exception 'organization not found' using errcode = 'P0002';
  end if;
  if v_before.org_type = 'personal' or v_before.organization_type = 'personal' then
    raise exception 'personal organizations cannot be reclassified here' using errcode = '22023';
  end if;

  v_legacy_type := case when v_type = 'oem' then 'manufacturer' else v_type end;
  if v_before.organization_type is not distinct from v_type
     and v_before.org_type is not distinct from v_legacy_type then
    return jsonb_build_object('ok', true, 'changed', false,
      'organization', to_jsonb(v_before), 'workspace_changed', false);
  end if;

  update public.orgs
    set organization_type = v_type, org_type = v_legacy_type, updated_at = now()
    where id = p_organization_id returning * into v_after;

  -- Existing audit table verified in production. No new ledger/helper/grants.
  insert into public.keepr_admin_audit_events
    (actor_user_id, action, organization_id, object_type, object_id, result, metadata)
  values
    (v_actor, 'organization.classification.updated', p_organization_id,
     'organization', p_organization_id::text, 'success',
     jsonb_build_object(
       'previous_organization_type', v_before.organization_type,
       'previous_org_type', v_before.org_type,
       'organization_type', v_after.organization_type,
       'org_type', v_after.org_type,
       'workspace_type', v_after.workspace_type,
       'workspace_changed', false,
       'request_metadata', coalesce(p_metadata, '{}'::jsonb)
     ));

  return jsonb_build_object('ok', true, 'changed', true,
    'organization', to_jsonb(v_after), 'workspace_changed', false);
end;
$$;

revoke all on function public.update_keepr_admin_org_classification(uuid,text,jsonb) from public, anon;
grant execute on function public.update_keepr_admin_org_classification(uuid,text,jsonb) to authenticated;
comment on function public.update_keepr_admin_org_classification(uuid,text,jsonb) is
  'Internal Admin classification repair. Preserves workspace, capabilities, membership, relationships and work; writes existing audit atomically.';
notify pgrst, 'reload schema';
commit;
