-- ETRANOM v221: achievements and ash professions mirror
begin;
create table if not exists public.etranom_ach_prof_v221 (
  user_id uuid primary key,
  counters jsonb not null default '{}'::jsonb,
  achievements jsonb not null default '{}'::jsonb,
  professions jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.etranom_ach_prof_v221 enable row level security;
drop policy if exists etranom_ach_prof_v221_own on public.etranom_ach_prof_v221;
create policy etranom_ach_prof_v221_own on public.etranom_ach_prof_v221
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
commit;
