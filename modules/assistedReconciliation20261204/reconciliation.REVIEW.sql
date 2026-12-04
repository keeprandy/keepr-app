-- Private candidate only. NOT installed in production by this change.
-- No mailbox credentials, raw mail, provider sharing or Action mutations.
begin;
create table public.owner_receipt_reconciliations_v1 (
 id uuid primary key default gen_random_uuid(), owner_id uuid not null,
 event_id uuid not null, action_id uuid not null, asset_id uuid not null,
 system_id uuid not null, provider_id uuid not null, attachment_id uuid not null,
 snapshot text not null, before_fields jsonb not null,
 status text not null default 'pending' check(status in ('pending','applied','undone')),
 created_at timestamptz not null default now(), expires_at timestamptz not null default now()+interval '20 minutes',
 applied_at timestamptz, undone_at timestamptz,
 unique(owner_id,event_id,action_id,system_id,attachment_id)
);
create table public.owner_action_receipt_evidence_v1 (
 reconciliation_id uuid primary key references public.owner_receipt_reconciliations_v1(id),
 owner_id uuid not null, event_id uuid not null, action_id uuid not null,
 asset_id uuid not null, system_id uuid not null, attachment_id uuid not null,
 storage_bucket text not null, storage_path text not null, file_name text not null, source_message_id text,
 evidence_kind text not null check(evidence_kind='owner_reviewed_payment_receipt'),
 created_at timestamptz not null default now(),
 unique(owner_id,event_id,action_id,attachment_id)
);
alter table public.owner_receipt_reconciliations_v1 enable row level security;
alter table public.owner_action_receipt_evidence_v1 enable row level security;
create policy owner_read on public.owner_receipt_reconciliations_v1 for select to authenticated using(owner_id=auth.uid());
create policy owner_read on public.owner_action_receipt_evidence_v1 for select to authenticated using(owner_id=auth.uid());
revoke all on public.owner_receipt_reconciliations_v1,public.owner_action_receipt_evidence_v1 from public,anon,authenticated;
grant select on public.owner_receipt_reconciliations_v1,public.owner_action_receipt_evidence_v1 to authenticated;

-- Private validator: exact owner, targets, existing provider selection, source and PDF.
-- Complete row hashes detect any concurrent changes without copying private content.
create function public.owner_receipt_snapshot_v1(p_event uuid,p_action uuid,p_system uuid,p_provider uuid,p_attachment uuid)
returns jsonb language plpgsql security definer set search_path=pg_catalog,public as $$
declare e public.event_inbox%rowtype; a public.reminders%rowtype; s public.systems%rowtype;
 p public.keepr_pros%rowtype; f public.event_inbox_attachments%rowtype; h public.assets%rowtype;
 actor uuid:=auth.uid();
begin
 if actor is null then raise exception 'Owner authorization required' using errcode='42501'; end if;
 select * into e from public.event_inbox where id=p_event and owner_id=actor for update;
 if not found then raise exception 'Source unavailable' using errcode='42501'; end if;
 select * into a from public.reminders where id=p_action and owner_id=actor for update;
 if not found then raise exception 'Action unavailable' using errcode='42501'; end if;
 select * into h from public.assets where id=a.asset_id and owner_id=actor for update;
 if not found then raise exception 'Asset unavailable' using errcode='42501'; end if;
 select * into s from public.systems where id=p_system and asset_id=h.id for update;
 if not found then raise exception 'System unavailable' using errcode='42501'; end if;
 select * into p from public.keepr_pros where id=p_provider and user_id=actor for update;
 if not found then raise exception 'Provider unavailable' using errcode='42501'; end if;
 if a.extra_metadata#>>'{provider_target,id}' is distinct from p.id::text then
  raise exception 'Existing Action provider requires separate review' using errcode='42501';
 end if;
 if a.status is distinct from 'open' or e.status is distinct from 'draft' then raise exception 'Record is no longer open for review'; end if;
 if (a.system_id is not null and a.system_id<>s.id) or (e.asset_id is not null and e.asset_id<>h.id)
 or (e.system_id is not null and e.system_id<>s.id) then raise exception 'Target association conflict'; end if;
 select * into f from public.event_inbox_attachments where id=p_attachment and event_id=e.id for update;
 if not found or f.mime_type is distinct from 'application/pdf' or coalesce(f.file_name,'') ~* '^Email Proof' or nullif(f.storage_path,'') is null then
  raise exception 'Original receipt PDF unavailable';
 end if;
 -- Classification is an explicit owner decision, not an inference from an attachment filename.
 return jsonb_build_object('hash',md5(jsonb_build_object('event',to_jsonb(e),'action',to_jsonb(a),'system',to_jsonb(s),'provider',to_jsonb(p),'attachment',to_jsonb(f),'asset',to_jsonb(h))::text),
  'asset_id',h.id,'before',jsonb_build_object('asset_id',e.asset_id,'system_id',e.system_id),
  'review',jsonb_build_object(
   'event',jsonb_build_object('id',e.id,'title',e.title,'asset_id',e.asset_id,'system_id',e.system_id,'context',jsonb_build_object('original_email',jsonb_build_object('raw_text',e.context#>>'{original_email,raw_text}'))),
   'action',jsonb_build_object('id',a.id,'title',a.title,'asset_id',a.asset_id,'system_id',a.system_id,'due_at',a.due_at,'extra_metadata',jsonb_build_object('provider_target',a.extra_metadata->'provider_target')),
   'system',jsonb_build_object('id',s.id,'name',s.name,'asset_id',s.asset_id),
   'asset',jsonb_build_object('id',h.id,'name',h.name),
   'attachment',jsonb_build_object('id',f.id,'event_id',f.event_id,'file_name',f.file_name,'mime_type',f.mime_type,'storage_path',f.storage_path,'storage_bucket',f.storage_bucket,'source_message_id',f.source_message_id)));
end $$;
revoke all on function public.owner_receipt_snapshot_v1(uuid,uuid,uuid,uuid,uuid) from public,anon,authenticated;

create function public.prepare_owner_receipt_reconciliation_v1(p_event_id uuid,p_action_id uuid,p_system_id uuid,p_provider_id uuid,p_attachment_id uuid)
returns jsonb language plpgsql security definer set search_path=pg_catalog,public as $$
declare current_state jsonb; r public.owner_receipt_reconciliations_v1%rowtype;
begin
 current_state:=public.owner_receipt_snapshot_v1(p_event_id,p_action_id,p_system_id,p_provider_id,p_attachment_id);
 select * into r from public.owner_receipt_reconciliations_v1 where owner_id=auth.uid() and event_id=p_event_id
 and action_id=p_action_id and system_id=p_system_id and attachment_id=p_attachment_id for update;
 if found then
  if r.status='pending' then
   update public.owner_receipt_reconciliations_v1 set snapshot=current_state->>'hash',before_fields=current_state->'before',expires_at=now()+interval '20 minutes' where id=r.id returning * into r;
  end if;
 else
  insert into public.owner_receipt_reconciliations_v1(owner_id,event_id,action_id,asset_id,system_id,provider_id,attachment_id,snapshot,before_fields)
  values(auth.uid(),p_event_id,p_action_id,(current_state->>'asset_id')::uuid,p_system_id,p_provider_id,p_attachment_id,current_state->>'hash',current_state->'before') returning * into r;
 end if;
 return jsonb_build_object('id',r.id,'status',r.status,'expires_at',r.expires_at,'snapshot',r.snapshot,'review',current_state->'review');
end $$;

create function public.apply_owner_receipt_reconciliation_v1(p_proposal_id uuid,p_expected_snapshot text)
returns jsonb language plpgsql security definer set search_path=pg_catalog,public as $$
declare r public.owner_receipt_reconciliations_v1%rowtype; current_state jsonb;
begin
 if auth.uid() is null then raise exception 'Owner authorization required' using errcode='42501'; end if;
 select * into r from public.owner_receipt_reconciliations_v1 where id=p_proposal_id and owner_id=auth.uid() for update;
 if not found then raise exception 'Proposal unavailable' using errcode='42501'; end if;
 current_state:=public.owner_receipt_snapshot_v1(r.event_id,r.action_id,r.system_id,r.provider_id,r.attachment_id);
 if r.status='applied' then return jsonb_build_object('id',r.id,'status','applied','replayed',true); end if;
 if r.status<>'pending' then raise exception 'Proposal no longer pending'; end if;
 if r.expires_at<now() or r.snapshot is distinct from p_expected_snapshot or r.snapshot is distinct from current_state->>'hash' then raise exception 'Proposal stale; review current records'; end if;
 -- Only these two existing record fields are writable. All other records remain unchanged.
 update public.event_inbox set asset_id=r.asset_id,system_id=r.system_id where id=r.event_id and owner_id=auth.uid();
 -- Retain the existing storage pointer so later Inbox promotion cannot lose the PDF reference.
 -- No bytes, generated PDFs, raw mail or token-bearing portal links are copied.
 insert into public.owner_action_receipt_evidence_v1(reconciliation_id,owner_id,event_id,action_id,asset_id,system_id,attachment_id,storage_bucket,storage_path,file_name,source_message_id,evidence_kind)
 values(r.id,r.owner_id,r.event_id,r.action_id,r.asset_id,r.system_id,r.attachment_id,
 coalesce(nullif(current_state#>>'{review,attachment,storage_bucket}',''),'asset-files'),current_state#>>'{review,attachment,storage_path}',current_state#>>'{review,attachment,file_name}',current_state#>>'{review,attachment,source_message_id}',
 'owner_reviewed_payment_receipt');
 current_state:=public.owner_receipt_snapshot_v1(r.event_id,r.action_id,r.system_id,r.provider_id,r.attachment_id);
 update public.owner_receipt_reconciliations_v1 set status='applied',applied_at=now(),snapshot=current_state->>'hash' where id=r.id;
 return jsonb_build_object('id',r.id,'status','applied');
end $$;

create function public.undo_owner_receipt_reconciliation_v1(p_proposal_id uuid)
returns jsonb language plpgsql security definer set search_path=pg_catalog,public as $$
declare r public.owner_receipt_reconciliations_v1%rowtype; current_state jsonb;
begin
 if auth.uid() is null then raise exception 'Owner authorization required' using errcode='42501'; end if;
 select * into r from public.owner_receipt_reconciliations_v1 where id=p_proposal_id and owner_id=auth.uid() for update;
 if not found then raise exception 'Proposal unavailable' using errcode='42501'; end if;
 current_state:=public.owner_receipt_snapshot_v1(r.event_id,r.action_id,r.system_id,r.provider_id,r.attachment_id);
 if r.status='undone' then return jsonb_build_object('id',r.id,'status','undone','replayed',true); end if;
 if r.status<>'applied' or r.snapshot is distinct from current_state->>'hash' then raise exception 'Correction conflicts with newer records'; end if;
 if exists(select 1 from public.owner_action_receipt_evidence_v1 where event_id=r.event_id and reconciliation_id<>r.id) then raise exception 'Correction conflicts with another evidence association'; end if;
 update public.event_inbox set asset_id=(r.before_fields->>'asset_id')::uuid,system_id=(r.before_fields->>'system_id')::uuid where id=r.event_id and owner_id=auth.uid();
 delete from public.owner_action_receipt_evidence_v1 where reconciliation_id=r.id and owner_id=auth.uid();
 update public.owner_receipt_reconciliations_v1 set status='undone',undone_at=now() where id=r.id;
 return jsonb_build_object('id',r.id,'status','undone');
end $$;
revoke all on function public.prepare_owner_receipt_reconciliation_v1(uuid,uuid,uuid,uuid,uuid),public.apply_owner_receipt_reconciliation_v1(uuid,text),public.undo_owner_receipt_reconciliation_v1(uuid) from public,anon;
grant execute on function public.prepare_owner_receipt_reconciliation_v1(uuid,uuid,uuid,uuid,uuid),public.apply_owner_receipt_reconciliation_v1(uuid,text),public.undo_owner_receipt_reconciliation_v1(uuid) to authenticated;
commit;
