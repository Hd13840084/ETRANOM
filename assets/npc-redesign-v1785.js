/* v1785 NPC redesign from scratch (Eron 2026-12-30: delete all
   NPC/hero/race/item/combination/customization images, redesign
   NPCs first, anime-style in ETRANOM's own dark-fantasy style,
   beautiful and interesting, exact arm/leg/whole-body animation).
   Every NPC is a distinct authored design: own face, hair, outfit,
   colours, hat and identity prop. Bodies are a real jointed rig
   (hip/knee/ankle, shoulder/elbow/wrist) drawn head-to-boots with
   ground contact shadow: idle breath+blink, walk with opposite
   arm/leg swing and planted stance foot, talk nod+gesture+mouth,
   identity work gesture (hammer strike, stir, saw, serve, write,
   dig, pour...). Greet/startle/grief transforms stay in v1778,
   which wraps this module. Hero/races/items/combinations/
   customization images are deleted and NOT redesigned yet (NPCs
   only for now); their data/systems stay, visuals fall back blank
   until their own redesign stage. No button, no SQL. */
(function(){
'use strict';
/* sway table baked from opensimplex (anim30 venv, seed 1785);
   ease table baked from GSAP power2.inOut (anim30 js). */
const SWAY=[.379,.493,.453,.446,.245,-.21,-.602,-.545,-.089,.405,
 .365,.005,.085,.303,.063,-.225];
const EASE=[0,.008,.063,.211,.5,.789,.938,.992,1];
function ease(k){k=Math.max(0,Math.min(1,k));const i=k*8,
 a=Math.floor(i),f=i-a;return EASE[a]+(EASE[Math.min(8,a+1)]-EASE[a])*f}
function sway(t,seed){const v=((t*.55+seed*7)%16+16)%16,
 a=Math.floor(v),f=v-a;return SWAY[a]+(SWAY[(a+1)%16]-SWAY[a])*f}
/* design: [id,name,skin,hair,hairStyle,main,sub,accent,garment,
   hat,prop,gesture,build,beard,cape]  build: 0 slim 1 normal 2 burly */
const D=[
['guild','تورن','#f2c49b','#3a2a1c','short','#2c4a9e','#d8d2c2','#d4af37','armor','none','sword','wave',2,1,1],
['pvp','کای','#e8a878','#181820','spiky','#8e2438','#2c2c38','#ff7a9a','armor','headband','spear','strike',1,0,0],
['stable','میرا','#f6cf9f','#6a3d1e','braid','#5a6e3a','#8a5a2e','#ffd75e','vest','cap','rope','hold',0,0,0],
['smith','برام','#d99a68','#2a1c12','short','#4a3a30','#6e4a2e','#ff9a4a','apron','none','hammer','strike',2,1,0],
['inn','الا','#f8d7ae','#8a4a22','bun','#7a3a5e','#f0e2c8','#ffd75e','dress','none','tray','serve',1,0,0],
['alch','لیورا','#f2e2c8','#1e5e4a','long','#205e4a','#123c30','#6affc9','robe','none','flask','stir',0,0,0],
['clinic','نارا','#f8dcc0','#4a2e3a','bun','#eef2f2','#2c7a8e','#7affa8','dress','circlet','satchel','hold',0,0,0],
['ench','آمون','#e2c8f0','#2a1a4a','long','#4a2a7e','#241238','#c99aff','robe','hood','staff','wave',0,0,1],
['temple','سنا','#f2c49b','#a8321e','long','#8e2c1e','#f2e2c2','#ffb04a','robe','circlet','orb','wave',0,0,1],
['guard','آردن','#e8b088','#22222c','short','#46536e','#c8ccd4','#9ac9ff','armor','helm','shield','hold',2,0,1],
['market','رن','#d99a68','#1c1410','short','#b9822e','#5e3a16','#ffe27a','vest','turban','scale','wave',1,1,0],
['grain-mill','امید','#f2c49b','#7a5a30','short','#c9a86a','#f2ead2','#ffd75e','apron','cap','sack','hold',1,0,0],
['grain-bakery','تالا','#f8d7ae','#5e3418','bun','#c96a3a','#f6ead2','#ffb04a','dress','cap','bread','serve',1,0,0],
['grain-granary','وارو','#e8b088','#3a2a1c','short','#8a6e3a','#e8c96a','#ffe9a8','vest','cap','key','hold',2,1,0],
['grain-farmhouse','وارو','#e8b088','#3a2a1c','short','#6e7a3a','#e8dcc2','#ff9a6a','vest','cap','hoe','dig',2,1,0],
['grain-herbhouse','وسا','#f6cf9f','#2e5e2e','braid','#3a7a4a','#e2f2d2','#7affa8','dress','none','herbs','hold',0,0,0],
['grain-barn','دامدار','#d99a68','#4a341e','short','#7a5a34','#d8c8a2','#ffd75e','vest','cap','staff','hold',1,1,0],
['root-hunters','داران','#e2aa78','#1e2e1a','long','#2e4a2c','#1c2e1c','#9ae86a','coat','hood','bow','hold',1,0,1],
['root-sawmill','اره‌کش','#d99a68','#2a1c12','spiky','#8e4a3a','#5e3a26','#d8a86a','vest','cap','saw','saw',2,1,0],
['root-carpenter','نیما','#f2c49b','#3a2414','short','#9a6a34','#e8dcc2','#ffb04a','apron','none','plank','strike',1,0,0],
['root-apiary','سورین','#f8d7ae','#8a6a1e','bun','#d8a82e','#f6ead2','#ffd75e','dress','veil','honey','hold',0,0,0],
['root-herbalist','گیاه‌شناس','#f2e2c8','#5e2e6e','long','#4a3a6e','#2c243e','#c99aff','robe','mushroom','book','write',0,0,0],
['iron-smelter','روها','#e8a878','#a8321e','ponytail','#5e3a2c','#2c2226','#ff9a4a','apron','goggles','hammer','strike',1,0,0],
['iron-mine','کاوه','#d99a68','#1c1410','short','#4a4a56','#6e5a3a','#c99aff','vest','lamp','pick','dig',2,1,0],
['iron-stonecutter','بوران','#e2aa78','#3a3a44','spiky','#6e7a8a','#d8dce2','#9ac9ff','apron','none','chisel','strike',2,0,0],
['iron-hall','سرکارگر معدن','#d99a68','#2a1c12','short','#6e4a2e','#3a2c1c','#ffd75e','vest','cap','mug','serve',2,1,0],
['iron-cartwright','گاری‌ساز','#f2c49b','#4a341e','short','#7a5a34','#e2d2ae','#d8a86a','apron','cap','wheel','saw',1,0,0],
['sky-library','استاد دفتر آسمان','#f2e2c8','#c8ccd8','long','#3a4a8e','#1c2442','#ffe9a8','robe','circlet','book','write',0,1,1],
['sky-forge','استاد آذرین','#e8a878','#f2f2f2','spiky','#7e3a1e','#2c1c14','#ffb04a','apron','goggles','hammer','strike',2,1,0],
['sky-alchemy','بانو مهتاب','#f8e8f2','#2c3a6e','long','#2c3a6e','#141c38','#c9d8ff','robe','circlet','flask','stir',0,0,1],
['sky-stable','مهتر باد','#f2c49b','#6a4a22','ponytail','#8a5a2e','#e8d8b8','#ffe9a8','vest','cap','feather','wave',1,0,0],
['sky-guild','سردار صنف سپیده','#f6cf9f','#e8e2d2','long','#6e3a7a','#e8dcf0','#ffd75e','armor','circlet','sword','wave',1,0,1],
['sky-market','سودابهٔ آسمان','#f8d7ae','#3a1c3a','bun','#7a2e5e','#f2e2ee','#ffe27a','dress','turban','scale','wave',0,0,0],
['sky-temple','موبد ستاره','#f2e2c8','#e8e2d2','long','#2c2a5e','#14122e','#ffe9a8','robe','hood','staff','wave',0,1,1],
['sky-clinic','بانو شفا','#f8dcc0','#7a4a5e','bun','#e0f0e8','#3a8e7a','#a8ffd8','dress','circlet','satchel','hold',0,0,0],
['sky-inn','عموی نسیم','#e8b088','#8a8a92','short','#4a6e8e','#e8dcc2','#ffd75e','vest','cap','tray','serve',2,1,0],
['outside-carpenter','دارا','#f2c49b','#3a2414','spiky','#8a5a2e','#e8dcc2','#ffb04a','apron','cap','plank','strike',1,0,0],
['outside-architect','مهرا','#f6cf9f','#1c2a3a','ponytail','#2c5a7e','#e2ecf2','#9ac9ff','coat','none','scroll','write',0,0,0],
['region-guard','نگهبان منطقه','#e8b088','#22222c','short','#3a4a5e','#c8ccd4','#ffd75e','armor','helm','spear','hold',2,0,1],
['bossroom-guard','نگهبان اتاق باس','#d99a68','#181820','spiky','#5e2c2c','#2c2226','#ffcf4d','armor','helm','shield','hold',2,0,1],
['guest','مهمان','#f6cf9f','#5e3a6e','long','#5e4a7e','#e8dcf0','#c99aff','coat','none','satchel','wave',0,0,0],
['stall-bread','فروشنده نان','#f8d7ae','#7a4a22','bun','#c96a3a','#f6ead2','#ffb04a','dress','cap','bread','serve',1,0,0],
['stall-fruit','فروشنده میوه','#f2c49b','#2e5e2e','braid','#7a9a3a','#f2ead2','#ff9a6a','dress','none','herbs','serve',0,0,0],
['stall-cloth','فروشنده پارچه','#f6cf9f','#6e2e5e','long','#7a3a6e','#f2e2ee','#ff9ad8','dress','turban','scroll','wave',0,0,0],
['stall-tools','فروشنده ابزار','#d99a68','#2a1c12','short','#5e4a34','#d8c8a2','#d8a86a','apron','cap','hammer','hold',1,1,0],
['stall-flower','فروشنده گل','#f8dcc0','#a83a5e','long','#c95e7a','#f6e8ee','#ffb8d8','dress','circlet','herbs','serve',0,0,0],
['stall-honey','فروشنده عسل','#f2c49b','#8a6a1e','bun','#d8a82e','#f6ead2','#ffd75e','dress','veil','honey','hold',0,0,0],
['stall-stone','فروشنده سنگ','#e2aa78','#3a3a44','spiky','#6e7a8a','#d8dce2','#9ac9ff','vest','cap','chisel','hold',1,0,0],
['stall-book','فروشنده کتاب','#f2e2c8','#2c3a5e','long','#3a4a7e','#e2e8f2','#ffe9a8','robe','none','book','write',0,0,0]];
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
 if(key.startsWith('sky-')&&BY_ID[key])return BY_ID[key];
 const nm=String(name||'').replace(/^[^؀-ۿ]+/,'')
  .split(' — ')[0].trim();
 for(const k of Object.keys(BY_NAME))if(nm.startsWith(k))return BY_NAME[k];
 if(/آسمان|ستاره|ابر/.test(nm))return BY_ID['sky-temple'];
 if(/نگهبان/.test(nm))return BY_ID['region-guard'];
 if(/ساکن|مهمان/.test(nm)||key==='guest')return BY_ID.guest;
 /* unknown NPC: stable distinct design by identity hash, never a
    copy of a named keeper's exact palette+prop pairing */
 const base=D[Math.floor(hash(key+'|'+nm)*D.length)];
 return base;
}
/* ---- pose: pure joint math, exported for test/proof ---- */
function poseFor(action,phase,t,seed){
 const ph=phase||0,a=ph*Math.PI*2;
 const p={bob:0,lean:0,headTilt:0,mouth:0,blink:0,
  legL:0,legR:0,liftL:0,liftR:0,kneeL:.12,kneeR:.12,
  armL:.18,armR:-.18,elbowL:.35,elbowR:.35,gesture:0,sway:sway(t||0,seed||0)};
 const bt=((t||0)*.29+(seed||0)*3)%1;
 p.blink=bt>.965?1:bt>.94?(bt-.94)/.025:0;
 if(action==='walk'){
  const s=Math.sin(a);
  p.legL=s;p.legR=-s;
  p.liftL=Math.max(0,Math.sin(a+Math.PI/2))*
   Math.max(0,s); /* swing foot lifts, stance foot planted */
  p.liftR=Math.max(0,Math.sin(a-Math.PI/2))*
   Math.max(0,-s);
  p.kneeL=.15+Math.max(0,s)*.85;p.kneeR=.15+Math.max(0,-s)*.85;
  p.armL=-s*.75;p.armR=s*.75;
  p.elbowL=.3+Math.max(0,-s)*.5;p.elbowR=.3+Math.max(0,s)*.5;
  p.bob=-Math.abs(Math.cos(a))*2.4;p.lean=.06;
  p.headTilt=Math.sin(a)*.03;
 }else if(action==='talk'||action==='interact'){
  const g=Math.sin((t||0)*3.1+(seed||0)*9);
  p.bob=-Math.max(0,Math.sin((t||0)*2.2+(seed||0)*7))*.9;
  p.headTilt=g*.06;p.mouth=.35+.65*Math.abs(Math.sin((t||0)*5.2+(seed||0)*11));
  p.armR=-1.15+g*.45;p.elbowR=.5+Math.max(0,g)*.7;
  p.armL=.22+Math.sin((t||0)*1.7+(seed||0)*5)*.12;
  p.gesture=g;
 }else if(action==='work'||action==='gather'){
  const c=((t||0)*.9+(seed||0))%1;
  const strike=c<.45?ease(c/.45):1-ease((c-.45)/.55);
  p.gesture=strike;p.lean=.10+strike*.16;
  p.bob=strike*1.6;p.headTilt=.08+strike*.08;
  p.armR=-2.2+strike*1.9;p.elbowR=.25+strike*.5;
  p.armL=.35+strike*.3;p.elbowL=.55;
  p.kneeL=.22;p.kneeR=.3;
 }else{ /* idle breath */
  const b=Math.sin((t||0)*1.5+(seed||0)*13);
  p.bob=b*.7;p.headTilt=b*.025;
  p.armL=.18+b*.05;p.armR=-.18-b*.05;
  p.elbowL=.35+b*.06;p.elbowR=.35-b*.06;
 }
 return p;
}
const OUT='rgba(22,14,30,.88)';
function poly(c,pts,fill,stroke){
 c.beginPath();c.moveTo(pts[0][0],pts[0][1]);
 for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);
 c.closePath();if(fill){c.fillStyle=fill;c.fill()}
 if(stroke!==false){c.strokeStyle=OUT;c.lineWidth=1.5;
  c.lineJoin='round';c.stroke()}
}
function ell(c,cx,cy,rx,ry,fill,stroke){
 c.beginPath();c.ellipse(cx,cy,rx,ry,0,0,7);
 if(fill){c.fillStyle=fill;c.fill()}
 if(stroke){c.strokeStyle=OUT;c.lineWidth=1.4;c.stroke()}
}
function limb(c,x0,y0,x1,y1,x2,y2,w,color){
 c.strokeStyle=OUT;c.lineCap='round';c.lineJoin='round';
 c.lineWidth=w+2.6;c.beginPath();c.moveTo(x0,y0);
 c.lineTo(x1,y1);c.lineTo(x2,y2);c.stroke();
 c.strokeStyle=color;c.lineWidth=w;c.beginPath();
 c.moveTo(x0,y0);c.lineTo(x1,y1);c.lineTo(x2,y2);c.stroke();
}
function shade(hex,k){const n=parseInt(hex.slice(1),16);
 const f=v=>Math.max(0,Math.min(255,Math.round(v*k)));
 return 'rgb('+f(n>>16)+','+f((n>>8)&255)+','+f(n&255)+')'}
function drawProp(c,prop,hx,hy,ang,u,accent){
 c.save();c.translate(hx,hy);c.rotate(ang);c.scale(u,u);
 const wood='#7a4a26',steel='#d8dce6',gold='#e8b84a';
 if(prop==='sword'){poly(c,[[-2,-4],[2,-4],[1.4,-30],[0,-36],[-1.4,-30]],steel);
  poly(c,[[-7,-4],[7,-4],[7,-1],[-7,-1]],gold);
  poly(c,[[-2,-1],[2,-1],[2,7],[-2,7]],'#3a2414');
  ell(c,0,9,3,3,accent,true)}
 else if(prop==='spear'){poly(c,[[-1.6,16],[1.6,16],[1.6,-30],[-1.6,-30]],wood);
  poly(c,[[-4,-30],[4,-30],[0,-44]],steel);
  poly(c,[[-4,-28],[0,-34],[4,-28],[0,-24]],accent)}
 else if(prop==='bow'){c.strokeStyle=wood;c.lineWidth=3.4;
  c.lineCap='round';c.beginPath();c.arc(6,0,26,-1.15,1.15);c.stroke();
  c.strokeStyle='rgba(240,240,230,.85)';c.lineWidth=1.2;
  const y1=Math.sin(1.15)*26,x1=6+Math.cos(1.15)*26;
  c.beginPath();c.moveTo(x1,-y1);c.lineTo(x1,y1);c.stroke();
  poly(c,[[-16,0],[14,-1.6],[20,0],[14,1.6]],steel)}
 else if(prop==='hammer'){poly(c,[[-2,12],[2,12],[2,-16],[-2,-16]],wood);
  poly(c,[[-11,-24],[11,-24],[13,-13],[-13,-13]],'#5a5e6a');
  poly(c,[[-11,-24],[11,-24],[11,-20],[-11,-20]],accent,false)}
 else if(prop==='flask'){ell(c,0,2,8,9,'rgba(140,255,210,.5)',true);
  poly(c,[[-3,-14],[3,-14],[4,-5],[-4,-5]],'rgba(200,255,235,.65)');
  ell(c,0,5,6,5,accent,false);ell(c,-2,1,1.8,1.8,'#fff',false);
  ell(c,2.6,7,1.3,1.3,'#fff',false)}
 else if(prop==='tray'){ell(c,0,0,15,3.6,steel,true);
  poly(c,[[-5,-2],[5,-2],[3,-10],[-3,-10]],'#fff2d8');
  ell(c,0,-11,3.4,2.6,accent,true)}
 else if(prop==='book'){poly(c,[[-10,-13],[0,-10],[0,12],[-10,9]],'#f2ead2');
  poly(c,[[10,-13],[0,-10],[0,12],[10,9]],'#e2d8bc');
  poly(c,[[-11,-14],[11,-14],[11,-11],[-11,-11]],accent,false);
  c.strokeStyle='rgba(60,44,30,.6)';c.lineWidth=1.1;
  for(let i=0;i<3;i++){c.beginPath();c.moveTo(-8,-6+i*5);
   c.lineTo(-2,-4.6+i*5);c.moveTo(2,-4.6+i*5);
   c.lineTo(8,-6+i*5);c.stroke()}}
 else if(prop==='staff'){poly(c,[[-1.8,18],[1.8,18],[1.8,-28],[-1.8,-28]],'#4a2e1a');
  ell(c,0,-34,7,7,accent,true);ell(c,-2.4,-36.4,2.2,2.2,'#fff',false);
  poly(c,[[-6,-28],[6,-28],[3,-22],[-3,-22]],gold)}
 else if(prop==='orb'){ell(c,0,-4,10,10,accent,true);
  ell(c,-3.4,-7.6,3,3,'rgba(255,255,255,.9)',false);
  poly(c,[[-7,6],[7,6],[4,12],[-4,12]],gold)}
 else if(prop==='shield'){poly(c,[[-13,-18],[13,-18],[13,2],[0,20],[-13,2]],steel);
  poly(c,[[-9,-14],[9,-14],[9,0],[0,14],[-9,0]],accent,false);
  ell(c,0,-4,4.4,4.4,gold,true)}
 else if(prop==='scale'){poly(c,[[-1.6,10],[1.6,10],[1.6,-20],[-1.6,-20]],gold);
  poly(c,[[-16,-20],[16,-20],[16,-17],[-16,-17]],gold);
  for(const sx of[-14,14]){c.strokeStyle=gold;c.lineWidth=1.4;
   c.beginPath();c.moveTo(sx,-17);c.lineTo(sx-6,-4);
   c.moveTo(sx,-17);c.lineTo(sx+6,-4);c.stroke();
   ell(c,sx,-3,8,2.6,gold,true)}
  ell(c,0,-23,3.4,3.4,accent,true)}
 else if(prop==='bread'){ell(c,0,0,13,7,'#d89a4e',true);
  c.strokeStyle='rgba(120,70,26,.75)';c.lineWidth=1.6;
  for(const bx of[-7,0,7]){c.beginPath();c.moveTo(bx-2.6,-4.4);
   c.lineTo(bx+2.6,-1.6);c.stroke()}}
 else if(prop==='sack'){poly(c,[[-9,12],[-11,-4],[-4,-12],[5,-12],[11,-3],[9,12]],'#e2d2ae');
  poly(c,[[-5,-12],[6,-12],[4,-17],[-3,-17]],'#c9b184');
  ell(c,0,1,4.6,4.6,accent,false)}
 else if(prop==='herbs'){for(let i=-2;i<=2;i++){
   c.strokeStyle='#3a7a3a';c.lineWidth=2.2;c.lineCap='round';
   c.beginPath();c.moveTo(0,10);c.quadraticCurveTo(i*4,-2,i*6,-14);c.stroke();
   ell(c,i*6,-15,3.6,4.6,i%2?accent:'#7affa8',true)}}
 else if(prop==='hoe'){poly(c,[[-1.8,16],[1.8,16],[1.8,-22],[-1.8,-22]],wood);
  poly(c,[[-2,-22],[15,-22],[15,-16],[2,-16]],steel)}
 else if(prop==='saw'){poly(c,[[-16,-4],[14,-7],[18,0],[-12,4]],steel);
  poly(c,[[-20,-6],[-13,-6],[-11,6],[-19,6]],wood);
  c.strokeStyle='rgba(60,60,70,.7)';c.lineWidth=1.2;
  for(let i=0;i<6;i++){c.beginPath();
   c.moveTo(-10+i*4.6,3.4-i*.5);c.lineTo(-8+i*4.6,6-i*.5);c.stroke()}}
 else if(prop==='plank'){poly(c,[[-5,16],[5,16],[7,-20],[-3,-20]],'#c99a5e');
  c.strokeStyle='rgba(120,80,40,.65)';c.lineWidth=1.3;
  c.beginPath();c.moveTo(0,14);c.lineTo(2,-18);c.stroke()}
 else if(prop==='honey'){poly(c,[[-8,10],[-8,-6],[8,-6],[8,10]],'rgba(255,190,60,.85)');
  poly(c,[[-9,-11],[9,-11],[9,-6],[-9,-6]],wood);
  ell(c,0,2,4,4,'#fff2c8',false)}
 else if(prop==='pick'){poly(c,[[-2,14],[2,14],[2,-14],[-2,-14]],wood);
  c.strokeStyle=steel;c.lineWidth=4.6;c.lineCap='round';
  c.beginPath();c.arc(0,-8,17,-2.5,-.6);c.stroke()}
 else if(prop==='chisel'){poly(c,[[-2.4,10],[2.4,10],[1.4,-16],[-1.4,-16]],steel);
  poly(c,[[-3.4,10],[3.4,10],[3.4,16],[-3.4,16]],wood)}
 else if(prop==='mug'){poly(c,[[-8,-9],[8,-9],[7,11],[-7,11]],'#a8763e');
  ell(c,0,-9,8,2.8,'#f6e2b8',true);
  c.strokeStyle='#7a4a26';c.lineWidth=3;
  c.beginPath();c.arc(10,1,5.4,-1.2,1.2);c.stroke()}
 else if(prop==='wheel'){c.strokeStyle=wood;c.lineWidth=4;
  c.beginPath();c.arc(0,0,15,0,7);c.stroke();
  c.lineWidth=2.6;for(let i=0;i<4;i++){const a=i*Math.PI/4;
   c.beginPath();c.moveTo(-Math.cos(a)*14,-Math.sin(a)*14);
   c.lineTo(Math.cos(a)*14,Math.sin(a)*14);c.stroke()}
  ell(c,0,0,4,4,gold,true)}
 else if(prop==='rope'){c.strokeStyle='#c9a86a';c.lineWidth=3.4;
  for(let i=0;i<3;i++){c.beginPath();
   c.ellipse(0,i*5-4,10-i*1.6,5.4,0,0,7);c.stroke()}
  ell(c,9,9,3.4,3.4,accent,true)}
 else if(prop==='scroll'){poly(c,[[-13,-9],[13,-9],[13,9],[-13,9]],'#f2ead2');
  ell(c,-13,0,3.4,9,'#e2d2ae',true);ell(c,13,0,3.4,9,'#e2d2ae',true);
  c.strokeStyle='rgba(60,80,110,.7)';c.lineWidth=1.4;
  c.beginPath();c.moveTo(-8,4);c.lineTo(-2,-4);c.lineTo(3,2);
  c.lineTo(8,-5);c.stroke()}
 else if(prop==='feather'){poly(c,[[0,14],[-7,-6],[0,-20],[8,-8],[3,8]],'#f2f2ee');
  c.strokeStyle=accent;c.lineWidth=1.8;c.beginPath();
  c.moveTo(0,14);c.lineTo(0,-18);c.stroke()}
 else if(prop==='key'){ell(c,0,-8,6,6,gold,true);
  poly(c,[[-2,-3],[2,-3],[2,14],[-2,14]],gold);
  poly(c,[[2,7],[8,7],[8,11],[2,11]],gold);
  poly(c,[[2,12],[7,12],[7,15],[2,15]],gold)}
 else if(prop==='satchel'){poly(c,[[-11,-6],[11,-6],[9,12],[-9,12]],'#7a4a2e');
  poly(c,[[-11,-6],[11,-6],[8,2],[-8,2]],accent);
  ell(c,0,1,3,3,gold,true)}
 c.restore();
}
function drawBody(c,design,px,py,H,dir,action,phase,now,seed){
 const d=design,u=H/112,p=poseFor(action,phase,now,seed);
 const skin=d[2],hair=d[3],style=d[4],main=d[5],sub=d[6],
  accent=d[7],garment=d[8],hat=d[9],prop=d[10],build=d[12];
 const bw=build===2?1.22:build===0?.88:1;
 c.save();
 /* contact shadow, feet planted on py */
 c.fillStyle='rgba(0,0,0,.36)';c.beginPath();
 c.ellipse(px,py+2,21*u,4.6*u,0,0,7);c.fill();
 c.translate(px,py+p.bob*u);c.scale((dir<0?-1:1)*u,u);
 c.rotate(p.lean*.35);
 const hipY=-52,shY=-83;
 const legCol=garment==='robe'||garment==='dress'?shade(main,.72):'#3c3648';
 const boot='#2c2118';
 /* back arm */
 const shL=[-14*bw,shY+3],shR=[14*bw,shY+3];
 function arm(sh,ang,elb,front){
  const ex=sh[0]+Math.sin(ang)*19,ey=sh[1]+Math.cos(ang)*19;
  const hx=ex+Math.sin(ang+elb)*17,hy=ey+Math.cos(ang+elb)*17;
  limb(c,sh[0],sh[1],ex,ey,hx,hy,front?7.4:6.6,
   front?main:shade(main,.78));
  ell(c,hx,hy,4,4,skin,true);
  return[hx,hy];
 }
 /* cape behind everything */
 if(d[14]){const sw=p.sway*3;
  poly(c,[[-13*bw,shY],[13*bw,shY],[19*bw+sw,-8],
   [6,-14],[-4,-10],[-19*bw+sw,-8]],shade(main,.62))}
 /* long hair behind body */
 if(style==='long'||style==='braid'){
  const sw=p.sway*2.4;
  poly(c,[[-12,-104],[12,-104],[15+sw,-58],[7,-64],[0,-58],
   [-7,-64],[-15+sw,-58]],hair);
 }
 arm(shL,p.armL,p.elbowL,false);
 /* legs: hip -> knee -> ankle, stance foot on ground */
 function leg(side,swing,lift,knee){
  const hx=7.4*bw*side,fx=hx+swing*12,fy=-lift*8;
  const kx=(hx+fx)/2+side*1.5+swing*3,
   ky=(hipY+fy)/2+2+knee*3;
  limb(c,hx,hipY,kx,ky,fx,fy-3,8.4,legCol);
  poly(c,[[fx-4.6,fy-4],[fx+6.4,fy-4],[fx+8,fy],[fx-4.6,fy]],boot);
 }
 leg(-1,p.legL,p.liftL,p.kneeL);
 leg(1,p.legR,p.liftR,p.kneeR);
 /* torso garment */
 const hem=(garment==='robe'||garment==='dress')?-24:-46;
 const hemW=(garment==='robe'||garment==='dress')?20:15.5;
 poly(c,[[-14*bw,shY],[14*bw,shY],[hemW*bw,hem],
  [hemW*.55*bw,hem-4],[0,hem-1],[-hemW*.55*bw,hem-4],
  [-hemW*bw,hem]],main);
 poly(c,[[-14*bw,shY],[0,shY+7],[14*bw,shY],[12*bw,shY+13],
  [0,shY+19],[-12*bw,shY+13]],sub,false); /* collar V */
 if(garment==='armor'){
  poly(c,[[-13*bw,shY+4],[13*bw,shY+4],[11*bw,-58],
   [-11*bw,-58]],shade(main,1.18));
  ell(c,-15*bw,shY+3,7.4,6,shade(main,1.3),true);
  ell(c,15*bw,shY+3,7.4,6,shade(main,1.3),true);
  ell(c,0,-72,4.6,4.6,accent,true);
  poly(c,[[-12*bw,-58],[12*bw,-58],[12*bw,-52],[-12*bw,-52]],'#3a2a1a');
  ell(c,0,-55,3.6,3.2,'#e8b84a',true);
 }else if(garment==='apron'){
  poly(c,[[-9*bw,shY+10],[9*bw,shY+10],[11*bw,-30],
   [-11*bw,-30]],sub);
  poly(c,[[-9*bw,-52],[9*bw,-52],[9*bw,-47],[-9*bw,-47]],accent,false);
 }else if(garment==='vest'){
  poly(c,[[-14*bw,shY],[-3,shY+8],[-4,-48],[-13*bw,-48]],
   shade(main,.82),false);
  poly(c,[[14*bw,shY],[3,shY+8],[4,-48],[13*bw,-48]],
   shade(main,.82),false);
  poly(c,[[-12*bw,-52],[12*bw,-52],[12*bw,-47],[-12*bw,-47]],
   '#3a2a1a',false);
  ell(c,0,-49.5,3.4,3,'#e8b84a',true);
 }else{ /* robe / dress / coat trim */
  poly(c,[[-3,shY+8],[3,shY+8],[5,hem+3],[-5,hem+3]],
   shade(main,1.16),false);
  poly(c,[[-hemW*bw,hem],[hemW*bw,hem],
   [hemW*.8*bw,hem-5],[-hemW*.8*bw,hem-5]],accent,false);
  poly(c,[[-12*bw,-64],[12*bw,-64],[12*bw,-59],[-12*bw,-59]],
   accent,false);
 }
 /* front arm + identity prop in hand */
 const hand=arm(shR,p.armR,p.elbowR,true);
 const propAng=(action==='work'||action==='gather')?
  -.5+p.gesture*.9:(action==='talk'||action==='interact')?
  -.35+p.gesture*.3:-.18;
 drawProp(c,prop,hand[0]+3,hand[1]-2,propAng,1,accent);
 /* head */
 c.save();c.translate(0,-96);c.rotate(p.headTilt);
 ell(c,-12.6,1,3,4.4,skin,true);ell(c,12.6,1,3,4.4,skin,true);
 ell(c,0,0,12.6,14,skin,true);
 /* anime eyes: iris + highlight + upper lash */
 const eyeH=1-p.blink*.88;
 for(const sx of[-5.2,5.2]){
  ell(c,sx,.6,2.7,3.6*eyeH,'#fff',false);
  ell(c,sx,.9,2,3*eyeH,'#2c1e3a',false);
  if(eyeH>.4)ell(c,sx-.7,-.6,0.85,0.85,'#fff',false);
  c.strokeStyle=OUT;c.lineWidth=1.7;c.lineCap='round';
  c.beginPath();c.arc(sx,-.4,3.1,Math.PI*1.08,Math.PI*1.92);c.stroke();
  c.lineWidth=1.5;c.beginPath();
  c.moveTo(sx-3,-5.6);c.quadraticCurveTo(sx,-7,sx+3,-5.4);c.stroke();
 }
 c.strokeStyle='rgba(160,100,70,.8)';c.lineWidth=1.2;
 c.beginPath();c.moveTo(.6,3.4);c.lineTo(-.4,5.6);c.stroke();
 if(p.mouth>.05)ell(c,0,8.6,2.2,1.2+p.mouth*2,'#8e3a44',false);
 else{c.strokeStyle='#8e4a44';c.lineWidth=1.6;c.lineCap='round';
  c.beginPath();c.arc(0,7.4,2.8,.25,Math.PI-.25);c.stroke()}
 ell(c,-8.6,6,3,1.8,'rgba(255,150,150,.5)',false);
 ell(c,8.6,6,3,1.8,'rgba(255,150,150,.5)',false);
 if(d[13])poly(c,[[-8.4,6.6],[8.4,6.6],[6.6,16],[0,19.4],[-6.6,16]],hair);
 /* hair styles */
 const sw=p.sway*1.8;
 if(style==='spiky'){
  poly(c,[[-13,-4],[-14,-14],[-8,-10],[-7,-19],[-2,-12],
   [1,-21],[5,-12],[10,-18],[11,-10],[14,-13],[13,-3],
   [8,-8],[3,-5],[-3,-8],[-8,-5]],hair);
 }else if(style==='long'){
  poly(c,[[-13,2],[-13,-11],[-6,-16],[6,-16],[13,-11],[13,2],
   [9,-6],[4,-3],[0,-7],[-4,-3],[-9,-6]],hair);
  poly(c,[[-13,-6],[-15,16],[-9,18],[-9,-2]],hair);
  poly(c,[[13,-6],[15+sw,16],[9,18],[9,-2]],hair);
 }else if(style==='bun'){
  ell(c,0,-17,6.4,5.6,hair,true);
  poly(c,[[-13,-2],[-12,-12],[-5,-16],[6,-16],[12,-11],[13,-2],
   [8,-7],[2,-4],[-4,-7],[-9,-4]],hair);
 }else if(style==='braid'){
  poly(c,[[-13,-2],[-12,-12],[-5,-16],[6,-16],[12,-11],[13,-2],
   [8,-7],[2,-4],[-4,-7],[-9,-4]],hair);
  for(let i=0;i<4;i++)ell(c,13.5+sw*i*.5,2+i*7,3.6-i*.4,4.2,hair,true);
 }else if(style==='ponytail'){
  poly(c,[[-13,-2],[-12,-12],[-5,-16],[6,-16],[12,-11],[13,-2],
   [8,-7],[2,-4],[-4,-7],[-9,-4]],hair);
  poly(c,[[8,-15],[17,-8],[15+sw,14],[9,8],[10,-6]],hair);
 }else{ /* short */
  poly(c,[[-13,-3],[-12,-12],[-5,-16],[6,-16],[12,-11],[13,-3],
   [9,-8],[4,-5],[-1,-8],[-6,-5],[-10,-7]],hair);
 }
 /* hats */
 if(hat==='hood')poly(c,[[-15,6],[-16,-12],[-7,-20],[7,-20],
  [16,-12],[15,6],[11,-8],[6,-13],[-6,-13],[-11,-8]],shade(main,.8));
 else if(hat==='cap'){poly(c,[[-12,-11],[12,-11],[10,-17],
   [-10,-17]],main);ell(c,8,-10.4,8,2.4,shade(main,.8),true)}
 else if(hat==='helm'){poly(c,[[-13,-4],[-12,-15],[0,-19],
   [12,-15],[13,-4],[8,-8],[-8,-8]],'#aab2c2');
  poly(c,[[-2,-19],[2,-19],[3,-27],[0,-24],[-3,-27]],accent)}
 else if(hat==='circlet'){c.strokeStyle='#e8b84a';c.lineWidth=2.4;
  c.beginPath();c.arc(0,-6,12.4,Math.PI*1.12,Math.PI*1.88);c.stroke();
  ell(c,0,-17.4,3,3.8,accent,true)}
 else if(hat==='veil'){poly(c,[[-14,-12],[14,-12],[17,10],
   [10,12],[11,-6],[-11,-6],[-10,12],[-17,10]],
   'rgba(246,234,210,.55)');
  ell(c,0,-14,13,4.6,'#e8d8ae',true)}
 else if(hat==='mushroom'){poly(c,[[-17,-9],[17,-9],[12,-19],
   [0,-22],[-12,-19]],'#7a4a9e');
  ell(c,-7,-15,2.6,2,'#e8dcf6',false);
  ell(c,5,-17,3.2,2.4,'#e8dcf6',false);
  ell(c,10,-12.4,2,1.6,'#e8dcf6',false)}
 else if(hat==='turban'){ell(c,0,-13,13.4,7.6,sub,true);
  ell(c,0,-17,10,5.4,shade(sub,.9),true);
  ell(c,0,-13,3,3.6,accent,true)}
 else if(hat==='headband'){poly(c,[[-12.8,-9],[12.8,-9],
   [12.8,-5],[-12.8,-5]],accent);
  poly(c,[[12,-7],[19+sw,-2],[13,-1]],accent)}
 else if(hat==='goggles'){poly(c,[[-13,-12],[13,-12],[13,-8],
   [-13,-8]],'#3a2a1a',false);
  ell(c,-5.6,-10,4.4,3.6,'rgba(160,220,255,.75)',true);
  ell(c,5.6,-10,4.4,3.6,'rgba(160,220,255,.75)',true)}
 else if(hat==='lamp'){poly(c,[[-12,-10],[12,-10],[10,-17],
   [-10,-17]],'#e8b84a');ell(c,0,-13.4,3.6,3.6,'#fff2b8',true)}
 c.restore();
 c.restore();
 return H;
}
function nowS(){try{return typeof T!=='undefined'?T:
 performance.now()/1000}catch(e){return Date.now()/1000}}
/* outdoor NPCs: replace body painter, keep state/label/reactions.
   Inserted before v1778 in index so greet/startle/grief wrap this. */
if(typeof drawNpc==='function'){
 drawNpc=function(n){
  if(!n||!n.b)return;
  const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
  const action=st.mode==='walk'?'walk':st.mode==='work'?'work':
   st.mode==='talk'?'talk':'idle';
  const design=designFor(n.b.id,n.b.npc);
  const seed=hash(n.b.id+'|'+n.b.npc);
  const phase=st.mode==='walk'?(st.phase||0):0;
  drawBody(x,design,n.x,n.y,104,n.dir,action,phase,nowS(),seed);
  const q=(typeof S!=='undefined'&&S.quests)?S.quests[n.b.id]:null;
  const qm=n.b.infoOnly?'':!q||q.state==='done'?' !':
   q.state==='ready'?' ?':'';
  if(dist(n.x,n.y,hero.x,hero.y)<470||qm===' ?')
   label(n.x,n.y-116,n.b.icon+' '+n.b.npc+qm,n.b.acc,20,true);
 };
}
/* interiors + sky: same new bodies behind counters / in sky city */
window.__drawInteriorNpcEarly1400=function(nx,ny,role,dir,walking,phase){
 const design=designFor(role,'');
 drawBody(x,design,nx,ny,112,dir||1,walking?'walk':'talk',
  phase||0,nowS(),hash(role));
 return 112;
};
window.__drawMatureInteriorNpc1297=function(nx,ny,role,name,dir,walking,phase){
 const design=designFor(role,name);
 drawBody(x,design,nx,ny,112,dir||1,walking?'walk':'talk',
  phase||0,nowS(),hash(role+'|'+name));
 if(name)label(nx,ny-124,name,'#ffe9a8',20,true);
 return true;
};
window.__drawMatureNpc1296=function(nx,ny,name){
 const design=designFor('',name);
 drawBody(x,design,nx,ny,104,1,'talk',0,nowS(),hash(name));
 if(dist(hero.x,hero.y,nx,ny)<860)
  label(nx,ny-116,name,'#ffe9a8',20,true);
 return true;
};
/* Hero images deleted per order, hero redesign NOT yet (NPCs
   first): one honest temporary traveler body on the same rig so
   entry/play never break and no deleted sheet is requested. */
const HERO_TEMP=['hero-temp','قهرمان','#f2c49b','#241a2e','spiky',
 '#2c3448','#4a3a5e','#ffd75e','coat','hood','sword','wave',1,0,1];
window.__drawDetailedHero1372=function(px,py,targetH,dir,phase,moving){
 drawBody(x,HERO_TEMP,px,py,targetH||108,dir||1,
  moving?'walk':'idle',phase||0,nowS(),.37);
 try{window.__heroPainted1332=performance.now()}catch(e){}
 return true;
};
window.__drawDetailedHero1373=window.__drawDetailedHero1372;
if(typeof drawHero==='function'){
 drawHero=function(){
  const H=(typeof scene!=='undefined'&&scene==='in')?112:108;
  drawBody(x,HERO_TEMP,hero.x,hero.y,H,hero.dir,
   hero.moving&&!hero.blocked1389?'walk':'idle',
   hero.moving?hero.phase:0,nowS(),.37);
  try{window.__heroPainted1332=performance.now()}catch(e){}
  label(hero.x,hero.y-118,
   (typeof profileName!=='undefined'&&profileName)||
   S.heroName||'قهرمان','#ffd75e',20,true);
 };
}
window.__npcRedesign1785={version:'v1785',designs:D.length,
 designFor,poseFor,drawBody,designsList:D,
 animeOwnStyle:true,distinctDesigns:true,
 actions:['idle','walk','talk','work'],
 greetStartleGrief:'v1778-transform-wrap',
 heroRacesItemsCombinationsCustomization:
  'images-deleted-not-redesigned-yet',
 extraButton:false,newSql:false};
})();
