# v1376 audit-root fixes

Audit of v1374 found deeper roots beyond v1375 final-draw layer:

- `animation-frames-v1373.js` executes before deferred `animation-frames-v1370.js`; its predecessor `P` was captured once as null, so pose/proportion/customBody/fit/attack stayed null after the chain arrived. Non-gunner compose could throw before cache set every frame (FPS killer), and audit threw.
- Portrait camera fixed view width 1320 made a 104-unit hero about 31px on a 390px phone.
- Missing NPC cell returned true, suppressing interior fallback and leaving permanent shadow-only NPCs.
- Sky inn/region guard shared one cell; unused sky cells 8/11 now used.
- Attack spawn frame was 134 while release frame is 130.
- Duplicate custom-body preload; slow perf adaptation; smoothing always high.

v1376:
- Lazy predecessor `P()` in animation1373; real-order test loads 1373 first, predecessor later, then attack/custom/proportion/fit resolve. Spawn frame exact 130.
- Null guards for custom body/tint in danger compose.
- `drawNpc1370` missing cell returns false so fallback can draw.
- Portrait camera by hero screen height: outdoor z≈.62, interior z≈.66; 390px phone hero ≈64.5px instead of 31px.
- Faster perf adaptation (1.5s windows, -.06 sustained-low step), smoothing medium below FPS47, duplicate preload removed.
- Test `tests/v1376-load-order-portrait.test.mjs` passed; inline syntax passed.

Honest limits: live/phone/FPS60/auth/sky proof still parent live work. Animation final body remains unified sprite pose/bob/sway/lean, not separate painted limb frames for every combination. NPC path distinctness/waypoints and duplicate settlement/guest bodies remain open. Checker untouched, no SQL.
