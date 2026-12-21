-- ETRANOM V2421-V2430 workshop/travel progress sync (RLS)
create table if not exists public.etranom_workshop_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  armor_level int not null default 0,
  durability int not null default 100,
  chests_opened int not null default 0,
  bounty_claimed int not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.etranom_workshop_progress enable row level security;
drop policy if exists "own workshop progress" on public.etranom_workshop_progress;
create policy "own workshop progress" on public.etranom_workshop_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
