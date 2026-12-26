# v1388 NPC 120-frame walk

NPC walking now uses the same 120 distinct walk phases as the hero
(leg counter-rotation, shin bend, heel lift, upper counter-sway, bob)
instead of the old 8-frame gait blend. Base walk cell per NPC row is
the cache key; frames render lazily at half scale into the shared
40-entry LRU, one drawImage per NPC per frame.

Honest limit: unified-sprite deformation, not painted limb frames per
NPC/customization/item combination. Live proof owed by parent.
