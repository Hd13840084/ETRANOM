# FPS loader v1410 — paint between module batches

Live v1408: FPS 67 avg67 worst48 in Ren market, reload 53/47.
After entry the loader fetched/executed 248 modules in 6ms
slices yielding setTimeout(0), starving paint.

- Slice budget 6ms -> 3ms, yield through requestAnimationFrame
  + macrotask so a real frame paints between module batches.
- Fetch pool 8 -> 6 after entry; exact order unchanged.
- Entry fix v1409 preserved (watchdog extension to 36s).
- BUILD/main v1410, SW + Telegram URL v1410; bot not live.
- Human-like races: Eron correction 18:14 — brute races too
  human in the 18:12 sheet; balanced sheet pending approval.
  Fully-human atlas was sprite-cut locally but NOT committed or
  applied; brute races are not finalized until approval.

Test `tests/v1410-fps-loader.test.mjs` PASS (main exec 67ms,
entry-cold regression kept). No SQL; Eron/checker untouched.
Live proof owed: exact v1410 cold auto-entry, FPS sustained,
portrait/HUD/body. Sky south 18:30-18:45 disposable scroll only.
