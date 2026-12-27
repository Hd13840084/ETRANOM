# v1538 — full-check faults (stages 3,8,9,10)
Fresh hero inherited region gates/boss cooldowns/difficulty/guild
hall/home/wear/missions/friends/mount/stones from deleted hero ->
all reset in createHero. Save-conflict merge deleted all named loot
(object through numeric merge) -> three-way per-name merge.
Level-up granted 10/4 instead of 5/2 (ensure + wrapper both) ->
wrapper grant removed; existing heroes keep already-granted points
(no silent clawback). Sky scroll gave free boss-room/mid-battle
escape -> refused, scroll not consumed. Auth expired-session fault
next stage. No new SQL, no tick, phone owed.
