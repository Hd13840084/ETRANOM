-- ETRANOM V3645 settlements + professions sync
create table if not exists public.etranom_player_settlement (
  user_id uuid primary key references auth.users(id) on delete cascade,
  settlement text, visits int not null default 0,
  professions jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.etranom_player_settlement enable row level security;
drop policy if exists etranom_player_settlement_own on public.etranom_player_settlement;
create policy etranom_player_settlement_own on public.etranom_player_settlement
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
