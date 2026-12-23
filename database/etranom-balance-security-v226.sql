-- ETRANOM v226: server-side save validation helper and security audit.
-- Read-only validation: never rewrites a player's save by itself.
begin;
create table if not exists public.etranom_security_audit_v226 (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  finding text not null,
  detail jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
alter table public.etranom_security_audit_v226 enable row level security;
-- No direct client policy; admins read through the v224 admin RPC family.

create or replace function public.etranom_v226_validate_save(p_save jsonb)
returns jsonb language plpgsql immutable as $$
declare city jsonb := coalesce(p_save->'ashCityV150','{}'::jsonb);
  findings text[] := '{}';
begin
  if coalesce((city->>'lv')::numeric,1) not between 1 and 100 then
    findings := findings || 'level_out_of_range'; end if;
  if coalesce((city->>'coins')::numeric,0) not between 0 and 999999999 then
    findings := findings || 'coins_out_of_range'; end if;
  if coalesce((city->>'atkBonus')::numeric,0) not between 0 and 5000 then
    findings := findings || 'atk_bonus_out_of_range'; end if;
  if coalesce((city->>'defBonus')::numeric,0) not between 0 and 5000 then
    findings := findings || 'def_bonus_out_of_range'; end if;
  return jsonb_build_object('ok', cardinality(findings)=0,
                            'findings', to_jsonb(findings));
end $$;
revoke all on function public.etranom_v226_validate_save(jsonb) from public;
grant execute on function public.etranom_v226_validate_save(jsonb) to authenticated;
commit;
