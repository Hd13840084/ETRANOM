-- ETRANOM V2491 economy sync (run in Supabase SQL editor)
create table if not exists public.etranom_economy (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.etranom_economy enable row level security;
drop policy if exists etranom_economy_own on public.etranom_economy;
create policy etranom_economy_own on public.etranom_economy
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
