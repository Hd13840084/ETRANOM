-- ETRANOM V2511 endgame sync (run in Supabase SQL editor)
create table if not exists public.etranom_endgame (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.etranom_endgame enable row level security;
drop policy if exists etranom_endgame_own on public.etranom_endgame;
create policy etranom_endgame_own on public.etranom_endgame
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
