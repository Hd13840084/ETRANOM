# v1459 items 9-10 disposable proof + cloud-apply root fix

Disposable isolated harness (empty storage, direct signup, only that
session seeded; Eron untouched/not signed out, no FPS, no SQL):
- Signup 200 ~1.6s; creation gate shown for hero-less account,
  30 races, hero created ~1.5s, server profile+save rows present.
- Panels instant first paint: market 4ms, online 3ms, mail 5ms,
  PvP 3ms (skeleton), then real content; social tabs
  friends/party/guild/rank render with hero name/level/online count.
- Purchase potion 100->70 coins once; cloud save exposed 351ms.
- Region1 z1_1 live battle: foe spawned target HP bar state,
  manual/auto damage, Q/W/E/R casts damaged foe, kill loot
  coins 70->121 and XP 0->34, foes cleared.
- FAULT found: reload kept default lv2/coins254 with only the
  hero name applied. Root: default S (lv2/254) plus name-only
  identity satisfied the v1438 level-regression guard, so the real
  cloud lv1 hero was blocked as a regression on a fresh device.
- Fix: level-drop/dirty/stamp guards only when local hero is proven
  (same heroCreatedAt stamp + this device posUser ownership + name;
  stamp alone is copied from profile during load and made the
  fresh-device default look proven, then overwrote cloud).
  Default S fake progress lv2/xp45/coins254 removed -> lv1/0/100.
  v1438 same-device lv3 protection preserved, recreate applies.
- Re-proof on exact v1459: signup1126ms create1621ms badge v1459,
  purchase 100->70 save382ms, battle foe97 manual/auto toggle,
  kill loot coins121 xp34, relogin 4023ms name/lv1/coins121 exact.
- Test tests/battle-online-save-v1459.test.mjs PASS.
- Honest limit: jsdom harness, not real phone/browser; skill
  animation identity sampled as auto1448 during auto-attack,
  projectile frames not pixel-proven; parent live check owed.
  Sky east 23:00 Tehran disposable scroll later.
