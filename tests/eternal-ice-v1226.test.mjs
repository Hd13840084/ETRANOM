import fs from 'node:fs';import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
const mas=fs.readFileSync('assets/region-masterpiece-v809.js','utf8');
for(const n of['richEternalIceDetail1226','iceLamp1220','snowPine','frozenCamp1190',
 'frozenRuins1190','frozenShrine1190','frozenWatch1190','eternalIceArena','eternalIceBossGuardian1226',
 'snowFall','iceWall','icePillar','iceShardRock','iceCrystal','frostVent'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));
 return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('TREES1226')>=24,'snow pines '+count('TREES1226'));
ok(count('ROCKS1226')>=12,'ice shard rocks '+count('ROCKS1226'));
ok(count('LANTERNS1226')>=10,'ice lanterns '+count('LANTERNS1226'));
ok(count('CRYSTALS1226')>=8,'ice crystals '+count('CRYSTALS1226'));
ok(count('VENTS1226')>=4,'frost vents '+count('VENTS1226'));
ok(d.includes('اردوگاه قلب یخ')&&d.includes('ویرانهٔ نگهبانان قلب')&&
 d.includes('زیارتگاه قلب یخ ابدی')&&d.includes('کلبهٔ دیده‌بانی وایزرون'),'labels');
ok(d.includes('snow motes, view only'),'snow particles');
ok(living.includes('homes1226')&&living.includes('Eternal Ice homes'),'eternal ice homes');
ok(living.includes('homes1225')&&living.includes('homes1223')&&living.includes('homes1220')&&living.includes('homes1185b'),'prior homes kept');
/* v1222 preserved */
ok(d.includes('main design persistence: painted plate')&&
 d.includes("regionPlateFor(scene,'high')"),'painted main design persistent');
ok(idx.includes('body loading root')&&idx.includes('articulated body stands in'),'hero/NPC fallback body');
ok(d.includes('centre corridor open')&&!d.includes('MOB_POINTS[mi]'),'bridge corridor open');
ok(idx.includes('_pal1222'),'minimap palette kept');
/* v1223 live v1222 faults */
ok(idx.includes('no transient simple reload')&&idx.includes('boot')&&
 idx.includes("plateReady(regionPlateFor(S.pscene,'high'))"),'reload gate + boot warm plate');
ok(idx.includes('hero opaque outside entrance fade')&&idx.includes('hero.y,112,hero.dir')&&
 idx.includes('contact ring under feet'),'opaque bigger hero + contact ring');
ok(full.includes('larger full readable body')&&full.includes('plate never compressed')&&
 full.includes('plate with body offscreen: skip'),'readable bodies/plates, offscreen plate skipped');
ok(idx.includes('large canvas starts readable')&&mas.includes('spawn list once per frame')&&
  d.includes('arena floor flat')&&d.includes('arena rings sparse'),'FPS guards');
const painted=fs.readFileSync('assets/monster-painted-unified-v306.js','utf8');
ok(full.includes('beetle plate huge half-clipped')&&full.includes('fs=boss?24:21')&&
 full.includes('Math.min(232,Math.max(112'),'larger uncompressed plates');
ok(painted.includes('beetle tiny camouflaged legs invisible')&&painted.includes('contrast(1.48)')&&
 painted.includes('beetle ground separation'),'beetle contrast/separation');
ok(mas.includes('queue was never wired')&&mas.includes('__flushMonsterPlates1196')&&
 full.includes('plate attachment leader')&&full.includes('nearest to body first'),'plate queue wired attached no overlap');
ok(full.includes('beetle1225?140')&&full.includes('118+(e.slot%4)*5'),'body scale up');
ok(full.includes('top-edge plate clipped under HUD')&&full.includes('near-body candidates only')&&idx.includes('hero plate clipped under HUD'),'edge plates below HUD near body');
ok(d.includes('arena floor flat under pressure')&&d.includes('richEternalIceDetail1226')&&d.includes('heart glow flat')&&d.includes('ice pillar glow flat')&&
 d.includes('ice rock flat under pressure')&&d.includes('ice crystal glow flat'),'FPS guards live v1224');
const monstersAll=fs.readFileSync('assets/monsters-all-v215.js','utf8');
const ctx={console,window:{},T:1,scene:'z9_5',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},fa:n=>String(n),
 monsterAtlas:()=>'atlas',loadPlate:im=>im,Image:class{},
 drawRegionScene(){},solidAt:()=>false,
 sceneInfo:()=>({r:9,zi:5,kind:'zone'}),
 REGIONS:Array.from({length:10},()=>({zones:['a','b','c','d','e']})),
 near:null,compPos:null,BOSS_ROOM_POS:{mini:[1024,410]},
 drawBossGateDoor(){},placeNpcs:()=>[],remotePlayers:new Map(),
 drawNpc(){},drawRemotePlayer(){},drawHeroRing(){},drawHero(){},
 drawCompanion(){},mobCount:()=>0,defeatedMobs:{},MOB_POINTS:[],
 sceneSize:()=>2048,sceneName:()=>'',findNear(){},interact(){},
 moveHero(){},drawSettlement(){},battle:null,panelOpen:false,
 authOpen:false,S:{lv:3},zoneObj:()=>({lv:89,lvMax:90}),
 x:new Proxy({},{get:()=>()=>{},set:()=>true})};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(monstersAll,ctx);vm.runInContext(living,ctx);vm.runInContext(d,ctx);
const areas=ctx.window.__dangerSeparate1161.areas;
const A=areas.z9_5,A1=areas.z1_1;
for(const[px,py]of[[1024,1520],[1024,1320],[1024,1120],[1024,920],
 [1024,850],[1024,760],[1024,620],[680,1660],[1370,1660],[360,900],
 [1690,900],[850,1620],[1200,1620],[700,980],[1350,980],[760,1420],[1290,1420]])
 ok(!A.solids(px,py),'gap/path open '+px+','+py);
ok(A.solids(400,790)&&A.solids(1600,790)&&A.solids(400,1330)&&A.solids(1600,1330),
 'ice walls solid');
ok(A.solids(620,560)&&A.solids(1428,560)&&A.solids(520,940)&&A.solids(1528,940),
 'ice pillars solid');
ok(A.solids(1024,498),'throne solid');
ok(A.solids(1340,560),'visible boss guardian solid');
ok(A.solids(430,1640)&&A.solids(430,442)&&A.solids(1720,540)&&A.solids(1620,1640),
 'camp/shrine/watch/ruins footprints solid');
ok(A.solids(760,1120)&&A.solids(1290,1120)&&A.solids(520,1400)&&A.solids(1528,1400),
 'ice crystals solid');
ok(A.solids(900,1700)&&A.solids(880,1180),'ice lanterns solid');
ok(A.solids(220,320)&&A.solids(300,980)&&A.solids(840,1740),'snow pine/shard rock/crate solid');
ok(A.solids(520,1480)&&A.solids(1520,1480)&&A.solids(600,1080)&&A.solids(1448,1080),
 'frost vents solid');
const mobs=ctx.spawnLiving(9,5);
ok(mobs.length>=18,'eternal ice spawned count '+mobs.length);
ok(mobs.every(e=>e.def&&e.def.name),'eternal ice defs named');
const land=mobs;
ok(land.every(e=>!A.solids(e.homeX,e.homeY)),'homes open banks');
const inSolid=land.filter(e=>A.solids(e.x,e.y));
ok(inSolid.length===0,'none spawn in solid '+inSolid.length+
 ' '+inSolid.map(e=>[Math.round(e.x),Math.round(e.y)]).join(' '));
const near=(list,px,py,r)=>list.filter(e=>Math.hypot(e.x-px,e.y-py)<r).length;
ok(near(mobs,1024,1520,620)>=6,'eternal ice near entrance '+near(mobs,1024,1520,620));
const names=[...new Set(mobs.map(e=>e.def.name))];
ok(names.includes('غول یخ‌شکن')&&names.includes('روح طوفان بزرگ')&&
 names.includes('کرم بلورین اعماق')&&names.includes('جادوگر یخ ابدی'),'exact source names '+names.join(','));
const miniDef=ctx.livingMonsterDef(9,5,9);
ok(miniDef&&miniDef.name==='وایزرون، پادشاه یخ ابدی'&&miniDef.rank==='boss',
 'boss exact name '+(miniDef&&miniDef.name));
const burnt=ctx.spawnLiving(1,1);
ok(burnt.length>=18&&burnt.every(e=>!A1.solids(e.homeX,e.homeY))&&
 burnt.filter(e=>A1.solids(e.x,e.y)).length===0,'burnt regression');
let paints=0;const texts=[];
const mockCtx=new Proxy({globalAlpha:0},{
 get:(t,k)=>{if(k in t)return t[k];
  if(k==='measureText')return txt=>({width:String(txt).length*9});
  return(...a)=>{if(['fill','stroke','ellipse','arc','fillRect'].includes(k))paints++;
   if(k==='fillText')texts.push(a[0])}},
 set:(t,k,v)=>{t[k]=v;return true}});
const mctx={console,window:{},T:1,scene:'z9_5',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},x:mockCtx,
 drawFrame(){},frame(){},plateReady:()=>false,loadPlate:im=>im,Image:class{},
 document:{createElement:()=>({getContext:()=>mockCtx})},
 monsterCategory:()=>'humanoid',performance:{now:()=>0},
 viewBox:{x0:0,x1:2048,y0:0,y1:2027}};
mctx.window=mctx;vm.createContext(mctx);
vm.runInContext(full,mctx);
mctx.drawMonsterFull=()=>false;
mctx.drawLivingMonster({def:miniDef,slot:9,x:1340,y:560,dir:-1,
 state:'idle',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.includes('وایزرون، پادشاه یخ ابدی'),
 'boss exact name plate drawn '+texts.join('|'));
ok(paints>=20,'boss fallback body paint ops '+paints);
texts.length=0;paints=0;
for(let k=0;k<13;k++)
 mctx.drawLivingMonster({def:{name:'غول یخ‌شکن',region:9,zi:5,slot:0},
  slot:0,x:820+k*8,y:1420,dir:-1,state:'roam',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.filter(t=>t==='غول یخ‌شکن').length===13,
 'all 13 same-name plates drawn '+texts.length);
ok(paints>=13*20,'fallback body paint ops '+paints);
/* crowded top-edge plates: in view, attached, no overlap */
texts.length=0;mctx.hero={x:1024,y:900};
mctx.viewBox={x0:600,x1:1448,y0:300,y1:1400,top:118};
mctx.window.__plateQueue1196=[];
for(let k=0;k<6;k++)
 mctx.drawLivingMonster({def:{name:'سوسک سنگستر',region:1,zi:3,slot:0},
  slot:0,x:760+k*90,y:470,dir:-1,state:'idle',phase:.25,alert:0,atkT:0,hpFrac:1});
const rects=mctx.window.__flushMonsterPlates1196();
const plateRects=rects.slice(1);
ok(plateRects.length===6,'crowded plates flushed '+plateRects.length);
ok(plateRects.every(r=>r.x>=604&&r.x+r.w<=1444&&r.y>=424&&r.y+r.h<=1396),
 'crowded plates inside view '+JSON.stringify(plateRects));
let overlaps=0;
for(let a=0;a<plateRects.length;a++)for(let b=a+1;b<plateRects.length;b++){
 const r=plateRects[a],o=plateRects[b];
 if(r.x<o.x+o.w&&r.x+r.w>o.x&&r.y<o.y+o.h&&r.y+r.h>o.y)overlaps++}
ok(overlaps===0,'crowded plates no overlap '+overlaps);
ok(texts.filter(t=>t==='سوسک سنگستر').length===6,'beetle plates all drawn');
const py=execFileSync('python3',['-c',`
from PIL import Image
for f,rows in [('assets/monsters-r9z5-painted-v281.webp',9),
               ('assets/monsters-r1z1-painted-v263.webp',9)]:
 im=Image.open(f).convert('RGBA');print(f,im.size)
 for row in range(rows):
  c=sum(1 for a in im.crop((0,row*192,192,(row+1)*192)).getchannel('A').getdata() if a>20)
  print(row,c)
`],{encoding:'utf8'});
const rows=py.trim().split('\n').filter(l=>/^\d+ \d+$/.test(l)).map(l=>+l.split(' ')[1]);
ok(rows.length===18&&rows.every(c=>c>4000),'painted r9z5+r1z1 body pixels '+rows.join(','));
ok(idx.includes('2026-12-25-etranom-v1226'),'meta+BUILD v1226');
ok((idx.match(/\?v=1226/g)||[]).length===142,'all 142 assets v1226');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
