-- ETRANOM V2501 social sync (run in Supabase SQL editor)
create table if not exists public.etranom_social (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.etranom_social enable row level security;
drop policy if exists etranom_social_own on public.etranom_social;
create policy etranom_social_own on public.etranom_social
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
