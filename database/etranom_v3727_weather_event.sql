-- ETRANOM daily weather and world event claims sync
create table if not exists public.etranom_daily_world_claims (
  user_id uuid primary key references auth.users(id) on delete cascade,
  weather_claim_day text,
  event_claim_day text,
  events_done int not null default 0 check (events_done >= 0),
  updated_at timestamptz not null default now()
);
alter table public.etranom_daily_world_claims enable row level security;
drop policy if exists etranom_daily_world_claims_own on public.etranom_daily_world_claims;
create policy etranom_daily_world_claims_own on public.etranom_daily_world_claims
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
