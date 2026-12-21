-- ETRANOM etranom_player_festival sync
create table if not exists public.etranom_player_festival (
  user_id uuid primary key references auth.users(id) on delete cascade,
  festival_tokens int not null default 0 check (festival_tokens >= 0),
  festival_claimed int not null default 0 check (festival_claimed >= 0),

  updated_at timestamptz not null default now()
);
alter table public.etranom_player_festival enable row level security;
drop policy if exists etranom_player_festival_own on public.etranom_player_festival;
create policy etranom_player_festival_own on public.etranom_player_festival
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
