-- ETRANOM etranom_player_library sync
create table if not exists public.etranom_player_library (
  user_id uuid primary key references auth.users(id) on delete cascade,
  knowledge int not null default 0 check (knowledge >= 0),
  studies int not null default 0 check (studies >= 0),
  updated_at timestamptz not null default now()
);
alter table public.etranom_player_library enable row level security;
drop policy if exists etranom_player_library_own on public.etranom_player_library;
create policy etranom_player_library_own on public.etranom_player_library
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
