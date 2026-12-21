create table if not exists public.etranom_ui_preferences_v4126 (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.etranom_ui_preferences_v4126 enable row level security;
drop policy if exists "etranom_ui_preferences_v4126_own" on public.etranom_ui_preferences_v4126;
create policy "etranom_ui_preferences_v4126_own" on public.etranom_ui_preferences_v4126
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
