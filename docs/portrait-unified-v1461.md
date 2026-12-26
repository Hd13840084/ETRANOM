# v1461 portrait scale/labels + unified movement (Eron phone v1458)

Pixel simulation 412x915 portrait, before -> after:
- Camera viewW outdoor 665 -> 485 (z .62 -> .85), indoor 624 -> 468
  (z .66 -> .88). Hero 59.5 -> 81.6 CSS px outdoor, 66 -> 88 indoor;
  NPC/buildings same coordinated scale (one camera).
- Body labels 20 CSS px (34% of hero height, giant/detached) ->
  13 CSS portrait / 17 landscape, companion scaled by size (~11).
  Hero plate 21 -> 14 portrait / 19 landscape, close above crown.
- Keeper/guest direct plate likewise 20 -> 13/17.
- Armour bake lightened (k .42/.68 -> .60/.82, sat 1.72->1.48,
  con 1.36->1.22): dark blue mass on phone, contrast kept.
- Hero legs lineWidth .11W -> .145W, NPC .13W -> .145W: same style.

Fragmentation while moving, roots and fix:
- NPC walk drew split leg halves + centre strip + arm strips with
  phase offsets; idle/work/talk drew 5 horizontal bands with sway
  offsets. Both deleted: ONE unified cell every frame, walk limb
  swing is leg/boot strokes inside the frame (hero and NPC).
- Hero equip behind-piece drew at hero.x/hero.y without bob/lunge
  while body/front moved: equip now shares body transform exactly.
- Head crop/face/features already inside the same transform.

Honest limits: simulation + repo test, not live phone proof; parent
live check on exact link + Eron phone owed. No FPS work, no SQL,
Eron untouched/not signed out. Sky east 23:00 disposable running.
