/* v1585 item 2: FPS + exact three phone modes.
   Portrait, landscape with browser bars, landscape fullscreen each keep
   separate circular buttons in their own place, safe-area aware, centre
   free. HUD clusters are paint-contained so button/FPS updates never
   repaint the whole page; no detail is removed and no extra button. */
(function(){
 const css=document.createElement('style');
 css.textContent=`
 #fps,#quick,#joy,#rtBottom{contain:layout paint style}
 #rtSkills .rtSkill,#rtSkills .rtLabel1603,#rtSkills .btnState1527,#quick .qb,#quick .qbLabel,body #act{font-family:Vazirmatn,'Noto Sans Arabic',Tahoma,sans-serif!important} /* v1703 label tofu root: <button> does not inherit body font-family; cloud browser without Persian system font showed squares while canvas/div labels (Vazirmatn) were readable */ /* v1601 paint containment clipped big minimap/buttons */
 #rtSkills .rtSkill,#quick .qb,#joy{touch-action:none;-webkit-tap-highlight-color:transparent} body.godotCity1569 #rtSkills .atlasIcon,body.godotCity1569 #rtSkills .skillPaint,body.godotCity1569 #quick .atlasIcon{filter:none!important} body.godotCity1569 #fps{box-shadow:none!important;text-shadow:none!important} body.godotCity1569 #rtSkills *,body.godotCity1569 #quick *,body.godotCity1569 #status *,body.godotCity1569 #mini *,body.godotCity1569 #joy *{filter:none!important;animation:none!important;transition:none!important;backdrop-filter:none!important} body.godotCity1569 .rtSkill,body.godotCity1569 .qb{box-shadow:none!important} #rtSkills .rtLabel1603{position:absolute;left:50%;bottom:15%;transform:translateX(-50%);z-index:7;background:rgba(13,10,6,.92);border:1px solid #c9a86a;border-radius:99px;color:#ffe9c4;font-size:12px;font-weight:900;line-height:16px;padding:1px 7px /* v1695 tiny button text root: 9px labels unreadable live */;white-space:nowrap;pointer-events:none;max-width:none;width:max-content /* v1694 full label readable, chip extends past circle */} #rtSkills .rtSkill[data-slot=manual] .rtLabel1603{bottom:3px;font-size:13px} body #act{font-size:13px!important;line-height:18px!important;padding:6px 12px!important} /* v1695 interact text readable, same place */
 #joyKnob{will-change:transform}
 body[data-hudmode="portrait"]{--hudU:clamp(40px,11.2svw,48px);--hudMini:clamp(80px,22svw,92px);--qb:clamp(38px,10.5svw,44px);--joyS:clamp(88px,25svw,104px)}
 body[data-hudmode="landbar"]{--hudU:clamp(40px,12.5svh,48px);--hudMini:clamp(74px,22svh,88px);--qb:clamp(36px,11svh,44px);--joyS:clamp(84px,26svh,100px)}
 body[data-hudmode="landfull"]{--hudU:clamp(44px,min(13.5svh,7.2svw),54px);--hudMini:clamp(84px,23svh,120px);--qb:clamp(38px,11svh,48px);--joyS:clamp(88px,26svh,114px)}
 body #rtSkills .rtSkill,body #quick .qb{border-radius:50%!important;clip-path:none!important;overflow:visible!important} /* v1694 clip-path cut button labels */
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
  separateCircular:true,extraButton:false,visibleButtons:8,audit,place:place1602};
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
 /* v1602 live v1601: 8 buttons almost wholly off right/bottom edge.
    CSS layers disagreed on container size/transform, so placement is
    now computed from the real visual viewport and self-heals: exactly
    8 separate circles, wholly inside, in portrait/landbar/landfull. */
 const SLOTS1602={Q:[.95,3.62,.98],W:[1.55,2.55,.98],food:[1.95,.15,.88],E:[2.55,1.55,.98],R:[3.62,.95,.98],roll:[.15,2.55,.88],manual:[3.25,3.25,1.34],mount:[.65,.65,.88]};
 function place1602(){
  const sk=document.getElementById('rtSkills');if(!sk)return false;
  const vv=window.visualViewport,vw=Math.round(vv?vv.width:innerWidth),vh=Math.round(vv?vv.height:innerHeight);
  const mode=document.body.dataset.hudmode||(vh>=vw?'portrait':'landfull');
  let u=mode==='portrait'?Math.min(48,Math.max(40,vw*.112)):mode==='landbar'?Math.min(48,Math.max(40,vh*.125)):Math.min(54,Math.max(44,Math.min(vh*.135,vw*.072)));
  u=Math.min(u,(vw-24)/4.7,(vh-24)/4.7);
  const W=Math.round(4.7*u),imp=(el,k,v)=>el.style.setProperty(k,v,'important');
  imp(sk,'position','fixed');imp(sk,'right','12px');imp(sk,'bottom','12px');
  imp(sk,'left','auto');imp(sk,'top','auto');imp(sk,'width',W+'px');imp(sk,'height',W+'px');
  imp(sk,'transform','none');imp(sk,'margin','0');imp(sk,'contain','none');imp(sk,'z-index','96');
  let n=0;
  for(const b of sk.querySelectorAll('.rtSkill')){
   const slot=b.dataset.slot;
   if(slot==='potion'||slot==='auto'){imp(b,'display','none');continue}
   const g=SLOTS1602[slot];if(!g)continue;n++;
   imp(b,'display','block');imp(b,'position','absolute');
   imp(b,'left',Math.round(g[0]*u)+'px');imp(b,'top',Math.round(g[1]*u)+'px');
   imp(b,'right','auto');imp(b,'bottom','auto');
   imp(b,'width',Math.round(g[2]*u)+'px');imp(b,'height',Math.round(g[2]*u)+'px');
   imp(b,'min-width','0');imp(b,'min-height','0');imp(b,'transform','none');
   imp(b,'filter','none');imp(b,'box-shadow','none');imp(b,'overflow','visible');
   /* v1603 live: 6 of 8 labels unreadable - skills carried title only,
      .rtLabel1266 display:none since v1381. Visible chip from title. */
   let lab=b.querySelector('.rtLabel1603');
   if(!lab){lab=document.createElement('span');lab.className='rtLabel1603';b.appendChild(lab)}
   const nm=(b.title||slot).split('؛')[0].trim();if(lab.textContent!==nm)lab.textContent=nm;
  }
  window.__buttons1603={count:n,u:Math.round(u*10)/10,w:vw,h:vh,mode};
  return n===8;
 }
 window.__placeButtons1603=place1602;
 place1602();requestAnimationFrame(place1602);
 setInterval(()=>{const a=audit(); /* v1604 audit 0.5Hz: layout reads never fight city FPS */const labs=document.querySelectorAll('#rtSkills .rtLabel1603').length;if(a.clipped.length||window.__buttons1603?.count!==8||labs<8)place1602()},5000); /* v1605 audit layout reads 0.2Hz, resize still instant */
 addEventListener('resize',()=>{place1602();window.__fpsButtons1585.last=audit()},{passive:true});
 addEventListener('orientationchange',()=>{place1602();window.__fpsButtons1585.last=audit()},{passive:true});
 document.addEventListener('fullscreenchange',()=>{place1602();window.__fpsButtons1585.last=audit()});if(window.visualViewport)visualViewport.addEventListener('resize',place1602);
})();
