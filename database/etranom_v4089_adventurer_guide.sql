create table if not exists public.etranom_adventurer_guide (
  user_id uuid primary key references auth.users(id) on delete cascade,
  guide_claimed jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.etranom_adventurer_guide enable row level security;
drop policy if exists "etranom_adventurer_guide_own" on public.etranom_adventurer_guide;
create policy "etranom_adventurer_guide_own" on public.etranom_adventurer_guide
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
