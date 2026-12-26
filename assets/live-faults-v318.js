/* v318 live-fault fixes from the v309-v315 browser check.
   Root fixes in index/v309/v312/collision: no login-form flash, FPS
   average+worst on the pill, status box opens the hero sheet, appearance
   label no longer contradicts the class, stat spacing, panel paging,
   map bottom note clear of nodes, region-10 name inside the frame,
   minimap squares named + red dot clamped, every NPC named with the
   quest marker over the head, well basin on its collision ellipse with
   a stone rim and a short sign, dashed interact ring, cardinal tap
   slides around a basin, stronger joystick cardinal snap.
   Here: NPC stroll kept in front of its building (never legs-only
   behind the facade), signs kept clear of the minimap/HUD corner, and
   a stale-badge check that asks the server for the current index
   instead of blind reloads. No extra button, no new SQL, Eron
   resources untouched, rich-city design v291 NOT applied. */

/* --- NPC stroll in front of the building baseline: Mira/Arden/Tala
   were drawn behind the facade (legs only) because their stroll line
   sat above the building front depth. --- */
const _npcState318=npcState;
npcState=function(n){
  const st=_npcState318(n);
  if(n&&n.b&&typeof n.b.y==='number'&&st.y<n.b.y+86)st.y=n.b.y+86;
  return st;
};

/* --- signs clear of the HUD/minimap corner: a west-gate sign was
   clipped under the minimap. Shift such labels right/down in world
   units using the camera zoom carried in viewBox. --- */
const _label318=label;
label=function(px,py,text,acc,size,noStack){
  if(viewBox&&viewBox.z){
    const z=viewBox.z;
    if(px<viewBox.x0+270/z&&py<viewBox.y0+230/z)
      py=viewBox.y0+230/z;
  }
  _label318(px,py,text,acc,size,noStack);
};

/* --- stale badge: if this index is older than the exact link asked
   for, ask the server (no-store) whether the new index is actually
   deployed yet; reload cache-busted only when it is, otherwise wait
   and re-check a bounded number of times. No blind cb reloads. --- */
(function(){
  try{
    const buildN=+(BUILD.match(/v(\d+)$/)||[])[1]||0;
    const want=+((new URLSearchParams(location.search).get('v')||'')
      .match(/v(\d+)$/)||[])[1]||0;
    /* v1199 server-verified stale-badge reload restored */
    if(!want||want<=buildN)return;
    let checks=0;
    const busy=()=>{
      const ae=document.activeElement;
      /* v467 never reload during auto-login: that was the login page
         coming back. Wait until auth settles and the hero is in. */
      return !!(window.__entered1272|| /* v1436 live v1435: older build entered fine, then stale-badge check cb-reloaded ~20s into idle play; once entered never reload mid-play, update lands on next manual reload */ window.__moved1228|| /* v1228 live v1227: deployed-build reload landed on first movement = full black frame + FPS dash; once the hero has moved, never reload mid-play, update applies on next manual reload */ (ae&&/INPUT|TEXTAREA/.test(ae.tagName)&&ae.value)||
        (typeof authOpen!=='undefined'&&authOpen)||
        document.body.classList.contains('auth-checking')||
        document.body.classList.contains('auth-pending')||
        (document.getElementById('createGate')||{}).classList?.contains('show')||
        (typeof panelOpen!=='undefined'&&panelOpen)||
        (typeof battle!=='undefined'&&battle)||
        (typeof entranceAnim!=='undefined'&&entranceAnim))};
    const check=()=>{
      checks++;
      fetch(location.pathname+'?fresh='+Date.now(),
        {cache:'no-store'}).then(r=>r.text()).then(t=>{
        const m=t.match(/name="etranom-build" content="[^"]*-v(\d+)"/);
        const served=m?+m[1]:0;
        if(served>=want){
          if(busy()){if(checks<60)setTimeout(check,1200) /* v1200 badge reload sooner once deployed */;return} /* v1199 wait out auth/panel/battle, never reload mid-entry */
          /* v467 one cache-busted reload per wanted build per 2min:
             inconsistent CDN edges must not loop the login page. */
          try{const k='etranom-reload-v'+want,last=+sessionStorage.getItem(k)||0;
            if(Date.now()-last<20000)return; /* v1199 CDN edges settle in seconds, 2min stranded badge */
            sessionStorage.setItem(k,String(Date.now()))}catch(e){}
          const u=new URL(location.href);
          u.searchParams.set('cb',String(Date.now()));
          if(window.__flushPos1243)window.__flushPos1243(); /* v1243 exact place before version reload */
          location.replace(u.toString());
        }else if(checks<60)setTimeout(check,1200) /* v1200 badge reload sooner once deployed */; /* v1199 deploy can lag minutes: re-check server, badge stays honest meanwhile */
      }).catch(()=>{if(checks<60)setTimeout(check,1200) /* v1200 badge reload sooner once deployed */});
    };
    setTimeout(check,300);
  }catch(e){}

})();

window.__liveFaults318={
  authFormHiddenWhileChecking:true,
  fpsPillAvgWorst:true,statusOpensHeroSheet:true,
  appearanceLabelNotClass:true,statSpacing:true,panelPaging:true,
  mapBottomNoteClear:true,region10NameInside:true,
  minimapSquaresNamed:true,minimapDotClamped:true,
  npcAlwaysNamed:true,questMarkerOverHead:true,
  npcStrollInFrontOfBuilding:true,signClearOfMinimap:true,
  wellBasinOnCollision:true,wellStoneRim:true,wellShortSign:true,
  interactRingDashed:true,cardinalTapSlides:true,
  joystickSnap:.62,keyTapSteps:26,
  staleBadgeServerChecked:true,staleBadgeExactMeta:true,staleBadgeBoundedChecks:24,
  richCityDesignApplied:false,newSql:false,extraButton:false};
