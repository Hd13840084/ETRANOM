# v1442 item4 balanced races + customization (2026-12-26 Tehran)
No FPS work. Eron untouched/not signed out. No SQL.
Roots: creation preview read __animFrames1301.previewStyle31 (old custom
sheet, only 10 distinct styles for 30 races); final draw used only
height/build/aura + tint hash of 5 fields, other 23 customization fields
and class did not change the design; approved atlas cells bleed into
neighbours; pickRace/setCustom/random/reset edit paths could mutate the
live hero outside creation.
Fix: preview = exact balanced cell (dragonkin/elegant mostly human;
orc/ice troll/goblin/oni/minotaur/lizard/bear/wolf somewhat human,
identity preserved) + whole-design grade; design1442 maps all 28 fields
+ class to proportions, colour grade, integrated wings/tail/ears/horns/
hair/beard/face/scar/tattoo/marking/accessory/aura/voice-pulse features
in the same world/battle draw; cell extraction keeps largest connected
body only; race/customization mutation creation-only.
Proof: test races-custom-v1442 PASS (28 fields, 130 non-default options
all change signature, 10 class shapes). Disposable harness: signup2779ms,
preview 30/30 distinct, custom 130/130 changed, create dragonkin gunner
1851ms, world sig matches creation, battle z1_1 crow HP122->95 cast Q
skillAnim, faults0, badge v1442.
Honest limits: jsdom webp not decoded (pixel look live owed); features are
anchored drawn details over the exact approved cell, not separately
painted bodies per combination; only dragonkin created end-to-end this
stage, other 29 sampled in creation preview.
Sky north 21:30-21:45 Tehran: disposable scroll only, isolation proven
in harness, never sign Eron out.
