-- ETRANOM hidden places and weekly mission sync
create table if not exists public.etranom_player_hidden (
  user_id uuid primary key references auth.users(id) on delete cascade,
  hidden_region_count int not null default 0, weekly_done int not null default 0, secret_chests int not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.etranom_player_hidden enable row level security;
drop policy if exists etranom_player_hidden_own on public.etranom_player_hidden;
create policy etranom_player_hidden_own on public.etranom_player_hidden
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
