# v1394 — Live v1393 faults fixed at root (before interiors section)

Parent live gate v1393 (exact link, saved login, Ash City near blue
gate/Arden guardhouse, short walk): keyboard FIXED, hero stops beside
props, no navy strip, FPS avg 65–68 dips 56/58 worst 48. Five faults:

1. **Ring still detached bright on roof/arch + second ring at Arden +
   fragmented body behind gate.** Three roots, all in the LIVE paths
   (v1393 fixed dead index paths): (a) map-root `runStatic1245`
   repainted `drawHeroRing()` full-bright ON TOP of the faded front
   piece; (b) final-draw ring reset `globalAlpha=1`, defeating the
   v1393 fade wrapper (wrapper removed); (c) live `nearRing()` still
   drew the NPC target ring at Arden's feet (settlement also called
   `nearRing()` twice). Now exactly one hero ring, drawn in the hero
   depth pass (map-root heroEnt; index city/settlement/region hero
   ents), ring respects caller alpha, front piece fades over
   ring+body together, never repainted above building/gate/NPC.
   Fragmented body: front piece was redrawn WHOLE from the 35%
   low-res piece over the static layer; now the exact full piece
   redraws clipped to hero bounds (identical pixels outside the
   body, cheaper raster).
2. **Double hero label first frame** (`Eron` + `Eron • سطح ۳`):
   map-root label queue returned `undefined`, so the world plate
   queued AND index direct-painted the screen plate. Single stamp:
   world hero plate swallowed (return true, never queued), screen
   plate returns false unqueued so the index direct plate is sole
   painter + stamp; final-draw label guard same rule for
   fallback+final paths.
3. **Specks/blob/panels:** green/red grid panels = low-res front-piece
   panel mismatch (fixed in 1). Mira black blob: stacked twin
   foot-shadow layers (v236 over v229) — one layer now. Measured:
   world-kit barrel/crates atlas alpha is clean binary, dark pixels
   are the barrel's own shading, and those props are not the live
   baked barrels; black specks near baked barrels and coloured
   pixels under Nara's feet are not separately identifiable in code
   — not invented, recheck live (front-panel fix may clear them).
4. **FPS dips/worst:** displayed worst/low included boot/module-load
   warmup samples in the 10s window (first frame 10). Warmup (first
   3s) + 800ms after scene change excluded; no avg/worst until 30
   sustained samples; real dips after warmup still count. Front
   redraw clipped to hero bounds removes per-frame whole-piece
   raster behind buildings/gates. Repo cannot prove FPS ≥60.
5. **Minimap tofu first frame:** cached minimap bg baked labels
   before Vazirmatn was ready and the cache key never invalidated.
   Font state in both cache keys (index + final interior), Tahoma
   fallback readable meanwhile, bg rebuilds when the font arrives.

## States
- Repo: `tests/v1394-live-faults.test.mjs` PASS (real final-draw
  ring/label/minimap execution with recording ctx, extracted
  map-root label queue + nearRing, extracted fpsStats warmup/dips,
  11 inline scripts parse).
- Supabase: no SQL run (old SQL never rerun).
- Live: NOT yet proven. Exact link
  https://etranom.pages.dev/?v=2026-12-26-etranom-v1394 — parent
  strict gate: one ring faded with body behind guardhouse/gate/NPC,
  no second ring at Arden, single hero label first frame, specks/
  panels, FPS ≥60 sustained (worst after warmup), minimap labels
  readable first frame. Then interiors section (approved order).
  Eron/checker untouched.
