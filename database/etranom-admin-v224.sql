-- ETRANOM v224: admin panel with server-checked roles and audit log.
-- Grant a role ONLY from the Supabase dashboard SQL editor, e.g.:
-- insert into public.etranom_admin_roles_v224(user_id, role)
-- select user_id, 'owner' from public.player_profiles
--  where lower(display_name) = lower('Eron');
begin;
create table if not exists public.etranom_admin_roles_v224 (
  user_id uuid primary key,
  role text not null default 'admin' check (role in ('admin','owner')),
  created_at timestamptz not null default now()
);
create table if not exists public.etranom_admin_audit_v224 (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid not null,
  action text not null,
  target text,
  detail text,
  created_at timestamptz not null default now()
);
create table if not exists public.etranom_bans_v224 (
  user_id uuid primary key,
  reason text,
  banned_by uuid,
  created_at timestamptz not null default now()
);
alter table public.etranom_admin_roles_v224 enable row level security;
alter table public.etranom_admin_audit_v224 enable row level security;
alter table public.etranom_bans_v224 enable row level security;
-- No direct client policies: all access goes through security-definer RPCs.

create or replace function public.etranom_v224_require_admin()
returns text language plpgsql security definer set search_path = public as $$
declare r text;
begin
  select role into r from public.etranom_admin_roles_v224
   where user_id = auth.uid();
  if r is null then raise exception 'admin role required'; end if;
  return r;
end $$;

create or replace function public.etranom_v224_admin_status()
returns jsonb language plpgsql security definer set search_path = public as $$
declare r text;
begin
  select role into r from public.etranom_admin_roles_v224
   where user_id = auth.uid();
  if r is null then return jsonb_build_object('is_admin', false); end if;
  return jsonb_build_object('is_admin', true, 'role', r,
    'heroes', coalesce((select jsonb_agg(jsonb_build_object(
        'name', p.display_name, 'level', p.player_level,
        'class_name', p.player_class,
        'banned', exists(select 1 from public.etranom_bans_v224 b
                          where b.user_id = p.user_id))
        order by p.created_at desc)
      from (select * from public.player_profiles
             order by created_at desc limit 30) p), '[]'::jsonb),
    'audit', coalesce((select jsonb_agg(jsonb_build_object(
        'action', a.action, 'target', a.target, 'detail', a.detail,
        'at', to_char(a.created_at,'YYYY-MM-DD HH24:MI'))
        order by a.created_at desc)
      from (select * from public.etranom_admin_audit_v224
             order by created_at desc limit 30) a), '[]'::jsonb));
end $$;

create or replace function public.etranom_v224_admin_grant_coins(
  p_hero_name text, p_coins bigint)
returns jsonb language plpgsql security definer set search_path = public as $$
declare rid uuid;
begin
  perform public.etranom_v224_require_admin();
  if p_coins = 0 or abs(p_coins) > 1000000 then
    raise exception 'bad coins'; end if;
  select user_id into rid from public.player_profiles
   where lower(display_name) = lower(trim(p_hero_name)) limit 1;
  if rid is null then raise exception 'hero not found'; end if;
  perform public.etranom_v203_adjust(rid, null, 0, p_coins, 0);
  insert into public.etranom_admin_audit_v224(admin_id, action, target, detail)
  values (auth.uid(), 'grant_coins', p_hero_name, p_coins::text);
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.etranom_v224_admin_ban(
  p_hero_name text, p_ban boolean, p_reason text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare rid uuid;
begin
  perform public.etranom_v224_require_admin();
  select user_id into rid from public.player_profiles
   where lower(display_name) = lower(trim(p_hero_name)) limit 1;
  if rid is null then raise exception 'hero not found'; end if;
  if rid = auth.uid() then raise exception 'cannot ban yourself'; end if;
  if p_ban then
    insert into public.etranom_bans_v224(user_id, reason, banned_by)
    values (rid, left(coalesce(p_reason,''),120), auth.uid())
    on conflict (user_id) do update
      set reason = excluded.reason, banned_by = excluded.banned_by;
  else
    delete from public.etranom_bans_v224 where user_id = rid;
  end if;
  insert into public.etranom_admin_audit_v224(admin_id, action, target, detail)
  values (auth.uid(), case when p_ban then 'ban' else 'unban' end,
          p_hero_name, left(coalesce(p_reason,''),120));
  return jsonb_build_object('ok', true);
end $$;
revoke all on function public.etranom_v224_require_admin() from public;
revoke all on function public.etranom_v224_admin_status() from public;
revoke all on function public.etranom_v224_admin_grant_coins(text,bigint) from public;
revoke all on function public.etranom_v224_admin_ban(text,boolean,text) from public;
grant execute on function public.etranom_v224_admin_status() to authenticated;
grant execute on function public.etranom_v224_admin_grant_coins(text,bigint) to authenticated;
grant execute on function public.etranom_v224_admin_ban(text,boolean,text) to authenticated;
commit;
