-- ETRANOM V2441 progress sync (run in Supabase project Etranom)
create table if not exists public.etranom_progress (
  user_id uuid primary key,
  region int not null default 1,
  chapter int not null default 0,
  boss_kills int not null default 0,
  guild_points int not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.etranom_progress enable row level security;
