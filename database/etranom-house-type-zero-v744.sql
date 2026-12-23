-- ETRANOM v744: empty plot is house_type 0, so type-1 cabin can be chosen.
-- Run once in Supabase SQL editor. Does not delete plots or heroes.
begin;
alter table public.etranom_outside_plots_v217
  alter column house_type set default 0;
do $$
declare c text;
begin
  for c in select conname from pg_constraint
    where conrelid='public.etranom_outside_plots_v217'::regclass
      and pg_get_constraintdef(oid) like '%house_type%'
  loop
    execute 'alter table public.etranom_outside_plots_v217 drop constraint '||quote_ident(c);
  end loop;
end $$;
alter table public.etranom_outside_plots_v217
  add constraint etranom_outside_house_type_0_20
  check (house_type between 0 and 20);
create or replace function public.etranom_outside_claim_v217(
  p_district integer, p_plot integer, p_name text)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  if p_district < 1 or p_district > 10 or p_plot < 1 or p_plot > 100 then
    raise exception 'bad plot'; end if;
  insert into public.etranom_outside_plots_v217(district,plot,user_id,hero_name,house_type)
  values (p_district,p_plot,auth.uid(),left(coalesce(p_name,''),40),0);
  return jsonb_build_object('district',p_district,'plot',p_plot,'house_type',0);
exception when unique_violation then
  raise exception 'plot taken or you already own a plot';
end $$;
-- Legacy free upgrade bypass: no longer callable by players.
revoke execute on function public.etranom_outside_upgrade_v217(integer)
  from public, anon, authenticated;
commit;
