-- ETRANOM V2411-V2415: bank, pet, guild donations, arena season, treasure digs
create table if not exists public.etranom_player_economy (
  user_id uuid primary key references auth.users(id) on delete cascade,
  bank_gold bigint not null default 0 check (bank_gold >= 0),
  pet_level int not null default 1 check (pet_level >= 1),
  pet_xp int not null default 0 check (pet_xp >= 0),
  guild_xp int not null default 0 check (guild_xp >= 0),
  season_claimed int not null default 0 check (season_claimed between 0 and 3),
  dig_attempts int not null default 0 check (dig_attempts >= 0),
  updated_at timestamptz not null default now()
);
alter table public.etranom_player_economy enable row level security;
drop policy if exists etranom_economy_own on public.etranom_player_economy;
create policy etranom_economy_own on public.etranom_player_economy
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
