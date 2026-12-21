-- ETRANOM V2580: fountain heal + building service log (RLS, owner-only)
create table if not exists public.etranom_service_log (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  service text not null check (service in ('fountain','smith','inn','alchemy')),
  gold_delta integer not null default 0,
  hp_delta integer not null default 0,
  created_at timestamptz not null default now()
);
alter table public.etranom_service_log enable row level security;
drop policy if exists etranom_service_log_owner on public.etranom_service_log;
create policy etranom_service_log_owner on public.etranom_service_log
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create index if not exists etranom_service_log_user_time
  on public.etranom_service_log (user_id, created_at desc);
