-- ETRANOM etranom_player_endgame sync
create table if not exists public.etranom_player_endgame (
  user_id uuid primary key references auth.users(id) on delete cascade,
  season_score int not null default 0, season_tier int not null default 0, nightmare_wins int not null default 0, legendary_forged int not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.etranom_player_endgame enable row level security;
drop policy if exists etranom_player_endgame_own on public.etranom_player_endgame;
create policy etranom_player_endgame_own on public.etranom_player_endgame
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
