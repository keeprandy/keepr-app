-- Owner-private Place metadata only. No relationship activation, grants or data backfill.
begin;
alter table public.owner_environment_places
 add column routine_context text,
 add constraint owner_environment_places_routine_context_check
 check(routine_context is null or length(routine_context)<=2000);
alter table public.owner_environment_places
 add constraint owner_environment_places_place_kind_v2_check
 check(place_kind in ('home','marina','dealer','oem_hq','service','storage','garage','slip','bay','other')) not valid;
alter table public.owner_environment_places validate constraint owner_environment_places_place_kind_v2_check;
alter table public.owner_environment_places drop constraint owner_environment_places_place_kind_check;
comment on column public.owner_environment_places.routine_context is
 'Owner-private routine and reference notes for this Place; does not confer organization access.';
commit;
