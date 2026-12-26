# v1389 FPS cache-thrash root

Live v1386: FPS avg22-23 worst11-13, leg cycle readable, Darya label
centred, ring whole, no smear; arms/torso rigid, treadmill when
blocked, hero over crate, dark right strip.

Root: 120-phase walk cycle in a 40-entry LRU with sequential phases
misses every frame — canvas allocation plus band draws per frame.
Fix: 512-entry cache (hero+NPC cycles retained), quarter-scale frames
for large bodies (162px wide, display ~110px), banded upper-body
counter-sway for arms/torso, visual moving follows actual displacement
(no treadmill), crate depth-sort until feet clear south edge+64,
smaller mirrored backdrop with medium smoothing.

Honest limit: unified-sprite deformation, not painted limb frames.
Exact-badge mismatch after reload is deploy serving newer build at the
same URL; badge shows served BUILD truthfully. Live proof owed parent.
