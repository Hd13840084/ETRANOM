/* v1779 ground loot drops (items/materials/drops stage).
   Root before: rollLoot granted every drop straight into S.loot /
   S.pot / source-pack mats and returned only text lines for the
   feed. Nothing ever appeared on the ground where the monster
   died, so in live in-map combat the player saw no drop at all --
   no orb, no sparkle, no label, nothing flying to the hero; the
   loot was invisible unless the feed line was caught or the bag
   opened later. There was no ground-drop entity or pickup code
   anywhere in the game.
   This final module wraps existing functions only:
   - rollLoot: snapshot bag counts before, call the original
     exactly once (grant, caps, mission events all unchanged),
     diff after, and spawn one visible ground drop per gained
     kind at the dead foe's last drawn position. The grant itself
     is NOT deferred and NOT duplicated: the ground drop is the
     visible body of loot already safely in the bag, so leaving,
     dying or closing the game can never lose it.
   - drawMonsterFull: remembers the last combat-state foe position
     (attack/hurt/dead/chase) so drops burst from the corpse,
     never from the companion (idle/roam is ignored).
   - drawHero: draws drops under the hero each frame -- burst out
     of the corpse with a bounce, rest on the ground sparkling
     with its real name and quantity, then magnet-fly to the hero
     and pop. Scene change clears leftovers; cap 24 drops.
   No new loop, no button, no SQL, no gradients or blur (FPS).
   Any fault falls back to the previous behaviour untouched. */
(function(){
'use strict';
const BURST_MS=450,REST_END=1400,MAGNET_END=1950,CAP=24;
const COLORS={material:'#ffb347',named:'#ff7ad9',shard:'#7ce7ff',
 potion:'#6affc9',source:'#e8c87a'};
const drops=[];
let lastFoe=null,seq=0;
function nowMs(){try{return performance.now()}catch(e){return Date.now()}}
function heroPos(){
 try{if(typeof hero!=='undefined'&&hero&&isFinite(hero.x))
  return{x:hero.x,y:hero.y}}catch(e){}
 return null;
}
function sceneKey(){
 try{return typeof scene!=='undefined'?String(scene):''}catch(e){return ''}
}
/* ---- pure pose (also the proof-render source) ---- */
function dropPose(ms){ /* burst -> rest sparkle -> magnet -> pop */
 const t=Math.max(0,ms||0);
 if(t<BURST_MS){const k=t/BURST_MS,e=1-Math.pow(1-k,3);
  return{phase:'burst',spread:e,hop:Math.sin(k*Math.PI)*34,
   magnet:0,sparkle:k,scale:.6+.4*e};}
 if(t<REST_END){const k=(t-BURST_MS)/(REST_END-BURST_MS);
  return{phase:'rest',spread:1,hop:Math.sin(k*Math.PI*4)*2.5,
   magnet:0,sparkle:.55+.45*Math.sin(t/130),scale:1};}
 if(t<MAGNET_END){const k=(t-REST_END)/(MAGNET_END-REST_END);
  return{phase:'magnet',spread:1,hop:0,magnet:k*k,
   sparkle:1-k*.5,scale:1-k*.45};}
 return{phase:'done',spread:1,hop:0,magnet:1,sparkle:0,scale:0};
}
/* ---- bag snapshot / diff: exactly what the original granted ---- */
function snapshot(){
 const s={r:[],named:{},shard:0,pot:0,src:{}};
 try{
  const loot=(typeof S!=='undefined'&&S&&S.loot)||{};
  for(let i=1;i<=10;i++)s.r[i]=+loot['r'+i]||0;
  if(loot.named&&typeof loot.named==='object')
   for(const k of Object.keys(loot.named))s.named[k]=+loot.named[k]||0;
  s.shard=+loot.shard||0;
  s.pot=(typeof S!=='undefined'&&S)?+S.pot||0:0;
  const mats=(typeof S!=='undefined'&&S&&S.sourcePack&&
   S.sourcePack.mats)||{};
  for(const k of Object.keys(mats))s.src[k]=+mats[k]||0;
 }catch(e){}
 return s;
}
function diffItems(a,b){
 const out=[];
 try{
  for(let i=1;i<=10;i++){const q=(b.r[i]||0)-(a.r[i]||0);
   if(q>0){let name='ماده منطقه '+i;
    try{if(typeof REGION_LOOT!=='undefined'&&REGION_LOOT[i-1])
     name=REGION_LOOT[i-1][0]}catch(e){}
    out.push({kind:'material',label:name,qty:q});}}
  for(const k of Object.keys(b.named)){
   const q=(b.named[k]||0)-(a.named[k]||0);
   if(q>0)out.push({kind:'named',label:k,qty:q});}
  if(b.shard>a.shard)out.push({kind:'shard',label:'تکه روح',
   qty:b.shard-a.shard});
  if(b.pot>a.pot)out.push({kind:'potion',label:'غبار‌ملکه',
   qty:b.pot-a.pot});
  for(const k of Object.keys(b.src)){
   const q=(b.src[k]||0)-(a.src[k]||0);
   if(q>0){let name=k;
    try{if(typeof SOURCE_MAT_NAMES828!=='undefined'&&
     SOURCE_MAT_NAMES828[k])name=SOURCE_MAT_NAMES828[k]}catch(e){}
    out.push({kind:'source',label:name,qty:q});}}
 }catch(e){}
 return out;
}
function spawn(items,origin){
 if(!items||!items.length)return 0;
 const o=origin&&isFinite(origin.x)?origin:heroPos();
 if(!o)return 0;
 const now=nowMs(),sc=sceneKey();let made=0;
 for(const it of items){
  const ang=(seq*2.39996)%(Math.PI*2);seq++;
  const dist=48+((seq*37)%52);
  drops.push({kind:it.kind,label:String(it.label||''),
   qty:it.qty||1,x:o.x,y:o.y,
   rx:o.x+Math.cos(ang)*dist,ry:o.y+Math.sin(ang)*dist*.55+10,
   start:now+made*90,scene:sc,seed:seq});
  made++;
  while(drops.length>CAP)drops.shift();
 }
 return made;
}
function foePos(mob){
 try{if(mob&&isFinite(mob.x)&&isFinite(mob.y))
  return{x:mob.x,y:mob.y}}catch(e){}
 if(lastFoe&&nowMs()-lastFoe.at<6000)
  return{x:lastFoe.x,y:lastFoe.y};
 const h=heroPos();
 return h?{x:h.x+56,y:h.y-8}:null;
}
/* ---- draw: ground shadow, orb body, sparkle, real name+qty ---- */
function drawOne(d,now){
 const p=dropPose(now-d.start);
 if(p.phase==='done'||now<d.start)return p.phase!=='done';
 const h=heroPos();
 let gx=d.x+(d.rx-d.x)*p.spread,gy=d.y+(d.ry-d.y)*p.spread;
 if(p.magnet>0&&h){
  gx+=(h.x-gx)*p.magnet;gy+=((h.y-52)-gy)*p.magnet;
 }
 const bobY=gy-p.hop,r=11*p.scale;
 x.save();
 x.globalAlpha=.38*(1-p.magnet*.6);x.fillStyle='#000';
 x.beginPath();x.ellipse(gx,gy+4,r*.95,r*.30,0,0,7);x.fill();
 x.globalAlpha=1;
 x.fillStyle=COLORS[d.kind]||'#ffd75e';
 x.beginPath();x.arc(gx,bobY,r,0,7);x.fill();
 x.fillStyle='rgba(255,255,255,.85)';
 x.beginPath();x.arc(gx-r*.34,bobY-r*.38,r*.30,0,7);x.fill();
 x.strokeStyle='rgba(20,12,4,.55)';x.lineWidth=1.6;
 x.beginPath();x.arc(gx,bobY,r,0,7);x.stroke();
 if(p.sparkle>0){ /* four-point sparkle */
  const s=(7+6*p.sparkle)*p.scale;
  x.globalAlpha=.85*p.sparkle;x.strokeStyle='#fff3c4';
  x.lineWidth=2;x.lineCap='round';
  x.beginPath();
  x.moveTo(gx,bobY-r-s);x.lineTo(gx,bobY-r-2);
  x.moveTo(gx-r-s,bobY);x.lineTo(gx-r-2,bobY);
  x.moveTo(gx+r+2,bobY);x.lineTo(gx+r+s,bobY);
  x.stroke();x.globalAlpha=1;
 }
 if(p.phase!=='magnet'&&d.label){
  let q=d.qty;try{if(typeof fa==='function')q=fa(d.qty)}catch(e){}
  x.font='bold 15px system-ui,sans-serif';
  x.textAlign='center';
  x.fillStyle='rgba(10,6,2,.72)';
  const txt=d.label+' ×'+q,w=x.measureText?
   x.measureText(txt).width:txt.length*8;
  const ly=bobY-r-30-((d.seed||0)%3)*22; /* stagger labels */
  x.fillRect(gx-w/2-7,ly,w+14,20);
  x.fillStyle='#ffe9b0';x.fillText(txt,gx,ly+15);
 }
 x.restore();
 return true;
}
function drawDrops(){
 if(!drops.length)return 0;
 const now=nowMs(),sc=sceneKey();let drawn=0;
 for(let i=drops.length-1;i>=0;i--){
  const d=drops[i];
  if(d.scene!==sc){drops.splice(i,1);continue;}
  let alive=true;
  try{alive=drawOne(d,now)}catch(e){alive=false;}
  if(!alive)drops.splice(i,1);else drawn++;
 }
 return drawn;
}
/* ---- wraps ---- */
if(typeof drawMonsterFull==='function'){
 const prevMon=drawMonsterFull;
 drawMonsterFull=function(def,px,py,size,dir,phase,state,alert){
  try{
   if((state==='attack'||state==='hurt'||state==='dead'||
    state==='chase')&&isFinite(px)&&isFinite(py))
    lastFoe={x:px,y:py,at:nowMs()};
  }catch(e){}
  return prevMon.apply(this,arguments);
 };
}
if(typeof rollLoot==='function'){
 const prevLoot=rollLoot;
 rollLoot=function(mob,ee,he){
  const before=snapshot();
  const out=prevLoot.apply(this,arguments); /* grant exactly once */
  try{spawn(diffItems(before,snapshot()),foePos(mob))}catch(e){}
  return out;
 };
}
if(typeof drawHero==='function'){
 const prevHero=drawHero;
 drawHero=function(){
  try{drawDrops()}catch(e){}
  return prevHero.apply(this,arguments);
 };
}
window.__groundLoot1779={version:'v1779',dropPose,snapshot,
 diffItems,spawn,drawDrops,foePos,
 drops(){return drops.length},
 list(){return drops.map(d=>({kind:d.kind,label:d.label,
  qty:d.qty,x:d.x,y:d.y,rx:d.rx,ry:d.ry}))},
 clear(){drops.length=0},
 burstMs:BURST_MS,restEnd:REST_END,magnetEnd:MAGNET_END,cap:CAP,
 groundDropsVisible:true,grantUnchangedNoDuplicate:true,
 noLossOnLeave:true,extraButton:false,newSql:false};
})();
