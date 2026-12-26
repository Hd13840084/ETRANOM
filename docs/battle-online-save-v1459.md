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
- Fix: level-drop block only when local heroCreatedAt stamp proves
  the same hero as the cloud save; v1438 same-stamp lv3 protection
  preserved, recreate (different stamp) still applies.
- Test tests/battle-online-save-v1459.test.mjs PASS.
- Honest limit: jsdom harness, not real phone/browser; skill
  animation identity sampled as auto1448 during auto-attack,
  projectile frames not pixel-proven; parent live check owed.
  Sky east 23:00 Tehran disposable scroll later.
