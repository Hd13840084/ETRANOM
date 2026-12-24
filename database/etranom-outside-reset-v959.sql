-- ETRANOM v959: outside-city reset ordered by Eron.
-- Run ONCE in Supabase SQL editor (project Etranom).
-- Deletes ONLY outside-city construction: plot ownership rows,
-- house build/delivery rows, and the plot/houseBuild references
-- inside each cloud save. Accounts, heroes, coins, materials,
-- inventory, quests and every other system are untouched.
-- After the reset each district has exactly 10 active plots
-- (2 per quarter, district-specific layout, same formula as
-- canonicalPlots959 in assets/outside-city-v217.js); claiming
-- any other plot is rejected on the server too.
begin;

delete from public.etranom_house_deliveries_v253;
delete from public.etranom_house_builds_v253;
delete from public.etranom_outside_plots_v217;

update public.game_saves
   set save_data = jsonb_set(
         jsonb_set(save_data, '{ashCityV150,plot}',
                   'null'::jsonb, true),
         '{ashCityV150,houseBuild}', 'null'::jsonb, true),
       updated_at = now()
 where save_data ? 'ashCityV150';

-- Canonical active-plot check, shared by map and claim.
create or replace function public.etranom_outside_canonical_v959(
  p_district integer, p_plot integer)
returns boolean language sql immutable as $$
  select p_district between 1 and 10
     and p_plot between 1 and 100
     and case
       when ((p_plot - 1) / 10) % 2 = 0
         then (p_plot - 1) % 10 =
              (p_district * 3 + ((p_plot - 1) / 20) * 7) % 10
       else (p_plot - 1) % 10 =
              (p_district * 3 + ((p_plot - 1) / 20) * 7 + 5) % 10
     end
$$;
revoke all on function
  public.etranom_outside_canonical_v959(integer, integer)
  from public, anon;
grant execute on function
  public.etranom_outside_canonical_v959(integer, integer)
  to authenticated;

-- Map returns active plots only.
create or replace function public.etranom_outside_map_v217()
returns jsonb language sql security definer
set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object(
    'district', district, 'plot', plot, 'hero_name', hero_name,
    'house_type', house_type, 'mine', user_id = auth.uid())),
    '[]'::jsonb)
  from public.etranom_outside_plots_v217
  where public.etranom_outside_canonical_v959(district, plot)
$$;

-- Claim: same server-paid flow as v776, plus canonical guard.
create or replace function public.etranom_outside_claim_v217(
  p_district integer, p_plot integer, p_name text)
returns jsonb language plpgsql security definer
set search_path = public as $$
declare sd jsonb; have_coins bigint; cost bigint; ts timestamptz;
        mine record;
begin
  if auth.uid() is null then
    raise exception 'not authenticated'; end if;
  if p_district is null or p_plot is null
     or not public.etranom_outside_canonical_v959(
          p_district, p_plot) then
    raise exception 'plot not active'; end if;
  select district, plot, house_type into mine
    from public.etranom_outside_plots_v217
   where user_id = auth.uid() for update;
  if mine.district is not null then
    if mine.district = p_district and mine.plot = p_plot then
      select case
          when (save_data#>>'{ashCityV150,coins}')
               ~ '^-?[0-9]+(\.[0-9]+)?$'
          then floor((save_data#>>'{ashCityV150,coins}')
                     ::numeric)::bigint
          else 0 end
        into have_coins
        from public.game_saves where user_id = auth.uid();
      return jsonb_build_object('district', p_district,
        'plot', p_plot,
        'house_type', coalesce(mine.house_type, 0),
        'already_owned', true, 'coin_cost', 0,
        'coins', coalesce(have_coins, 0));
    end if;
    raise exception 'plot taken or you already own a plot';
  end if;
  cost := public.etranom_house_cost_v256(1);
  select save_data into sd from public.game_saves
   where user_id = auth.uid() for update;
  if sd is null then
    raise exception 'cloud save missing'; end if;
  have_coins := case
    when (sd#>>'{ashCityV150,coins}')
         ~ '^-?[0-9]+(\.[0-9]+)?$'
    then floor((sd#>>'{ashCityV150,coins}')::numeric)::bigint
    else 0 end;
  if have_coins < cost then
    raise exception 'insufficient coins in cloud save'; end if;
  insert into public.etranom_outside_plots_v217(
    district, plot, user_id, hero_name, house_type)
  values (p_district, p_plot, auth.uid(),
          left(coalesce(p_name, ''), 40), 0);
  sd := jsonb_set(sd, '{ashCityV150,coins}',
                  to_jsonb(have_coins - cost), true);
  sd := jsonb_set(sd, '{ashCityV150,plot}',
    jsonb_build_object('district', p_district, 'plot', p_plot,
                       'type', 0), true);
  sd := jsonb_set(sd, '{ashCityV150,houseBuild}',
    jsonb_build_object('district', p_district, 'plot', p_plot,
      'type', 0, 'stage', 5, 'delivered', '{}'::jsonb,
      'complete', true), true);
  update public.game_saves
     set save_data = sd, updated_at = now()
   where user_id = auth.uid()
   returning updated_at into ts;
  return jsonb_build_object('district', p_district,
    'plot', p_plot, 'house_type', 0, 'coin_cost', cost,
    'coins', have_coins - cost, 'save_updated_at', ts);
exception when unique_violation then
  raise exception 'plot taken or you already own a plot';
end $$;

revoke all on function public.etranom_outside_map_v217()
  from public, anon;
revoke all on function
  public.etranom_outside_claim_v217(integer, integer, text)
  from public, anon;
grant execute on function public.etranom_outside_map_v217()
  to authenticated;
grant execute on function
  public.etranom_outside_claim_v217(integer, integer, text)
  to authenticated;

commit;
