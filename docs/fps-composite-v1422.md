# v1422 FPS composite gate
Live diag v1421: normal FPS6 avg5 js13-24 gap151-176 draw7-10/96k loader done timers12/193; layer=none FPS3 js0.56 gap324 draw3/72k. Backing only 422x211, so scene JS/raster is not root; cost is outside scene (DOM/CSS composite).
Audit: no CSS animations/backdrop-filter; many filters (skillPaint brightness/saturate, drop-shadows), box/text shadows, transitions on HUD; 415 static tags plus module DOM; 12 live intervals, presence 30s, no fast polling; multiple canvases gated v1420.
Fix: body.perf-low1422 only when FPS<20 disables filters/shadows/transitions/animations, contain HUD, content-visibility hidden auth/create/panel. Normal FPS visual unchanged. Entry/races preserved.
Live proof owed parent: diag normal + hudoff/minioff/noent compare, FPS sustained.
