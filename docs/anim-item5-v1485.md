# v1485 item5 animation/skills + sky west window (2026-12-27 Tehran)

Report every stage separately (Eron 01:50). No tick until Eron approves.

## In-game disposable verification
Gunner disposable, empty localStorage, Eron untouched:
- Walk 4 directions in Ash City with face changes: south
  (1024,1611)->(1024,1786) face s; east ->(1036,1780) face e; north
  ->(1034,1615) face n; west ->(857,1576) face w. No fragmentation
  error; badge exact v1484 base.
- Danger z1_1 (Burnt Forest area 1): 8 living monsters; aggro after
  drawn+cooldown (harness had to wait living cooldown and mark drawn,
  document.hidden=false; earlier zero-foe runs were harness state, not
  game fault). Foe hp99 at (729,1223).
- Manual golden-sword + auto: skillAnim auto1448/bullet, fx present,
  target hp 99->65; Q «شلیک دقیق» projectile in flight, target 65->35;
  roll executed; W locked exact «رگبار باروت در سطح ۵ باز می‌شود»,
  target ->12, hero hp 108->92->67 (monster hits back). Gunner
  projectile is bullet from rifle muzzle, never spear/shield/bow.
- Sky west window 02:00 Tehran (item10 evidence, disposable scroll):
  orbit active side west remain ~14.8min; grant scroll 1, use ->
  scroll 1->0, visits 1, scene sky hero (1024,1560), walk in sky
  (1024,1560)->(1085,1343), reload stays in sky same hero scrolls 0.
  Outside-window use consumed nothing with exact toast.
- Test anim-item5-v1485 PASS: 120-frame walk/run/attack, per-class
  skill shapes, gunner bullets, ranger arrows, skill identity stored.
- Honest limits: walk/skill animation is 120-frame deformation of the
  exact body, not 100+ distinct hand-drawn sprite frames per
  race/class/custom/item/direction combination; visual quality needs
  Eron phone approval. jsdom harness, not phone. Item5 NOT ticked.
