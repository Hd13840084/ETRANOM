# v1379 HUD English/tofu/warmup faults

Live v1376 additional: skill buttons English Q/W/E/R/Space, tofu squares under icons, bottom strip warped, joystick no clear leg/arm cycle, FPS warmup 12 -> 65-72 vs 14 first-load compile, labels oversized, minimap cream blocks/label overlap, transient diagonal second-weapon sliver.

Fixes:
- Skill key letters removed from both HUD renders and titles/toasts/panel text; designed skill pictures only. `.rtSkill small` hidden as guard.
- Motif glyph span removed from skill art (tofu under icons).
- Bottom strip transform removed, cast strip hidden, labels compact.
- Hero/NPC/building/minimap label fonts reduced; minimap furniture outlined brown, keeper/guest tags offset apart.
- Walk bob/sway/lean strengthened for readable leg/arm cycle.
- Rifle overlay opaque larger/taller to cover inherent diagonal sliver.
- Warmup compile: module preload ahead 8 -> 3; most module URLs kept stable (?v=1378) so browser cache/compile survives stage bumps; only changed assets bust.
- BUILDER.lock refreshed.

Honest limits: live v1379/FPS warmup/phone proof owed. Sky south 12:30-12:45 disposable isolated only. Checker untouched, no SQL.
