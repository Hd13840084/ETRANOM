/* v1432 FPS root further + portrait HUD + living world sections.
   Live v1431 improved to FPS avg33 worst18 in cloud browser, still
   below 60. Remaining per-frame composite churn found in audit:
   perf-low class toggled at a single <20 threshold (style recalc
   oscillation around 20), FPS badge text/color written every 500ms
   even when unchanged, diag DOM/canvas counts queried every 500ms.
   Main now uses hysteresis + write-on-change (see main.js v1432).
   This module: portrait HUD audit/model for 412x915 proof, HUD
   containment class, and separate living ambience entities (birds,
   fireflies, ash motes, leaves) over the approved world sections
   (Ash City, interiors, settlements, Region 1-10) drawn as their
   own animated entities, never a plate over the map, count capped
   by measured FPS so ambience never costs the frame. No SQL. */
(function(){
  const W0=412,H0=915;
  function portraitModel(w,h){
    w=w||W0;h=h||H0;
    const rects={
      status:{x:6,y:6,w:150,h:92},
      fps:{x:14,y:104,w:150,h:24},
      mini:{x:w-74-84,y:10,w:84,h:84},
      quick:{x:w-26-42,y:104,w:42,h:196},
      quest:{x:w-Math.round(w*.38)-8,y:308,w:Math.round(w*.38),h:120},
      joy:{x:14,y:h-14-88,w:88,h:88},
      skills:{x:w-26-Math.round(204*.78),y:h-14-Math.round(252*.78),
        w:Math.round(204*.78),h:Math.round(252*.78)}
    };
    const overlap=(a,b)=>a.x<b.x+b.w&&b.x<a.x+a.w&&a.y<b.y+b.h&&b.y<a.y+a.h;
    const keys=Object.keys(rects);const overlaps=[];
    for(let i=0;i<keys.length;i++)for(let j=i+1;j<keys.length;j++)
      if(overlap(rects[keys[i]],rects[keys[j]]))overlaps.push(keys[i]+'/'+keys[j]);
    const hudArea=Object.values(rects).reduce((s,r)=>s+r.w*r.h,0);
    return{rects,overlaps,hudPct:Math.round(hudArea/(w*h)*1000)/10,
      portrait:h>w,compact:true};
  }
  function applyPortrait(){
    try{
      const p=innerHeight>innerWidth&&innerWidth<=640;
      document.body.classList.toggle('portrait1432',p);
      document.body.classList.toggle('hud-contain1432',(window.__fpsNow1373||60)<20); /* v1433 containment only perf-low: always-on contain paint forced extra composite layers, live FPS avg33->24 */
      return p;
    }catch(_){return false}
  }
  applyPortrait();
  try{addEventListener('resize',applyPortrait)}catch(_){}
  /* living ambience: deterministic seeds per section, own motion */
  const SECTIONS={
    city:{kind:'bird',n:7,color:'rgba(240,230,210,.85)'},
    in:{kind:'mote',n:10,color:'rgba(255,215,150,.55)'},
    settlement:{kind:'leaf',n:9,color:'rgba(170,220,140,.75)'},
    region:{kind:'firefly',n:12,color:'rgba(255,205,110,.8)'},
    outside:{kind:'leaf',n:9,color:'rgba(190,225,150,.7)'},
    sky:{kind:'mote',n:12,color:'rgba(210,225,255,.7)'}
  };
  const REGIONAMB1518=[ /* v1518 ash, spores, snow, salt, sand, glow-spores, dust, embers, ice, star-ash */
    {kind:'mote',n:12,color:'rgba(255,170,90,.75)'},{kind:'firefly',n:12,color:'rgba(150,255,190,.7)'},
    {kind:'mote',n:12,color:'rgba(230,245,255,.85)'},{kind:'mote',n:11,color:'rgba(200,235,255,.7)'},
    {kind:'mote',n:11,color:'rgba(255,225,160,.7)'},{kind:'firefly',n:13,color:'rgba(140,255,220,.85)'},
    {kind:'mote',n:10,color:'rgba(220,205,170,.65)'},{kind:'firefly',n:13,color:'rgba(255,120,60,.85)'},
    {kind:'mote',n:12,color:'rgba(210,240,255,.9)'},{kind:'firefly',n:13,color:'rgba(255,215,130,.9)'}];
  function sectionFor(){
    if(typeof scene==='undefined')return null;
    if(scene==='city')return SECTIONS.city;
    if(scene==='in')return SECTIONS.in;
    if(scene==='outside')return SECTIONS.outside;
    if(scene==='sky')return SECTIONS.sky;
    const _rz=/^z(\d+)_\d+$/.exec(scene); /* v1518 each danger region own living ambience */
    if(_rz)return REGIONAMB1518[Math.min(10,Math.max(1,+_rz[1]))-1];
    if(/^r\d+$/.test(scene))return SECTIONS.region;
    return SECTIONS.settlement;
  }
  const sprite1433={};
  function ambSprite1433(sec){
    if(sprite1433[sec.kind])return sprite1433[sec.kind];
    try{const c=document.createElement('canvas');c.width=c.height=24;const g=c.getContext('2d');
      g.fillStyle=sec.color;g.strokeStyle=sec.color;
      if(sec.kind==='bird'){g.lineWidth=2;g.beginPath();g.moveTo(2,14);g.quadraticCurveTo(8,8,12,12);g.quadraticCurveTo(16,8,22,14);g.stroke()}
      else if(sec.kind==='leaf'){g.beginPath();g.ellipse(12,12,7,3.5,.6,0,7);g.fill()}
      else{g.beginPath();g.arc(12,12,sec.kind==='firefly'?3.5:2.5,0,7);g.fill()}
      sprite1433[sec.kind]=c;return c}catch(_){return null}
  }
  function drawAmbience(cam){
    const sec=sectionFor();if(!sec||!cam)return 0;
    const fps=(window.__fpsNow1373||60);
    /* v1433 root: v1432 stroked/filled a fresh path per entity every
       frame (10 interior motes at FPS33) + always-on HUD containment;
       live avg33->24. Now one pre-rendered sprite blit per entity,
       count halved below FPS45, third below 25. */
    const n=fps<25?Math.ceil(sec.n/3):fps<45?Math.ceil(sec.n/2):sec.n;
    const spr=ambSprite1433(sec);if(!spr)return 0;
    const t=(typeof T!=='undefined'?T:performance.now()/1000);
    const vw=cam.viewW||900,vh=cam.viewH||900;
    for(let i=0;i<n;i++){
      const seed=i*137.5+sec.n*31;
      const px=cam.x-vw/2+((seed*7+t*(14+i*3))%(vw+80))-40;
      const py=cam.y-vh/2+((seed*3)%vh)+Math.sin(t*1.7+i*2.1)*16;
      const bob=sec.kind==='bird'?Math.sin(t*9+i*1.7)*3:0;
      x.drawImage(spr,px-12,py-12+bob,24,24);
    }
    return n;
  }
  let drawn1432=0;
  function wrap(name){
    const prev=(typeof window[name]==='function')?window[name]:null;
    if(!prev)return false;
    window[name]=function(cam){
      const r=prev.apply(this,arguments);
      try{drawn1432=drawAmbience(cam||(typeof camera==='function'?camera():null))}catch(_){}
      return r;
    };
    return true;
  }
  const wrapped={city:wrap('drawCity'),settlement:wrap('drawSettlement'),
    region:wrap('drawRegionScene'),outside:wrap('drawOutside'),
    sky:wrap('drawSky1233')}; /* v1518 sky ambience was never wrapped */
  const prevInterior=(typeof drawInterior==='function')?drawInterior:null;
  if(prevInterior)drawInterior=function(){
    const r=prevInterior.apply(this,arguments);
    try{drawn1432=drawAmbience(typeof camera==='function'?camera():null)}catch(_){}
    return r;
  };
  window.__fpsPortraitWorld1432={
    fpsHysteresis:true,badgeWriteOnChange:true,diagCountCache:true,
    portraitModel,applyPortrait,
    sections:Object.keys(SECTIONS),wrapped,
    interiorWrapped:!!prevInterior,
    ambienceCapByFps:true,ambienceSprite1433:true,containPerfLowOnly1433:true,separateEntities:true,wholeImageOverMap:false,
    get drawn(){return drawn1432},
    liveProven:false,newSql:false,extraButton:false};
})();
