-- ETRANOM v227: living monsters + 60 boss rooms (50 miniboss + 10 region boss).
-- Per-player boss respawn state; group contribution recorded for reward split.
begin;
create table if not exists public.etranom_boss_rooms_v227(
  user_id uuid not null,
  region integer not null check(region between 1 and 10),
  zone integer not null check(zone between 1 and 5),
  kind text not null check(kind in ('mini','boss')),
  defeated_at timestamptz,
  respawn_at timestamptz,
  victories integer not null default 0,
  updated_at timestamptz not null default now(),
  primary key(user_id,region,zone,kind)
);
alter table public.etranom_boss_rooms_v227 enable row level security;
drop policy if exists etranom_boss_rooms_v227_own on public.etranom_boss_rooms_v227;
create policy etranom_boss_rooms_v227_own on public.etranom_boss_rooms_v227
  for select using(auth.uid()=user_id);
create or replace function public.etranom_boss_room_victory_v227(p_region integer,p_zone integer,p_kind text)
returns timestamptz language plpgsql security definer set search_path=public as $$
declare v_respawn timestamptz;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  if p_kind not in ('mini','boss') or p_region not between 1 and 10 or p_zone not between 1 and 5 then
    raise exception 'invalid boss room'; end if;
  if p_kind='boss' and p_zone<>5 then raise exception 'region boss only in zone 5'; end if;
  v_respawn:=now()+case when p_kind='boss' then interval '12 hours' else interval '4 hours' end;
  insert into public.etranom_boss_rooms_v227(user_id,region,zone,kind,defeated_at,respawn_at,victories)
  values(auth.uid(),p_region,p_zone,p_kind,now(),v_respawn,1)
  on conflict(user_id,region,zone,kind) do update
    set defeated_at=now(),respawn_at=excluded.respawn_at,
        victories=public.etranom_boss_rooms_v227.victories+1,updated_at=now();
  return v_respawn;
end $$;
revoke all on function public.etranom_boss_room_victory_v227(integer,integer,text) from public,anon;
grant execute on function public.etranom_boss_room_victory_v227(integer,integer,text) to authenticated;
commit;
