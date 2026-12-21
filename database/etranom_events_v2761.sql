-- ETRANOM V2761 guild war/world boss/season (run in Supabase project Etranom)
create table if not exists public.etranom_events(user_id uuid primary key, guild_score int not null default 0, boss_hits int not null default 0, season_points int not null default 0, updated_at timestamptz not null default now());
alter table public.etranom_events enable row level security;
drop policy if exists etranom_events_own on public.etranom_events;
create policy etranom_events_own on public.etranom_events for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
