-- Remove only this additive reader after withdrawing the related preview.
begin;
drop function if exists public.fleet_care_outlook(uuid,date,text,uuid,integer);
notify pgrst,'reload schema';
commit;
