-- ETRANOM achievements badges title sync
create table if not exists public.etranom_player_achievements (
  user_id uuid primary key references auth.users(id) on delete cascade,
  badges int not null default 0 check (badges >= 0),
  title text,
  claimed jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.etranom_player_achievements enable row level security;
drop policy if exists etranom_player_achievements_own on public.etranom_player_achievements;
create policy etranom_player_achievements_own on public.etranom_player_achievements
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
