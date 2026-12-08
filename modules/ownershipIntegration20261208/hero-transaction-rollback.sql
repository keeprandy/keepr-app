-- Roll back the app deployment first. Selected hero data is intentionally retained.
begin;
drop function if exists public.set_asset_showcase_hero(uuid,uuid,jsonb,boolean);
commit;
