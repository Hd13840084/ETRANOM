# v1530 — unified loading (Eron 2026-12-27 16:16 Tehran)

Fault: content loaded piecemeal after entry; loading screens appeared
and disappeared while moving the joystick and entering danger areas.

Fix:
- Module loader starts immediately at page load (was gated on entry),
  pool 6, honest progress `executed/total` on the entry gate.
- Entry waits for the unified load: all modules executed plus core
  manifest images (city plate, 3 settlement plates, NPC sheets, UI
  atlas, class skill sheets) loaded, with real counts shown.
- No loading overlay during play: city/settlement draw entities with
  ground fill until the plate swaps in; region plate gate removed,
  playable at once, plate swaps in when decoded.
- Interior plates warm into HTTP cache in background (files ready,
  not decoded bitmaps) so entry is instant without memory blow-up.

Honest limit: total assets are ~239MB (50 monster atlases alone
~150MB); decoding every bitmap before entry would explode phone
memory. Core content is fully ready before entry; distant region
atlases stay file-cached/decoded on approach with no loading screen.
No new SQL, no tick. Live/phone timing owed separately.
