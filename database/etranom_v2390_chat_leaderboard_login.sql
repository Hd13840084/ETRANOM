-- ETRANOM V2390: global chat, leaderboard, daily login streak (RLS on)
create table if not exists public.etranom_chat_messages (
  id bigint generated always as identity primary key,
  player_name text not null,
  channel text not null default 'global',
  body text not null check (char_length(body) between 1 and 500),
  created_at timestamptz not null default now()
);
create table if not exists public.etranom_leaderboard (
  player_name text primary key,
  score integer not null default 0,
  level integer not null default 1 check (level between 1 and 100),
  wins integer not null default 0,
  updated_at timestamptz not null default now()
);
create table if not exists public.etranom_daily_login (
  player_name text primary key,
  last_login date not null,
  streak integer not null default 1 check (streak >= 1)
);
alter table public.etranom_chat_messages enable row level security;
alter table public.etranom_leaderboard enable row level security;
alter table public.etranom_daily_login enable row level security;
drop policy if exists etranom_chat_read on public.etranom_chat_messages;
create policy etranom_chat_read on public.etranom_chat_messages for select using (true);
drop policy if exists etranom_board_read on public.etranom_leaderboard;
create policy etranom_board_read on public.etranom_leaderboard for select using (true);
