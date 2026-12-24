/* v944 outside clarity/FPS/body/fence/ground, no new content.
   Roots left after v943:
   - camera() advanced its smoothing on EVERY call, and a frame
     calls it several times (frame, city masterpiece, label
     flush). The world was drawn with one camera and the plates
     placed with a later one, so labels drifted off bodies and
     motion smeared. One memoised camera per frame now.
   - Canvas backing was rounded to whole pixels while the draw
     transform kept the unrounded DPR, stretching every pixel
     by up to half a pixel across the screen: permanent blur.
     DPR is now the exact backing ratio.
   - Label plates used fractional font sizes at fractional
     positions and drew text twice (4px stroke under fill):
     blurry plates, width-cache churn, double text cost.
     Integer size, device-pixel snap, single fill now.
   - The main canvas was alpha-composited every frame although
     every scene paints it opaque. alpha:false now.
   No extra button/state/SQL; SQL through v784 not rerun;
   rich-city v291 NOT applied; Eron resources untouched. */
(function(){
  window.__outsideLiveFaults944={
    oneCameraPerFrame:true,exactBackingRatio:true,
    integerLabelFont:true,labelPixelSnap:true,
    labelTextDrawnOnce:true,opaqueCanvas:true,
    extraButton:false,newSql:false,richCityV291Applied:false};
})();
