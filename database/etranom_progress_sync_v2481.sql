-- ETRANOM V2481 progress sync (run in Supabase SQL editor)
create table if not exists public.etranom_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  level int not null default 1 check (level between 1 and 100),
  xp int not null default 0, gold bigint not null default 0,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.etranom_progress enable row level security;
drop policy if exists etranom_progress_own on public.etranom_progress;
create policy etranom_progress_own on public.etranom_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
