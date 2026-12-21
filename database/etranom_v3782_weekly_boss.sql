-- ETRANOM weekly boss power rank sync
create table if not exists public.etranom_player_weekly_boss (
  user_id uuid primary key references auth.users(id) on delete cascade,
  weekly_boss_week text,
  power_rank text not null default 'تازه‌وارد',
  updated_at timestamptz not null default now()
);
alter table public.etranom_player_weekly_boss enable row level security;
drop policy if exists etranom_player_weekly_boss_own on public.etranom_player_weekly_boss;
create policy etranom_player_weekly_boss_own on public.etranom_player_weekly_boss
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
