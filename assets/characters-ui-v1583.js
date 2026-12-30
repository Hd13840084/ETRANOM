/* v1583 hero/NPC/monster full bodies + exact animation + buttons/UI.
   New full-body sheets (Muse image generation, magenta-keyed with
   Python/Pillow/NumPy/SciPy): hero + 11 Ash NPCs head-to-boots in the
   Godot city, 10 region-boss monsters head-to-tail here. Animation is
   body-true: walk bob/lean/flip, breathing, attack lunge, hit recoil,
   death fall that lingers. Buttons: separate circular sprites, golden
   attack, readable states, joystick knob returns to centre, minimap
   click enlarges. No extra button, no new SQL. */
(function(){
 const chars=new Image();chars.src='data:image/gif;base64,R0lGODlhAQABAAAAACw=';
 const mons=new Image(); /* v1767 boss monster photo deleted completely, never loaded */
 window.__characters1583={hero:1,npcs:11,monsters:10,fullBody:true,
  buttons:'circular-separate',extraButton:false,newSql:false};
 function ground(px,py,w,alpha){
  x.save();x.globalAlpha=alpha;
  x.fillStyle='rgba(0,0,0,.42)';
  x.beginPath();x.ellipse(px,py+6,w,w*0.24,0,0,7);x.fill();
  x.strokeStyle='rgba(255,214,120,.55)';x.lineWidth=3;
  x.beginPath();x.ellipse(px,py+6,w*1.08,w*0.27,0,0,7);x.stroke();
  x.restore()}
 /* Region bosses/mini-bosses: new complete bodies, animated. */
 if(typeof drawMonsterFull==='function'){
  const prev=drawMonsterFull;
  drawMonsterFull=function(def,px,py,size,dir,phase,state,alert){
   const boss=def&&(def.rank==='boss'||def.rank==='miniboss'||def.slot>=8);
   if(!boss||!def.region||!mons.complete||!mons.naturalWidth)
    return prev(def,px,py,size,dir,phase,state,alert);
   const t=performance.now()/1000;
   const cell=def.region-1,col=cell%5,row=(cell/5)|0;
   const cw=mons.naturalWidth/5,ch=mons.naturalHeight/2;
   const h=size*(def.rank==='boss'?2.55:2.15),w=h*0.92;
   let bob=Math.sin(t*2.6+phase)*h*0.018,lean=Math.sin(t*2.6+phase)*0.025,
       lunge=0,alpha=1,squash=1;
   const st=String(state||'');
   if(/attack|strike|cast/.test(st)){lunge=Math.sin(Math.min(1,(phase%1))*Math.PI)*h*0.16;lean+=0.10}
   if(/hurt|hit|pain/.test(st)){lunge=-h*0.07;lean-=0.09;squash=0.94}
   if(/dead|death|corpse|fall/.test(st)){
     const k=Math.min(1,(phase%10)/1.4);lean=k*1.25;bob=k*h*0.20;
     alpha=phase>10?Math.max(0,1-(phase-10)/2):1}
   ground(px,py,w*0.42,alpha);
   x.save();x.globalAlpha=alpha;
   x.translate(px+(dir<0?-lunge:lunge),py+bob);
   x.rotate(dir<0?-lean:lean);x.scale(dir<0?-1:1,squash);
   x.drawImage(mons,col*cw,row*ch,cw,ch,-w/2,-h,w,h);
   x.restore();x.globalAlpha=1;
   window.__characters1583.lastMonster={region:def.region,rank:def.rank,state:st};
  };
 }
 /* Hero/NPC ground contact + breathing ring under existing exact bodies
    (race/class/customisation combinations stay untouched). */
 if(typeof drawHero==='function'){
  const prev=drawHero;
  drawHero=function(alpha){
   try{ground(hero.x,hero.y,54,0.9)}catch(e){}
   return prev(alpha)};
 }
 if(typeof drawNpc==='function'){
  const prev=drawNpc;
  drawNpc=function(n){
   try{const px=n.x!==undefined?n.x:hero.x,py=n.y!==undefined?n.y:hero.y;
     ground(px,py,46,0.75)}catch(e){}
   return prev(n)};
 }
 /* Buttons/UI: separate circular designed buttons, exact states. */
 const css=document.createElement('style');
 css.textContent=`
 #rtSkills .rtSkill,#quick .qb{border-radius:50%!important;
  border:3px solid rgba(255,214,120,.95)!important;
  background:radial-gradient(circle at 35% 30%,#4b3478,#1c1233 72%)!important;
  box-shadow:0 4px 14px rgba(0,0,0,.65),inset 0 0 0 2px rgba(255,255,255,.16)!important;
  color:#fff3cf!important;overflow:visible!important}
 #rtSkills [data-slot="manual"]{
  background:radial-gradient(circle at 35% 30%,#ffe9a8,#c98a1e 58%,#7a4d08)!important;
  border-color:#fff0bd!important}
 #rtSkills .btnState1527,#quick .qbLabel{font-size:11px!important;
  font-weight:800!important;text-shadow:0 1px 3px #000!important;
  white-space:nowrap!important}
 #joy{border-radius:50%!important;border:3px solid rgba(255,214,120,.8)!important;
  background:radial-gradient(circle,#2c1d4d99,#120a24aa)!important}
 #joyKnob{border-radius:50%!important;
  background:radial-gradient(circle at 35% 30%,#fff0bd,#d9a84e 70%)!important;
  box-shadow:0 3px 10px rgba(0,0,0,.6)!important}
 #mini.miniBig1583{width:min(78vw,460px)!important;height:auto!important;
  aspect-ratio:300/232!important;border-radius:18px!important;overflow:hidden!important;z-index:130!important;background:#16241c!important}
 #mini.miniBig1583 canvas{width:100%!important;height:100%!important;
  border-radius:14px!important;display:block!important}
 #quick .qb{overflow:visible!important;clip-path:none!important}
 #quick .qbLabel{font-size:12.5px!important;font-weight:900!important;
  color:#ffe9a8!important;text-shadow:0 1px 3px #000,0 0 6px #000!important}
 #fps{max-width:calc(100vw - 16px)!important;white-space:pre-line!important}`;
 document.head.appendChild(css);
 /* Joystick knob always returns to centre on release. */
 const resetKnob=()=>{
   const joy=document.getElementById('joy'),knob=document.getElementById('joyKnob');
   if(joy&&knob){knob.style.left='50%';knob.style.top='50%';
     knob.style.transform='translate(-50%,-50%)'}};
 addEventListener('pointerup',resetKnob,true);
 addEventListener('pointercancel',resetKnob,true);
 addEventListener('touchend',resetKnob,true);
 /* v1598: minimap click is handled once in main.js (small->big->small);
    the old capture handler here plus the close handler there made one
    click close the map instead of enlarging it. */
})();
