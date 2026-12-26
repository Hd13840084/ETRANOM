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
    st.textContent='@media(orientation:portrait) and (max-width:640px){'+ /* v1462 item2 portrait HUD compact nested, world/NPC visible, right column never covers bodies */
      'body.portrait1432 #status{width:116px!important;max-width:116px!important}'+
      'body.portrait1432 #mini{top:calc(8px + env(safe-area-inset-top,0px))!important;right:calc(8px + env(safe-area-inset-right,0px))!important}'+
      'body.portrait1432 #mini canvas{width:56px!important;height:56px!important}'+
      'body.portrait1432 #quick{top:calc(76px + env(safe-area-inset-top,0px))!important;right:calc(8px + env(safe-area-inset-right,0px))!important;gap:6px!important}'+
      'body.portrait1432 #quick .qb{width:32px!important;height:32px!important}'+
      'body.portrait1432 #questTrack{top:calc(238px + env(safe-area-inset-top,0px))!important;width:30vw!important;max-width:30vw!important;font-size:11px!important}'+
      'body.portrait1432 #joy{width:72px!important;height:72px!important}'+
      'body.portrait1432 #rtSkills{transform:scale(.60)!important;transform-origin:bottom right!important}'+
      'body.portrait1432 .rtBars{width:84px!important}'+
      'body.portrait1432 .rtBar{width:26px!important;height:26px!important;flex-basis:26px!important}'+
      'body.portrait1432 #pot{width:40px!important;height:40px!important}'+
      'body.portrait1432 #fps{top:calc(76px + env(safe-area-inset-top,0px))!important}}'+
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
    const viewW=Math.max(580,Math.min(920,w/.62)),z=w/viewW;
    const rects={
      status:{x:6,y:6,w:132,h:92},fps:{x:14,y:104,w:132,h:24},
      mini:{x:w-74-68,y:10,w:68,h:68},quick:{x:w-26-38,y:88,w:38,h:176},
      quest:{x:w-Math.round(w*.34)-8,y:308,w:Math.round(w*.34),h:110},
      joy:{x:14,y:h-14-80,w:80,h:80},
      skills:{x:w-26-Math.round(204*.68),y:h-14-Math.round(252*.68),
        w:Math.round(204*.68),h:Math.round(252*.68)}};
    const keys=Object.keys(rects),ov=[];
    for(let i=0;i<keys.length;i++)for(let j=i+1;j<keys.length;j++)
      if(overlaps(rects[keys[i]],rects[keys[j]]))ov.push(keys[i]+'/'+keys[j]);
    const area=Object.values(rects).reduce((s,r)=>s+r.w*r.h,0);
    return{rects,overlaps:ov,hudPct:Math.round(area/(w*h)*1000)/10,
      heroPx:Math.round(104*z*10)/10,npcPx:Math.round(104*z*10)/10,
      interiorHeroPx:Math.round(112*(w/Math.max(560,Math.min(860,w/.66)))*10)/10,
      ringAtFeet:true,manualAttack:true};
  }
  window.__portraitBodyHud1440={portraitModel,ensureManual,
    raceIdentity:window.__raceIdentity1440,labelNonOverlap:true,
    interiorCollision:'counter-ellipse+body34',fpsWork:false,
    liveProven:false,newSql:false};
})();
