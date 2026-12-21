-- ETRANOM etranom_v4099_ui_preferences.sql: owner-only sync table with RLS.
create table if not exists public.etranom_ui_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  menu_section text,
  sound_on boolean not null default true,

  updated_at timestamptz not null default now()
);
alter table public.etranom_ui_preferences enable row level security;
drop policy if exists "etranom_ui_preferences_owner_all" on public.etranom_ui_preferences;
create policy "etranom_ui_preferences_owner_all" on public.etranom_ui_preferences
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
