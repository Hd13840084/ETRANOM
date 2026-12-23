-- ETRANOM v373: bounded deep-progress server mirror.
-- The client used to upsert etranom_deep_progress_v220 directly with
-- unbounded depth/keys and arbitrary clears/hidden JSON. Writes now go
-- through one security-definer RPC that sanitizes every value; direct
-- table writes are closed (own-row read stays). Run once in Supabase
-- Dashboard -> SQL Editor. Idempotent, one transaction.
begin;

create or replace function public.etranom_v373_int(p_value jsonb, p_max integer)
returns integer language plpgsql immutable as $$
declare n numeric;
begin
  if p_value is null or jsonb_typeof(p_value) <> 'number' then return 0; end if;
  n := (p_value #>> '{}')::numeric;
  if n is null or n <> n then return 0; end if;
  return least(p_max, greatest(0, floor(n)::bigint))::integer;
exception when others then return 0;
end $$;

create or replace function public.etranom_v373_clears(p_clears jsonb)
returns jsonb language plpgsql immutable as $$
declare out_json jsonb := '{}'::jsonb; r integer; n integer;
begin
  if p_clears is null or jsonb_typeof(p_clears) <> 'object' then
    return out_json;
  end if;
  for r in 1..10 loop
    n := public.etranom_v373_int(p_clears -> r::text, 100000);
    if n > 0 then out_json := out_json || jsonb_build_object(r::text, n); end if;
  end loop;
  return out_json;
end $$;

create or replace function public.etranom_v373_hidden(p_hidden jsonb)
returns jsonb language plpgsql stable as $$
declare
  out_json jsonb := '{}'::jsonb;
  server_day bigint := floor((extract(epoch from now()) + 12600) / 86400)::bigint;
  k text; day bigint;
begin
  if p_hidden is null or jsonb_typeof(p_hidden) <> 'object' then
    return out_json;
  end if;
  for k in select jsonb_object_keys(p_hidden) loop
    if k ~ '^d[0-9]{1,10}$' and coalesce(p_hidden -> k, 'false'::jsonb) <> 'false'::jsonb
       and coalesce(p_hidden -> k, 'null'::jsonb) <> 'null'::jsonb
       and coalesce(p_hidden -> k, '0'::jsonb) <> '0'::jsonb then
      day := substring(k from 2)::bigint;
      if day <= server_day and day > server_day - 370 then
        out_json := out_json || jsonb_build_object(k, 1);
      end if;
    end if;
  end loop;
  return out_json;
end $$;

update public.etranom_deep_progress_v220 set
  depth = least(1000000, greatest(0, depth)),
  keys = least(10000, greatest(0, keys)),
  tower_best = least(20, greatest(0, tower_best)),
  clears = public.etranom_v373_clears(clears),
  hidden = public.etranom_v373_hidden(hidden),
  updated_at = now();

create or replace function public.etranom_deep_sync_v373(
  p_depth integer, p_keys integer, p_tower_best integer,
  p_clears jsonb, p_hidden jsonb)
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  insert into public.etranom_deep_progress_v220(
    user_id, depth, keys, tower_best, clears, hidden, updated_at)
  values (auth.uid(),
    least(1000000, greatest(0, coalesce(p_depth, 0))),
    least(10000, greatest(0, coalesce(p_keys, 0))),
    least(20, greatest(0, coalesce(p_tower_best, 0))),
    public.etranom_v373_clears(p_clears),
    public.etranom_v373_hidden(p_hidden),
    now())
  on conflict (user_id) do update set
    depth = excluded.depth, keys = excluded.keys,
    tower_best = excluded.tower_best, clears = excluded.clears,
    hidden = excluded.hidden, updated_at = now();
end $$;

drop policy if exists etranom_deep_progress_v220_own
  on public.etranom_deep_progress_v220;
drop policy if exists etranom_deep_progress_v220_read
  on public.etranom_deep_progress_v220;
create policy etranom_deep_progress_v220_read
  on public.etranom_deep_progress_v220
  for select to authenticated using (user_id = auth.uid());

revoke all on function public.etranom_v373_int(jsonb, integer) from public, anon, authenticated;
revoke all on function public.etranom_v373_clears(jsonb) from public, anon, authenticated;
revoke all on function public.etranom_v373_hidden(jsonb) from public, anon, authenticated;
revoke all on function public.etranom_deep_sync_v373(integer, integer, integer, jsonb, jsonb)
  from public, anon;
grant execute on function public.etranom_deep_sync_v373(integer, integer, integer, jsonb, jsonb)
  to authenticated;
commit;
