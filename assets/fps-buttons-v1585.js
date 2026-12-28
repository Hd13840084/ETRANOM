/* v1585 item 2: FPS + exact three phone modes.
   Portrait, landscape with browser bars, landscape fullscreen each keep
   separate circular buttons in their own place, safe-area aware, centre
   free. HUD clusters are paint-contained so button/FPS updates never
   repaint the whole page; no detail is removed and no extra button. */
(function(){
 const css=document.createElement('style');
 css.textContent=`
 #fps,#quick,#joy,#rtBottom{contain:layout paint style} /* v1601 paint containment clipped big minimap/buttons */
 #rtSkills .rtSkill,#quick .qb,#joy{touch-action:none;-webkit-tap-highlight-color:transparent}
 #joyKnob{will-change:transform}
 body[data-hudmode="portrait"]{--hudU:clamp(40px,11.2svw,48px);--hudMini:clamp(80px,22svw,92px);--qb:clamp(38px,10.5svw,44px);--joyS:clamp(88px,25svw,104px)}
 body[data-hudmode="landbar"]{--hudU:clamp(40px,12.5svh,48px);--hudMini:clamp(74px,22svh,88px);--qb:clamp(36px,11svh,44px);--joyS:clamp(84px,26svh,100px)}
 body[data-hudmode="landfull"]{--hudU:clamp(44px,min(13.5svh,7.2svw),54px);--hudMini:clamp(84px,23svh,120px);--qb:clamp(38px,11svh,48px);--joyS:clamp(88px,26svh,114px)}
 body #rtSkills .rtSkill,body #quick .qb{border-radius:50%!important;clip-path:circle(50%)}
 body #fps{max-width:min(254px,calc(100svw - 16px))!important;overflow:hidden!important}
 @media (max-width:380px){body[data-hudmode="portrait"]{--hudU:40px;--hudMini:80px;--qb:38px;--joyS:88px}}`;
 document.head.appendChild(css);
 function visible(el){
  if(!el)return false;
  const r=el.getBoundingClientRect(),s=getComputedStyle(el);
  return r.width>0&&r.height>0&&s.display!=='none'&&s.visibility!=='hidden';
 }
 function audit(){
  const els=[...document.querySelectorAll('#rtSkills .rtSkill,#quick .qb,#joy,#mini,#fps')]
   .filter(visible).map(el=>({id:el.id||el.dataset.slot||el.dataset.p||el.className,
     r:el.getBoundingClientRect()}));
  const overlaps=[];
  for(let i=0;i<els.length;i++)for(let j=i+1;j<els.length;j++){
   const a=els[i].r,b=els[j].r;
   const ox=Math.min(a.right,b.right)-Math.max(a.left,b.left);
   const oy=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);
   if(ox>2&&oy>2)overlaps.push([els[i].id,els[j].id,Math.round(ox),Math.round(oy)]);
  }
  const clipped=els.filter(({r})=>r.left<-1||r.top<-1||
   r.right>innerWidth+1||r.bottom>innerHeight+1).map(({id})=>id);
  return {mode:document.body.dataset.hudmode||'',width:innerWidth,
   height:innerHeight,buttons:els.length,overlaps,clipped,
   centreFree:!els.some(({r})=>r.left<innerWidth*.42&&r.right>innerWidth*.58&&
     r.top<innerHeight*.42&&r.bottom>innerHeight*.58)};
 }
 window.__fpsButtons1585={modes:['portrait','landbar','landfull'],
  separateCircular:true,extraButton:false,visibleButtons:8,audit};
 /* v1601 exactly 8 visible: long-press food=potion, manual=auto toggle */
 let lpTimer=0,lpFired=false;
 document.addEventListener('pointerdown',e=>{
  const b=e.target.closest&&e.target.closest('#rtSkills [data-slot="food"],#rtSkills [data-slot="manual"]');
  if(!b)return;lpFired=false;clearTimeout(lpTimer);
  lpTimer=setTimeout(()=>{lpFired=true;
   if(b.dataset.slot==='food'&&window.rtPotion1255)rtPotion1255();
   if(b.dataset.slot==='manual'&&window.rtAuto1255)rtAuto1255();},520);
 },true);
 const lpCancel=()=>clearTimeout(lpTimer);
 document.addEventListener('pointerup',lpCancel,true);
 document.addEventListener('pointercancel',lpCancel,true);
 document.addEventListener('click',e=>{
  if(lpFired&&e.target.closest&&e.target.closest('#rtSkills [data-slot="food"],#rtSkills [data-slot="manual"]')){
   e.preventDefault();e.stopPropagation();lpFired=false;}
 },true);
 addEventListener('resize',()=>{window.__fpsButtons1585.last=audit()},{passive:true});
 addEventListener('orientationchange',()=>{window.__fpsButtons1585.last=audit()},{passive:true});
 document.addEventListener('fullscreenchange',()=>{window.__fpsButtons1585.last=audit()});
})();
