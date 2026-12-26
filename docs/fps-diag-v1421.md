# v1421 FPS diagnostics + layer bisect
Live v1420: instant entry, sharp, FPS avg10 worst6 despite overlay/cache/prescale.
- `?diag=1` badge appends backing, JS totalMs vs gapMs (raster/composite/other),
  draw calls + dest area per frame, loader executed/done, live intervals/timeouts.
  Draw/timer counters wrap prototypes in main before modules load; __frameCost1421.
- Layer bisect: `?layer=none` fill-only, `noent` skips hero repaint/label,
  `hudoff` hides HUD DOM, `minioff` skips minimap. Compare FPS per layer live.
- Fixes: desynchronized main canvas, pixelated upscale under perfScale<.45,
  loader macrotask yield + 16ms slices while FPS<20 (rAF yield stretched
  249-module execution across the whole measurement window at FPS10).
Entry/races preserved. No SQL. Live proof owed: diag badge values + layer FPS.
