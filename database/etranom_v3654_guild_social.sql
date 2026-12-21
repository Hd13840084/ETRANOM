-- ETRANOM V3654 guild/social sync
create table if not exists public.etranom_player_social (
  user_id uuid primary key references auth.users(id) on delete cascade,
  guild_name text, guild_xp int not null default 0, party_size int not null default 1,
  raid_wins int not null default 0, trades int not null default 0,
  kindness int not null default 0, updated_at timestamptz not null default now()
);
alter table public.etranom_player_social enable row level security;
drop policy if exists etranom_player_social_own on public.etranom_player_social;
create policy etranom_player_social_own on public.etranom_player_social
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
