-- ETRANOM V2791 daily reward + level
create table if not exists public.etranom_daily_rewards(user_id uuid primary key,last_claim date,level int default 1,gold int default 0,updated_at timestamptz default now());
alter table public.etranom_daily_rewards enable row level security;
