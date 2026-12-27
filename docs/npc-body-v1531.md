# v1531 — NPC never inside building body

Audit found Liora (alchemy) home/wander inside her building body
~22% of her cycle, sunk under the building front; guild/stable/guard
each had one waypoint inside. `npcState` wrapper now grounds any NPC
found inside a drawn body at `base+26`, reusing `__cityBody993`
(entrance notch preserved). No data/SQL change, no tick.
Live/phone screenshot owed.
