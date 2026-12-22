# ETRANOM Checkpoint — 2026-12-22 (Asia/Tehran)
Live: https://etranom.pages.dev · Repo: Hd13840084/ETRANOM main
Tests green: simple-engine, mobile-integration, content-integration (360 monsters, 10x6 zones, 120 quests, 90 NPCs, 520 skills), iso-core.

## Done (live-visible)
- Ash City pixel town like Grainfield, 11 buildings, distinct interiors (11), NPC keepers + services + quests beside NPC
- 3 settlements enterable: Grainfield (south), Rootwood (west), Ironhollow (east), own images + villagers
- Burnt Forest + 9 region images, 6 zones each (names 2-10 = proposals)
- Camera zoom hero fully visible, movement/tap/keyboard/collision/minimap/labels polish
- Battle full-page Avalim-like card frame + report; skills/talents/classes/specs, PvP/guild/party panels
- Achievements/professions/mail/settings/companion/mount, events, hidden shrines, ambient audio
- Story/bosses/lore/market/leaderboard/daily panels; crafting recipes; balance/drops/quest tiers
- Presence heartbeat lightened to ~90s (Supabase Disk IO budget)
- Anime overhaul: city/interiors/3 settlements/10 regions anime plates, chibi heroes/NPCs, pastel UI
- Map 10x area, wide grand avenues/ring road/diagonals/plazas, road lamps/signposts/sakura (culled)
- Each region own themed entrance gate in Gate Plaza (never through a building)
- Zone-independent gameplay: foe variants + gather node per zone (60 zones), shrines/chests
- FPS: pre-rendered plate/outer/minimap caches, spatial grid, cached gradients, adaptive DPR/detail
- FPS24 raise: cached DOM/text widths, flat lite props, anti-thrash adaptive DPR (7c4ec79)
- Anime polish: sakura petals all qualities, sparkle trail, quest heart, sakura festival daily wish (0b0e61f)
- Region postcards: stamp on entry, panel + one-time coin reward, REGIONS[1] added (0f5b7c1)
- Anime weather per place/day (sakura/rain/snow/magic mist, FPS-capped particles) + gather bonus; anime fishing 3 casts/day, 5 fish, weather luck
- Zone mastery: each of 60 zones 3 wins + 1 gather = one-time coin/xp/material reward, tracker shows progress; fixed comment-swallowed gather material + saved-class hero image restore
- Anime battle damage floaters + slash + crit (93c8af6); balance 1-100 simulation-verified (8cf33a8): lv1 ~64% bare, lv5-100 winnable 6-11 turns

- Anime album: 8 photo spots city/settlements/forest/region/inside, one-time rewards; vignette gradient cached (FPS)

- Anime daily fortune: 6 fortunes, one draw/day, real buffs/rewards
- Anime NPC friendship: daily gift to 10 keepers, hearts, milestone rewards (571fe47)
- Anime home furniture (5, permanent buffs) + daily treasure map dig by scene (3ffa38e)
- Anime mount race timing minigame: daily, accuracy tiers, mount training on silver/gold
- Anime expedition contract: daily hunt target scaled by level, guild reward
- Anime companion evolution tiers (lv5/10/15/25 permanent atk/def) + star atlas (10 constellations from region postcards)
- Anime boss rush milestones (1/3/5/10/20 total boss kills, one-time rewards)
- Anime library daily lore quiz; arena season PvP tiers; settlement festival rotation (claim on site)
- Anime concert rhythm timing; companion trick training; weekly world-boss milestone (30 kills)
- Anime sky lantern daily wish; picnic heal; guild banner weekly donation

## Remaining (exact)
1. Live-verify latest commits in browser (city/settlements/forest/interiors, FPS, interact button)
2. Real multi-account online test: presence/movement/party/guild/market/PvP/chat/trade (classic.html)
3. Supabase: investigate Disk IO cause; execute pending migrations per batch; admin Edge Function deploy
4. Admin panel wired to live data with permissions + audit (logic exists: systems/redesign/admin-panel-v2231.js)
5. Regions 2-10: independent gameplay per zone (not only images), lock names/themes with Eron
6. Audio/animation frame sheets polish; balance playtest full 1-100
7. Security/RLS/anti-cheat audit; GitHub token Etranom regenerate ~2026-12-27 if still required
8. Proposal names lock; final zip + release notes

- Menu sections: 6 categories (hero/battle/world/anime-life/daily/system), each system own section
- Gem sockets: 3 gems x10 levels, real atk/def/hp in battle
- Elite hunt: per-region elite battle, bonus coin+potion, wins saved

- Anime caravan trade: daily escort to Grainfield/Rootwood/Ironhollow, risk/reward, ambush partial loot
- Anime season pass: weekly 5 tiers from kills+quests, one-time claims

- Anime runes: 4 engraved runes x10 levels, coin+material, real atk/def/crit/regen in battle

- Anime training academy: daily 3 tries, accuracy tiers coin/xp

- Anime login streak: 7-day calendar, consecutive-day chain, real coin/potion/xp rewards

- Anime transmutation (daily material conversion) + weapon sharpening (10 levels, +2 atk each)

- Anime honor shop: PvP rating spent on potion/coin/xp/material

- Anime bounty board: 3 rotating daily material commissions, coin/xp rewards
- Anime titles: 6 unlockable, equip one, real battle atk

- Anime card collection: daily free draw, duplicates to coin, permanent atk; fixed duplicate setPanel settings bug

- Anime world tour: 14 real-location stamps (city, 3 settlements, 10 regions), milestone rewards

- Anime onsen/tea/shrine offering daily systems
- Anime bakery/apprentice/stargaze daily systems

- Anime herb clinic/stable grooming/market auction daily systems
- Anime dye/prayer/delivery daily systems
- Job-Change Tower is a real solid building in east outer district (walk to door, interact; minimap marker)
- Quest compass: tracker visible compact on mobile (was hidden), live arrow+distance to quest giver / destination place, guild quest north-gate hint
- Designed framed cobble roads over settlement/forest/region plates: wide avenue + cross road + well plaza rings, each stone separate, curb+gold inlay, cached crop-blit, sharp DPR1 (designed-framed-roads-v4)
- Road lamps/signposts aligned to designed framed roads in settlements/forest/regions, well-plaza signpost
- Settlements clean no-old-photo v106: Grainfield/Rootwood/Ironhollow old plate photos removed from map, minimap and loading; designed ground/roads/well-plaza/water/boundary per settlement, 12 separate houses, separate well/spring entity, tidy props visible, complete impassable boundary with north gate gap, water/bridge/chest/elevation aligned to wide coordinates. Design settlements-clean-no-old-photo-v106.webp shown first. Live check pending parent browser.
- Regions clean no-old-photo v107: all 10 danger regions old plate photos removed from map, minimap, registration and loading; designed ground/roads/zone bands/gate plazas/boundary per region identity, 6 zones each, complete impassable boundary with north/south gate gaps, tidy props only inside boundary, duplicate road-life layer off. Design regions-clean-no-old-photo-v107.webp shown first. Live check pending parent browser.
- Settlements houses visible v110: settleHouses sheet registration was comment-swallowed (meanwhileim), so 12 settlement houses drew only foundation/path on designed ground; registration restored on its own line, lazy load on settlement entry kept, regression test added. Live check pending parent browser.

- City isekai camera v112: single-zoom both axes (isekai rsz/tf model), portrait city view 700->940 so building 49%->36% of width, canvas CSS box matches backing aspect via visualViewport, all camera rotation removed from draw/body/labels, signs positive-scale RTL unmirrored. Design city-isekai-camera-v111.webp shown first. Live check pending parent browser.

- Isekai pointer hold v114: adapted isekai wptr pattern (not copied) - tap-to-walk plus hold/drag finger steers hero continuously, upright screen-to-world, pinch and joystick cancel hold, pointer capture. Design isekai-pointer-hold-v114.webp shown first. Live check pending parent browser.

- Isekai fps/fullscreen/zoom v115: fpsTick 500ms counted window with color thresholds, settings fullscreen toggle, 3 saved zoom steps (small/medium/large) adapted from user isekai file, not pasted. Design isekai-fps-fullscreen-zoom-v115.webp shown first. Live check pending parent browser.
