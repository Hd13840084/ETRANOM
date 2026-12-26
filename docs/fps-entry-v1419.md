# v1419 FPS frame + cold entry
Live v1418: cold entry 15-30s, FPS avg13-15 worst8 interior 60s, reload immediate FPS13-14.
Profile: JS frame ~0.93ms (harness, 249 modules); backing at perfScale .72 start on 1920x1080 = 1,074,954px resampled, adapt-down realloc+backdrop rebuilds; loader 16ms macrotask slices starved rAF; warm decode started on modules-done even at FPS13; SW precache at 45s batches of 4 competed in measurement window; combat tick1255 second rAF + two full-screen overlay canvases composited every frame in safe interior; backdrop cache key 1px micro-drift rebuilds.
Cold root: versioned main filename races deploy propagation (HTML fallback), retry backoff to ~31s.
Fix: stable assets/main.js?v=1419 with previous main-v1418 fallback on error + fast retry; large-screen perfScale start .40 (331,776px backing, phone .72), clarity returns faster at EMA>=55; loader 8ms slices yielding to painted frame (50ms cap); warm only FPS>=40; SW precache 180s batches of 2; safe-scene idle combat tick early-out (HUD 1Hz) + overlay/world canvases hidden; backdrop key 2px quantize; __frameCost1419 backingPx/overlayHidden.
Entry/races preserved. No SQL. Eron/checker untouched, no sign-out.
Live owed exact v1419 cold (may badge v1418 via fallback during propagation, reload v1419) + reload entry, FPS sustained 60s, __frameCost1419.
