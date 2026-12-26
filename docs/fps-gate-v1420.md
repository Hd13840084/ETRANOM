# v1420 FPS bisect/gate
Live v1419: instant cold/reload entry, sharp, body/HUD/races complete, FPS avg10 worst6 sustained 60s in Ren market.
Bisect vs main-only FPS67 (v1408): only a few rAF loops exist (main frame, combat tick1255, loader/panel helpers); JS frame ~0.93ms in harness with 249 modules, so root is raster/composite/DOM, not module JS. Exact costly hooks found:
1. Overlay creation-after-toggle: v1419 hid rtCanvas1255/worldCanvas1257 only on idle-state change; worldCanvas is created ~1.2s after module load, after the toggle, so a visible 1920x1080 transparent layer composited every frame in market. Same risk rtCanvas.
2. Node canvas/chip interval ran in every scene; nodes exist only outside/sky/zone.
3. Interior backdrop key quantized x0/y0 by 2 but x1/y1 at 1px: micro camera drift rebuilt full backdrop+margins resample. Plate cache keyed exact camera: walking rebuilt every frame.
4. Hero gunner source 468px and NPC cells 448px downscaled to ~46-64 backing px every frame (x3 bodies) in software raster; race draw forced smoothing high.
5. updateBar1255/hudTidy wrote DOM styles every tick even unchanged; findNear interval duplicated frame 180ms scan (40 wrappers).
Fix: actual overlay display enforced every tick + creation starts hidden; node canvas hidden/gated by scene, chip work skipped safe scenes; overlay/node backing follows main DPR ratio; backdrop+plate overscan cache (paint view+48 backing px margin, blit shifted by exact delta, rebuild only past 32px drift, identical pixels); one-time 256px prescale hero/NPC (bbox/sole/head scaled exact, >3x display backing, sharp); smoothing tier by FPS; DOM writes only on change; findNear interval stale-frame backstop only; __frameCost1420 backHits/plateHits/overlayDisplay/worldDisplay/nodeCanvasHidden.
Entry/races/visual preserved: stable main.js?v=1420, fallback main.js?v=1419, changed modules ?v=1420, SW cache v1420. No SQL. Eron/checker untouched, no sign-out.
Test tests/v1420-fps-gate.test.mjs PASS: executing plate/backdrop cache (build once across micro moves, exact shifted blit, rebuild past drift), syntax changed JS + 12 inline.
Live owed exact v1420: cold/reload entry timing, FPS 15/30/45/60s + reload, body/HUD/sharpness/races, __frameCost1420 (overlayDisplay/worldDisplay none in market, backBuilds flat idle, backHits rising).
