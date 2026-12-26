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

  /* v1473 item2: Eron landscape phone screenshot root: fixed desktop
     px HUD (112px minimap, 188x236 skills, 50px orbs, 84px joystick)
     in a ~342px-high Chrome viewport overlapped and covered world.
     One viewport-height unit now scales every HUD cluster in both
     orientations; Albion corners, centre free, safe-area + dvh. */
  try{
    const st=document.createElement('style');st.id='portrait1440';
    st.textContent=
      ':root{--hudU:clamp(23px,min(7.4svh,8.5svw),54px);--hudG:clamp(3px,1svh,6px) /* v1474 svh unit: dvh changed every Chrome-bar animation frame -> full HUD style recalc; svh stable, same compact model */;--hudMini:min(124px,calc(var(--hudU)*2.3))}'+
      'html,body{height:100dvh!important}#cv{height:100dvh!important}'+
      'body #status,body #rtTop{display:none!important}'+
      'body #fps{top:calc(6px + env(safe-area-inset-top,0px))!important;left:calc(6px + env(safe-area-inset-left,0px))!important;transform:none!important;width:max-content!important;max-width:min(46vw,380px)!important;font-size:clamp(10px,calc(var(--hudU)*.30),16px)!important;line-height:1.45!important;padding:3px 8px!important;white-space:pre-line!important;overflow:visible!important;text-overflow:clip!important;text-align:left!important;border-radius:12px!important;box-sizing:border-box!important}'+ /* v1479 exact badge two lines never ellipsised (34vw+nowrap+ellipsis hid ms/توان/سقف in browser, 104px portrait hid most) */
      'body #rtBottom{position:fixed!important;top:calc(6px + env(safe-area-inset-top,0px))!important;bottom:auto!important;left:50%!important;transform:translateX(-50%)!important;width:auto!important;pointer-events:none!important}'+
      'body .rtBars{flex-direction:row!important;width:auto!important;gap:var(--hudG)!important}'+
      'body .rtBar{width:calc(var(--hudU)*.92)!important;height:calc(var(--hudU)*.92)!important;flex:0 0 calc(var(--hudU)*.92)!important;border-radius:50%!important}'+
      'body .rtBar span{font-size:max(8px,calc(var(--hudU)*.25))!important;line-height:1.05!important}body .rtBar span .atlasIcon{width:calc(var(--hudU)*.36)!important;height:calc(var(--hudU)*.36)!important}'+
      'body #placePill{top:calc(48px + var(--hudU) + env(safe-area-inset-top,0px))!important;left:50%!important;transform:translateX(-50%)!important;max-width:42vw!important;font-size:10px!important;line-height:16px!important;padding:1px 8px!important}'+
      'body #onlineBadge{top:calc(68px + var(--hudU) + env(safe-area-inset-top,0px))!important;left:50%!important;transform:translateX(-50%)!important;max-width:42vw!important;font-size:10px!important;line-height:16px!important;padding:1px 8px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}'+
      'body #rtTarget{top:calc(88px + var(--hudU) + env(safe-area-inset-top,0px))!important;left:50%!important;transform:translateX(-50%)!important;min-width:0!important;width:min(176px,42vw)!important;max-width:42vw!important;padding:3px 8px!important}'+
      'body #skyPill1434{top:calc(120px + var(--hudU) + env(safe-area-inset-top,0px))!important;left:50%!important;right:auto!important;transform:translateX(-50%)!important;max-width:42vw!important;font-size:10px!important;line-height:16px!important;padding:2px 8px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}'+
      'body #mini{display:block!important;visibility:visible!important;position:fixed!important;width:var(--hudMini)!important;height:var(--hudMini)!important;margin:0!important;top:calc(6px + env(safe-area-inset-top,0px))!important;right:calc(6px + env(safe-area-inset-right,0px))!important;left:auto!important;bottom:auto!important;padding:2px!important;border-radius:50%!important;box-sizing:border-box!important;overflow:hidden!important}'+ /* v1479 minimap root: old @media(max-height:500px){#mini{display:none}} hid it in every landscape phone and this rule never restored display; proper circular minimap top-right always */
      'body #mini canvas{width:calc(var(--hudMini) - 10px)!important;height:calc(var(--hudMini) - 10px)!important;border-radius:50%!important}'+
      'body #mini.miniClosed1247{width:calc(var(--hudU)*1.05)!important;height:calc(var(--hudU)*1.05)!important}'+
      'body #quick{top:calc(6px + env(safe-area-inset-top,0px))!important;right:calc(18px + var(--hudMini) + env(safe-area-inset-right,0px))!important;left:auto!important;transform:none!important;margin:0!important;display:grid!important;grid-template-columns:repeat(2,calc(var(--hudU)*.92))!important;gap:var(--hudG)!important}'+
      'body #quick .qb{display:block!important;width:calc(var(--hudU)*.92)!important;height:calc(var(--hudU)*.92)!important;margin:0!important;padding:0!important;box-sizing:border-box!important;border-radius:50%!important;overflow:hidden!important}'+
      'body #quick .qbLabel{display:none!important}'+
      'body #questTrack{top:calc(66px + env(safe-area-inset-top,0px))!important;left:calc(6px + env(safe-area-inset-left,0px))!important;right:auto!important;width:min(150px,34vw)!important;max-width:34vw!important;max-height:44px!important;overflow:hidden!important;font-size:10px!important;line-height:1.3!important;padding:3px 6px!important}'+
      'body #rtParty{top:calc(112px + env(safe-area-inset-top,0px))!important;left:calc(6px + env(safe-area-inset-left,0px))!important;max-width:34vw!important}'+
      'body #rtParty .rtFrame{width:min(118px,34vw)!important;min-width:0!important;font-size:10px!important;padding:3px 6px!important}'+
      'body #rtFeed{top:calc(154px + env(safe-area-inset-top,0px))!important;bottom:auto!important;left:calc(6px + env(safe-area-inset-left,0px))!important;max-width:34vw!important;max-height:30px!important;overflow:hidden!important;font-size:10px!important;line-height:1.35!important}'+
      'body #joy{width:calc(var(--hudU)*2.2)!important;height:calc(var(--hudU)*2.2)!important;left:calc(8px + env(safe-area-inset-left,0px))!important;bottom:calc(8px + env(safe-area-inset-bottom,0px))!important}'+
      'body #joyKnob{width:calc(var(--hudU)*1.05)!important;height:calc(var(--hudU)*1.05)!important}'+
      'body #act{left:calc(8px + env(safe-area-inset-left,0px))!important;right:auto!important;bottom:calc(16px + var(--hudU)*2.2 + env(safe-area-inset-bottom,0px))!important;transform:none!important;max-width:36vw!important;padding:5px 11px!important;font-size:11px!important;line-height:16px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}'+
      'body #rtSkills{position:fixed!important;width:calc(var(--hudU)*3.62)!important;height:calc(var(--hudU)*3.62)!important;right:calc(14px + env(safe-area-inset-right,0px))!important;bottom:calc(14px + env(safe-area-inset-bottom,0px))!important;margin:0!important;padding:0!important;box-sizing:border-box!important;transform:none!important;overflow:visible!important}'+ /* v1479 exact cluster: old slot extents 3.55-3.6u overflowed 3.4u container past right/bottom edges (fullscreen screenshot clipped); mount had no position at all. Grid step1.18u slot1.02u, manual attack 1.42u thumb corner, mount neat left of bottom row, every extent inside viewport with 10px margin */
      'body #rtSkills .rtSkill{position:absolute!important;width:calc(var(--hudU)*1.02)!important;height:calc(var(--hudU)*1.02)!important;min-width:0!important;min-height:0!important;max-width:none!important;max-height:none!important;border-width:2px!important;box-sizing:border-box!important}'+
      'body #rtSkills .rtSkill[data-slot="potion"]{left:calc(var(--hudU)*0)!important;top:calc(var(--hudU)*0)!important;bottom:auto!important}'+      'body #rtSkills .rtSkill[data-slot="Q"]{left:calc(var(--hudU)*1.18)!important;top:calc(var(--hudU)*0)!important;bottom:auto!important}'+      'body #rtSkills .rtSkill[data-slot="W"]{left:calc(var(--hudU)*2.36)!important;top:calc(var(--hudU)*0)!important;bottom:auto!important}'+      'body #rtSkills .rtSkill[data-slot="food"]{left:calc(var(--hudU)*0)!important;top:calc(var(--hudU)*1.18)!important;bottom:auto!important}'+      'body #rtSkills .rtSkill[data-slot="E"]{left:calc(var(--hudU)*1.18)!important;top:calc(var(--hudU)*1.18)!important;bottom:auto!important}'+      'body #rtSkills .rtSkill[data-slot="R"]{left:calc(var(--hudU)*2.36)!important;top:calc(var(--hudU)*1.18)!important;bottom:auto!important}'+      'body #rtSkills .rtSkill[data-slot="roll"]{left:calc(var(--hudU)*0)!important;top:calc(var(--hudU)*2.36)!important;bottom:auto!important}'+      'body #rtSkills .rtSkill[data-slot="auto"]{left:calc(var(--hudU)*1.05)!important;top:calc(var(--hudU)*2.36)!important;bottom:auto!important}'+      'body #rtSkills .rtSkill[data-slot="manual"]{left:calc(var(--hudU)*2.2)!important;top:calc(var(--hudU)*2.2)!important;bottom:auto!important;width:calc(var(--hudU)*1.35)!important;height:calc(var(--hudU)*1.35)!important}'+      'body #rtSkills .rtSkill[data-slot="mount"]{left:calc(var(--hudU)*-1.2)!important;top:calc(var(--hudU)*2.36)!important;bottom:auto!important}'+      'body #pot{display:none!important}'+ /* v1479 potion lives in skill grid; duplicate pot button removed from layout */
      'body #toast{position:fixed!important;top:calc(14px + var(--hudU)*.92 + env(safe-area-inset-top,0px))!important;bottom:auto!important;left:50%!important;right:auto!important;transform:translateX(-50%)!important;width:max-content!important;max-width:min(520px,60vw)!important;max-height:46px!important;overflow:hidden!important;font-size:12px!important;line-height:1.35!important;padding:5px 14px!important;border-radius:999px!important;box-sizing:border-box!important;pointer-events:none!important;z-index:130!important}'+ /* v1480 cloud/online/save toast compact pill below orbs, auto-dismiss in toast(), never tall centre panel covering hero */
      '@media(orientation:portrait){:root{--hudMini:min(68px,calc(var(--hudU)*2.3))}'+
      'body #fps{max-width:44vw!important;font-size:9.5px!important}'+
      'body #rtBottom{left:172px!important;transform:none!important}'+ /* v1479 portrait orbs clear of two-line badge */
      'body #placePill{top:calc(84px + env(safe-area-inset-top,0px))!important}body #onlineBadge{top:calc(108px + env(safe-area-inset-top,0px))!important}body #skyPill1434{top:calc(168px + env(safe-area-inset-top,0px))!important}body #placePill,body #onlineBadge,body #skyPill1434{left:141px!important;transform:none!important;width:130px!important;max-width:130px!important}body #toast{top:calc(196px + env(safe-area-inset-top,0px))!important;max-width:88vw!important}'+
      'body #rtTarget{top:calc(132px + env(safe-area-inset-top,0px))!important;left:136px!important;transform:none!important;width:140px!important;max-width:140px!important}'+
      'body #quick{top:calc(14px + var(--hudMini) + env(safe-area-inset-top,0px))!important;right:calc(6px + env(safe-area-inset-right,0px))!important}'+
      'body #questTrack{top:calc(232px + env(safe-area-inset-top,0px))!important;left:auto!important;right:calc(6px + env(safe-area-inset-right,0px))!important;width:120px!important;max-width:120px!important}'+
      'body #rtParty{top:calc(44px + env(safe-area-inset-top,0px))!important}'+
      'body #rtFeed{top:calc(94px + env(safe-area-inset-top,0px))!important;width:130px!important;max-width:130px!important}}'+
      '#rtSkills .rtManual1268{outline:2px solid #ffd75e;outline-offset:1px}';
    document.head.appendChild(st);
  }catch(_){}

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

  function hudModel(w,h){
    w=w||412;h=h||915;
    const u=Math.max(23,Math.min(54,h*.074,w*.085)),g=Math.max(3,Math.min(6,h*.01));
    const mini=h>w?Math.min(68,u*2.3):Math.min(124,u*2.3),qb=u*.92,quickW=qb*2+g,skill=u*3.62;
    const rects={
      fps:{x:6,y:6,w:Math.min(230,140+u*1.6),h:u>40?54:36},
      orbs:{x:w/2-(qb*3+g*2)/2,y:6,w:qb*3+g*2,h:qb},
      placePill:{x:w/2-Math.min(150,w*.42)/2,y:48+u,w:Math.min(150,w*.42),h:20},
      onlineBadge:{x:w/2-Math.min(150,w*.42)/2,y:68+u,w:Math.min(150,w*.42),h:20},
      rtTarget:{x:w/2-Math.min(176,w*.42)/2,y:88+u,w:Math.min(176,w*.42),h:28},
      skyPill:{x:w/2-Math.min(150,w*.42)/2,y:120+u,w:Math.min(150,w*.42),h:20},
      mini:{x:w-6-mini,y:6,w:mini,h:mini},
      quick:{x:w-18-mini-quickW,y:6,w:quickW,h:quickW},
      quest:{x:6,y:66,w:Math.min(140,w*.34),h:40},
      party:{x:6,y:112,w:Math.min(118,w*.34),h:36},
      feed:{x:6,y:154,w:Math.min(140,w*.34),h:24},
      joy:{x:8,y:h-8-u*2.2,w:u*2.2,h:u*2.2},
      act:{x:8,y:h-16-u*2.2-24,w:Math.min(170,w*.36),h:24},
      skills:{x:w-14-skill,y:h-14-skill,w:skill,h:skill},
      mount:{x:w-14-skill-u*1.2,y:h-14-skill+u*2.36,w:u*1.02,h:u*1.02},
      toast:{x:w/2-Math.min(240,w*.6)/2,y:14+u*.92,w:Math.min(240,w*.6),h:30}};
    if(h>w){Object.assign(rects,{
      fps:{x:6,y:6,w:152,h:36},orbs:{x:172,y:6,w:qb*3+g*2,h:qb},
      placePill:{x:141,y:84,w:118,h:20},onlineBadge:{x:141,y:108,w:118,h:20},
      rtTarget:{x:136,y:132,w:124,h:32},skyPill:{x:141,y:168,w:118,h:20},toast:{x:w/2-Math.min(320,w*.88)/2,y:196,w:Math.min(320,w*.88),h:30},
      quick:{x:w-6-quickW,y:14+mini,w:quickW,h:quickW},
      quest:{x:w-6-120,y:232,w:120,h:36},party:{x:6,y:44,w:118,h:36},
      feed:{x:6,y:94,w:118,h:24}})}
    const keys=Object.keys(rects),ov=[];
    for(let i=0;i<keys.length;i++)for(let j=i+1;j<keys.length;j++)
      if(overlaps(rects[keys[i]],rects[keys[j]]))ov.push(keys[i]+'/'+keys[j]);
    const area=Object.entries(rects).filter(([k])=>k!=='toast').reduce((s,[,r])=>s+r.w*r.h,0); /* v1480 permanent HUD footprint; toast is transient pill */
    const centreFree=!keys.some(k=>{const r=rects[k];
      return w/2>=r.x&&w/2<r.x+r.w&&h/2>=r.y&&h/2<r.y+r.h});
    const slots={potion:[0,0,1.02],Q:[1.18,0,1.02],W:[2.36,0,1.02],food:[0,1.18,1.02],E:[1.18,1.18,1.02],R:[2.36,1.18,1.02],roll:[0,2.36,1.02],auto:[1.05,2.36,1.02],manual:[2.2,2.2,1.35],mount:[-1.2,2.36,1.02]};
    const slotRects={};for(const k in slots){const a=slots[k];slotRects[k]={x:rects.skills.x+a[0]*u,y:rects.skills.y+a[1]*u,w:a[2]*u,h:a[2]*u}}
    return{rects,slots:slotRects,overlaps:ov,hudPct:Math.round(area/(w*h)*1000)/10,
      unit:Math.round(u*10)/10,mini:Math.round(mini),skill:Math.round(skill),
      heroPx:91.8,npcPx:81.6,interiorHeroPx:98.6,cameraZ:.85,
      interiorCameraZ:.88,centreFree,ringAtFeet:true,manualAttack:true,
      fullscreenOnFirstInteraction:true};
  }
  function portraitModel(w,h){return hudModel(w||412,h||915)}
  window.__portraitBodyHud1440={portraitModel,hudModel,ensureManual,tryFullscreen,
    raceIdentity:window.__raceIdentity1440,labelNonOverlap:true,
    interiorCollision:'counter-ellipse+body34',fpsWork:false,
    liveProven:false,newSql:false};
})();
