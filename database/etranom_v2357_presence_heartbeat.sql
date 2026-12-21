-- ETRANOM V2357 presence heartbeat + player position (Supabase project Etranom)
create table if not exists public.etranom_presence_heartbeat (
  user_id uuid primary key,
  display_name text not null default 'Eron',
  area text not null default 'ash_city',
  pos_x double precision not null default 0.5,
  pos_y double precision not null default 0.58,
  inside text,
  updated_at timestamptz not null default now()
);
alter table public.etranom_presence_heartbeat enable row level security;
drop policy if exists "presence read all" on public.etranom_presence_heartbeat;
create policy "presence read all" on public.etranom_presence_heartbeat for select using (true);
drop policy if exists "presence upsert own" on public.etranom_presence_heartbeat;
create policy "presence upsert own" on public.etranom_presence_heartbeat for insert with check (auth.uid() = user_id);
drop policy if exists "presence update own" on public.etranom_presence_heartbeat;
create policy "presence update own" on public.etranom_presence_heartbeat for update using (auth.uid() = user_id);
