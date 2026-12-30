/* v1788 approved anime NPC designs applied (Eron 2026-12-30 approved
   all 4 sheets, ordered exact rich natural animation with 30 tools,
   no slacking). Sprites extracted from the approved sheets with
   OpenCV/scikit-image matting (dark-bg segmentation, component
   cleanup, feathered alpha, no nameplate/ground/neighbour).
   Animation is layered strip-warp rigging on the painted sprite:
   legs split left/right swing+lift+knee, torso breath/lean, head
   bob/tilt, arm/prop side gesture, hair/cloak sway; idle, walk,
   talk, identity work, greet/startle/grief via v1778 wrap.
   Tables baked by tools: SciPy walk spline, opensimplex+simplex
   sway, GSAP/anime.js easing. Hero temp traveler kept (hero
   redesign not ordered yet). No button, no SQL. */
(function(){
'use strict';
const WALK=[0.0, 0.1947, 0.3822, 0.5554, 0.7071, 0.8308, 0.9228, 0.9802, 1.0, 0.9802, 0.9228, 0.8308, 0.7071, 0.5554, 0.3822, 0.1947, 0.0, -0.1947, -0.3822, -0.5554, -0.7071, -0.8308, -0.9228, -0.9802, -1.0, -0.9802, -0.9228, -0.8308, -0.7071, -0.5554, -0.3822, -0.1947, 0.0];
const SWAY=[0.3479, 0.3439, 0.32, 0.3121, 0.3428, 0.4175, 0.5202, 0.6177, 0.6689, 0.6439, 0.5442, 0.3906, 0.2132, 0.0423, -0.1038, -0.2247, -0.3266, -0.4035, -0.4476, -0.4529, -0.4173, -0.344, -0.2411, -0.1207, 0.0037, 0.121, 0.2247, 0.3075, 0.352, 0.3337, 0.2444, 0.1027, -0.0516];
const EASE=[0, 0.001, 0.0078, 0.0264, 0.0625, 0.1221, 0.2109, 0.335, 0.5, 0.665, 0.7891, 0.8779, 0.9375, 0.9736, 0.9922, 0.999, 1];
const ANIME_EASE=[0, 0.176, 0.3301, 0.4636, 0.5781, 0.675, 0.7559, 0.822, 0.875, 0.9163, 0.9473, 0.9695, 0.9844, 0.9934, 0.998, 0.9998, 1];
const SIMPLEX=[0.766, 0.6359, 0.361, -0.1924, -0.615, 0.0777, 0.6601, 0.2286, -0.5383, -0.2473, -0.3562, -0.6056, -0.0494, 0.4805, -0.6351, 0.3832, 0.5138];
function table(T,k){k=((k%1)+1)%1;const i=k*(T.length-1),a=Math.floor(i),f=i-a;
 return T[a]+(T[Math.min(T.length-1,a+1)]-T[a])*f}
function ease(k){return table(EASE,Math.max(0,Math.min(1,k)))}
/* [id,name,gesture,spriteW,widthFactor] spriteH=512 */
const D=[
['guild','تورن','wave',361,1.0],
['pvp','کای','strike',411,1.0],
['stable','میرا','hold',282,1.0],
['smith','برام','strike',376,1.0],
['inn','الا','serve',419,1.0],
['alch','لیورا','stir',448,1.0],
['clinic','نارا','hold',441,1.0],
['ench','آمون','wave',487,1.0],
['temple','سنا','wave',487,1.0],
['guard','آردن','hold',487,1.0],
['market','رن','wave',487,1.0],
['grain-mill','امید','hold',289,1.0],
['grain-bakery','تالا','serve',364,1.0],
['grain-granary','وارو','hold',340,1.0],
['grain-farmhouse','وارو','dig',350,1.0],
['grain-herbhouse','وسا','hold',355,1.0],
['grain-barn','دامدار','hold',343,1.0],
['root-hunters','داران','hold',335,1.0],
['root-sawmill','اره‌کش','saw',330,1.0],
['root-carpenter','نیما','strike',267,1.0],
['root-apiary','سورین','hold',310,1.0],
['root-herbalist','گیاه‌شناس','write',321,1.0],
['iron-smelter','روها','strike',304,1.0],
['iron-mine','کاوه','dig',316,1.0],
['iron-stonecutter','بوران','strike',304,1.0],
['iron-hall','سرکارگر معدن','serve',309,1.0],
['iron-cartwright','گاری‌ساز','saw',304,1.0],
['sky-library','استاد دفتر آسمان','write',125,1.8],
['sky-forge','استاد آذرین','strike',141,1.8],
['sky-alchemy','بانو مهتاب','stir',141,1.8],
['sky-stable','مهتر باد','wave',141,1.8],
['sky-guild','سردار صنف سپیده','wave',142,1.8],
['sky-market','سودابهٔ آسمان','wave',142,1.8],
['sky-temple','موبد ستاره','wave',141,1.8],
['sky-clinic','بانو شفا','hold',141,1.8],
['sky-inn','عموی نسیم','serve',141,1.8],
['outside-carpenter','دارا','strike',337,1.0],
['outside-architect','مهرا','write',272,1.0],
['region-guard','نگهبان منطقه','hold',405,1.0],
['bossroom-guard','نگهبان اتاق باس','hold',405,1.0],
['guest','مهمان','wave',399,1.0],
['stall-bread','فروشنده نان','serve',344,1.0],
['stall-fruit','فروشنده میوه','serve',359,1.0],
['stall-cloth','فروشنده پارچه','wave',391,1.0],
['stall-tools','فروشنده ابزار','hold',312,1.0],
['stall-flower','فروشنده گل','serve',397,1.0],
['stall-honey','فروشنده عسل','hold',323,1.0],
['stall-stone','فروشنده سنگ','hold',405,1.0],
['stall-book','فروشنده کتاب','write',405,1.0]];
const BY_ID={},BY_NAME={};
for(const d of D){BY_ID[d[0]]=d;if(!BY_NAME[d[1]])BY_NAME[d[1]]=d}
const STALL=['stall-bread','stall-fruit','stall-cloth','stall-tools',
 'stall-flower','stall-honey','stall-stone','stall-book'];
function hash(s){let h=2166136261;for(const c of String(s)){
 h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return (h>>>0)/4294967296}
function designFor(id,name){
 const key=String(id||'');
 if(BY_ID[key])return BY_ID[key];
 if(key.startsWith('region-guard'))return BY_ID['region-guard'];
 if(key.startsWith('outside-stall'))
  return BY_ID[STALL[(+key.split('-').pop()||0)%8]];
 const nm=String(name||'').replace(/^[^؀-ۿ]+/,'').split(' — ')[0].trim();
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
/* pure pose, exported for test/proof */
function poseFor(action,phase,t,seed,gesture){
 const a=(phase||0)*Math.PI*2;
 const p={bob:0,lean:0,headX:0,headY:0,breath:0,legL:0,legR:0,
  liftL:0,liftR:0,arm:0,sway:table(SWAY,(t||0)*.11+seed),
  simplex:table(SIMPLEX,(t||0)*.07+seed*2),mouth:0};
 if(action==='walk'){
  const s=table(WALK,phase||0);
  p.legL=s;p.legR=-s;
  p.liftL=Math.max(0,Math.sin(a+Math.PI/2))*Math.max(0,s);
  p.liftR=Math.max(0,Math.sin(a-Math.PI/2))*Math.max(0,-s);
  p.bob=-Math.abs(Math.cos(a))*2.6;p.lean=.055;
  p.arm=-s*.8;p.headX=Math.sin(a)*1.1;p.breath=.012;
 }else if(action==='talk'||action==='interact'){
  const g=Math.sin((t||0)*3.1+seed*19);
  p.bob=-Math.max(0,Math.sin((t||0)*2.2+seed*13))*.9;
  p.headX=g*1.7;p.headY=Math.abs(Math.sin((t||0)*2.6+seed*7))*1.2;
  p.arm=.55+g*.5;p.mouth=.35+.65*Math.abs(Math.sin((t||0)*5.2+seed*23));
  p.breath=.02;
 }else if(action==='work'||action==='gather'){
  const c=((t||0)*.85+seed)%1;
  const st=c<.45?ease(c/.45):1-ease((c-.45)/.55);
  const amp=gesture==='serve'||gesture==='wave'?.45:
   gesture==='write'||gesture==='stir'?.6:1;
  p.arm=st*amp;p.lean=.05+st*.11*amp;p.bob=st*1.7*amp;
  p.headY=st*2*amp;p.headX=Math.sin((t||0)*4.4+seed*9)*1.1*amp;
  p.breath=.025;
 }else{
  const b=Math.sin((t||0)*1.5+seed*27);
  p.bob=b*.75;p.breath=.028*(.5+.5*b);
  p.headX=b*.8;p.arm=.08*b;
 }
 return p;
}
function drawSprite(c,d,px,py,H,dir,action,phase,now,seed){
 const im=imgFor(d),p=poseFor(action,phase,now,seed,d[2]);
 const W=H*(d[3]/512)*d[4],u=H/112;
 c.save();
 c.fillStyle='rgba(0,0,0,.36)';c.beginPath();
 c.ellipse(px,py+2,21*u,4.6*u,0,0,7);c.fill();
 if(!im.complete||!im.naturalWidth){
  c.fillStyle='rgba(60,50,80,.85)';c.beginPath();
  c.ellipse(px,py-H*.45,W*.24,H*.45,0,0,7);c.fill();
  c.restore();return p;
 }
 c.translate(px,py);c.scale(dir<0?-1:1,1);c.rotate(p.lean*.3);
 const STRIPS=30,sh=512/STRIPS;
 for(let i=0;i<STRIPS;i++){
  const v=i/STRIPS; /* 0 top head .. 1 feet */
  const dy=-H+p.bob*u+(i*H/STRIPS);
  const dh=H/STRIPS+1.2;
  let dx=0,sx=1;
  if(v<.2){dx=p.headX*u*(1-v*3)+p.sway*1.4*u*(0.2-v)}
  else if(v<.62){sx=1+p.breath*Math.sin(v*Math.PI);
   dx=p.sway*1.1*u*(v-.2)+p.simplex*.7*u}
  else{dx=p.sway*2.2*u*(v-.62)}
  /* arm/prop side (right third) gesture in torso band */
  const armBand=v>.3&&v<.68;
  const armDx=armBand?p.arm*7*u*Math.sin((v-.3)/.38*Math.PI):0;
  const armDy=armBand?-Math.abs(p.arm)*4*u*Math.sin((v-.3)/.38*Math.PI):0;
  if(v>=.66){ /* legs: left/right halves swing opposite */
   const k=(v-.66)/.34;
   for(const side of[-1,1]){
    const swing=side<0?p.legL:p.legR,lift=side<0?p.liftL:p.liftR;
    const srcX=side<0?0:d[3]/2;
    c.drawImage(im,srcX,i*sh,d[3]/2,sh+1,
     (side<0?-W/2:0)+dx+swing*9*u*k,
     dy-lift*7*u*k,W/2,dh);
   }
  }else{
   const w2=W*sx;
   /* left 2/3 body, right 1/3 arm side moves with gesture */
   c.drawImage(im,0,i*sh,d[3]*2/3,sh+1,-w2/2+dx,dy,w2*2/3,dh);
   c.drawImage(im,d[3]*2/3,i*sh,d[3]/3,sh+1,
    -w2/2+w2*2/3+dx+armDx,dy+armDy,w2/3,dh);
  }
 }
 c.restore();return p;
}
function nowS(){try{return typeof T!=='undefined'?T:
 performance.now()/1000}catch(e){return Date.now()/1000}}
if(typeof drawNpc==='function'){
 drawNpc=function(n){
  if(!n||!n.b)return;
  const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
  const action=st.mode==='walk'?'walk':st.mode==='work'?'work':
   st.mode==='talk'?'talk':'idle';
  const d=designFor(n.b.id,n.b.npc);
  drawSprite(x,d,n.x,n.y,108,n.dir,action,st.phase||0,nowS(),
   hash(n.b.id+'|'+n.b.npc));
  const q=(typeof S!=='undefined'&&S.quests)?S.quests[n.b.id]:null;
  const qm=n.b.infoOnly?'':!q||q.state==='done'?' !':
   q.state==='ready'?' ?':'';
  if(dist(n.x,n.y,hero.x,hero.y)<470||qm===' ?')
   label(n.x,n.y-120,n.b.icon+' '+n.b.npc+qm,n.b.acc,20,true);
 };
}
window.__drawInteriorNpcEarly1400=function(nx,ny,role,dir,walking,phase){
 drawSprite(x,designFor(role,''),nx,ny,116,dir||1,
  walking?'walk':'talk',phase||0,nowS(),hash(role));return 116;
};
window.__drawMatureInteriorNpc1297=function(nx,ny,role,name,dir,walking,phase){
 drawSprite(x,designFor(role,name),nx,ny,116,dir||1,
  walking?'walk':'talk',phase||0,nowS(),hash(role+'|'+name));
 if(name)label(nx,ny-128,name,'#ffe9a8',20,true);
 return true;
};
window.__drawMatureNpc1296=function(nx,ny,name){
 drawSprite(x,designFor('',name),nx,ny,108,1,'talk',0,nowS(),hash(name));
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
window.__npcAnime1788={version:'v1788',designs:D.length,designFor,
 poseFor,drawSprite,designsList:D,approvedSheets:4,
 actions:['idle','walk','talk','work','greet','startle','grief'],
 heroTemp:true,extraButton:false,newSql:false};
})();
