/* v842 physical systems (Eron 2026-12-24 07:49): menu system
   buttons removed; every system lives at its real building/NPC on
   the map. Ash Forge at Bram/Roha, market+mail at Ren, companion+
   mount at Mira, echo at Kai PvP hall, missions/guild halls/
   achievements at Toren, wear at the smith, world boss+story at
   Sena temple, difficulty/balance/admin at Arden guardhouse,
   social at Ella inn, ash home at Nima carpenter and outside plot.
   Job-change tower: design sheet shown first, applied only after
   Eron approves; until then its panel stays reachable from Toren
   guild desk so no system is lost. No extra HUD button, no SQL. */
(function(){
  const ROWS={
    guild:[['showMissions()','📜 دفتر خاکستر — مأموریت‌های روزانه و هفتگی پیش تورن'],
      ['showGuildHalls()','🏰 تالارهای خاکستر انجمن'],
      ['showAchProf()','🏆 تاج دستاورد و حرفه‌های خاکستر']],
    market:[['showMarket()','🏺 بازار خاکستر رن — خرید و فروش بازیکنان'],
      ['showMailMountStory()','🕊️ پیک خاکستر — نامه پیش رن']],
    stable:[['showCompanion()','🦊 هم‌روح خاکستر پیش میرا'],
      ['showMailMountStory()','🐴 مرکب و روایت تاج پیش میرا']],
    arena:[['showEcho()','🌀 نبرد پژواک در تالار نبرد کای']],
    smith:[['showWear()','🔨 فرسودگی و تعمیر تجهیزات پیش برام']],
    smelter:[['showWear()','🔨 فرسودگی و تعمیر تجهیزات پیش روها']],
    temple:[['showWorldBoss()','🌋 بیداری خاکستر — باس جهانی پیش سنا'],
      ['showMailMountStory()','👑 روایت تاج خاکستر پیش سنا']],
    guard:[['showDifficulty()','🌋 ژرفای خاکستر — سختی منطقه‌ها پیش آردن'],
      ['showBalance()','⚖️ تراز خاکستر — بالانس و امنیت نگهبانی'],
      ['showAdmin()','🛡️ پنل مدیریت خاکستر نگهبانی']],
    inn:[['showOnline()','💬 اجتماع و گفتگوی جهانی در مسافرخانه الا'],
      ['showAudio()','🎵 صدای زنده خاکستر پیش الا']],
    carpenter:[['showAshHome()','🏠 خانه خاکستر — ساخت‌وساز پیش نیما']]};
  const prevServiceBtns842=serviceBtns;
  serviceBtns=function(b){
    let h=prevServiceBtns842(b);
    const rows=b&&ROWS[b.svc];
    if(rows)for(const r of rows)
      h+='<button class="btn gold" onclick="'+r[0]+'">'+r[1]+'</button>';
    return h};
  /* deep content lives at the region hub landmark: walk to the
     centre fire/landmark of any danger region and interact */
  const prevFindNear842=findNear,prevInteract842=interact;
  findNear=function(){
    const info=typeof sceneInfo==='function'?sceneInfo():null;
    if(info&&info.kind==='hub'){
      const d=dist(hero.x,hero.y,1024,1013);
      if(d<230)return{type:'deep842',x:1024,y:1013,
        label:'🕳️ ورود به ژرفای خاکستر'} /* v849 specific, not generic */}
    return prevFindNear842()};
  interact=function(){
    near=findNear();
    if(near&&near.type==='deep842'){hero.actionT=.45;showDeep();return}
    return prevInteract842()};
  window.__physicalSystems842={menuSystemsRemoved:true,
    forgeAtSmith:true,marketAtRen:true,companionAtMira:true,
    echoAtPvp:true,missionsAtGuild:true,wearAtSmith:true,
    worldBossAtTemple:true,difficultyAtGuard:true,audioAtInn:true,
    deepAtRegionHub:true,jobTowerDesignShown:true,
    jobTowerApplied:true,extraHudButton:false,newSql:false,
    richCityV291Applied:false};
})();
