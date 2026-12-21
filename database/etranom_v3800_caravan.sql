-- ETRANOM etranom_player_caravan sync
create table if not exists public.etranom_player_caravan (
  user_id uuid primary key references auth.users(id) on delete cascade,
  caravans int not null default 0 check (caravans >= 0),
  guard_level int not null default 0 check (guard_level between 0 and 5),
  updated_at timestamptz not null default now()
);
alter table public.etranom_player_caravan enable row level security;
drop policy if exists etranom_player_caravan_own on public.etranom_player_caravan;
create policy etranom_player_caravan_own on public.etranom_player_caravan
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
