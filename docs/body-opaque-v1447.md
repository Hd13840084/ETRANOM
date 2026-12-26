# v1447 body opaque whole-cell (2026-12-26 Tehran)
Live v1446: pale-blue semi-transparent ghost, horizontal bands/cuts, stairs
through legs, ring flattened to a line. v1441 was opaque green stable.
Diff v1441..v1446 exact live path: interior repaint (main) -> anim-v1429
drawHero -> balanced atlas cell. Caller alpha=1 everywhere; atlas pixel
proof: alpha is bimodal (255 or sheer halo ~56); ice 4.7% sheer, orc
29.3%, shadow 42.9% sheer. The ice design itself is a sheer pale gown, and
v1442-v1446 split-band drawing (upper/centre/leg halves offset) cut the
body into horizontal bands; partial alpha boost (90+a*1.5) + double-draw
still left sheer pixels translucent.
Fix v1447: cell extraction one simple pass, every kept body pixel
alpha=255, density-trimmed bbox; body drawn as ONE whole cell (no bands);
features opaque; early main path and races fallback quad-draw the sheer
cell to opaque; ring ellipse 40x11 (was 44x6 flattened line).
Proof: tests/body-opaque-v1447.test.mjs PASS (real module execution);
pixel proof from real atlas all 30 races kept pixels -> 100% opaque.
Honest: jsdom/webp pixel live proof owed parent 60s observation; sheer
gown now solid pale design (race identity preserved, stairs must not show
through legs). No FPS, no SQL, Eron untouched/not signed out.
Link https://etranom.pages.dev/?v=2026-12-26-etranom-v1447
NEXT parent live v1447 60s body opaque/stable/no bands/ring; sky north
21:30-21:45 Tehran disposable scroll only isolation proven; then item9.
