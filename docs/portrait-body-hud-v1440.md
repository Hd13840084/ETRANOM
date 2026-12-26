# v1440 item3 portrait/body/HUD/collision (2026-12-26 Tehran)

Eron cancelled save recovery 20:44 (probably deleted account himself);
no hero investigation/restore. No FPS work. Eron never touched/signed out.

Roots fixed:
- Body switched green-orc -> transparent icy-blue seconds after entry:
  anim-v1429 read stale `S.race`, races-v1412 read authoritative
  `S.race1257`. Now race1257 wins everywhere, local restore syncs
  `S.race`, module identity sync; alpha honoured; interior hero H112 =
  NPC (was 104); hero-painted stamp is a timestamp again.
- Labels: non-hero plates shift up until no overlap, hero plate fixed
  at head, ring centre stays at feet (main drawHeroRing).
- Interior collision exact: counter ellipse + keeper/guest body radius
  34 (was radius 68 + 808x125 counter rect = invisible walls).
- Portrait HUD compact nested: status 132, minimap 68, quick 38,
  joystick 80, skills scale .68, quest 34vw, resource circles 30.
  Model 412x915: hero 64.5px = NPC 64.5px, HUD 19.2%, overlaps [].
- Manual golden-sword attack button present from hydrate and ensured
  by module, beside auto toggle (works when auto off, rtManual1268).

Proof: tests/portrait-body-hud-v1440.test.mjs PASS (real module executed:
orc/ice identity, label shift, collision beside/on keeper, counter,
aisle, manual button, portrait model). Disposable portrait 412x915
harness vs real Supabase: signup 2709ms, races30/classes10, create
603ms, module loaded, manual+auto buttons present, camZ .62 viewW665,
badge v1440, scene faults 0, live-page interior collision besideKeeper
open/onKeeper solid/counter solid/aisle open.

Honest limits: jsdom harness, not Eron's real phone; race pick in
harness landed human (identity root proven in unit test with orc/ice);
visual body/HUD on real phone still owed. Sky north 21:30-21:45 Tehran
disposable scroll only if isolation proven, never sign Eron out.
