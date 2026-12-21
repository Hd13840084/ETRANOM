-- ETRANOM V3615 zone progress + materials (run in Supabase SQL editor)
create table if not exists public.etranom_zone_progress(
 user_id uuid primary key, region int not null default 1, zone int not null default 1,
 materials jsonb not null default '{}'::jsonb, companion text,
 updated_at timestamptz not null default now());
alter table public.etranom_zone_progress enable row level security;
do $$ begin
 if not exists(select 1 from pg_policies where tablename='etranom_zone_progress' and policyname='own zone progress') then
  create policy "own zone progress" on public.etranom_zone_progress
  for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
 end if; end $$;
