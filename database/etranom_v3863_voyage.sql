-- ETRANOM etranom_player_voyage sync
create table if not exists public.etranom_player_voyage (
  user_id uuid primary key references auth.users(id) on delete cascade,
  voyages int not null default 0 check (voyages >= 0),
  boat_level int not null default 0 check (boat_level between 0 and 5),
  updated_at timestamptz not null default now()
);
alter table public.etranom_player_voyage enable row level security;
drop policy if exists etranom_player_voyage_own on public.etranom_player_voyage;
create policy etranom_player_voyage_own on public.etranom_player_voyage
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
