import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
for(const n of['richClockHeartDetail1214','clockBossGuardian1214','clockTree1210','timeCrystal1210',
 'clockCamp1210','clockRuins1210','clockShrine1210','clockWatch1210',
 'gearBridge','gearChasm','ruinedClockHouse','gearPile','clockLamp'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));
 return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('TREES1214')>=24,'clock trees '+count('TREES1214'));
ok(count('ROCKS1214')>=12,'gear rocks '+count('ROCKS1214'));
ok(count('LANTERNS1214')>=10,'clock lanterns '+count('LANTERNS1214'));
ok(count('CRYSTALS1214')>=8,'time crystals '+count('CRYSTALS1214'));
ok(d.includes('اردوگاه قلب‌روان')&&d.includes('زیارتگاه آخرین ثانیه')&&
 d.includes('کلبهٔ دیده‌بانی قلب')&&d.includes('ویرانهٔ قلب‌بانان'),'labels');
ok(count('HOUSE75')>=4,'ruined clock houses '+count('HOUSE75'));
ok(count('GEAR75')>=4,'gear piles '+count('GEAR75'));
ok(d.includes('gear motes, view only'),'gear particles');
ok(living.includes('homes1214')&&living.includes('Clock Heart homes'),
 'clock heart homes');
ok(living.includes('homes1203')&&living.includes('homes1185b'),'prior homes kept');
ok(full.includes('visibleMonsterFallback1183'),'visible fallback body');
ok(full.includes('monsterPlate1189'),'exact monster name/health plate');
ok(d.includes('clockHeartArena()'),'clock heart arena drawn');
ok(d.includes('livingMonsterDef(7,5,9)'),'visible designed boss def');
const monstersAll=fs.readFileSync('assets/monsters-all-v215.js','utf8');
const ctx={console,window:{},T:1,scene:'z7_5',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},fa:n=>String(n),
 monsterAtlas:()=>'atlas',loadPlate:(im)=>im,Image:class{},
 drawRegionScene(){},solidAt:()=>false,
 sceneInfo:()=>({r:6,zi:5,kind:'zone'}),
 REGIONS:[{zones:['جنگل سوخته']},{zones:[]},{zones:[]},{zones:[]},
  {zones:[]},{zones:[]},{zones:['دروازه ساعت شکسته','بام‌های شهر ویران','بازار چرخ‌دنده‌ها','برج ساعت وارونه','قلب ساعت شهر']}],
 near:null,compPos:null,BOSS_ROOM_POS:{mini:[1024,410]},
 drawBossGateDoor(){},placeNpcs:()=>[],remotePlayers:new Map(),
 drawNpc(){},drawRemotePlayer(){},drawHeroRing(){},drawHero(){},
 drawCompanion(){},mobCount:()=>0,defeatedMobs:{},MOB_POINTS:[],
 sceneSize:()=>2048,sceneName:()=>'',findNear(){},interact(){},
 moveHero(){},drawSettlement(){},battle:null,panelOpen:false,
 authOpen:false,S:{lv:3},zoneObj:()=>({lv:61,lvMax:70}),
 x:new Proxy({},{get:()=>()=>{},set:()=>true})};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(monstersAll,ctx);
vm.runInContext(living,ctx);
vm.runInContext(d,ctx);
const areas=ctx.window.__dangerSeparate1161.areas;
const A=areas.z7_5,A1=areas.z1_1;
for(const[px,py]of[[1024,1520],[1024,1320],[1024,1120],[1024,920],
 [1024,760],[680,1660],[1370,1660],[360,900],[1690,900],[620,460],
 [1500,560],[850,1620],[1200,1620],[700,1180],[1350,1180]])
 ok(!A.solids(px,py),'gap/path open '+px+','+py);
ok(A.solids(400,790)&&A.solids(1600,790)&&A.solids(400,1330)&&A.solids(1600,1330),
 'clock walls solid');
ok(A.solids(620,560)&&A.solids(1428,560)&&A.solids(520,940)&&A.solids(1528,940),
 'clock pillars solid');
ok(A.solids(1024,498),'throne solid');
ok(A.solids(1340,560),'visible boss guardian solid');
ok(A.solids(620,1480)&&A.solids(1428,1480)&&A.solids(760,1120)&&A.solids(1428,320),
 'houses/gear piles solid');
ok(A.solids(430,1640)&&A.solids(430,442)&&A.solids(1720,540)&&A.solids(1620,1640),
 'camp/shrine/watch/ruins footprints solid');
ok(A.solids(520,1400)&&A.solids(1528,1400),'time crystals solid');
ok(A.solids(900,1700)&&A.solids(880,1180),'clock lanterns solid');
ok(A.solids(220,320)&&A.solids(300,980)&&A.solids(840,1740),'clock tree/gear rock/crate solid');
const mobs=ctx.spawnLiving(7,5);
ok(mobs.length>=18,'clock heart spawned count '+mobs.length);
ok(mobs.every(e=>e.def&&e.def.name),'clock heart defs named');
ok(mobs.every(e=>!A.solids(e.homeX,e.homeY)),'clock heart homes open');
const inSolid=mobs.filter(e=>A.solids(e.x,e.y));
ok(inSolid.length===0,'clock heart none spawn in solid '+inSolid.length+
 ' '+inSolid.map(e=>[Math.round(e.x),Math.round(e.y)]).join(' '));
const near=(list,px,py,r)=>list.filter(e=>Math.hypot(e.x-px,e.y-py)<r).length;
ok(near(mobs,1024,1520,620)>=6,'clock heart near entrance '+near(mobs,1024,1520,620));
const names=[...new Set(mobs.map(e=>e.def.name))];
ok(names.includes('فرشتهٔ چرخ‌دندهٔ سقوط‌کرده')&&names.includes('اژدهای زنجیر زمان'),
 'exact source names '+names.join(','));
const bossDef=ctx.livingMonsterDef(7,5,9);
ok(bossDef&&bossDef.name==='آخرین ثانیهٔ زنده'&&bossDef.rank==='boss',
 'boss exact name '+(bossDef&&bossDef.name));
const live240=fs.readFileSync('assets/live-fixes-v240.js','utf8');
ok(live240.includes('[[820,1450],[960,1420],[1100,1420],[1240,1450]]'),
 'entrance pack open south apron');
for(const[px,py]of[[820,1450],[960,1420],[1100,1420],[1240,1450]])
 ok(!A.solids(px,py),'entrance spot open clock heart '+px+','+py);
const burnt=ctx.spawnLiving(1,1);
ok(burnt.length>=18,'burnt spawned count '+burnt.length);
ok(burnt.every(e=>!A1.solids(e.homeX,e.homeY)),'burnt homes open');
ok(burnt.filter(e=>A1.solids(e.x,e.y)).length===0,'burnt none spawn in solid');
let paints=0;const texts=[];
const mockCtx=new Proxy({globalAlpha:0},{
 get:(t,k)=>{if(k in t)return t[k];
  if(k==='measureText')return txt=>({width:String(txt).length*9});
  return(...a)=>{if(['fill','stroke','ellipse','arc','fillRect'].includes(k))paints++;
   if(k==='fillText')texts.push(a[0])}},
 set:(t,k,v)=>{t[k]=v;return true}});
const mctx={console,window:{},T:1,scene:'z7_5',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},x:mockCtx,
 drawFrame(){},frame(){},plateReady:()=>false,loadPlate:(im)=>im,Image:class{},
 document:{createElement:()=>({getContext:()=>mockCtx})},
 monsterCategory:()=>'quadruped',performance:{now:()=>0}};
mctx.window=mctx;vm.createContext(mctx);
vm.runInContext(full,mctx);
mctx.drawMonsterFull=()=>false;
mctx.drawLivingMonster({def:bossDef,slot:9,x:1340,y:560,dir:-1,
 state:'idle',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.includes('آخرین ثانیهٔ زنده'),
 'boss exact name plate drawn '+texts.join('|'));
ok(paints>=20,'boss fallback body paint ops '+paints);
texts.length=0;paints=0;
for(let k=0;k<13;k++)
 mctx.drawLivingMonster({def:{name:'فرشتهٔ چرخ‌دندهٔ سقوط‌کرده',region:7,zi:5,slot:0},
  slot:0,x:820+k*8,y:1300,dir:-1,state:'roam',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.filter(t=>t==='فرشتهٔ چرخ‌دندهٔ سقوط‌کرده').length===13,
 'all 13 same-name plates drawn '+texts.length);
ok(paints>=13*20,'fallback body paint ops '+paints);
ok(mockCtx.globalAlpha===1,'fallback alpha restored to 1');
const py=execFileSync('python3',['-c',`
from PIL import Image
for f,rows in [('assets/monsters-r7z5-painted-v278.webp',9),
               ('assets/monsters-r1z1-painted-v263.webp',9)]:
 im=Image.open(f).convert('RGBA')
 print(f,im.size)
 for row in range(rows):
  c=sum(1 for a in im.crop((0,row*192,192,(row+1)*192)).getchannel('A').getdata() if a>20)
  print(row,c)
`],{encoding:'utf8'});
const rows=py.trim().split('\n').filter(l=>/^\d+ \d+$/.test(l))
 .map(l=>+l.split(' ')[1]);
ok(rows.length===18&&rows.every(c=>c>4000),
 'painted r7z5+r1z1 body pixels '+rows.join(','));
ok(idx.includes('2026-12-25-etranom-v1214'),'meta+BUILD v1214');
ok((idx.match(/\?v=1214/g)||[]).length===142,'all 142 assets v1214');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');
/* live v1210 FPS2-6 final6 avg5 worst3 root */
ok(d.includes('live v1210 FPS2-6 root')&&d.includes('6 teeth + 3 spokes'),
 'gear shapes simplify under pressure');
ok(d.includes('lamp glow flat under pressure')&&
 d.includes('house wall flat under pressure')&&
 d.includes('alley gears/glow adapt, flat under pressure'),
 'lamp/house/alley flat under pressure');
ok((d.match(/early rich detail grid adapts/g)||[]).length>=20,
 'early rich detail grids adapt under pressure');
ok(d.includes('richAshHillsDetail1182')&&d.includes('perfScale<.35)?380'),
 'ash hills detail grid severe adapt');
const col=fs.readFileSync('assets/collision-precise-v274.js','utf8');
ok(col.includes('perfScale<.35)?1')&&col.includes('24x per rendered frame'),
 'collision substeps adapt under pressure');
ok(d.includes('time dust view-only, flat under pressure')&&
 d.includes('chasm gears adapt'),'gear bridge particles/chasm adapt');
ok(living.includes('Coalesce substeps inside one frame')&&
 living.includes('_acc1209')&&living.includes('zoneMax1209'),
 'updateLiving coalesced kept');
ok(idx.includes("badge.textContent=older?'FPS —'")&&
 idx.includes('older version text never enters the page'),
 'older badge text never in page');
ok(idx.includes('const simStep=acc>.045?1/24:1/60'),'sim substeps kept');
ok(living.includes('sep1208'),'separation gated kept');
ok(living.includes('panelCalm1201(90000)')&&living.includes('panelCalm1201(20000)'),
 'panel aggro calm kept');
ok(d.includes('v1212 live FPS root')&&d.includes('flat pit + flat glow under pressure'),
 'gear pit flat under pressure kept');
ok(d.includes('v1213 live FPS root')&&d.includes('tower handholds adapt'),
 'tower handholds adapt under pressure');
ok(d.includes('v1214 live v1213 FPS5-7')&&d.includes('clock heart gradients/rings adapt'),
 'clock heart gradients/rings adapt under pressure');
const atlas=fs.readFileSync('assets/world-atlas-v876.js','utf8');
ok(atlas.includes('میدان قارچ‌مادر')&&atlas.includes('TRAVERSAL1201'),
 'atlas traversal label kept');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
