-- ETRANOM V2851 player progress sync (run in Supabase project Etranom)
create table if not exists public.etranom_player_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  progress jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.etranom_player_progress enable row level security;
drop policy if exists "own progress select" on public.etranom_player_progress;
create policy "own progress select" on public.etranom_player_progress for select using (auth.uid() = user_id);
drop policy if exists "own progress upsert" on public.etranom_player_progress;
create policy "own progress upsert" on public.etranom_player_progress for insert with check (auth.uid() = user_id);
drop policy if exists "own progress update" on public.etranom_player_progress;
create policy "own progress update" on public.etranom_player_progress for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
