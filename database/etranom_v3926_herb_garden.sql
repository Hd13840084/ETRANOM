create table if not exists public.etranom_herb_garden_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  garden_total int not null default 0,
  potions_brewed int not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.etranom_herb_garden_progress enable row level security;
drop policy if exists "etranom_herb_garden_progress_own" on public.etranom_herb_garden_progress;
create policy "etranom_herb_garden_progress_own" on public.etranom_herb_garden_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
