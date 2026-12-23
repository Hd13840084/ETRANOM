-- ETRANOM v217: «بیرون شهر؛ خانهٔ بازیکن‌ها» 10 districts x 100 plots.
-- One plot per player, unique district+plot, atomic claim/upgrade, read-only visits.
begin;
create table if not exists public.etranom_outside_plots_v217 (
  district integer not null check (district between 1 and 10),
  plot integer not null check (plot between 1 and 100),
  user_id uuid not null unique,
  hero_name text not null default '',
  house_type integer not null default 1 check (house_type between 1 and 20),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (district, plot)
);
alter table public.etranom_outside_plots_v217 enable row level security;
drop policy if exists etranom_outside_v217_read on public.etranom_outside_plots_v217;
create policy etranom_outside_v217_read on public.etranom_outside_plots_v217
  for select using (true);
create or replace function public.etranom_outside_map_v217()
returns jsonb language sql security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object(
    'district',district,'plot',plot,'hero_name',hero_name,
    'house_type',house_type,'mine',user_id = auth.uid())),'[]'::jsonb)
  from public.etranom_outside_plots_v217
$$;
create or replace function public.etranom_outside_claim_v217(
  p_district integer, p_plot integer, p_name text)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  if p_district < 1 or p_district > 10 or p_plot < 1 or p_plot > 100 then
    raise exception 'bad plot'; end if;
  insert into public.etranom_outside_plots_v217(district,plot,user_id,hero_name)
  values (p_district,p_plot,auth.uid(),left(coalesce(p_name,''),40));
  return jsonb_build_object('district',p_district,'plot',p_plot,'house_type',1);
exception when unique_violation then
  raise exception 'plot taken or you already own a plot';
end $$;
create or replace function public.etranom_outside_upgrade_v217(p_type integer)
returns jsonb language plpgsql security definer set search_path = public as $$
declare cur integer;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  select house_type into cur from public.etranom_outside_plots_v217
   where user_id = auth.uid() for update;
  if cur is null then raise exception 'no plot'; end if;
  if p_type <> cur + 1 or p_type > 20 then raise exception 'upgrade one step'; end if;
  update public.etranom_outside_plots_v217
     set house_type = p_type, updated_at = now() where user_id = auth.uid();
  return jsonb_build_object('house_type',p_type);
end $$;
revoke all on function public.etranom_outside_map_v217() from public, anon;
revoke all on function public.etranom_outside_claim_v217(integer,integer,text) from public, anon;
revoke all on function public.etranom_outside_upgrade_v217(integer) from public, anon;
grant execute on function public.etranom_outside_map_v217() to authenticated;
grant execute on function public.etranom_outside_claim_v217(integer,integer,text) to authenticated;
grant execute on function public.etranom_outside_upgrade_v217(integer) to authenticated;
commit;
