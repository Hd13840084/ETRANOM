# v1377 NPC routes / animation distance phase

- Outdoor NPCs no longer share one horizontal home±range line. Each seed has a distinct triangle waypoint route: work point -> north errand -> south return -> work point, speed 92 units/s, walk phase from travelled distance/132.
- Interior guest speed raised from ~23 to ~44 units/s, arc distinct per building, phase from travel distance.
- Interior NPC draw phase from distance (abs(nx)/132), not time T*.9.
- Hero stride cycle 158 -> 132 walk / 176 run, matched to body to reduce foot slide.
- Test extracts real `npcState` from index and samples 11 seeds: 11 distinct routes, 477 walk samples, passed.

Honest limits: live/phone/FPS60/auth/sky/world-design approval still parent/Eron gates. Animation remains unified sprite pose/bob/sway/lean, not separate painted limb frames for every combination. Checker untouched, no SQL.
