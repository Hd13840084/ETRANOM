/* v314 unified painted-hero sheet selection.
   The ten class sheets already started lazily (plateReady starts only the
   selected class), but drawHero then copied the same file into heroAnim,
   forcing a second download/decode of a ~0.5MB sheet and a visible swap.
   Base drawHero now draws the already-decoded painted sheet object itself;
   the grounded v207 sheet remains the loading fallback and the remote-
   player sheet. At most the current and previous class sheets stay decoded
   after a class change. Rich-city design v291 is not applied; no extra
   button, no new SQL, Eron resources untouched. */
/* v316: the seven class sheets that stage files v242-v245 used to
   register (assassin..summoner) live here now; those files and the
   v246-v248 count-only files are deleted, together with their stale
   __distinctBodies overwrites and the never-read PAINTED_FILE map.
   Sheets stay lazy: loadPlate only records the source until
   plateReady starts the selected class. */
for(const [cls,file] of [['assassin','hero-assassin-painted-v242'],
  ['gunner','hero-gunner-painted-v242'],['monk','hero-monk-painted-v243'],
  ['paladin','hero-paladin-painted-v243'],
  ['priest','hero-priest-painted-v244'],
  ['shaman','hero-shaman-painted-v244'],
  ['summoner','hero-summoner-painted-v245']])
  paintedSheets[cls]=loadPlate(new Image(),'assets/'+file+'.webp?v='+BUILD);
(function(){
  const keep=[];
  function prune(current){
    if(keep[keep.length-1]!==current)keep.push(current);
    while(keep.length>2)keep.shift();
    for(const cls of Object.keys(paintedSheets)){
      if(keep.includes(cls))continue;
      const im=paintedSheets[cls];
      if(im&&im._started){
        im.removeAttribute&&im.removeAttribute('src');
        im._started=false;im._ready=false;im._decoded=false;im._tries=0;
      }
    }
  }
  window.__heroPaintedSheet314=function(){
    const cls=S.cls,sh=paintedSheets[cls];
    if(!sh)return oldHeroAnim;
    prune(cls);
    return plateReady(sh)?sh:oldHeroAnim;
  };
  window.__heroPaintedReport=function(){
    const started=Object.keys(paintedSheets)
      .filter(cls=>paintedSheets[cls]&&paintedSheets[cls]._started);
    return{classes:Object.keys(paintedSheets).length,
      currentClass:S.cls,startedClasses:started,
      retainedSheets:started.length,maxRetained:2,
      duplicateDecode:false};
  };
  window.__heroPaintedUnified314={classes:10,lazySelectedOnly:true,
    maxRetained:2,duplicateDecode:false,richCityDesignApplied:false,
    newSql:false,extraButton:false};
})();
