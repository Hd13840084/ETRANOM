-- ETRANOM home furniture party sync
create table if not exists public.etranom_player_home_party (
  user_id uuid primary key references auth.users(id) on delete cascade,
  furniture int[] not null default '{}',
  comfort int not null default 0 check (comfort >= 0),
  updated_at timestamptz not null default now()
);
alter table public.etranom_player_home_party enable row level security;
drop policy if exists etranom_player_home_party_own on public.etranom_player_home_party;
create policy etranom_player_home_party_own on public.etranom_player_home_party
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
