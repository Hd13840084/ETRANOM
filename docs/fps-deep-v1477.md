# v1477 item2 deep FPS stage3 — severe-gap paint pacing while moving

Eron phone: v1474 failed; FPS previously 50-60, now starts 20-30 and decays to
single digits (2026-12-27 01:00 Tehran). Target: sustained display-maximum
smoothness with 300-500 FPS-equivalent frame-work headroom (~3.3-2.0ms);
visible FPS is capped by phone refresh/browser rAF, badge never faked.

## Root measured in code
Paint pacing never applied while moving: `hero.moving` + rounded hero/camera
position key forced a paint every rAF. On a phone whose raster/composite is
the bottleneck (gap outside JS), painting every frame while moving feeds the
queue faster than it drains — progressive decay. Simulation/input/minimap/
presence still run every rAF; only paint is paced.

## Fix
- Severe pacing: when non-JS gap EMA > 55ms and paint-pace window active,
  paint paced to 30Hz even while moving.
- Action, entrance animation, battle, panel, scene/building/size/DPR/module
  change still force instant paint. Healthy gap never paces.
- Version bumped main BUILD/index meta/preload/script ?v=1477/Telegram.

## Measured (disposable jsdom harness, phone viewport 915x412 DPR2.625)
- Test simulation: severe gap 89 paints/3s, healthy 180 paints/3s.
- Steady city drawImage ~12,270-12,284 per 5s (v1474: 15,384; -20%).
- shadowBlur sets ~2/5s (was 8,068), filter 0 (was 306).
- Backing 1482x667 perfScale 0.72, DOM ~377, canvases 2, intervals 14.
- Harness rAF badge ~61 is jsdom, NOT phone FPS. Phone proof owed.
- Item1 body/label, HUD, fullscreen, entry/save preserved. No SQL.
