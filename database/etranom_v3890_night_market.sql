create table if not exists public.etranom_night_market_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  night_buys int not null default 0,
  night_sells int not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.etranom_night_market_progress enable row level security;
drop policy if exists "etranom_night_market_progress_own" on public.etranom_night_market_progress;
create policy "etranom_night_market_progress_own" on public.etranom_night_market_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
