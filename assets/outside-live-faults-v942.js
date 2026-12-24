/* v942 outside clarity/FPS/body/fence/ground, no new content.
   Roots left after v941:
   - Time throttles collapse at low FPS: minimap, near scan and
     presence were gated only by milliseconds, so at FPS1 every
     throttle expired on every frame and stacked on the same
     heavy frame. They now also need frames to pass.
   - Ground/water chunks blitted their full 1216 extent, so the
     192px overlap bands were alpha-composited twice by
     neighbouring chunks every frame. Each chunk now blits
     only its own 1024 cell; ground LRU is really 12 (the v937
     claim/code mismatch is deleted).
   - Water/farm source tile was still 1x under a 1.5x cache;
     now supersampled 2x at unchanged world size.
   - Large static blits (ground, yard, path, plot/landmark/
     water caches, env atlas) used high smoothing even on a
     struggling software canvas. Medium only while perfScale
     is below .82; hero/NPC bodies and labels stay high, and
     high returns at sustained FPS like the city.
   - Depth/env cache keys ignored viewport, zoom and perf
     bucket, so a list culled for a small/zoomed view could
     hide NPC bodies after resize/zoom-out, and the env list
     rebuilt on every exact perfScale adapt step.
   No extra button/state/SQL; SQL through v784 not rerun;
   rich-city v291 NOT applied; Eron resources untouched. */
(function(){
  window.__outsideLiveFaults942={
    frameGatedThrottles:true,chunkOwnCellBlit:true,
    groundChunkLru12:true,waterTileSupersampled2x:true,
    largeBlitQualityGovernor:true,bodiesLabelsStayHigh:true,
    depthKeyViewportZoomPerf:true,envKeyBucketed:true,
    extraButton:false,newSql:false,richCityV291Applied:false};
})();
