-- ETRANOM V2358 presence heartbeat index (Supabase project Etranom)
-- Run after etranom_v2357_presence_heartbeat.sql
create index if not exists etranom_presence_heartbeat_updated_idx
  on public.etranom_presence_heartbeat (updated_at desc);
create index if not exists etranom_presence_heartbeat_area_idx
  on public.etranom_presence_heartbeat (area, updated_at desc);
