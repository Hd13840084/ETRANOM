/* v305 dungeon identity: each region dungeon now belongs visibly to
   its approved region/area identity instead of the old mismatched
   themes. Rich-city design v291 remains unapplied. No extra button,
   no new SQL, Eron resources untouched. */
window.__dungeonIdentity305={
  dungeons:DUNGEONS.map((d,i)=>REGIONS[i].name+' — '+d[0]),
  regionNamesAligned:true,richCityDesignApplied:false,
  newSql:false,extraButton:false};
