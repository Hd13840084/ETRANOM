-- ETRANOM etranom_player_relics sync
create table if not exists public.etranom_player_relics (
  user_id uuid primary key references auth.users(id) on delete cascade,
  relic_pieces int not null default 0 check (relic_pieces >= 0),
  relics int not null default 0 check (relics between 0 and 5),
  updated_at timestamptz not null default now()
);
alter table public.etranom_player_relics enable row level security;
drop policy if exists etranom_player_relics_own on public.etranom_player_relics;
create policy etranom_player_relics_own on public.etranom_player_relics
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
