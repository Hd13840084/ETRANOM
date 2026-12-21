-- ETRANOM login calendar offline reward sync
create table if not exists public.etranom_player_login_rewards (
  user_id uuid primary key references auth.users(id) on delete cascade,
  calendar_day int not null default 0 check (calendar_day between 0 and 7),
  last_claim date,
  offline_last timestamptz,
  updated_at timestamptz not null default now()
);
alter table public.etranom_player_login_rewards enable row level security;
drop policy if exists etranom_player_login_rewards_own on public.etranom_player_login_rewards;
create policy etranom_player_login_rewards_own on public.etranom_player_login_rewards
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
