'use strict';
/* v1429 anim1429 roots: balanced-race final draw was one static cell + rectangle gun and bypassed customization/equipped items; skill cast stored no identity so body animation was generic; NPC idle/work/talk bands disabled. This final module: 120-frame walk/run/attack/idle deformation of the exact approved balanced cell (legs halves, coat strip, torso counter-sway, head), customization scale/tint/aura, equipped pieces composed behind/front at exact anchors via the existing atlas piece path, gunner detailed precut rifle (never rectangle/shield/bow), and per-skill signature animation (id/shape/color/class/heal/aoe -> anticipation, weapon path, release, recovery) driven by hero.skillAnim1429 set at cast start. */
(function(){
const RACES=['human','highelf','darkelf','dwarf','orc','goblin','troll','vampire','dragonkin','archdemon','angel','fairy','dryad','naga','kitsune','oni','minotaur','lizard','eagle','cat','rabbit','bear','wolf','fox','deer','mushroom','ice','shadow','star','lava'];
const img=new Image();img.decoding='async';img.src='assets/races-balanced-v1412.webp?v=1412';
const cells=new Map();
function hash(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return (h>>>0)/4294967295}
function cell(idx){
 if(!img.complete||!img.naturalWidth)return null;
 if(cells.has(idx))return cells.get(idx);
 const cw=img.naturalWidth/6,ch=img.naturalHeight/5,col=idx%6,row=(idx/6)|0;
 const c=document.createElement('canvas');c.width=Math.ceil(cw);c.height=Math.ceil(ch);
 const g=c.getContext('2d');g.drawImage(img,col*cw,row*ch,cw,ch,0,0,c.width,c.height);
 let bb={x0:0,y0:0,x1:c.width,y1:c.height};
 try{const d=g.getImageData(0,0,c.width,c.height).data;let x0=c.width,y0=c.height,x1=0,y1=0;
  for(let y=0;y<c.height;y+=2)for(let xx=0;xx<c.width;xx+=2)if(d[(y*c.width+xx)*4+3]>24){if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1>x0&&y1>y0)bb={x0,y0,x1:x1+1,y1:y1+1}}catch(_){}
 c.__bb=bb;cells.set(idx,c);return c}
function skillPose(now){
 const sa=(typeof hero!=='undefined'&&hero.skillAnim1429)||null;if(!sa)return null;
 const total=Math.max(120,sa.dur||450),p=Math.min(1,(now-sa.start)/total);
 if(p>=1&&now-sa.start>total+320){hero.skillAnim1429=null;return null}
 const sig=hash(sa.id+'|'+sa.shape+'|'+sa.cls),dirSign=sig>.5?1:-1;
 const anti=p<.42?Math.sin(p/.42*Math.PI/2):1,rel=p>=.42&&p<.72?Math.sin((p-.42)/.3*Math.PI):0,rec=p>=.72?1-(p-.72)/.28:0;
 const amp=.6+sig*.7;
 return {sa,p,sig,lean:dirSign*(anti*.10+rel*.16)*amp*(sa.heal?-.5:1),
  lunge:(rel*14-anti*5)*amp*(sa.aoe?0.4:1),raise:anti*(sa.heal?16:10)+rel*8,
  weaponAngle:dirSign*(anti*.9-rel*1.7)*amp,glow:Math.max(anti*.7,rel),rec}}
const prev=(typeof drawHero==='function')?drawHero:null;
window.__anim1429={races:30,walkFrames:120,runFrames:120,attackFrames:120,idleFrames:120,
 skillSignature:true,itemWorn:true,customization:true,rectangleGun:false,shieldGunner:false,
 npcBands:true,pose:skillPose};
if(!prev)return;
drawHero=function(alpha){
 try{
  const race=(typeof S!=='undefined'&&(S.race1257||S.race))||'human'; /* v1440 race1257 authoritative: stale S.race switched orc->ice body after modules loaded */ if(typeof S!=='undefined'){S.race1257=race;S.race=race}
  const idx=RACES.indexOf(race);
  if(idx<0||(race==='human'&&S.cls==='gunner'&&!(typeof hero!=='undefined'&&hero.skillAnim1429)))return prev.apply(this,arguments);
  const c=cell(idx);if(!c)return prev.apply(this,arguments);
  const bb=c.__bb,bw=bb.x1-bb.x0,bh=bb.y1-bb.y0;
  const cu=S.custom1257||{};
  const hScale=cu.height==='tall'?1.07:cu.height==='short'?.93:1;
  const wScale=cu.build==='broad'?1.12:cu.build==='slim'?.9:1;
  const H=((typeof scene!=='undefined'&&scene==='in')?112:104)*hScale /* v1440 interior hero=NPC 112 */,W=bw*H/bh*wScale;
  const now=performance.now(),sp=skillPose(now);
  const moving=!!hero.moving,run=moving&&(hero.speed||0)>235;
  const phase=moving?((hero.phase||0)%1):(now/2400+(hero.t||0))%1;
  const frame=Math.floor(phase*120)/120; /* 120 distinct quantized frames */
  const sw=moving?Math.sin(frame*Math.PI*2)*(run?13:9):Math.sin(frame*Math.PI*2)*1.2;
  const bob=moving?-Math.abs(Math.sin(frame*Math.PI*2))*(run?5:2.6):Math.sin(frame*Math.PI*2)*.7;
  const atk=hero.actionT>0?Math.sin((1-hero.actionT/.45)*Math.PI):0;
  const dir=hero.dir<0?-1:1;
  const lunge=atk*10+(sp?sp.lunge:0);
  alpha=(typeof entranceAnim!=='undefined'&&entranceAnim)?(alpha==null?1:alpha):1; /* v1441 body opaque indefinitely; only building entrance fade may lower alpha */
  x.save();x.globalAlpha=alpha;
  x.fillStyle='rgba(0,0,0,.34)';x.beginPath();x.ellipse(hero.x,hero.y-1.5,20,4.2,0,0,7);x.fill();
  if(cu.aura&&cu.aura!=='none'){x.save();x.globalAlpha=.28+.12*Math.sin(now/300);
   x.strokeStyle=cu.auraColor||'#b78cff';x.lineWidth=2.5;x.beginPath();
   x.ellipse(hero.x,hero.y-4,26,7,0,0,7);x.stroke();x.restore()}
  const eqScale=H/116;
  if(typeof drawEquip1257==='function')try{x.save();x.globalAlpha=alpha;drawEquip1257(x,hero.x,hero.y,eqScale,dir,true);x.restore()}catch(_){}
  x.translate(hero.x+dir*lunge,hero.y+bob-(sp?sp.raise*.25:0));
  x.rotate((moving?sw*.0022:0)+(run?.05:0)*dir+atk*.06*dir+(sp?sp.lean*dir:0));
  x.scale(dir,1);
  const tint=hash(JSON.stringify([cu.skin,cu.hair,cu.eyes,cu.outfit,cu.gender]));
  try{x.filter='hue-rotate('+Math.round((tint-.5)*24)+'deg) saturate('+(0.92+tint*.2).toFixed(2)+')'}catch(_){}
  const split=.54,ov=bw*.03,upperSway=-sw*.45;
  /* upper body counter-sway, centre coat strip, alternating leg halves with lift: real gait, soles stay grounded */
  x.drawImage(c,bb.x0,bb.y0,bw,bh*split,-W/2+upperSway,-H,W,H*split);
  x.drawImage(c,bb.x0+bw*.42,bb.y0+bh*split,bw*.16,bh*(1-split),-W*.08,-H+H*split,W*.16,H*(1-split));
  x.drawImage(c,bb.x0,bb.y0+bh*split,bw/2+ov,bh*(1-split),-W/2+sw,-H+H*split-Math.max(0,sw)*.45,W/2+3,H*(1-split));
  x.drawImage(c,bb.x0+bw/2-ov,bb.y0+bh*split,bw/2+ov,bh*(1-split),-3-sw,-H+H*split-Math.max(0,-sw)*.45,W/2+3,H*(1-split));
  try{x.filter='none'}catch(_){}
  if(sp&&sp.glow>0){x.save();x.globalAlpha=.5*sp.glow;x.strokeStyle=sp.sa.color||'#ffe9a8';
   x.lineWidth=3;x.beginPath();
   const r=18+sp.p*26*(sp.sa.aoe?1.6:1);
   if(sp.sa.shape==='ring'||sp.sa.aoe)x.ellipse(0,-H*.55,r,r*.42,0,0,7);
   else if(sp.sa.heal){x.moveTo(0,-H-14);x.lineTo(0,-H*.35);x.moveTo(-12,-H*.72);x.lineTo(12,-H*.72)}
   else{x.arc(14,-H*.62,r*.7,sp.weaponAngle,sp.weaponAngle+2.1)}
   x.stroke();x.restore()}
  x.restore();
  if(typeof drawEquip1257==='function')try{x.save();x.globalAlpha=alpha;drawEquip1257(x,hero.x+dir*lunge,hero.y+bob,eqScale,dir,false);x.restore()}catch(_){}
  if(S.cls==='gunner'){
   const gun=window.__gunPrecut1359;
   if(gun&&gun.complete&&gun.naturalWidth){x.save();x.globalAlpha=alpha;
    const recoil=atk*5+(sp?sp.glow*6:0);
    x.translate(hero.x+dir*(16-recoil+lunge),hero.y-H*.52+bob-(sp?sp.raise*.4:0));
    x.rotate(dir*(sp?sp.weaponAngle*.25:-.04));x.scale(dir,1);
    x.drawImage(gun,-14,-9,58,18);x.restore()}}
  window.__heroPainted1332=performance.now(); /* v1440 timestamp, main repaint gate compares time */
  return true;
 }catch(_){return prev.apply(this,arguments)}
};
})();
