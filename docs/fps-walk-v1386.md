# v1386 live v1384 faults
- FPS fell 26 avg22 walk29-39 reload17 (v1382 mid60s). Root: v1384 per-frame createLinearGradient + huge margin fillRects in interiors. Removed; mirrored extended backdrop built once, one crop blit/frame, no stretched smear edge.
- Walk sliding static split-leg: 24 real walk frames pre-rendered once/body (legs rotate around hips opposite, shin bend, upper counter, bob), one drawImage/frame. Honest: unified-sprite deformation, not painted limb frames.
- Darya label 30px left: plate follows measured head shift published by NPC draw.
- Test tests/v1386-fps-walk.test.mjs PASS. No SQL; Eron/checker untouched. Live proof owed parent.
