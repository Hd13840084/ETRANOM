# v1432 FPS root further + portrait HUD + living world sections

Live v1431 (parent observation): entry/body/HUD complete, FPS
28-41 instant, avg33, worst18 — improved, still below 60.

FPS roots fixed:
- perf-low1422 class toggled at a single <20 threshold every
  500ms, so around FPS20 the whole HUD restyled repeatedly.
  Now hysteresis: enter below 20, exit above 28.
- FPS badge text/title/color written every 500ms even unchanged;
  now write-on-change only. Diag DOM/canvas counts cached 2s
  instead of querying the whole document every 500ms.
- HUD clusters get layout/paint/style containment always, so
  badge/panel writes never repaint the world canvas.

Portrait HUD (412x915 model, harness-proven): status, FPS badge,
minimap, quick column, quest tracker, joystick and skill cluster
rects computed with zero overlaps, HUD 24% of screen. Final
portrait CSS sizes clusters to that model; body gets
portrait1432 + hud-contain1432 classes. jsdom has no layout, so
real-phone visual proof is still owed.

World repaint sections (approved designs): separate living
ambience entities over Ash City (birds), interiors (dust motes),
settlements/outside (leaves), regions 1-10 (fireflies) and sky
(motes) — own animated entities, never a plate over the map,
count capped by measured FPS (full / half / third) so ambience
never costs the frame. Plates/buildings/props preserved.

Disposable harness (portrait 412x915, fresh isolated storage,
real Supabase): signup 2.4s, create 0.65s, all modules, online
panels/save preserved (coins 100->107, reload 359ms coins107
scene city), faults 0, canvases 2, badge v1432, portrait model
overlaps [], HUD 24%. Sky orbit read in harness: inactive,
next side west in ~6.6 minutes at check time (window
20:00-20:15 Tehran); ascent only with disposable scroll in
window, never sign Eron out. No SQL. Eron/checker untouched.
Telegram Mini App URL v1432; bot still not live (BotFather +
secure token/secret + webhook remain).
Live proof owed: exact v1432 entry/body/HUD/FPS + portrait phone.
