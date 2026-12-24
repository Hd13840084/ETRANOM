/* v959 fallback if core helpers are absent (tests/partial load) */
if(typeof canonicalPlots959!=='function'){
  var canonicalPlots959=function(d){var out=[];
    for(var q=0;q<5;q++){var c1=(d*3+q*7)%10;
      out.push(q*20+c1+1,q*20+10+(c1+5)%10+1)}return out};
  var activePlots959=function(d){return canonicalPlots959(d)};
  var emptyPlots959=function(d){return canonicalPlots959(d)
    .filter(function(p){return !(typeof outsidePlots!=='undefined'&&
      outsidePlots.some(function(v){
        return v.district===d&&v.plot===p}))})};
  var quarterPlots959=function(d,q){return canonicalPlots959(d)
    .filter(function(p){return p>(q-1)*20&&p<=q*20})};
  var emptyQuarterPlots959=function(d,q){
    return emptyPlots959(d).filter(function(p){
      return p>(q-1)*20&&p<=q*20})};
}
/* v937 outside clarity + live-fault roots, no new content.
   Live v936: FPS unstable 2-39, hero hidden behind fence, NPC
   bodies not seen, fence disconnected/floating, flat grass/stone
   band over water, path/joystick inverted, minimap unreadable;
   Eron: outside almost good, still much work, very blurry like
   the city, raise quality/resolution/scale/texture without FPS
   loss, outside exactly like the city.
   Roots fixed across this stage:
   - Blur: canvas rendered at perfScale .24/.45 and upscaled.
     Index now starts .62/.85, budget/floor/cap raised, sharp
     return at sustained FPS; the frame is paid for by camera
     crops below, not by resolution loss.
   - Ground chunks: expanded entity rect built/blit up to 9 full
     1216px chunks against an 8-entry LRU (thrash + whole-chunk
     alpha). v902 now builds/source-crops only viewBox, LRU 12.
   - Cached plot/landmark/water/construction canvases blitted
     whole every frame. v905 source-crops every blit to viewBox
     and builds water chunks only for the camera.
   - Avenue/street pattern fills clipped to hero+-820 (wider
     than camera) and plazas filled off-camera. v915/v916 clip
     to viewBox and skip off-camera plazas.
   - NPC bodies: gathering callers pass opts as tilt; drawFrame
     sourced outside the sheet, only labels showed. Index
     drawFrame accepts opts in the tilt slot.
   - Fence: one diagonal sprite with baked shadow tiled into a
     disconnected floating zigzag. v903 combines its own post
     and rail crops into continuous runs on the collision rect.
   - Hero behind fence: front/back band fade strengthened and
     widened (v934), env prop fade .12 (v235).
   - Joystick: knob position is physical left/top, right drag =
     knob+hero right, down drag = knob+hero down, no RTL flip.
   Here: water truth + local minimap.
   Avenue/street/hall ground strips are depth entities drawn
   AFTER drawWater, and several avenues/streets run exactly on
   lake/pond/river centre lines, so a flat stone/grass band
   painted over the water. Water is redrawn once after the
   ground strips and before every living entity; bridge deck,
   plots, halls and bodies still draw over it in depth order.
   Minimap: the whole 4096x10000 district was squeezed into
   272x184 (vertical compression, hero dot barely moved, labels
   overlapped). Now a uniform-scale local window around the
   hero: lanes, water, plots, hall, heart, own plot, hero dot
   with facing tick; static layer cached per 300px cell.
   No extra button/state/SQL; rich-city v291 NOT applied;
   Eron resources untouched. */
(function(){
  /* --- water over ground strips, under living entities --- */
  window.__waterAfterStrips937=true; /* v941 drawOutside skips first water */
  const prevDepth937=window.__depthExtra852;
  if(prevDepth937)window.__depthExtra852=function(){
    const out=prevDepth937()||[];
    if(scene!=='outside')return out;
    out.push({y:-9e7,x:hero.x,piece:true,f:function(){
      if(typeof drawWater==='function'&&
         typeof viewBox!=='undefined'&&viewBox)
        drawWater(viewBox.x0,viewBox.y0,viewBox.x1,viewBox.y1);
    }});
    return out;
  };

  /* --- local uniform-scale minimap --- */
  const prevMini937=typeof drawMini==='function'?drawMini:null;
  let miniStatic937=null,miniKey937='';
  function district937(){
    return Math.min(5,Math.max(1,
      Math.floor(hero.x/(OUT_W/5))+1))+(hero.y<OUT_H/2?0:5);
  }
  function drawMiniOutside937(){
    const el=document.getElementById('miniCv');if(!el)return;
    if(el.width!==600){el.width=600;el.height=464} /* v938 retina minimap backing */
    const wrap=document.getElementById('mini');
    if(wrap){wrap.classList.add('hud');
      wrap.style.display=innerHeight<=500?'none':'block'}
    const d=district937(),r=districtRect(d);
    const q912=window.__outsideQuarterAt912?
      window.__outsideQuarterAt912(hero.x,hero.y):null;
    /* local window 2600x1760 world px, uniform scale both axes */
    const vw=2600,vh=1760;
    const wx0=Math.max(0,Math.min(OUT_W-vw,hero.x-vw/2));
    const wy0=Math.max(0,Math.min(OUT_H-vh,hero.y-vh/2));
    const X=v=>14+(v-wx0)/vw*272,Y=v=>38+(v-wy0)/vh*184;
    /* v976 live: only the hero's own district was drawn, so at
       a seam the neighbouring plots/halls vanished and the
       title changed over a blank map; tower/workshop/gate had
       no marker at all. Every district intersecting the window
       is drawn, with district/quarter boundaries. */
    const districts976=[];
    for(let row976=0;row976<2;row976++)
      for(let col976=0;col976<5;col976++){
        const dd976=row976*5+col976+1,rr976=districtRect(dd976);
        if(rr976.x<wx0+vw&&rr976.x+rr976.w>wx0&&
           rr976.y<wy0+vh&&rr976.y+rr976.h>wy0)
          districts976.push(dd976);
      }
    const key=d+'|'+Math.floor(wx0/300)+'|'+Math.floor(wy0/300)+'|'+
      (q912?q912.quarter:0)+'|'+
      (S.plot?S.plot.district+'_'+S.plot.plot:'')+'|'+outsidePlots.length; /* v959 legacy owned plot appears */
    if(key!==miniKey937||!miniStatic937){
      miniKey937=key;
      miniStatic937=miniStatic937||document.createElement('canvas');
      miniStatic937.width=600;miniStatic937.height=464;
      const m=miniStatic937.getContext('2d');m.setTransform(2,0,0,2,0,0); /* v938 */
      m.fillStyle='#16241c';m.fillRect(0,0,300,232);
      const grad=m.createLinearGradient(0,38,0,222);
      grad.addColorStop(0,'#3f7a3a');grad.addColorStop(1,'#2c5c30');
      m.fillStyle=grad;m.fillRect(14,38,272,184);
      m.save();m.beginPath();m.rect(14,38,272,184);m.clip();
      /* stone lanes of every district in the window */
      m.strokeStyle='rgba(232,214,170,.75)';m.lineCap='round';
      for(const dd976 of districts976){
        const rr976=districtRect(dd976);
        for(let row=0;row<=10;row++){
          const y=rr976.y+260+row*880;
          if(y<wy0-80||y>wy0+vh+80)continue;
          m.lineWidth=row%2?5:8;
          m.beginPath();
          m.moveTo(Math.max(14,X(rr976.x)),Y(y));
          m.lineTo(Math.min(286,X(rr976.x+rr976.w)),Y(y));
          m.stroke();
        }
        for(let col=0;col<=10;col++){
          const px=rr976.x+130+col*380;
          if(px<wx0-80||px>wx0+vw+80)continue;
          m.lineWidth=col===5?8:4;
          m.beginPath();
          m.moveTo(X(px),Math.max(38,Y(rr976.y)));
          m.lineTo(X(px),Math.min(222,Y(rr976.y+rr976.h)));
          m.stroke();
        }
      }
      /* v976 district + quarter boundaries are real lines on
         the map, matching the drawn quarter entrances */
      m.save();m.setLineDash([7,5]);
      m.strokeStyle='rgba(255,215,94,.85)';m.lineWidth=2.5;
      for(let col976=1;col976<5;col976++){
        const bx976=col976*(OUT_W/5);
        if(bx976>wx0&&bx976<wx0+vw){
          m.beginPath();m.moveTo(X(bx976),38);
          m.lineTo(X(bx976),222);m.stroke();
        }
      }
      if(OUT_H/2>wy0&&OUT_H/2<wy0+vh){
        m.beginPath();m.moveTo(14,Y(OUT_H/2));
        m.lineTo(286,Y(OUT_H/2));m.stroke();
      }
      m.strokeStyle='rgba(255,233,168,.45)';m.lineWidth=1.8;
      for(const dd976 of districts976){
        const rr976=districtRect(dd976);
        for(let q976=1;q976<5;q976++){
          const by976=rr976.y+260+q976*1760;
          if(by976>wy0&&by976<wy0+vh){
            m.beginPath();
            m.moveTo(Math.max(14,X(rr976.x)),Y(by976));
            m.lineTo(Math.min(286,X(rr976.x+rr976.w)),Y(by976));
            m.stroke();
          }
        }
      }
      m.restore();
      /* plots in window */
      m.fillStyle='rgba(255,242,196,.20)';
      m.strokeStyle='rgba(255,233,168,.45)';m.lineWidth=1.5;
      for(const dd976 of districts976)
      for(const p of activePlots959(dd976)){ /* v976 seam plots too */
        const q=plotPos(dd976,p);
        if(q.x<wx0-200||q.x>wx0+vw+200||
           q.y<wy0-200||q.y>wy0+vh+200)continue;
        m.fillRect(X(q.x-165),Y(q.y-158),
          330/vw*272,330/vh*184);
        m.strokeRect(X(q.x-165),Y(q.y-158),
          330/vw*272,330/vh*184);
      }
      /* water truth on the same mapping */
      if(typeof outWater==='function')
        for(const dd976 of districts976)
        for(const w of outWater(dd976)){
          m.fillStyle='rgba(64,160,230,.85)';
          if(w.t==='e'){m.beginPath();
            m.ellipse(X(w.x),Y(w.y),w.rx/vw*272,w.ry/vh*184,
              0,0,7);m.fill()}
          else if(w.t==='r')
            m.fillRect(X(w.x),38,(districtRect(dd976).x+districtRect(dd976).w-w.x)/vw*272,184);
          else{m.strokeStyle='rgba(64,160,230,.85)';
            m.lineWidth=w.w/vh*184;m.beginPath();
            w.pts.forEach((pt,i)=>i?
              m.lineTo(X(pt[0]),Y(pt[1])):
              m.moveTo(X(pt[0]),Y(pt[1])));m.stroke()}
        }
      const dot=(px,py,c,rad)=>{m.fillStyle=c;m.beginPath();
        m.arc(X(px),Y(py),rad||6,0,7);m.fill();
        m.strokeStyle='rgba(10,8,20,.8)';m.lineWidth=2;m.stroke()};
      const tag=(px,py,text,color)=>{m.save();
        m.font='900 19px Vazirmatn,Tahoma';m.textAlign='center';
        m.direction='rtl';m.lineWidth=5;
        const tw=m.measureText(text).width;
        /* v975 tag clamp inside the 14..286 clip + stroke:
           hall/home tags at the window edge were cut */
        px=Math.max(18+tw/2,Math.min(282-tw/2,px));
        py=Math.max(58,Math.min(214,py));
        m.strokeStyle='rgba(10,8,20,.92)';
        m.strokeText(text,px,py);
        m.fillStyle=color||'#ffe9a8';m.fillText(text,px,py);
        m.restore()};
      /* hall + heart of the current quarter */
      const halls=window.__outsideQuarterHalls917;
      if(halls&&halls.halls)
        for(const a of halls.halls){
          if(!districts976.includes(a.district))continue;
          if(Math.abs(a.x-hero.x)>vw/2+300||
             Math.abs(a.baseY-hero.y)>vh/2+300)continue;
          dot(a.x,a.baseY,'#ffd75e',7);
          tag(X(a.x),Y(a.baseY)-14,'تالار','#ffd75e');
        }
      if(typeof outLandmarkSpot669==='function')
        for(const dd976 of districts976){
          const ls=outLandmarkSpot669(dd976);
          if(Math.abs(ls[0]-hero.x)<vw/2+300&&
             Math.abs(ls[1]-hero.y)<vh/2+300)
            dot(ls[0],ls[1],'#cbb8ff',7);
        }
      /* v976 tower/workshop/return gate/quarter entrance are
         real places on the minimap: marker + name in window,
         edge marker toward them off window */
      const place976=(px,py,text,color)=>{
        if(px>=wx0&&px<=wx0+vw&&py>=wy0&&py<=wy0+vh){
          dot(px,py,color,7);tag(X(px),Y(py)-14,text,color);
        }else{
          const ax=Math.max(28,Math.min(272,X(px)));
          const ay=Math.max(56,Math.min(208,Y(py)));
          dot(wx0+(ax-14)/272*vw,wy0+(ay-38)/184*vh,color,6);
          tag(ax,ay-12,text,color);
        }
      };
      place976(OUT_W/2-800,OUT_H-1080,'برج','#cbb8ff');
      place976(OUT_W/2+820,OUT_H-1080,'کارگاه','#ffb37a');
      place976(OUT_W/2,OUT_H-420,'دروازه شهر','#9fe8ff');
      const quarters976=window.__outsideDistrictQuarters912;
      if(quarters976&&quarters976.entrance){
        let best976=null,bd976=1e18;
        for(const dd976 of districts976)
          for(let q976=1;q976<=5;q976++){
            const e976=quarters976.entrance(dd976,q976);
            const dist976=Math.hypot(hero.x-e976.x,hero.y-e976.y);
            if(dist976<bd976){bd976=dist976;
              best976={d:dd976,q:q976,x:e976.x,y:e976.y}}
          }
        if(best976&&best976.x>=wx0&&best976.x<=wx0+vw&&
           best976.y>=wy0&&best976.y<=wy0+vh){
          dot(best976.x,best976.y,'#ffe9a8',6);
          tag(X(best976.x),Y(best976.y)-14,
            'محله '+fa(best976.q),'#ffe9a8');
        }
      }
      if(S.plot&&typeof plotPos==='function'){
        const pp=plotPos(S.plot.district,S.plot.plot);
        if(Math.abs(pp.x-hero.x)<vw/2+300&&
           Math.abs(pp.y-hero.y)<vh/2+300){
          dot(pp.x,pp.y,'#7affa8',8);
          tag(X(pp.x),Y(pp.y)-14,'خانه تو','#7affa8');
        }else{
          /* own plot off-window: edge arrow toward it */
          const ax=Math.max(24,Math.min(276,X(pp.x)));
          const ay=Math.max(52,Math.min(212,Y(pp.y)));
          dot(wx0+ (ax-14)/272*vw,wy0+(ay-38)/184*vh,'#7affa8',6);
          tag(ax,ay-12,'خانه تو','#7affa8');
        }
      }
      m.restore();
      m.strokeStyle='rgba(255,233,168,.55)';m.lineWidth=3;
      m.strokeRect(14,38,272,184);
      m.save();m.direction='rtl';m.textAlign='center';
      let tfs=22;
      const title='بیرون شهر — منطقه '+fa(d)+
        (q912?' — محله '+fa(q912.quarter):'');
      m.font='900 '+tfs+'px Vazirmatn,Tahoma';
      while(tfs>15&&m.measureText(title).width>286){
        tfs--;m.font='900 '+tfs+'px Vazirmatn,Tahoma'}
      m.lineWidth=5;m.strokeStyle='rgba(10,8,20,.92)';
      m.strokeText(title,150,24);m.fillStyle='#ffe9a8';
      m.fillText(title,150,24);m.restore();
    }
    const m=el.getContext('2d');m.setTransform(1,0,0,1,0,0);
    m.drawImage(miniStatic937,0,0);m.setTransform(2,0,0,2,0,0); /* v938 */
    /* hero dot + facing tick, live every draw */
    const hx=Math.max(23,Math.min(277,X(hero.x)));
    const hy=Math.max(47,Math.min(213,Y(hero.y)));
    const face=hero.face==='e'?[1,0]:hero.face==='w'?[-1,0]:
      hero.face==='n'?[0,-1]:[0,1];
    m.strokeStyle='#fff';m.lineWidth=4;m.lineCap='round';
    m.beginPath();m.moveTo(hx,hy);
    m.lineTo(hx+face[0]*16,hy+face[1]*16);m.stroke();
    m.fillStyle='#ff5a5a';m.beginPath();
    m.arc(hx,hy,9,0,7);m.fill();
    m.strokeStyle='#fff';m.lineWidth=3;m.stroke();
  }
  if(prevMini937)drawMini=function(){
    if(scene==='outside'&&typeof DISTRICTS!=='undefined'&&
       typeof districtRect==='function'&&
       typeof OUT_W!=='undefined')
      return drawMiniOutside937();
    return prevMini937();
  };

  window.__outsideLiveFaults937={
    sharpCanvasStart:true,clarityBudget:true,fullResolutionCap:true,
    groundChunkCameraCrop:true,groundChunkLru12:true,
    cachedCanvasCameraCrop:true,avenueStreetViewBoxClip:true,
    plazaOffCameraSkip:true,npcOptsTiltRoot:true,
    continuousFenceRealPieces:true,heroBehindFenceReadable:true,
    joystickPhysicalKnob:true,waterOverGroundStrips:true,
    localUniformMinimap:true,
    extraButton:false,newSql:false,richCityV291Applied:false};
})();
