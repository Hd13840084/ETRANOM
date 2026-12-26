# v1414 FPS raster root

Live v1413: cold/reload auto-entry OK, body/HUD/NPC complete, FPS avg12-13 worst8 after 45s, reload avg12 worst8. Loader speed was not root.

Profile (node harness, main + inline + animation + all 249 modules executed, interior market idle, 1920x1080): JS frame 0.93ms/frame, ~4 drawImage/frame in stub (plate not decoded in harness), simMs 0.07, sceneMs 0.15. JS is not the bottleneck; raster is.

Root counted in code:
- Interior backdrop: 1056x1320 plate + mirrored margins resampled with smoothing over the full backing canvas every frame, no cache.
- Adaptation could not go light: sharp-floor pixel budget 950k + DPR floor .38 kept ~1M backing pixels even at sustained FPS12; perfScale floor .38 large / .45 small.

Fix:
- Sustained EMA FPS<20: pixel budget 320k, perfScale floor .22 large/.30 small, DPR floor .22/.30. Clarity returns via existing EMA>=45 scale-up.
- Interior backdrop cached per exact building/camera/backing size, blitted 1:1 with smoothing off; camera move repaints exactly as before. Smoothing low under FPS25.
- Outside plate warming only when FPS>=40, else retry 30s.
- `window.__frameCost1414` now records canvasW/H, dpr, viewW, scene beside scene/sim/total/gap/loader.

Entry/races untouched. No SQL. Eron/checker untouched.
Live owed: exact v1414 cold/reload auto-entry, sustained FPS>=60 after warmup, portrait/HUD/body, backdrop cache builds idle=1.
