# v1516 attack/hit/death animation, lingering corpses (2026-12-27 Tehran)

Eron 14:33: hero and every monster dedicated exact attack and damage
animation; monsters must not vanish quickly on death, each of 460 own
death/fall (some break into pieces, some collapse, by body/species),
lingering visibly before removal/respawn. No tick.

## Roots
- Kill set ent.state='dead' + deadUntil, and every draw list filtered
  deadUntil out: body vanished the same frame. Only a 0.55s fx ring.
- Hit was a white ellipse flash only; monster attack set hero.actionT
  (hero attack pose) and an fx, monster body never lunged/attacked.

## Fix
- deathStyle1516 seeded by monster identity (region/area/slot): six
  fall styles collapse/flip/shatter/melt/crumble/burst with own
  direction, duration and angle per monster; all 460 identities get
  a style, all six styles used. Exact painted body (death frame 11)
  falls by that style, corpse lingers 12s, fades in last 2s, then
  respawn logic unchanged (90s). Living, virtual/boss (sliced pieces
  for shatter/crumble/burst) and sky corpses all linger.
- Hit: hurt frame 9 + recoil away from hero for 320ms on the drawn
  living body, plus existing flash/number/fx.
- Monster attack: atkT lunge + attack frames 6-8 for 450ms; hero hit
  pose from HP drop (existing 420ms), no longer forced attack pose.
- Honest limit: fall is parametric transform of the exact painted
  death frame per identity, not separately painted death frames per
  monster; phone visual proof owed.

## Verification (disposable, Eron untouched)
- Region1 living foe کلاغ خاکستر: manual attack hit hp99999->99969,
  hurtUntil + hitAt set; killed, style crumble seeded, entState dead,
  deadAt set; corpse still drawn at age 4s. Badge v1516 FPS61.
- tests/monsters-item8-v1516 PASS (460 identities, six styles);
  pinned set pass. No new SQL, no extra button.
