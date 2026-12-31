/* v1775 gait footsteps: hero, NPCs and companion plant alternating
   left/right footprints synced to real ground distance travelled.
   Root before: hero had only 0.55s dust puffs, NPCs and the companion
   walked with whole-body bob and no ground contact at all, so walking
   read as sliding. Marks are drawn UNDER the body (before the previous
   draw runs), never cut the painted body, fade over 2.6s, cap per
   entity, and clear when the scene changes. No new loop, no button. */
(function(){
'use strict';
const marks=new Map(); /* key -> [{x,y,ang,side,born,run}] */
const last=new Map();  /* key -> {x,y,dist,side,scene} */
let curScene=null;
function sceneName(){try{return typeof scene!=='undefined'?String(scene):''}catch(e){return ''}}
function nowS(){try{return performance.now()/1000}catch(e){return 0}}
function track(key,px,py,run){
 const sc=sceneName();
 if(curScene===null)curScene=sc;
 if(sc!==curScene){marks.clear();last.clear();curScene=sc}
 let L=last.get(key);
 if(!L){L={x:px,y:py,dist:0,side:1};last.set(key,L);return 0}
 const dx=px-L.x,dy=py-L.y,d=Math.hypot(dx,dy);
 if(d>240){L.x=px;L.y=py;L.dist=0;return 0} /* teleport/door: no trail */
 if(d<0.01)return 0;
 L.dist+=d;
 const stride=run?74:58; /* half-cycle: one footfall per stride px */
 let planted=0;
 while(L.dist>=stride){
  L.dist-=stride;L.side=-L.side;planted++;
  const ang=Math.atan2(dy,dx);
  const pxn=-Math.sin(ang),pyn=Math.cos(ang)*0.55; /* ground squash */
  let arr=marks.get(key);if(!arr){arr=[];marks.set(key,arr)}
  arr.push({x:px+pxn*9*L.side,y:py+pyn*9*L.side,ang,side:L.side,
   born:nowS(),run:!!run});
  if(arr.length>14)arr.splice(0,arr.length-14);
 }
 L.x=px;L.y=py;
 return planted;
}
function drawMarks(key){
 const arr=marks.get(key);if(!arr||!arr.length)return 0;
 const t=nowS();let drawn=0;
 x.save();
 for(let i=arr.length-1;i>=0;i--){
  const m=arr[i],age=t-m.born;
  if(age>2.6){arr.splice(i,1);continue}
  const a=0.34*(1-age/2.6);
  x.save();x.translate(m.x,m.y);x.rotate(m.ang);
  x.fillStyle='rgba(24,16,10,'+a.toFixed(3)+')';
  x.beginPath();x.ellipse(2,0,m.run?8.5:7.5,3.1,0,0,7);x.fill(); /* sole */
  x.fillStyle='rgba(24,16,10,'+(a*0.85).toFixed(3)+')';
  x.beginPath();x.ellipse(-6.5,0,3.2,2.7,0,0,7);x.fill(); /* heel */
  x.restore();drawn++;
 }
 x.restore();
 return drawn;
}
function before(key,px,py,run){
 try{track(key,px,py,run);if(window.__ashShadowOff1873)return 0;return drawMarks(key)}catch(e){return 0} /* v1873 occluded: footprints under building, never detached */
}
if(typeof drawHero==='function'){
 const prev=drawHero;
 drawHero=function(alpha){
  try{if(typeof hero!=='undefined'&&hero)
   before('hero',hero.x,hero.y,!!(hero.moving&&hero.running))}catch(e){}
  return prev.apply(this,arguments);
 };
}
if(typeof drawNpc==='function'){
 const prev=drawNpc;
 drawNpc=function(n){
  /* n.x/n.y are set by npcState inside prev; use last frame position,
     one frame behind the body is exactly where the foot planted. */
  try{if(n&&isFinite(n.x)&&isFinite(n.y))
   before('npc:'+((n.b&&n.b.id)||n.x+','+n.y),n.x,n.y,false)}catch(e){}
  return prev.apply(this,arguments);
 };
}
if(typeof drawCompanion==='function'){
 const prev=drawCompanion;
 drawCompanion=function(){
  try{if(typeof compPos!=='undefined'&&compPos)
   before('companion',compPos.x,compPos.y,
    !!(compPos.moving&&typeof hero!=='undefined'&&hero&&hero.running))}catch(e){}
  return prev.apply(this,arguments);
 };
}
window.__gait1775={version:'v1775',track,drawMarks,before,
 markCount(key){const a=marks.get(key);return a?a.length:0},
 entities(){return marks.size},fadeSeconds:2.6,capPerEntity:14,
 underBody:true,bodyCut:false,extraButton:false,newSql:false};
})();
