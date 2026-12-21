-- ETRANOM etranom_player_challenges sync
create table if not exists public.etranom_player_challenges (
  user_id uuid primary key references auth.users(id) on delete cascade,
  challenges int not null default 0 check (challenges >= 0),
  chests_claimed int not null default 0 check (chests_claimed >= 0),
  updated_at timestamptz not null default now()
);
alter table public.etranom_player_challenges enable row level security;
drop policy if exists etranom_player_challenges_own on public.etranom_player_challenges;
create policy etranom_player_challenges_own on public.etranom_player_challenges
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
