create table if not exists public.etranom_ash_city_district_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  current_district text, district_visits int not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.etranom_ash_city_district_progress enable row level security;
drop policy if exists "etranom_ash_city_district_progress_own" on public.etranom_ash_city_district_progress;
create policy "etranom_ash_city_district_progress_own" on public.etranom_ash_city_district_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
