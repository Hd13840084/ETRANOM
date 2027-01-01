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
 'stall-flower','stall-honey','stall-stone','stall-book','region-guard'];
/* v1879 Eron: delete the animated-photo layer for characters who
   have motion video; they must start with video from the first
   frame. These 15 applied NPCs are NEVER drawn from the static
   design photo here (not far, not while a clip loads, not inside):
   npc-motion owns them video-only and gates the scene reveal
   until the current-area clips are decoded. Unapplied NPCs below
   still have no motion video and keep their honest static design
   until their clips are made and applied. */
const APPLIED_VIDEO_ONLY=new Set(['guild','pvp','stable','smith','inn',
 'alch','clinic','ench','temple','guard','market','grain-mill',
 'grain-bakery','grain-granary','grain-farmhouse','grain-herbhouse',
 'outside-carpenter','outside-architect','stall-bread','stall-fruit','stall-cloth','stall-tools','stall-flower','stall-honey','stall-stone','stall-book','region-guard','bossroom-guard']); /* v1901 Dara + v1902 Mehra + v1903 bread seller + v1904 fruit seller + v1905 fabric seller + v1906 tools seller + v1907 flower seller + v1908 honey seller + v1909 stone seller + v1910 book seller + v1911 region guard + v1913 boss-room guard video-only, no static photo */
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
const SCALED1818={};
function drawWhole(c,d,px,py,H,dir){
 if(d&&APPLIED_VIDEO_ONLY.has(d[0]))return false; /* v1879 video-only character: no photo body at any distance/loading state */
 const im=imgFor(d),W=H*(d[2]/512)*d[3];
 if(!im.complete||!im.naturalWidth)return false;
 /* v1818 live v1817: Sara guest semi-transparent silhouette, feet
    fading. Root: 512px sprite resampled to 116px every frame with
    its soft alpha edge (guest alpha mean 245) read as ghosting.
    Body is now pre-scaled once per design/height with alpha lifted
    inside the cache (double draw there), blitted 1:1 opaque with a
    contact shadow grounding the feet; same design, no detail cut,
    and no per-frame full-size resample (FPS). */
 const key=d[0]+'/'+H;let sc=SCALED1818[key];
 if(!sc){sc=document.createElement('canvas');
  sc.width=Math.max(2,Math.round(W));sc.height=Math.max(2,Math.round(H));
  const g=sc.getContext('2d');g.globalAlpha=1;
  g.globalCompositeOperation='source-over';
  g.drawImage(im,0,0,sc.width,sc.height);
  /* v1820 live v1819: Sara guest still semi-transparent, floor/carpet
     through the body. Triple-draw only lifts alpha 175->247; exact
     alpha lift once in the cache: body pixels fully opaque, soft
     edge kept below the body threshold, same design/detail. */
  try{const id=g.getImageData(0,0,sc.width,sc.height),px=id.data;
   /* v1821 live v1820: Sara guest pale semi-transparent, dark fragment
      merged behind her. Root in the extracted design itself: black
      neighbour fragments beside the body + transparent holes inside
      lute/bag read as ghosting/dark double. One-time cache clean:
      keep only the largest body component, inpaint interior holes
      from neighbours, lift body alpha fully opaque; same design. */
   const Wd=sc.width,Hd=sc.height,N=Wd*Hd,seen=new Uint8Array(N),comp=new Int32Array(N).fill(-1);
   let best=-1,bestN=0;
   for(let s0=0;s0<N;s0++){if(seen[s0]||px[s0*4+3]<=30)continue;
    const q=[s0];seen[s0]=1;let n=0;
    for(let qi=0;qi<q.length;qi++){const c=q[qi];comp[c]=s0;n++;
     const cx=c%Wd,cy=(c/Wd)|0;
     for(const d of[1,-1,Wd,-Wd]){const m=c+d;
      if(m<0||m>=N||seen[m]||px[m*4+3]<=30)continue;
      if(d===1&&cx===Wd-1||d===-1&&cx===0)continue;
      seen[m]=1;q.push(m)}}
    if(n>bestN){bestN=n;best=s0}}
   for(let i=0;i<N;i++)if(comp[i]!==best&&px[i*4+3]>30)px[i*4+3]=0;
   const outside=new Uint8Array(N),bq=[];
   for(let i=0;i<N;i++)if((i%Wd===0||i%Wd===Wd-1||i<Wd||i>=N-Wd)&&px[i*4+3]<=30&&!outside[i]){outside[i]=1;bq.push(i)}
   for(let qi=0;qi<bq.length;qi++){const c=bq[qi],cx=c%Wd;
    for(const d of[1,-1,Wd,-Wd]){const m=c+d;
     if(m<0||m>=N||outside[m]||px[m*4+3]>30)continue;
     if(d===1&&cx===Wd-1||d===-1&&cx===0)continue;
     outside[m]=1;bq.push(m)}}
   for(let pass=0;pass<24;pass++){let filled=0;
    for(let i=0;i<N;i++){if(outside[i]||px[i*4+3]>30)continue;
     let r=0,gg=0,b=0,n=0;const cx=i%Wd;
     for(const d of[1,-1,Wd,-Wd]){const m=i+d;
      if(m<0||m>=N||px[m*4+3]<=30)continue;
      if(d===1&&cx===Wd-1||d===-1&&cx===0)continue;
      r+=px[m*4];gg+=px[m*4+1];b+=px[m*4+2];n++}
     if(n){px[i*4]=r/n;px[i*4+1]=gg/n;px[i*4+2]=b/n;px[i*4+3]=255;filled++}}
    if(!filled)break}
   for(let i=0;i<px.length;i+=4){const a=px[i+3];
    /* v1844 purple/black matte unlabeled figures + Toren black
       rectangle: alpha was lifted to 255 on premultiplied RGB, so
       every semi-alpha body pixel darkened toward black. Un-
       premultiply while lifting: exact design colours, opaque. */
    if(a>=40){if(a<255){const k=255/a;px[i]=Math.min(255,px[i]*k);
      px[i+1]=Math.min(255,px[i+1]*k);px[i+2]=Math.min(255,px[i+2]*k)}
     px[i+3]=255}
    else px[i+3]=0} /* v1850 dark knight rectangular matte: soft alpha edge lifted into a visible rectangle; edge below body threshold fully transparent, body opaque exact */
   g.putImageData(id,0,0)}catch(e){
   g.drawImage(im,0,0,sc.width,sc.height);
   g.drawImage(im,0,0,sc.width,sc.height)}
  SCALED1818[key]=sc}
 c.save();c.globalAlpha=1;c.globalCompositeOperation='source-over';
 c.fillStyle='rgba(0,0,0,.42)';c.beginPath(); /* v1820 clear contact shadow, feet grounded */
 c.ellipse(px,py+2,H*.25,H*.075,0,0,7);c.fill();
 c.translate(px,py);
 c.scale(dir<0?-1:1,1);
 c.drawImage(sc,-W/2,-H,W,H);
 c.restore();
 return true;
}
if(typeof drawNpc==='function'){
 drawNpc=function(n){
  if(!n||!n.b)return;
  if(APPLIED_VIDEO_ONLY.has(n.b.id))return; /* v1879 no photo/label before motion module loads; first visible frame is video */
  /* v1819 scene separation: a city/settlement NPC never paints its
     label/shadow inside a building (live v1818 floating plates). */
  if(n.scene&&typeof scene!=='undefined'&&n.scene!==scene)return;
  const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
  const _body1818=drawWhole(x,designFor(n.b.id,n.b.npc),n.x,n.y,108,n.dir);
  const q=(typeof S!=='undefined'&&S.quests)?S.quests[n.b.id]:null;
  const qm=n.b.infoOnly?'':!q||q.state==='done'?' !':
   q.state==='ready'?' ?':'';
  if(_body1818) /* v1835 label glued to every drawn body, no distance disappearance */
   label(n.x,n.y-(108*(typeof scene!=='undefined'&&scene==='city'?0.94+Math.max(0,Math.min(1,n.y/2700))*0.08:1)+12),n.b.icon+' '+n.b.npc+qm,n.b.acc,20,true); /* v1847 glued label follows city depth scale, matte body always named */ /* v1818 no floating label without visible body */
 };
}
window.__drawInteriorNpcEarly1400=function(nx,ny,role,dir){
 if(APPLIED_VIDEO_ONLY.has(role))return 0; /* v1879 keeper video-only inside too */
 return drawWhole(x,designFor(role,''),nx,ny,116,dir||1)?116:0; /* v1818 honest body result, label gates on it */
};
window.__drawMatureInteriorNpc1297=function(nx,ny,role,name,dir){
 if(APPLIED_VIDEO_ONLY.has(role))return false; /* v1879 keeper video-only inside too */
 const _b1818=drawWhole(x,designFor(role,name),nx,ny,116,dir||1);
 if(name&&_b1818)label(nx,ny-128,name,'#ffe9a8',20,true);
 return _b1818;
};
window.__drawMatureNpc1296=function(nx,ny,name){
 const _b1818=drawWhole(x,designFor('',name),nx,ny,108,1);
 if(_b1818) /* v1850 every drawn body keeps its glued label, no distance cull */
  label(nx,ny-120,name,'#ffe9a8',20,true);
 return _b1818;
};
/* Hero redesign not ordered yet: honest temporary traveler. */
function drawHeroTemp(px,py,H,dir,phase,moving){
 /* v1805 flat-hero root: plain pictogram replaced by a shaded,
    outlined temporary traveler (face, hair, layered armour,
    belt, boots, hands, class weapon, contact shadow) until
    the approved hero redesign lands. Whole body, opaque. */
 const u=H/112,bob=moving?-Math.abs(Math.cos((phase||0)*6.28))*2.4:0;
 const s=moving?Math.sin((phase||0)*6.28):0;
 x.save();x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.translate(px,py+bob*u);x.scale((dir<0?-1:1)*u,u);
 x.lineJoin='round';x.lineCap='round';
 x.fillStyle='rgba(0,0,0,.38)';x.beginPath();
 x.ellipse(0,2,22,4.8,0,0,7);x.fill();
 const leg=(hip,foot,lift)=>{
  x.strokeStyle='#33415e';x.lineWidth=10;
  x.beginPath();x.moveTo(hip,-52);
  x.quadraticCurveTo(hip+foot*.4,-30,foot,-8-lift);x.stroke();
  x.strokeStyle='#46536e';x.lineWidth=4;
  x.beginPath();x.moveTo(hip-2,-50);
  x.quadraticCurveTo(hip+foot*.4-2,-30,foot-2,-10-lift);x.stroke();
  x.fillStyle='#17120e';x.beginPath();
  x.ellipse(foot+4,-4-lift,9,4.4,0,0,7);x.fill();
  x.fillStyle='#6b4a26';x.fillRect(foot-4,-9-lift,10,4)};
 leg(-6,-7+s*12,Math.max(0,s)*5);
 leg(6,7-s*12,Math.max(0,-s)*5);
 const arm=(sh,hand)=>{
  x.strokeStyle='#3d4e70';x.lineWidth=9;
  x.beginPath();x.moveTo(sh,-80);
  x.quadraticCurveTo(sh*1.5,-66,hand,-50);x.stroke();
  x.fillStyle='#f2c49b';x.beginPath();x.arc(hand,-48,4.6,0,7);x.fill()};
 arm(-14,-21-s*8);arm(14,21+s*8);
 x.fillStyle='#5b2d4d'; /* v1855 live v1854 hero flat black outdoors: cape/torso/legs lifted, readable armour */x.beginPath();x.moveTo(-14,-86);x.quadraticCurveTo(-26,-58,-20,-34);x.lineTo(-8,-40);x.quadraticCurveTo(-12,-64,-8,-84);x.closePath();x.fill(); /* v1854 live v1853 hero flat/blocky: cape depth behind torso */
 const torso=x.createLinearGradient(-18,-88,18,-40);
 torso.addColorStop(0,'#c7d6f2');torso.addColorStop(.45,'#7d97c4'); /* v1862 live v1861 hero grey incomplete blocks outdoor/bridge: temporary armour lifted out of grey, readable plate/trim kept */
 torso.addColorStop(1,'#46587a');
 x.fillStyle=torso;x.strokeStyle='#0f1420';x.lineWidth=2.4;
 x.beginPath();x.moveTo(-16,-86);x.lineTo(16,-86);
 x.lineTo(19,-42);x.lineTo(-19,-42);x.closePath();x.fill();x.stroke();
 x.fillStyle='rgba(255,233,168,.20)';
 x.beginPath();x.moveTo(-16,-86);x.lineTo(-3,-86);
 x.lineTo(-6,-44);x.lineTo(-19,-42);x.closePath();x.fill();
 x.strokeStyle='#c9a24d';x.lineWidth=2;
 x.beginPath();x.moveTo(-15,-72);x.lineTo(15,-72);
 x.moveTo(0,-86);x.lineTo(0,-54);x.stroke();
 x.fillStyle='#7a4a12';x.fillRect(-18,-52,36,7);
 x.fillStyle='#e8c15a';x.fillRect(-5,-52,10,7);
 x.fillStyle='#6d7f9e';x.strokeStyle='#141a28';x.lineWidth=1.8;x.beginPath();x.ellipse(-16,-84,8,6,-.4,0,7);x.ellipse(16,-84,8,6,.4,0,7);x.fill();x.stroke(); /* v1854 shoulder pauldrons, not flat block torso */
 x.fillStyle='#8e2f3c';x.beginPath();
 x.moveTo(-15,-88);x.lineTo(15,-88);x.lineTo(10,-78);
 x.lineTo(-10,-78);x.closePath();x.fill();
 /* v1867 live v1866 hero still flat blue/grey blocks: temporary
    traveler gets segmented plate, dark seams, gold trim, scarf
    tail and boot shine so the body reads shaded, not blocks,
    until the approved hero redesign lands. */
 x.strokeStyle='rgba(10,14,24,.85)';x.lineWidth=1.7;
 x.beginPath();x.moveTo(-17,-64);x.lineTo(17,-64);
 x.moveTo(-18,-54);x.lineTo(18,-54);
 x.moveTo(-9,-86);x.quadraticCurveTo(-11,-66,-9,-44);
 x.moveTo(9,-86);x.quadraticCurveTo(11,-66,9,-44);x.stroke();
 x.fillStyle='#e8c15a';x.beginPath();x.arc(0,-70,3.4,0,7);x.fill();
 x.strokeStyle='#7a4a12';x.lineWidth=1.2;x.stroke();
 x.fillStyle='#a83a48';x.beginPath();x.moveTo(8,-84);
 x.quadraticCurveTo(22,-76,20,-60);x.quadraticCurveTo(14,-68,9,-72);
 x.closePath();x.fill();x.strokeStyle='rgba(60,10,18,.8)';x.stroke();
 x.fillStyle='rgba(255,255,255,.35)';
 x.fillRect(-14,-86,4,20);x.fillRect(11,-86,3,14);
 const cls=(typeof S!=='undefined'&&S.cls)||'';
 x.save();x.translate(22+s*8,-48);x.rotate(.5);
 if(cls==='wizard'||cls==='priest'||cls==='shaman'||cls==='summoner'){
  x.strokeStyle='#6b4a26';x.lineWidth=4;
  x.beginPath();x.moveTo(0,16);x.lineTo(0,-34);x.stroke();
  x.fillStyle='#9be7ff';x.beginPath();x.arc(0,-39,6,0,7);x.fill();
 }else if(cls==='gunner'){
  x.fillStyle='#22262e';x.fillRect(-3,-4,26,6);x.fillRect(2,2,7,9);
  x.fillStyle='#c9a24d';x.fillRect(20,-5,5,8);
 }else if(cls==='ranger'){
  x.strokeStyle='#6b4a26';x.lineWidth=3.4;
  x.beginPath();x.arc(0,-8,24,-1.15,1.15);x.stroke();
  x.strokeStyle='#e8e0c8';x.lineWidth=1.4;
  x.beginPath();x.moveTo(10,-30);x.lineTo(10,14);x.stroke();
 }else{
  x.strokeStyle='#d9e2ee';x.lineWidth=4.4;
  x.beginPath();x.moveTo(0,10);x.lineTo(0,-32);x.stroke();
  x.strokeStyle='#c9a24d';x.lineWidth=3.4;
  x.beginPath();x.moveTo(-8,-8);x.lineTo(8,-8);x.stroke();
 }
 x.restore();
 /* v1858 live v1857 direction north/west still facing camera: the
    temporary hero always drew the front face. Face now follows
    hero.face: north = back of head + cape over torso, east/west =
    profile eye, south = front. Same body/detail, direction true. */
 const _face1858=(typeof hero!=='undefined'&&hero.face)||'s';
 if(_face1858==='n'){const _cape1897=x.createLinearGradient(-15,0,15,0);_cape1897.addColorStop(0,'#3d1f38');_cape1897.addColorStop(.5,'#7a3d63');_cape1897.addColorStop(1,'#2e1830');x.fillStyle=_cape1897; /* v1897 back view flat purple: shaded cape gradient + seams below, same temporary design */x.beginPath();
  x.moveTo(-15,-88);x.quadraticCurveTo(-19,-58,-14,-36);
  x.lineTo(14,-36);x.quadraticCurveTo(19,-58,15,-88);
  x.closePath();x.fill();x.strokeStyle='rgba(20,10,24,.8)';x.lineWidth=1.6;x.beginPath();x.moveTo(-8,-84);x.quadraticCurveTo(-10,-60,-7,-38);x.moveTo(8,-84);x.quadraticCurveTo(10,-60,7,-38);x.stroke();x.strokeStyle='#c9a24d';x.lineWidth=2;
  x.beginPath();x.moveTo(0,-86);x.lineTo(0,-40);x.stroke()}
 x.fillStyle='#f2c49b';x.strokeStyle='#8a5a34';x.lineWidth=1.6;
 x.beginPath();x.arc(0,-97,13,0,7);x.fill();x.stroke();
 x.fillStyle='#241a2e';x.beginPath();
 if(_face1858==='n'){x.arc(0,-97,13.6,0,7);x.fill();
  x.beginPath();x.moveTo(-13,-92);x.quadraticCurveTo(0,-82,13,-92);
  x.lineTo(11,-84);x.quadraticCurveTo(0,-78,-11,-84);
  x.closePath();x.fill()}
 else{x.arc(0,-101,13.6,Math.PI*.95,Math.PI*2.05);
  x.quadraticCurveTo(10,-88,6,-94);x.quadraticCurveTo(0,-88,-6,-94);
  x.quadraticCurveTo(-11,-88,-13,-97);x.closePath();x.fill();
  x.fillStyle='#241a2e';x.beginPath();
  if(_face1858==='e'||_face1858==='w')x.arc(5.2,-96,1.8,0,7);
  else{x.arc(-4.6,-96,1.7,0,7);x.arc(4.6,-96,1.7,0,7)}
  x.fill();
  x.strokeStyle='#8a5a34';x.lineWidth=1.5;
  x.beginPath();x.arc(_face1858==='s'?0:4,-90.5,3.6,.25,Math.PI-.25);x.stroke()}
 x.restore();
 try{window.__heroPainted1332=performance.now()}catch(e){}
 return true;
}
window.__drawDetailedHero1372=function(px,py,H,dir,phase,moving){
 return drawHeroTemp(px,py,H||112,dir,phase,moving)};
window.__drawDetailedHero1373=window.__drawDetailedHero1372;
if(typeof drawHero==='function'){
 drawHero=function(){
  const H=(typeof scene!=='undefined'&&scene==='in')?108:104; /* v1897 hero oversized vs NPC body108: temporary hero proportionate 104 city / 108 interior, redesign still later stage */
  drawHeroTemp(hero.x,hero.y,H,hero.dir,hero.phase,
   hero.moving&&!hero.blocked1389);
  label(hero.x,hero.y-(H*(typeof scene!=='undefined'&&scene==='city'?0.94+Math.max(0,Math.min(1,hero.y/2700))*0.08:1)+10), /* v1847 hero label glued to crown at consistent scale */
   (typeof profileName!=='undefined'&&profileName)||
   S.heroName||'قهرمان','#ffd75e',20,true);
 };
}
/* v1819: guest + city keeper bodies pre-decoded at idle so Sara/Bram
   are visible opaque on first interior frame, not label/shadow only */
try{const _warm1819=()=>{for(const id of['guest']) /* v1879 applied keepers are video-only; only the unapplied guest design is warmed */{const im=imgFor(BY_ID[id]);if(im.decode)im.decode().catch(()=>{})}};
 if(window.requestIdleCallback)requestIdleCallback(_warm1819,{timeout:4000});else setTimeout(_warm1819,1500)}catch(e){}
window.__npcStatic1798={version:'v1879',appliedVideoOnly:[...APPLIED_VIDEO_ONLY],designs:D.length,
 designFor,drawWhole,designsList:D,wholeSprite:true,static:true,
 heroTemp:true,extraButton:false,newSql:false};
})();
