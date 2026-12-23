-- ETRANOM v374: bounded achievements/professions server mirror.
-- The client used to upsert etranom_ach_prof_v221 directly with arbitrary
-- counters/achievements/professions JSON. Writes now go through one
-- security-definer RPC with known keys and caps only; direct table writes
-- are closed (own-row read stays). Run once in Supabase Dashboard ->
-- SQL Editor. Idempotent, one transaction.
begin;

create or replace function public.etranom_v374_int(
  p_value jsonb, p_max bigint, p_min bigint default 0)
returns bigint language plpgsql immutable as $$
declare n numeric;
begin
  if p_value is null or jsonb_typeof(p_value) <> 'number' then return p_min; end if;
  n := (p_value #>> '{}')::numeric;
  if n is null or n <> n then return p_min; end if;
  return least(p_max, greatest(p_min, floor(n)::bigint));
exception when others then return p_min;
end $$;

create or replace function public.etranom_v374_counters(p_counters jsonb)
returns jsonb language plpgsql immutable as $$
begin
  if p_counters is null or jsonb_typeof(p_counters) <> 'object' then
    p_counters := '{}'::jsonb;
  end if;
  return jsonb_build_object(
    'wins', public.etranom_v374_int(p_counters -> 'wins', 1000000),
    'bosses', public.etranom_v374_int(p_counters -> 'bosses', 1000000),
    'events', public.etranom_v374_int(p_counters -> 'events', 1000000));
end $$;

create or replace function public.etranom_v374_achievements(p_ach jsonb)
returns jsonb language plpgsql immutable as $$
declare out_json jsonb := '{}'::jsonb; id text; v bigint;
begin
  if p_ach is null or jsonb_typeof(p_ach) <> 'object' then return out_json; end if;
  foreach id in array array[
    'first_blood','hunter100','boss10','lv10','lv50','lv100','depth10',
    'bond30','prof5','quest20','named5','named15','named30'] loop
    v := public.etranom_v374_int(p_ach -> id, 4102444800000);
    if v > 0 then out_json := out_json || jsonb_build_object(id, v); end if;
  end loop;
  return out_json;
end $$;

create or replace function public.etranom_v374_professions(p_prof jsonb)
returns jsonb language plpgsql immutable as $$
declare out_json jsonb := '{}'::jsonb; id text; item jsonb;
begin
  if p_prof is null or jsonb_typeof(p_prof) <> 'object' then
    p_prof := '{}'::jsonb;
  end if;
  foreach id in array array['herb','mine','hunt','fish','smith','scribe'] loop
    item := p_prof -> id;
    if item is null or jsonb_typeof(item) <> 'object' then item := '{}'::jsonb; end if;
    out_json := out_json || jsonb_build_object(id, jsonb_build_object(
      'lv', public.etranom_v374_int(item -> 'lv', 100, 1),
      'xp', public.etranom_v374_int(item -> 'xp', 9999)));
  end loop;
  return out_json;
end $$;

update public.etranom_ach_prof_v221 set
  counters = public.etranom_v374_counters(counters),
  achievements = public.etranom_v374_achievements(achievements),
  professions = public.etranom_v374_professions(professions),
  updated_at = now();

create or replace function public.etranom_ach_prof_sync_v374(
  p_counters jsonb, p_achievements jsonb, p_professions jsonb)
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  insert into public.etranom_ach_prof_v221(
    user_id, counters, achievements, professions, updated_at)
  values (auth.uid(),
    public.etranom_v374_counters(p_counters),
    public.etranom_v374_achievements(p_achievements),
    public.etranom_v374_professions(p_professions),
    now())
  on conflict (user_id) do update set
    counters = excluded.counters,
    achievements = excluded.achievements,
    professions = excluded.professions,
    updated_at = now();
end $$;

drop policy if exists etranom_ach_prof_v221_own
  on public.etranom_ach_prof_v221;
drop policy if exists etranom_ach_prof_v221_read
  on public.etranom_ach_prof_v221;
create policy etranom_ach_prof_v221_read
  on public.etranom_ach_prof_v221
  for select to authenticated using (user_id = auth.uid());

revoke all on function public.etranom_v374_int(jsonb, bigint, bigint)
  from public, anon, authenticated;
revoke all on function public.etranom_v374_counters(jsonb)
  from public, anon, authenticated;
revoke all on function public.etranom_v374_achievements(jsonb)
  from public, anon, authenticated;
revoke all on function public.etranom_v374_professions(jsonb)
  from public, anon, authenticated;
revoke all on function public.etranom_ach_prof_sync_v374(jsonb, jsonb, jsonb)
  from public, anon;
grant execute on function public.etranom_ach_prof_sync_v374(jsonb, jsonb, jsonb)
  to authenticated;
commit;
