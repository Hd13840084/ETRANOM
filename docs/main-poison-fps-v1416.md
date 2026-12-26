# v1416 main-load poison + FPS raster

Live v1415: cold entry OK, FPS5-10 avg10-11; ~35s reload landed on
login "main load failed"; reload auto-entry never recovered, FPS dash.

Served profile (curl): index no-store; main-v1415 482237B immutable,
served bytes identical to repo; a MISSING asset returns 200
text/html SPA fallback (205039B) WITH immutable headers. A main or
module requested before deploy propagation is HTML: nosniff blocks
it as script (onerror) or it syntax-errors, and cache-first SW +
immutable HTTP cache kept serving the poison forever.

Fix: SW caches only content-type-valid JS/images, evicts poisoned
hits and refetches bypassing HTTP cache, cache-name bump purges
existing poison, stable sw.js registration once (no per-version
install/precache cycle). Main retries twice cache-bust on
error/syntax-error only (never after execution); stale error regex
main-v1409 fixed. Loader rejects HTML module text, refetches once,
4ms slices separated by a painted frame.

FPS: perfScale hit floor while EMA>=20 (950k budget); EMA<20 then
switched budget to 320k but perfAdapt returned false at floor, so
rs() never re-ran and ~950k backing resampled every frame. Budget
tier change now resizes. Camera snaps under .6 units so exact-camera
backdrop/plate caches hit idle.

Test v1416 PASS main exec ~62-71ms. No SQL. Eron/checker untouched.
Live owed: exact v1416 cold + reload auto-entry, sustained FPS,
__frameCost1416 canvasW/H, mainRetries1416/poisoned1416 counters.
Sky south 18:30 disposable scroll only, never sign Eron out.
