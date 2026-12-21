-- ETRANOM etranom_player_alchemy sync
create table if not exists public.etranom_player_alchemy (
  user_id uuid primary key references auth.users(id) on delete cascade,
  brews int not null default 0 check (brews >= 0),

  updated_at timestamptz not null default now()
);
alter table public.etranom_player_alchemy enable row level security;
drop policy if exists etranom_player_alchemy_own on public.etranom_player_alchemy;
create policy etranom_player_alchemy_own on public.etranom_player_alchemy
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
