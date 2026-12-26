# v1476 deep FPS stage 2 (item 2)

Profile method/limits as docs/fps-deep-v1475.md.

## Fix
- Canvas context: dropped `desynchronized:true`. On Android
  Chrome a desynchronized canvas can fall back to CPU raster
  without a GPU composite layer; full-screen static blit + HUD
  composite then collapse seconds after entry. Standard
  alpha:false GPU-composited canvas, pixels identical.
- Living sprite resample capped at medium (hero/NPC/drawFrame):
  high-quality resample per sprite per frame is a phone raster
  cost; at <=112px bodies medium is visually identical.
- Living cull exact: feet 170px above view top drew whole
  NPC/cat/prop off-screen; body rises from feet, so -20 north
  margin is exact, +90 south keeps bodies entering from below.

## Measured (per 5s steady city)
- drawImage 15384 (v1474) -> 13201 (v1475) -> 12331 (v1476),
  -20% total; shadow sets 8068->~0, filter 306->0
- Tests fps-deep-v1476 + hud-responsive-v1473 PASS
- Phone proof still owed; stage 3 continues
