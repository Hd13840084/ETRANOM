# v1460 item8 world proof (disposable isolated)

Fresh disposable account (empty jsdom memory, only its own Supabase
session seeded; Eron never touched/signed out, no SQL, no FPS work):
signup 200, hero created ~1.0-1.3s, entered, modules loaded.

Traversal measured in the real page functions:
- 27 interiors (11 Ash + 16 settlement): every exit lane open,
  spawn not solid, keeper solid. Settlement interiors carry 2
  separate themed props each (v1430); Ash interiors use v1397 props.
- 3 settlements (grainfield 6, rootwood 5, ironhollow 5 buildings):
  spawn open; building front-wall collision band solid for 15/16 at
  probe point (grain-farmhouse left edge notch open, band solid
  across the rest). Collision is front-band by design (v274):
  roof/yard behind stays walkable with building fade, entrance
  notch open at centre. Separate volumetric building sprites
  v1445, ground plate preserved not repainted.
- City (11 buildings) and outside spawn open.
- Region 1 areas z1_1..z1_5 all reachable, spawn open.
- Ambient separate entities drawn (4 sampled), sections
  city/interior/settlement/region/outside/sky, wholeImageOverMap
  false.
- Scene faults 0. The one RangeError in harness output is jsdom's
  own HTML parser mutation-observer stack, not game code.
- Relogin same disposable ~3.3s, coins 100 preserved, scene city.

Honest limits: harness traversal is not live visual proof and not
Eron's real phone; plates/landmarks preserved not repainted in
several sections; NPC label/legs live-proven separately at v1458.
Sky east 23:00-23:15 Tehran disposable scroll proof follows.
