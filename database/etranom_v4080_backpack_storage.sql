create table if not exists public.etranom_backpack_storage (
  user_id uuid primary key references auth.users(id) on delete cascade,
  backpack_tier int not null default 0, storage jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.etranom_backpack_storage enable row level security;
drop policy if exists "etranom_backpack_storage_own" on public.etranom_backpack_storage;
create policy "etranom_backpack_storage_own" on public.etranom_backpack_storage
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
