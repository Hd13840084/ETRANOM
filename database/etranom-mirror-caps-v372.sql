-- ETRANOM v372: bounded server mirrors (companion / missions / gear wear).
-- These RPCs mirror client play state for audit; unbounded client values could
-- poison the mirror (bond/level/xp/streak/temper in the billions, arbitrary
-- mission day). Caps now match the client mechanics, and the mission day is
-- the server's Tehran day, never the client's. Run once in Supabase
-- Dashboard -> SQL Editor. Idempotent, one transaction.
begin;
update public.etranom_companions
   set bond = least(300, greatest(0, bond)),
       lv = least(100, greatest(1, lv)),
       xp = least(5999, greatest(0, xp));
update public.etranom_missions_v216
   set streak = least(3650, greatest(0, streak)),
       done = least(4, greatest(0, done));
update public.etranom_gear_wear_v211
   set temper = least(500, greatest(0, temper));
create or replace function public.etranom_companion_sync_v208(
  p_kind text, p_bond integer, p_lv integer, p_xp integer, p_name text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  if p_kind not in ('ember','owl','wisp') then raise exception 'bad companion kind'; end if;
  insert into public.etranom_companions(user_id,kind,bond,lv,xp,name,updated_at)
  values (auth.uid(),p_kind,least(300,greatest(0,coalesce(p_bond,0))),
          least(100,greatest(1,coalesce(p_lv,1))),
          least(5999,greatest(0,coalesce(p_xp,0))),
          left(coalesce(p_name,''),20),now())
  on conflict (user_id) do update set kind=excluded.kind,bond=excluded.bond,
    lv=excluded.lv,xp=excluded.xp,name=excluded.name,updated_at=now();
end $$;
create or replace function public.etranom_missions_sync_v216(
  p_day bigint, p_streak integer, p_done integer)
returns void language plpgsql security definer set search_path = public as $$
declare server_day bigint;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  server_day := floor((extract(epoch from now()) + 12600) / 86400)::bigint;
  insert into public.etranom_missions_v216(user_id,day,streak,done,updated_at)
  values (auth.uid(),server_day,least(3650,greatest(0,coalesce(p_streak,0))),
          least(4,greatest(0,coalesce(p_done,0))),now())
  on conflict (user_id) do update set day=excluded.day,
    streak=excluded.streak, done=excluded.done, updated_at=now();
end $$;
create or replace function public.etranom_wear_sync_v211(
  p_weapon integer, p_armor integer, p_temper integer)
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  insert into public.etranom_gear_wear_v211(user_id,weapon,armor,temper,updated_at)
  values (auth.uid(), least(100,greatest(0,coalesce(p_weapon,100))),
          least(100,greatest(0,coalesce(p_armor,100))),
          least(500,greatest(0,coalesce(p_temper,0))), now())
  on conflict (user_id) do update set weapon=excluded.weapon,
    armor=excluded.armor, temper=excluded.temper, updated_at=now();
end $$;
revoke all on function public.etranom_companion_sync_v208(text,integer,integer,integer,text) from public, anon;
revoke all on function public.etranom_missions_sync_v216(bigint,integer,integer) from public, anon;
revoke all on function public.etranom_wear_sync_v211(integer,integer,integer) from public, anon;
grant execute on function public.etranom_companion_sync_v208(text,integer,integer,integer,text) to authenticated;
grant execute on function public.etranom_missions_sync_v216(bigint,integer,integer) to authenticated;
grant execute on function public.etranom_wear_sync_v211(integer,integer,integer) to authenticated;
commit;
