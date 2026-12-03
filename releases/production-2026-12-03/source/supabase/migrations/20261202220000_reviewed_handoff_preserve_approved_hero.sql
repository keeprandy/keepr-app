-- Preserve reviewed, asset-scoped image selection during ownership acceptance.
-- No existing asset rows are rewritten; historical raw URLs remain private.
begin;

create or replace function keepr_reviewed_handoff.accept_reviewed(p_inbox_item_id uuid,p_user_id uuid) returns void language plpgsql security definer set search_path=pg_catalog,public as $$
declare actor uuid:=auth.uid();i public.inbox_items%rowtype;r keepr_reviewed_handoff.reviews%rowtype;a public.assets%rowtype;chapter uuid;snapshot jsonb;approved_hero uuid;begin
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
 -- Keep the explicit hero selection only when it is an approved stored image
 -- on this exact asset. Raw former-owner URLs remain cleared.
 select p.id into approved_hero
 from public.attachment_placements p join public.attachments photo on photo.id=p.attachment_id
 where p.id=a.hero_placement_id and p.target_type='asset' and p.target_id=a.id
   and photo.asset_id=a.id and photo.id=any(r.attachment_ids)
   and photo.privacy='moves_with_asset' and photo.deleted_at is null
   and nullif(photo.bucket,'') is not null and nullif(photo.storage_path,'') is not null
   and photo.mime_type like 'image/%';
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
 update public.assets set owner_id=case when r.recipient_org_id is null then actor end,status='active',notes=null,location=null,purchase_price=null,estimated_value=null,purchase_date=null,plate_number=null,registration_number=null,commercial_entity=null,hero_image_url=null,hero_thumb_url=null,hero_placement_id=approved_hero,
 extra_metadata=keepr_reviewed_handoff.transferable_metadata(a.extra_metadata,a.asset_mode::text)
  || '{"publicConfig":{"story":{"enabled":false}}}'::jsonb
 where id=a.id;
 insert into keepr_reviewed_handoff.audit(actor_id,asset_id,event,request_id,details)
 values(actor,a.id,'transfer_accepted',i.id,jsonb_build_object('transaction',txid_current()));
 update public.inbox_items set status='accepted',responded_at=now() where id=i.id;
end;$$;

commit;
