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
        while(!isHero&&guard++<4&&rects.some(o=>overlaps(r,o))){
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
          if(((px-z.cx)/360)**2+((py-1072)/46)**2<1)return true; /* counter body */
          if(z.keeper&&Math.hypot(px-z.keeper[0],py-z.keeper[1])<34)return true;
          if(z.guest&&Math.hypot(px-z.guest[0],py-z.guest[1])<34)return true;
          return false;
        }
      }catch(_){}
      return prevSolid(px,py);
    };
  }

  /* compact nested portrait HUD (Albion placement, world visible) */
  try{
    const st=document.createElement('style');st.id='portrait1440';
    st.textContent='@media(orientation:portrait) and (max-width:640px){'+ /* v1472 item2: measured 412x915 cascade; v1462 fps top76 overlapped status(h~87), place pill overlapped resource circles, potion sat inside skill cluster, sky pill under minimap overlapped quick column. Albion corners, centre free. */
      'body.portrait1432 #status{top:calc(6px + env(safe-area-inset-top,0px))!important;left:calc(6px + env(safe-area-inset-left,0px))!important;width:116px!important;max-width:116px!important}'+
      'body.portrait1432 #fps{top:calc(100px + env(safe-area-inset-top,0px))!important;left:calc(6px + env(safe-area-inset-left,0px))!important;transform:none!important;max-width:116px!important;font-size:10px!important;padding:2px 6px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}'+
      'body.portrait1432 #rtBottom{top:calc(6px + env(safe-area-inset-top,0px))!important;bottom:auto!important;left:50%!important;transform:translateX(-50%)!important;width:auto!important}'+
      'body.portrait1432 .rtBars{flex-direction:row!important;width:90px!important;gap:6px!important}'+
      'body.portrait1432 .rtBar{width:26px!important;height:26px!important;flex-basis:26px!important}'+
      'body.portrait1432 #placePill{top:calc(38px + env(safe-area-inset-top,0px))!important;left:50%!important;transform:translateX(-50%)!important;max-width:46vw!important;font-size:11px!important;padding:2px 10px!important}'+
      'body.portrait1432 #onlineBadge{top:calc(64px + env(safe-area-inset-top,0px))!important;left:50%!important;transform:translateX(-50%)!important;max-width:46vw!important;font-size:11px!important;padding:2px 10px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}'+
      'body.portrait1432 #rtTarget{top:calc(96px + env(safe-area-inset-top,0px))!important;left:50%!important;transform:translateX(-50%)!important;min-width:0!important;width:176px!important;max-width:44vw!important;padding:4px 10px!important}'+
      'body.portrait1432 #mini{top:calc(8px + env(safe-area-inset-top,0px))!important;right:calc(8px + env(safe-area-inset-right,0px))!important;left:auto!important;padding:3px!important}'+
      'body.portrait1432 #mini canvas{width:56px!important;height:56px!important}'+
      'body.portrait1432 #quick{top:calc(76px + env(safe-area-inset-top,0px))!important;right:calc(8px + env(safe-area-inset-right,0px))!important;gap:6px!important}'+
      'body.portrait1432 #quick .qb{width:32px!important;height:32px!important}'+
      'body.portrait1432 #questTrack{top:calc(154px + env(safe-area-inset-top,0px))!important;right:calc(8px + env(safe-area-inset-right,0px))!important;width:30vw!important;max-width:30vw!important;max-height:64px!important;overflow:hidden!important;font-size:11px!important}'+
      'body.portrait1432 #skyPill1434{top:calc(226px + env(safe-area-inset-top,0px))!important;right:calc(8px + env(safe-area-inset-right,0px))!important;left:auto!important;max-width:36vw!important;font-size:11px!important;padding:4px 8px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}'+
      'body.portrait1432 #joy{width:72px!important;height:72px!important;left:calc(14px + env(safe-area-inset-left,0px))!important;bottom:calc(14px + env(safe-area-inset-bottom,0px))!important}'+
      'body.portrait1432 #rtSkills{transform:scale(.60)!important;transform-origin:bottom right!important;right:calc(26px + env(safe-area-inset-right,0px))!important;bottom:calc(14px + env(safe-area-inset-bottom,0px))!important}'+
      'body.portrait1432 #pot{width:40px!important;height:40px!important;right:calc(142px + env(safe-area-inset-right,0px))!important;bottom:calc(22px + env(safe-area-inset-bottom,0px))!important}'+
      'body.portrait1432 #act{right:calc(14px + env(safe-area-inset-right,0px))!important;left:auto!important;bottom:calc(132px + env(safe-area-inset-bottom,0px))!important;transform:none!important;max-width:36vw!important;padding:7px 14px!important;font-size:13px!important}'+
      'body.portrait1432 #toast{bottom:calc(176px + env(safe-area-inset-bottom,0px))!important;max-width:70vw!important}'+
      'body.portrait1432 #rtFeed{left:calc(10px + env(safe-area-inset-left,0px))!important;bottom:calc(232px + env(safe-area-inset-bottom,0px))!important;max-width:36vw!important}}'+
      '#rtSkills .rtManual1268{outline:2px solid #ffd75e;outline-offset:2px}';
    document.head.appendChild(st);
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
  try{setInterval(ensureManual,700)}catch(_){}

  function portraitModel(w,h){
    w=w||412;h=h||915;
    /* v1472 measured cascade rects at 412x915 (CSS px). Camera z .85
       outdoor/.88 indoor: hero H108/112 -> 91.8/98.6px, NPC/buildings
       same camera, labels 11/13px. Skills 188*.60=113 visual. */
    const rects={
      status:{x:6,y:6,w:116,h:87},fps:{x:6,y:100,w:116,h:20},
      rtBottom:{x:Math.round(w/2-45),y:6,w:90,h:26},
      placePill:{x:Math.round(w/2-70),y:38,w:140,h:20},
      onlineBadge:{x:Math.round(w/2-60),y:64,w:120,h:20},
      mini:{x:w-8-66,y:8,w:66,h:66},quick:{x:w-8-70,y:76,w:70,h:70},
      quest:{x:w-8-Math.round(w*.30),y:154,w:Math.round(w*.30),h:64},
      skyPill:{x:w-8-124,y:226,w:124,h:26},
      joy:{x:14,y:h-14-72,w:72,h:72},
      skills:{x:w-26-113,y:h-14-113,w:113,h:113},
      pot:{x:w-142-40,y:h-22-40,w:40,h:40},
      act:{x:w-14-140,y:h-132-36,w:140,h:36}};
    const keys=Object.keys(rects),ov=[];
    for(let i=0;i<keys.length;i++)for(let j=i+1;j<keys.length;j++)
      if(overlaps(rects[keys[i]],rects[keys[j]]))ov.push(keys[i]+'/'+keys[j]);
    const area=Object.values(rects).reduce((s,r)=>s+r.w*r.h,0);
    const centreFree=!keys.some(k=>{const r=rects[k];
      return w/2>=r.x&&w/2<r.x+r.w&&h/2>=r.y&&h/2<r.y+r.h});
    return{rects,overlaps:ov,hudPct:Math.round(area/(w*h)*1000)/10,
      heroPx:91.8,npcPx:81.6,interiorHeroPx:98.6,cameraZ:.85,
      interiorCameraZ:.88,centreFree,ringAtFeet:true,manualAttack:true};
  }
  window.__portraitBodyHud1440={portraitModel,ensureManual,
    raceIdentity:window.__raceIdentity1440,labelNonOverlap:true,
    interiorCollision:'counter-ellipse+body34',fpsWork:false,
    liveProven:false,newSql:false};
})();
