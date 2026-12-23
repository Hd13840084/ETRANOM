/* v304 region identity: map, minimap, scene labels, gates and story now
   use the same approved monster-design region/area names. Region 1 is
   source; regions 2-10 are the approved applied design names. The
   unapproved rich-city design v291 is not applied. No extra button,
   no new SQL, Eron resources untouched. */
window.__regionIdentity304={
  regions:REGIONS.map(r=>r.name),
  areas:REGIONS.reduce((n,r)=>n+r.zones.length,0),
  approvedMonsterDesignNames:true,
  richCityDesignApplied:false,newSql:false,extraButton:false};
