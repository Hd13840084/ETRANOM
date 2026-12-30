'use strict';
/* v1440 item3 portrait/body/HUD/collision. No FPS work.
   Roots: hero body switched green-orc -> transparent icy-blue seconds
   after entry because anim-v1429 read stale S.race while races-v1412
   read authoritative S.race1257 (fixed in v1429 + here identity sync);
   interior hero H104 vs NPC H112; labels could stack on each other;
   interior keeper/guest collision radius68 + counter rect 808x125 were
   invisible walls wider than the visible bodies/counter; manual attack
   button only appeared after the danger module rendered the skill bar. */
(function(){
  /* one race identity everywhere */
  try{ if(typeof S!=='undefined'&&S.race1257) S.race=S.race1257; }catch(_){}
  window.__raceIdentity1440=function(){
    try{ if(typeof S==='undefined')return null;
      const r=S.race1257||S.race||'human'; S.race1257=r; S.race=r; return r;
    }catch(_){return null} };

  /* label non-overlap: hero plate fixed at head, other plates shift up */
  const prevLabel=(typeof label==='function')?label:null;
  let rects=[],rectFrame=-1;
  function labelRect(px,py,text,size){
    const fs=size||25,w=Math.min(560,String(text).length*fs*.62+fs*1.05);
    return{x:px-w/2,y:py-fs*1.24,w,h:fs*1.38};
  }
  const overlaps=(a,b)=>a.x<b.x+b.w&&b.x<a.x+a.w&&a.y<b.y+b.h&&b.y<a.y+a.h;
  if(prevLabel){
    label=function(px,py,text,acc,size,noStack){
      try{
        const frame=(typeof _frame919!=='undefined')?_frame919:0;
        if(frame!==rectFrame){rectFrame=frame;rects=[]}
        const heroName=(typeof profileName!=='undefined'&&profileName)||
          (typeof S!=='undefined'&&S.heroName)||'';
        const isHero=!!window.__heroLabelScreen1332||
          (heroName&&String(text).startsWith(heroName));
        let r=labelRect(px,py,text,size),guard=0;
        while(!isHero&&!noStack&&guard++<4&&rects.some(o=>overlaps(r,o))){ /* v1844 body plate shifted rows off its head then flush hid it; glued plates never shift, signs only */
          py-=(r.h+4); r=labelRect(px,py,text,size);
        }
        const ok=prevLabel(px,py,text,acc,size,noStack);
        if(ok)rects.push(r);
        return ok;
      }catch(_){return prevLabel(px,py,text,acc,size,noStack)}
    };
  }

  /* exact interior collision: visible counter ellipse + body radius */
  const prevSolid=(typeof solidAt==='function')?solidAt:null;
  if(prevSolid){
    solidAt=function(px,py){
      try{
        if(typeof scene!=='undefined'&&scene==='in'&&typeof indoorSize==='function'){
          const z=indoorSize();
          if(px<70||px>z.w-70||py<300||py>1690)return true;
          if(py>1600&&Math.abs(px-(z.exitX||z.cx))>70)return true;
          /* v1509 drawn-body collision: generic INDOOR keeper/guest
             (market [980,1320]/[520,1320]) were invisible walls while
             drawn Ren/Darya had no movement body at all. City
             interiors use the measured layout/guest positions. */
          const ci1509=window.__cityInteriors862;
          if(ci1509&&typeof curB!=='undefined'&&curB&&!curB.settlement&&ci1509.geo11[curB.id]){
            /* v1510 live v1509 hero stood ON fruit stall/blue canopy/
               meat counter/crates/flowerpot: this branch returned
               false without ever consulting the measured GEO11
               furniture/prop solids (solid862), same bug class as
               v1502 settlement props. Furniture/props/bands now
               solid via solidFurn; the generic counter ellipse is
               dropped here (GEO rects are the counters; the ellipse
               sealed both market aisles). Keeper/guest stay r34. */
            if(ci1509.solidFurn&&ci1509.solidFurn(px,py,curB))return true;
            const L1509=ci1509.layout(curB),g1509=ci1509.guestPos(curB);
            if(Math.hypot(px-L1509.keeper[0],py-L1509.keeper[1])<34)return true;
            if(Math.hypot(px-g1509.x,py-g1509.y)<34)return true;
          }else{
            if(((px-z.cx)/360)**2+((py-1072)/46)**2<1)return true; /* counter body (settlements) */
            if(z.keeper&&Math.hypot(px-z.keeper[0],py-z.keeper[1])<34)return true;
            if(z.guest&&Math.hypot(px-z.guest[0],py-z.guest[1])<34)return true;
          }
          /* v1502 item7: this branch returned false without prevSolid,
             killing v1430 settlement-interior prop collision (all 32
             drawn crates/barrels/benches/planters/fences/lanterns were
             walk-through live). Restore ONLY those separate drawn
             props, exact ellipse as v1430; the old wide counter rect
             and keeper/guest r68 invisible walls stay deleted. */
          const wt1502=window.__worldTraversal1430;
          if(wt1502&&typeof curB!=='undefined'&&curB&&curB.settlement)
            for(const pr1502 of wt1502.propsFor(curB.id)){
              const rx1502=pr1502[3]*.42+14;
              if(((px-pr1502[1])/rx1502)**2+((py-pr1502[2])/26)**2<1)
                return true;
            }
          return false;
        }
      }catch(_){}
      return prevSolid(px,py);
    };
  }

  /* v1473 item2: Eron landscape phone screenshot root: fixed desktop
     px HUD (112px minimap, 188x236 skills, 50px orbs, 84px joystick)
     in a ~342px-high Chrome viewport overlapped and covered world.
     One viewport-height unit now scales every HUD cluster in both
     orientations; Albion corners, centre free, safe-area + dvh. */
  /* v1481 HUD final CSS lives in index.html <style id=hudFinal1482> as the
     last head style: this module is 255/256 in the loader and at low FPS
     arrived minutes after entry, so live desktop/phone showed the old
     cascade (tiny minimap/orbs, half-clipped quick, clipped skill row,
     tall centre toast) while the layout model passed. One authoritative
     layer from first paint; no module style injection to diverge. */
  /* Chrome bars shrink the game: first real interaction requests
     fullscreen (no extra button/clutter); denial is graceful and
     the dvh/safe-area HUD above still fits the shrunk viewport. */
  let fsTried=false;
  function tryFullscreen(ev){
    try{
      if(fsTried||document.fullscreenElement)return;
      if(!window.__entered1272||!window.__modules1241done)return; /* v1474 fullscreen transition never competes with entry/loader; next in-game touch requests it */
      const t=ev&&ev.target;
      if(t&&t.closest&&t.closest('input,textarea,select'))return;
      fsTried=true;
      const el=document.documentElement;
      if(el&&el.requestFullscreen){
        const p=el.requestFullscreen({navigationUI:'hide'});
        if(p&&p.catch)p.catch(()=>{});
      }
    }catch(_){}
  }
  try{
    addEventListener('pointerdown',tryFullscreen,{passive:true});
    addEventListener('keydown',tryFullscreen);
  }catch(_){}

  /* manual golden-sword attack always present, esp. when auto is off */
  function ensureManual(){
    try{
      const sk=document.getElementById('rtSkills');if(!sk)return false;
      if(!sk.querySelector('[data-slot="manual"]')){
        const b=document.createElement('button');
        b.dataset.slot='manual';b.className='rtSkill rtManual1268';
        b.title='حمله دستی';
        b.onclick=function(){if(window.rtManual1268)rtManual1268()};
        b.innerHTML=(typeof uiIcon1259==='function')?uiIcon1259('sword','#ffd75e'):'';
        sk.appendChild(b);
      }
      return true;
    }catch(_){return false}
  }
  ensureManual();
  try{setInterval(ensureManual,2500)}catch(_){}

  function hudModeOf(w,h,fs){if(h>=w)return'portrait';if(fs||h>=400)return'landfull';return'landbar'}
  function hudModel(w,h,fs){
    /* v1514 item2 live-fault mirror of hudFinal CSS: Albion thumb arc, real
       viewport touch sizes, orbs top-left, quest top-centre landscape */
    w=w||412;h=h||915;const mode=hudModeOf(w,h,fs);
    const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
    let u,mini,qb,orb,joyS,badgeW,badgeH,orbTop,quick,quest,party,feed,pillX,pillW,placeY,onlineY,skyX,skyY,targetX,targetY,toast,actW;
    const g=5,partyW=Math.min(118,w*.33),feedW=Math.min(124,w*.34),targetW=Math.min(176,w*.44);
    pillW=Math.min(168,w*.42);pillX=8;
    if(mode==='portrait'){
      u=clamp(w*.117,42,50);mini=clamp(w*.23,84,96);qb=clamp(w*.11,40,46);
      orb=clamp(w*.098,36,42);joyS=clamp(w*.26,92,108);
      badgeW=Math.min(198,w*.49);badgeH=34;orbTop=56;actW=Math.min(150,w*.38);
      quick={x:w-8-(qb*2+g),y:14+mini,w:qb*2+g,h:qb*2+g};
      quest={x:w-8-Math.min(140,w*.38),y:20+mini+qb*2+g,w:Math.min(140,w*.38),h:42};
      party={x:8,y:238,w:partyW,h:34};feed={x:8,y:278,w:feedW,h:26};
      placeY=102;onlineY=132;skyX=8;skyY=162;targetX=8;targetY=192;
      toast={x:w/2-Math.min(520,w*.88)/2,y:312,w:Math.min(520,w*.88),h:30};
    }else if(mode==='landbar'){
      u=clamp(h*.135,42,50);mini=clamp(h*.24,78,92);qb=clamp(h*.12,38,46);
      orb=clamp(h*.105,34,40);joyS=clamp(h*.28,88,104);
      badgeW=Math.min(214,w*.34);badgeH=35;orbTop=53;actW=Math.min(168,w*.24);
      quick={x:w-16-mini-(qb*2+g),y:8,w:qb*2+g,h:qb*2+g};
      quest={x:w/2-Math.min(140,w*.34)/2,y:8,w:Math.min(140,w*.34),h:38};
      party={x:8,y:161,w:partyW,h:32};feed={x:w/2-feedW/2,y:118,w:feedW,h:24};
      placeY=95;onlineY=125;skyX=w/2-pillW/2;skyY=88;targetX=w/2-targetW/2;targetY=52;
      toast={x:w/2-Math.min(520,w*.30)/2,y:h-12-30,w:Math.min(520,w*.30),h:30};
    }else{
      u=clamp(Math.min(h*.14,w*.075),44,56);mini=clamp(h*.24,88,128);qb=clamp(h*.115,40,50);
      orb=clamp(h*.11,38,48);joyS=clamp(h*.27,92,118);
      badgeW=Math.min(254,w*.36);badgeH=44;orbTop=58;actW=Math.min(180,w*.24);
      quick={x:w-16-mini-(qb*2+g),y:8,w:qb*2+g,h:qb*2+g};
      quest={x:w/2-Math.min(140,w*.34)/2,y:8,w:Math.min(140,w*.34),h:38};
      party={x:8,y:130+orb,w:partyW,h:34};feed={x:w/2-feedW/2,y:122,w:feedW,h:26};
      placeY=64+orb;onlineY=94+orb;skyX=w/2-pillW/2;skyY=92;targetX=w/2-targetW/2;targetY=54;
      toast={x:w/2-Math.min(520,w*.32)/2,y:h-12-30,w:Math.min(520,w*.32),h:30};
    }
    const skillW=u*4.36,skillH=u*4.36;
    const rects={
      fps:{x:8,y:8,w:badgeW,h:badgeH},
      orbs:{x:8,y:orbTop,w:orb*3+g*2,h:orb},
      placePill:{x:pillX,y:placeY,w:pillW,h:26},
      onlineBadge:{x:pillX,y:onlineY,w:pillW,h:26},
      rtTarget:{x:targetX,y:targetY,w:targetW,h:30},
      skyPill:{x:skyX,y:skyY,w:pillW,h:26},
      mini:{x:w-8-mini,y:8,w:mini,h:mini},
      quick,quest,party,feed,
      joy:{x:12,y:h-12-joyS,w:joyS,h:joyS},
      act:{x:12,y:h-12-joyS-36,w:actW,h:28},
      skills:{x:w-10-skillW,y:h-10-skillH,w:skillW,h:skillH},
      toast};
    const slots={potion:[3.15,.1,.88],Q:[1.05,3.1,.98],W:[1.325,2.075,.98],
      food:[1.983,.333,.88],E:[2.075,1.325,.98],R:[3.1,1.05,.98],
      roll:[.333,1.983,.88],auto:[.1,3.15,.88],manual:[2.92,2.92,1.34],
      mount:[.993,.993,.88]};
    const slotRects={};for(const k in slots){const a=slots[k];
      slotRects[k]={x:rects.skills.x+a[0]*u,y:rects.skills.y+a[1]*u,w:a[2]*u,h:a[2]*u}}
    const all={...rects,...Object.fromEntries(Object.entries(slotRects).map(([k,r])=>['slot:'+k,r]))};
    delete all.skills;
    const keys=Object.keys(all),ov=[];
    for(let i=0;i<keys.length;i++)for(let j=i+1;j<keys.length;j++){
      const A=all[keys[i]],B=all[keys[j]];
      /* v1514 circular buttons: bounding rects of arc neighbours overlap
         at corners, circles (clip-path) do not; judge slot pairs as circles */
      const hit=(keys[i].startsWith('slot:')&&keys[j].startsWith('slot:'))
        ?Math.hypot(A.x+A.w/2-B.x-B.w/2,A.y+A.h/2-B.y-B.h/2)<(A.w+B.w)/2-.5
        :overlaps(A,B);
      if(hit)ov.push(keys[i]+'/'+keys[j]);}
    const area=Object.entries(all).filter(([k])=>k!=='toast').reduce((s,[,r])=>s+r.w*r.h,0);
    const centreFree=!keys.some(k=>{const r=all[k];
      return w/2>=r.x&&w/2<r.x+r.w&&h/2>=r.y&&h/2<r.y+r.h});
    return{mode,rects,slots:slotRects,overlaps:ov,hudPct:Math.round(area/(w*h)*1000)/10,
      unit:Math.round(u*10)/10,mini:Math.round(mini),skill:Math.round(skillW),
      heroPx:91.8,npcPx:81.6,interiorHeroPx:98.6,cameraZ:.85,
      interiorCameraZ:.88,centreFree,ringAtFeet:true,manualAttack:true,
      separateCircularSprites:true,fullscreenOnFirstInteraction:true};
  }
  function portraitModel(w,h){return hudModel(w||412,h||915)}
  window.__portraitBodyHud1440={portraitModel,hudModel,hudModeOf,ensureManual,tryFullscreen,
    raceIdentity:window.__raceIdentity1440,labelNonOverlap:true,
    interiorCollision:'counter-ellipse+body34',fpsWork:false,
    liveProven:false,newSql:false};
})();
