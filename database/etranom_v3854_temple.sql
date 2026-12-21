-- ETRANOM etranom_player_temple sync
create table if not exists public.etranom_player_temple (
  user_id uuid primary key references auth.users(id) on delete cascade,
  prayers int not null default 0 check (prayers >= 0),
  donated int not null default 0 check (donated >= 0),
  reputation int not null default 0 check (reputation >= 0),
  updated_at timestamptz not null default now()
);
alter table public.etranom_player_temple enable row level security;
drop policy if exists etranom_player_temple_own on public.etranom_player_temple;
create policy etranom_player_temple_own on public.etranom_player_temple
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
