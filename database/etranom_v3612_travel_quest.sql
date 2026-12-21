-- ETRANOM V3612-V3614 travel + quest tracker state
create table if not exists public.etranom_travel_quest (
  user_id uuid primary key references auth.users(id) on delete cascade,
  region int not null default 1 check (region between 1 and 10),
  objective text not null default '',
  updated_at timestamptz not null default now()
);
alter table public.etranom_travel_quest enable row level security;
drop policy if exists etranom_travel_quest_own on public.etranom_travel_quest;
create policy etranom_travel_quest_own on public.etranom_travel_quest
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
