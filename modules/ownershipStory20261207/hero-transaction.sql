-- Additive command; existing set_asset_hero_placement and permission helpers stay intact.
begin;
create or replace function public.set_asset_showcase_hero(
 p_asset_id uuid,
 p_placement_id uuid,
 p_actor_context jsonb default '{}'::jsonb,
 p_showcase_consent boolean default false
) returns jsonb language plpgsql security definer
set search_path = public, pg_temp set row_security = off
as $function$
declare
 v_user uuid := auth.uid();
 v_asset public.assets%rowtype;
 v_placement public.attachment_placements%rowtype;
 v_result jsonb;
begin
 if v_user is null then raise exception 'Authentication required'; end if;
 select * into v_asset from public.assets
 where id=p_asset_id and deleted_at is null for update;
 if not found then raise exception 'Asset not found'; end if;
 if public.kac_user_can_manage_hero(v_user,p_asset_id) is not true then
  raise exception 'Not authorized to set this KAC hero';
 end if;
 -- Only change this asset's placement. Never publish shared model-template media.
 select ap.* into v_placement from public.attachment_placements ap
 join public.attachments att on att.id=ap.attachment_id and att.deleted_at is null
 where ap.id=p_placement_id and ap.target_type='asset' and ap.target_id=p_asset_id
 and (att.kind='photo' or coalesce(att.mime_type,'') ilike 'image/%'
   or coalesce(att.file_name,att.storage_path,'') ~* '\.(jpe?g|png|webp|gif|heic|heif)$')
 for update of ap;
 if not found then raise exception 'Choose an eligible image on this asset'; end if;
 if v_placement.is_showcase is not true and p_showcase_consent is not true then
  raise exception 'Confirm the Showcase audience before making this image the hero';
 end if;
 if v_asset.hero_placement_id=p_placement_id and v_placement.is_showcase is true then
  return jsonb_build_object('asset_id',p_asset_id,'hero_placement_id',p_placement_id,
    'attachment_id',v_placement.attachment_id,'is_showcase',true,'unchanged',true);
 end if;
 update public.attachment_placements set is_showcase=true
 where id=p_placement_id and is_showcase is distinct from true;
 -- Same transaction: any failure here rolls back the Showcase update above.
 v_result := public.set_asset_hero_placement(p_asset_id,p_placement_id,
   coalesce(p_actor_context,'{}'::jsonb)||jsonb_build_object('showcase_audience_confirmed',p_showcase_consent));
 return v_result||jsonb_build_object('is_showcase',true);
end;
$function$;
revoke all on function public.set_asset_showcase_hero(uuid,uuid,jsonb,boolean) from public,anon;
grant execute on function public.set_asset_showcase_hero(uuid,uuid,jsonb,boolean) to authenticated;
comment on function public.set_asset_showcase_hero(uuid,uuid,jsonb,boolean) is
 'Atomic Showcase + canonical hero selection. Reuses current hero authority; explicit audience consent for a new Showcase image.';
commit;
