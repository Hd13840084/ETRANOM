-- ETRANOM companion evolution mount training guild shop sync
create table if not exists public.etranom_player_companion_shop (
  user_id uuid primary key references auth.users(id) on delete cascade,
  companion_evolution int not null default 0 check (companion_evolution between 0 and 3),
  mount_training int not null default 0 check (mount_training between 0 and 10),
  guild_coins int not null default 0 check (guild_coins >= 0),
  updated_at timestamptz not null default now()
);
alter table public.etranom_player_companion_shop enable row level security;
drop policy if exists etranom_player_companion_shop_own on public.etranom_player_companion_shop;
create policy etranom_player_companion_shop_own on public.etranom_player_companion_shop
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
