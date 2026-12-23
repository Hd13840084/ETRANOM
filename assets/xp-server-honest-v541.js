/* v534-v541 xp capacity and server rewards stay honest.
   gainXp no longer clips xp at 1,000,000 before leveling, so a
   large reward near the cap still levels correctly and returns
   only the xp actually accepted through level 100 plus the final
   xp cap. Mission, story, world-boss and ash-home rest rewards
   report that actual gain, and their waste guards use the xp cap
   instead of level 100 alone. Ash-home garden/feed/named and
   guild contribution/named/defense/train/upgrade report actual
   local deltas near caps and capacity. No extra button; no new
   SQL; rich-city design v291 not applied (pending Eron explicit
   design approval). */
window.__xpServerHonest541={
  xpCapacityThroughLevels:true,specToastPerAccount:true,
  missionStoryWorldBossRestXpActual:true,
  ashHomeGuildActualDeltas:true,
  newSql:false,extraButton:false,richCityDesignApplied:false};
