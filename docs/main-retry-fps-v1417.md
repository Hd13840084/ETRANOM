# v1417 cold main retry + FPS tier resize
Live v1416: cold main load failed 45s, reload entered FPS6 avg5 worst4, sky indicator absent indoors.
Served profile 18:32 Tehran: index no-store v1416, main-v1416 application/javascript immutable, sw.js max-age=0 must-revalidate — deploy had propagated by check time. Root: cold request raced propagation, SPA-fallback HTML poisoned main URL; v1416 retries (2, immediate) all landed inside propagation window and exhausted. Fix: 8 cache-bust retries with 0.7-6s backoff (~31s), watchdog deadline extends to 65s while retry pending, never after main executed.
FPS root: v1416 budget-tier change was consumed without resize when inside 500ms window, backing stayed ~950k. Tier change now always resizes to 320k budget.
Test v1417 PASS. No SQL. Eron/checker untouched, no sign-out.
Live owed exact v1417 cold+reload auto-entry, FPS sustained, sky south disposable scroll only.
