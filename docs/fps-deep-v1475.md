# v1475 deep FPS stage 1 (item 2)

Eron 2026-12-27 00:46: v1474 still hangs on phone. Local Chromium
cannot start in this VM (WebGL domain policy), so profile = jsdom
harness, disposable account, real game code, phone viewport
915x412 DPR2.625, images stubbed ready, canvas ops counted.
JS/raster on phone not reproduced; costs ranked by measured ops.

## Measured v1474 steady city (per 5s, ~612 frames)
- drawImage 15384 (25/frame), dest area ~497k px/frame
  (static-layer blit dominates area)
- shadowBlur sets 8068 (13/frame), filter sets 306
- drawCity 425 ops/frame; NPC 8.9/frame x19 ops (body+head
  clip), fountain 74 vector ops/frame, cats/props/labels rest
- DOM mutations 29/5s, intervals 14, minimap 2/s: not roots
- Delayed loads: settlement plates decode at 45/60/75s,
  houses atlas 33MiB background-warmed, ground cache kept 6
  2048px canvases, piece cache unbounded

## Fix
- NPC body+enlarged head composed once per NPC/size at 2x;
  per frame one drawImage, no clip (pixels/transform same)
- Fountain water pre-rendered 12-frame sprite cycle;
  per frame one drawImage (was 74 vector ops)
- shadowBlur/filter state writes only when actually set
- Ground cache 6->2, piece cache bounded 48
- Settlement warm 45-75s -> 90-150s and only sustained FPS>=50
  (gate warm still immediate); houses atlas never
  background-warmed (outside entry loads on demand)

## Measured v1475 steady (per 5s)
- drawImage 13201 (-14%), shadow sets 8068->2, filter 306->0
- Tests fps-deep-v1475 + hud-responsive-v1473 PASS
- Item1 body/label, HUD, fullscreen, entry/save preserved
- Phone proof still owed; stage 2 continues
