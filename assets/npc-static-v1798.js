/* v1798 interim NPC static whole sprite.
   Eron rejected the v1791 rejected NPC animation on 2026-12-30
   and ordered it completely deleted until complete one-piece
   motion-video frames are approved. This module contains no
   deformation or overlay code:
   each approved NPC design is drawn once, whole and undeformed.
   Identities, positions, labels, services and quests are kept.
   The existing temporary hero fallback is preserved unchanged. */
(function(){
'use strict';
const D=[
["guild", "تورن", 361, 1.0],
["pvp", "کای", 411, 1.0],
["stable", "میرا", 282, 1.0],
["smith", "برام", 376, 1.0],
["inn", "الا", 419, 1.0],
["alch", "لیورا", 448, 1.0],
["clinic", "نارا", 441, 1.0],
["ench", "آمون", 487, 1.0],
["temple", "سنا", 487, 1.0],
["guard", "آردن", 487, 1.0],
["market", "رن", 487, 1.0],
["grain-mill", "امید", 289, 1.0],
["grain-bakery", "تالا", 364, 1.0],
["grain-granary", "وارو", 340, 1.0],
["grain-farmhouse", "وارو", 350, 1.0],
["grain-herbhouse", "وسا", 355, 1.0],
["grain-barn", "دامدار", 343, 1.0],
["root-hunters", "داران", 335, 1.0],
["root-sawmill", "اره\u200cکش", 330, 1.0],
["root-carpenter", "نیما", 267, 1.0],
["root-apiary", "سورین", 310, 1.0],
["root-herbalist", "گیاه\u200cشناس", 321, 1.0],
["iron-smelter", "روها", 304, 1.0],
["iron-mine", "کاوه", 316, 1.0],
["iron-stonecutter", "بوران", 304, 1.0],
["iron-hall", "سرکارگر معدن", 309, 1.0],
["iron-cartwright", "گاری\u200cساز", 304, 1.0],
["sky-library", "استاد دفتر آسمان", 125, 1.8],
["sky-forge", "استاد آذرین", 141, 1.8],
["sky-alchemy", "بانو مهتاب", 141, 1.8],
["sky-stable", "مهتر باد", 141, 1.8],
["sky-guild", "سردار صنف سپیده", 142, 1.8],
["sky-market", "سودابهٔ آسمان", 142, 1.8],
["sky-temple", "موبد ستاره", 141, 1.8],
["sky-clinic", "بانو شفا", 141, 1.8],
["sky-inn", "عموی نسیم", 141, 1.8],
["outside-carpenter", "دارا", 337, 1.0],
["outside-architect", "مهرا", 272, 1.0],
["region-guard", "نگهبان منطقه", 405, 1.0],
["bossroom-guard", "نگهبان اتاق باس", 405, 1.0],
["guest", "مهمان", 399, 1.0],
["stall-bread", "فروشنده نان", 344, 1.0],
["stall-fruit", "فروشنده میوه", 359, 1.0],
["stall-cloth", "فروشنده پارچه", 391, 1.0],
["stall-tools", "فروشنده ابزار", 312, 1.0],
["stall-flower", "فروشنده گل", 397, 1.0],
["stall-honey", "فروشنده عسل", 323, 1.0],
["stall-stone", "فروشنده سنگ", 405, 1.0],
["stall-book", "فروشنده کتاب", 405, 1.0]];
const BY_ID={},BY_NAME={};
for(const d of D){BY_ID[d[0]]=d;if(!BY_NAME[d[1]])BY_NAME[d[1]]=d}
const STALL=['stall-bread','stall-fruit','stall-cloth','stall-tools',
 'stall-flower','stall-honey','stall-stone','stall-book'];
function designFor(id,name){
 const key=String(id||'');
 if(BY_ID[key])return BY_ID[key];
 if(key.startsWith('region-guard'))return BY_ID['region-guard'];
 if(key.startsWith('outside-stall'))
  return BY_ID[STALL[(+key.split('-').pop()||0)%8]];
 const nm=String(name||'').replace(/^[^\u0600-\u06FF]+/,'').split(' — ')[0].trim();
 for(const k of Object.keys(BY_NAME))if(nm.startsWith(k))return BY_NAME[k];
 if(/آسمان|ستاره|ابر/.test(nm))return BY_ID['sky-temple'];
 if(/نگهبان/.test(nm))return BY_ID['region-guard'];
 return BY_ID.guest;
}
const IMGS={};
function imgFor(d){
 let im=IMGS[d[0]];
 if(!im){im=new Image();im.src='assets/npc-anime-v1788/'+d[0]+'.webp';
  IMGS[d[0]]=im}
 return im;
}
function drawWhole(c,d,px,py,H,dir){
 const im=imgFor(d),W=H*(d[2]/512)*d[3];
 if(!im.complete||!im.naturalWidth)return false;
 c.save();
 c.translate(px,py);
 c.scale(dir<0?-1:1,1);
 c.drawImage(im,-W/2,-H,W,H);
 c.restore();
 return true;
}
if(typeof drawNpc==='function'){
 drawNpc=function(n){
  if(!n||!n.b)return;
  const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
  drawWhole(x,designFor(n.b.id,n.b.npc),n.x,n.y,108,n.dir);
  const q=(typeof S!=='undefined'&&S.quests)?S.quests[n.b.id]:null;
  const qm=n.b.infoOnly?'':!q||q.state==='done'?' !':
   q.state==='ready'?' ?':'';
  if(dist(n.x,n.y,hero.x,hero.y)<470||qm===' ?')
   label(n.x,n.y-120,n.b.icon+' '+n.b.npc+qm,n.b.acc,20,true);
 };
}
window.__drawInteriorNpcEarly1400=function(nx,ny,role,dir){
 drawWhole(x,designFor(role,''),nx,ny,116,dir||1);return 116;
};
window.__drawMatureInteriorNpc1297=function(nx,ny,role,name,dir){
 drawWhole(x,designFor(role,name),nx,ny,116,dir||1);
 if(name)label(nx,ny-128,name,'#ffe9a8',20,true);
 return true;
};
window.__drawMatureNpc1296=function(nx,ny,name){
 drawWhole(x,designFor('',name),nx,ny,108,1);
 if(dist(hero.x,hero.y,nx,ny)<860)
  label(nx,ny-120,name,'#ffe9a8',20,true);
 return true;
};
/* Hero redesign not ordered yet: honest temporary traveler. */
function drawHeroTemp(px,py,H,dir,phase,moving){
 const u=H/112,bob=moving?-Math.abs(Math.cos((phase||0)*6.28))*2.4:0;
 x.save();x.translate(px,py+bob*u);x.scale((dir<0?-1:1)*u,u);
 x.fillStyle='rgba(0,0,0,.36)';x.beginPath();
 x.ellipse(0,2,20,4.4,0,0,7);x.fill();
 x.strokeStyle='#241a2e';x.lineCap='round';x.lineWidth=9;
 const s=moving?Math.sin((phase||0)*6.28):0;
 x.beginPath();x.moveTo(-6,-50);x.lineTo(-6+s*11,-4);
 x.moveTo(6,-50);x.lineTo(6-s*11,-4);x.stroke();
 x.fillStyle='#2c3448';x.beginPath();
 x.moveTo(-15,-84);x.lineTo(15,-84);x.lineTo(18,-42);
 x.lineTo(-18,-42);x.closePath();x.fill();
 x.strokeStyle='#2c3448';x.lineWidth=8;
 x.beginPath();x.moveTo(-14,-80);x.lineTo(-20-s*8,-52);
 x.moveTo(14,-80);x.lineTo(20+s*8,-52);x.stroke();
 x.fillStyle='#f2c49b';x.beginPath();x.arc(0,-96,13,0,7);x.fill();
 x.fillStyle='#241a2e';x.beginPath();
 x.arc(0,-101,13,Math.PI,0);x.fill();
 x.restore();
 try{window.__heroPainted1332=performance.now()}catch(e){}
 return true;
}
window.__drawDetailedHero1372=function(px,py,H,dir,phase,moving){
 return drawHeroTemp(px,py,H||112,dir,phase,moving)};
window.__drawDetailedHero1373=window.__drawDetailedHero1372;
if(typeof drawHero==='function'){
 drawHero=function(){
  const H=(typeof scene!=='undefined'&&scene==='in')?116:112;
  drawHeroTemp(hero.x,hero.y,H,hero.dir,hero.phase,
   hero.moving&&!hero.blocked1389);
  label(hero.x,hero.y-122,
   (typeof profileName!=='undefined'&&profileName)||
   S.heroName||'قهرمان','#ffd75e',20,true);
 };
}
window.__npcStatic1798={version:'v1798',designs:D.length,
 designFor,drawWhole,designsList:D,wholeSprite:true,static:true,
 heroTemp:true,extraButton:false,newSql:false};
})();
