/* v943 outside clarity/FPS/body/fence/ground, no new content.
   Roots left after v942:
   - One shared 28-entry static cache held plot bands, water,
     landmarks and construction. A visible frame can need more
     than 28, so water/landmark evicted visible plot fences and
     houses and each re-rendered ~70 fence sprites per frame
     while walking. Per-kind budgets now (v905).
   - Plot band canvases were 560x760 mostly transparent; the
     real clips are back 520x460, front 520x220, far 520x680.
     Tight canvases halve alpha overdraw and cache memory.
   - Ground/water chunk canvases rendered a 192px margin that
     v942 then never blitted. Own-cell 1024 canvases only;
     expanded render clips to the cell, blitted pixels same.
   - Hero-relative fade (front fence band, env props) was baked
     into static caches at first render and absent from the key:
     a fence/prop cached while the hero stood behind it stayed
     ghost-faint forever, or stayed opaque over the hero. Cache
     renders now suppress hero fade; live fade applies at blit.
   - Water shore detail skipped props >1250px from the hero and
     baked the holes into the chunk cache. Cached truth is now
     hero-independent.
   - rs() reallocated/cleared the canvas even when the backing
     size was unchanged, and the clarity-return timer kept a
     stale "good since" stamp through FPS 38-51, oscillating
     resolution (blur) instead of returning only at sustained
     FPS>=52.
   No extra button/state/SQL; SQL through v784 not rerun;
   rich-city v291 NOT applied; Eron resources untouched. */
(function(){
  window.__outsideLiveFaults943={
    perKindCacheBudgets:true,tightPlotBandCanvas:true,
    ownCellChunkCanvas:true,heroFadeNeverBaked:true,
    shoreDetailHeroIndependent:true,noSameSizeRealloc:true,
    sustainedClarityReturn:true,
    extraButton:false,newSql:false,richCityV291Applied:false};
})();
