# Supabase Auth incident evidence — 2026-12-26 (Asia/Tehran)

Project ref: oqqhtctqzffglorurdhg. No data deletion, reset, settings change, or SQL rerun performed.

Probes (~10:55 and repeated ~11:15 Tehran):
- GET /auth/v1/health — timeout >12s (earlier disposable signup 522, wrong-password 504)
- GET /auth/v1/settings — timeout >12s
- GET /rest/v1/player_profiles?select=id&limit=1 — timeout >12s (database-backed REST hangs)
- GET /rest/v1/ — fast 401 from gateway only (does not prove database health)
- GET /storage/v1/version — HTTP 200 ~1.1-1.2s
- GET /functions/v1/ — HTTP 404 ~0.57s (gateway answers)

Diagnosis: database-backed Auth + real REST table access hang while Storage/Functions gateway paths answer.
Required recovery: standard Supabase project restart from Dashboard (data preserved), then poll
/auth/v1/health + real table read until healthy, then disposable UI proof:
signup/login/wrong-right/create/reload/delete/recreate/login/reload with timings.
Auth is NOT claimed fixed until that proof passes. Checker hero changes untouched.
