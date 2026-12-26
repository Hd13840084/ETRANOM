# v1478 item2 — exact badge + display ceiling + gate throttle + 120s leak profile

Eron: visible phone FPS previously 50-60, now starts 20-30 decays to single
digits; wants exact number and visible 417. Honest physics: visible FPS is
capped by panel refresh/rAF cadence. If panel is 60/90/120Hz, visible 417 is
impossible; no uncapped invisible render loop (heat/throttle), no fake badge.
Engineering target: sustained display maximum with 300-500-equivalent
frame-work headroom (3.3-2.0ms).

## Badge (exact, compact, 500ms update, no layout cost)
`FPS 60 ~60 ↓58 • 2.4ms • توان 417 • سقف 60 • v1478`
- FPS/~avg/↓worst = exact visible/display FPS from rAF count.
- ms = EMA of real frame JS work (update+draw submission measured around
  frame() via performance.now + queueMicrotask). GPU/composite time is NOT
  included and not claimed.
- توان = round(1000/ms) capacity/headroom, clearly distinguished, never
  presented as visible FPS.
- سقف = display ceiling detected from fastest rAF cadence.

## Leak/accumulation profile (disposable jsdom, 915x412 DPR2.625, 120s, movement)
Samples entry/10/30/60/90/120s: DOM 378->377 stable, canvases 2, intervals
14 stable, timeouts stop growing (247 at 90s and 120s), plate builds 2,
frame JS 1.25/1.32/1.04/0.97/1.15ms stable, badge توان 847/794/917/909/926,
zero errors. No JS-side growth reproduced; phone decay is therefore
raster/composite/decoded-image pressure, addressed in v1475 (sprite
composition, cache bounds, warm gating), v1476 (GPU canvas, medium resample,
exact cull), v1477 (severe-gap 30Hz paint pacing while moving).
Harness JS ~1.1ms is already inside 300-500-equivalent budget; remaining
phone gap is outside JS. jsdom is not phone proof.

## Fix this stage
gateCanvases1424 ran querySelectorAll('canvas')+sceneInfo twice per rAF in
the second combat loop. Full gate now only on scene/busy change or 500ms
recheck (module canvas reattach still caught); cached result otherwise.
Item1 body/label, HUD, entry/save preserved. No SQL, Eron untouched.
Phone sustained proof still owed; item2 unticked.
