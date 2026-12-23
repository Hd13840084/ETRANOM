-- ETRANOM v257: server earning guard on the cloud-save RPC.
-- Battle/quest earning still originates in the client, so this is not full
-- server-authoritative combat. It does stop the easy exploit: editing the
-- save payload to mint impossible coins/materials in one cloud save.
-- Increases are clamped to a generous allowance for the time since the
-- previous server save (cloud saves run every ~12s while online); spending
-- and decreases are never blocked. Server RPCs (market, house, admin,
-- world boss) write game_saves directly and are unaffected.
-- Execute AFTER database/etranom-house-build-v253.sql (v256 version).
begin;
-- Real cloud-save table is public.game_saves (index.html + house SQL).
-- There is no etranom_cloud_saves_v212 table; do not reference it.
create table if not exists public.game_save_conflicts (
  id bigint generated always as identity primary key,
  user_id uuid not null,
  base_updated_at timestamptz,
  server_updated_at timestamptz,
  client_save_data jsonb,
  server_save_data jsonb,
  received_at timestamptz not null default now()
);
alter table public.game_save_conflicts enable row level security;

create or replace function public.etranom_v257_num(p_save jsonb, p_path text[])
returns bigint language sql immutable as $$
  select case when (p_save#>>p_path) ~ '^-?[0-9]+(\.[0-9]+)?$'
    then floor((p_save#>>p_path)::numeric)::bigint else 0 end
$$;

create or replace function public.etranom_v257_clamp_gain(
  p_old jsonb, p_new jsonb, p_path text[], p_allow bigint)
returns jsonb language plpgsql immutable as $$
declare old_v bigint; new_v bigint; capped bigint;
begin
  old_v := public.etranom_v257_num(p_old, p_path);
  new_v := public.etranom_v257_num(p_new, p_path);
  capped := least(greatest(new_v, 0), greatest(old_v, 0) + p_allow);
  if capped is distinct from new_v then
    return jsonb_set(p_new, p_path, to_jsonb(capped), true);
  end if;
  return p_new;
end $$;

create or replace function public.etranom_save_game_state_v1643(
  p_save_data jsonb,
  p_expected_updated_at timestamptz default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_current public.game_saves%rowtype;
  v_next_updated_at timestamptz;
  v_save jsonb := p_save_data;
  v_old jsonb;
  v_elapsed numeric;
  v_coin_allow bigint;
  v_item_allow bigint;
  v_adjusted boolean;
  k text;
begin
  if v_uid is null then raise exception 'auth_required'; end if;
  if p_save_data is null or jsonb_typeof(p_save_data) <> 'object'
     or jsonb_typeof(p_save_data->'character') <> 'object' then
    raise exception 'invalid_save_payload';
  end if;

  select * into v_current from public.game_saves
  where user_id=v_uid for update;

  if not found and p_expected_updated_at is not null then
    insert into public.game_save_conflicts(user_id,base_updated_at,server_updated_at,client_save_data,server_save_data)
    values(v_uid,p_expected_updated_at,null,p_save_data,null);
    return jsonb_build_object('success',false,'conflict',true,'server_state',null,'server_updated_at',null);
  end if;

  if found and (p_expected_updated_at is null
     or v_current.updated_at is distinct from p_expected_updated_at) then
    insert into public.game_save_conflicts(user_id,base_updated_at,server_updated_at,client_save_data,server_save_data)
    values(v_uid,p_expected_updated_at,v_current.updated_at,p_save_data,v_current.save_data);
    return jsonb_build_object('success',false,'conflict',true,
      'server_state',v_current.save_data,'server_updated_at',v_current.updated_at);
  end if;

  -- v257 earning guard: clamp impossible gains since the last server save.
  v_old := coalesce(v_current.save_data, '{}'::jsonb);
  v_elapsed := case when v_current.updated_at is null then 0
    else greatest(0, extract(epoch from (clock_timestamp() - v_current.updated_at))) end;
  v_coin_allow := 8000 + least(200000, floor(v_elapsed / 60 * 250))::bigint;
  v_item_allow := 30 + least(5000, floor(v_elapsed / 60 * 2))::bigint;
  v_save := public.etranom_v257_clamp_gain(v_old, v_save,
    array['ashCityV150','coins'], v_coin_allow);
  v_save := public.etranom_v257_clamp_gain(v_old, v_save,
    array['ashCityV150','skin'], v_item_allow);
  v_save := public.etranom_v257_clamp_gain(v_old, v_save,
    array['ashCityV150','pot'], v_item_allow);
  foreach k in array array['wood','stone','iron'] loop
    v_save := public.etranom_v257_clamp_gain(v_old, v_save,
      array['ashCityV150','mats',k], v_item_allow);
  end loop;
  foreach k in array array['r1','r2','r3','r4','r5','r6','r7','r8','r9','r10','shard'] loop
    v_save := public.etranom_v257_clamp_gain(v_old, v_save,
      array['ashCityV150','loot',k], v_item_allow);
  end loop;
  v_adjusted := v_save is distinct from p_save_data;

  v_next_updated_at := clock_timestamp();
  if not found then
    begin
      insert into public.game_saves(user_id,save_data,updated_at)
      values(v_uid,v_save,v_next_updated_at);
    exception when unique_violation then
      select * into v_current from public.game_saves where user_id=v_uid for update;
      insert into public.game_save_conflicts(user_id,base_updated_at,server_updated_at,client_save_data,server_save_data)
      values(v_uid,null,v_current.updated_at,p_save_data,v_current.save_data);
      return jsonb_build_object('success',false,'conflict',true,
        'server_state',v_current.save_data,'server_updated_at',v_current.updated_at);
    end;
  else
    update public.game_saves set save_data=v_save,updated_at=v_next_updated_at
    where user_id=v_uid;
  end if;
  return jsonb_build_object('success',true,'conflict',false,
    'updated_at',v_next_updated_at,'adjusted',v_adjusted,
    'state',case when v_adjusted then v_save else null end);
end;
$$;

revoke all on function public.etranom_v257_num(jsonb,text[]) from public,anon,authenticated;
revoke all on function public.etranom_v257_clamp_gain(jsonb,jsonb,text[],bigint) from public,anon,authenticated;
revoke all on function public.etranom_save_game_state_v1643(jsonb,timestamptz) from public,anon;
grant execute on function public.etranom_save_game_state_v1643(jsonb,timestamptz) to authenticated;

commit;
