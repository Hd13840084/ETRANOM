import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
for(const n of['richCrystalDetail1206','sporeCamp1205','sporeRuins1205',
 'sporeShrine1205','sporeWatch1205','sporeSteps','crystalPool',
 'sporeVent','glowMushroom','glowCrystal','rootRock','willow'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));
 return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('MUSH1206')>=24,'glow mushrooms '+count('MUSH1205'));
ok(count('WILLOWS1206')>=6,'willows '+count('WILLOWS1205'));
ok(count('ROCKS1206')>=12,'root rocks '+count('ROCKS1205'));
ok(count('LANTERNS1206')>=10,'lanterns '+count('LANTERNS1205'));
ok(count('CRYSTALS1206')>=8,'glow crystals '+count('CRYSTALS1205'));
ok(count('VENTS1206')>=4,'spore vents '+count('VENTS1205'));
ok(d.includes('اردوگاه بلورروان')&&d.includes('زیارتگاه بلور خوابیده')&&
 d.includes('کلبهٔ دیده‌بانی برکهٔ بلور')&&d.includes('ویرانهٔ تالاربانان'),'labels');
ok(d.includes('crystal motes, view only'),'spore particles');
ok(d.includes('FPS spore particles adapt'),'spore drift adapts for FPS');
ok(living.includes('homes1206')&&living.includes('Crystal Pool homes'),
 'crystal pool homes');
ok(living.includes('homes1204')&&living.includes('homes1185b'),'prior homes kept');
ok(full.includes('visibleMonsterFallback1183'),'visible fallback body');
ok(full.includes('monsterPlate1189'),'exact monster name/health plate');
const monstersAll=fs.readFileSync('assets/monsters-all-v215.js','utf8');
const ctx={console,window:{},T:1,scene:'z6_2',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},fa:n=>String(n),
 monsterAtlas:()=>'atlas',loadPlate:(im)=>im,Image:class{},
 drawRegionScene(){},solidAt:()=>false,
 sceneInfo:()=>({r:6,zi:2,kind:'zone'}),
 REGIONS:[{zones:['جنگل سوخته']},{zones:[]},{zones:[]},{zones:[]},{zones:[]},
  {zones:['ورودی هاگ‌زار','تالار بلورهای خوابیده']}],
 near:null,compPos:null,BOSS_ROOM_POS:{mini:[1024,410]},
 drawBossGateDoor(){},placeNpcs:()=>[],remotePlayers:new Map(),
 drawNpc(){},drawRemotePlayer(){},drawHeroRing(){},drawHero(){},
 drawCompanion(){},mobCount:()=>0,defeatedMobs:{},MOB_POINTS:[],
 sceneSize:()=>2048,sceneName:()=>'',findNear(){},interact(){},
 moveHero(){},drawSettlement(){},battle:null,panelOpen:false,
 authOpen:false,S:{lv:3},zoneObj:()=>({lv:51,lvMax:60}),
 x:new Proxy({},{get:()=>()=>{},set:()=>true})};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(monstersAll,ctx);
vm.runInContext(living,ctx);
vm.runInContext(d,ctx);
const areas=ctx.window.__dangerSeparate1161.areas;
const A=areas.z6_2,A1=areas.z1_1;
for(const[px,py]of[[1024,1520],[1024,1300],[1024,1186],[896,1086],
 [1032,986],[890,886],[1016,786],[1024,690],[680,1660],[1370,1660],
 [360,1330],[1690,1330],[620,460],[1500,460]])
 ok(!A.solids(px,py),'cap/path open '+px+','+py);
ok(A.solids(700,986)&&A.solids(1350,986)&&A.solids(420,820)&&A.solids(1620,820),
 'pool beside caps solid');
ok(A.solids(430,1640)&&A.solids(430,442)&&A.solids(1720,480)&&A.solids(1620,1640),
 'camp/shrine/watch/ruins footprints solid');
ok(A.solids(620,1480)&&A.solids(1428,1480),'glow crystals solid');
ok(A.solids(620,1340)&&A.solids(1450,1340),'spore vents solid');
ok(A.solids(220,320)&&A.solids(300,820)&&A.solids(220,900),
 'mushroom/root rock/willow solid');
const mobs=ctx.spawnLiving(6,2);
ok(mobs.length>=18,'crystal pool spawned count '+mobs.length);
ok(mobs.every(e=>e.def&&e.def.name),'crystal pool defs named');
const land=mobs.filter(e=>e.slot!==1),aqua=mobs.filter(e=>e.slot===1);
ok(land.every(e=>!A.solids(e.homeX,e.homeY)),'crystal pool land homes open');
ok(aqua.length>=2&&aqua.every(e=>e.homeY>650&&e.homeY<1230),
 'crystal-back toads live in pool '+aqua.length);
const CAPS=[[1024,1186],[896,1086],[1032,986],[890,886],[1016,786],[1024,690]];
ok(aqua.every(e=>CAPS.every(c=>Math.hypot(e.homeX-c[0],e.homeY-c[1])>200)),
 'pool toads away from caps');
ok(aqua.every(e=>e.y>650&&e.y<1230),'pool toads spawn in pool');
const inSolid=land.filter(e=>A.solids(e.x,e.y));
ok(inSolid.length===0,'crystal pool land none spawn in solid '+inSolid.length+
 ' '+inSolid.map(e=>[Math.round(e.x),Math.round(e.y)]).join(' '));
const near=(list,px,py,r)=>list.filter(e=>Math.hypot(e.x-px,e.y-py)<r).length;
ok(near(mobs,1024,1520,620)>=6,'crystal pool near entrance '+near(mobs,1024,1520,620));
const names=[...new Set(mobs.map(e=>e.def.name))];
ok(names.includes('خفاش بلوربال')&&names.includes('وزغ بلورپشت'),
 'exact source names '+names.join(','));
const miniDef=ctx.livingMonsterDef(6,2,8);
ok(miniDef&&miniDef.name==='نگهبان تالار بلور'&&miniDef.rank==='miniboss',
 'miniboss exact name '+(miniDef&&miniDef.name));
for(const[px,py]of[[820,1300],[960,1240],[1100,1240],[1240,1300]])
 ok(!A.solids(px,py),'entrance pack spot open crystal pool '+px+','+py);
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
const mctx={console,window:{},T:1,scene:'z6_1',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},x:mockCtx,
 drawFrame(){},frame(){},plateReady:()=>false,loadPlate:(im)=>im,Image:class{},
 document:{createElement:()=>({getContext:()=>mockCtx})},
 monsterCategory:()=>'quadruped',performance:{now:()=>0}};
mctx.window=mctx;vm.createContext(mctx);
vm.runInContext(full,mctx);
mctx.drawMonsterFull=()=>false;
mctx.drawLivingMonster({def:miniDef,slot:8,x:1024,y:760,dir:-1,
 state:'idle',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.includes('نگهبان تالار بلور'),
 'miniboss exact name plate drawn '+texts.join('|'));
ok(paints>=20,'miniboss fallback body paint ops '+paints);
texts.length=0;paints=0;
for(let k=0;k<13;k++)
 mctx.drawLivingMonster({def:{name:'خفاش بلوربال',region:6,zi:2,slot:0},
  slot:0,x:820+k*8,y:1300,dir:-1,state:'roam',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.filter(t=>t==='خفاش بلوربال').length===13,
 'all 13 same-name plates drawn '+texts.length);
ok(paints>=13*20,'fallback body paint ops '+paints);
ok(mockCtx.globalAlpha===1,'fallback alpha restored to 1');
const py=execFileSync('python3',['-c',`
from PIL import Image
for f,rows in [('assets/monsters-r6z2-painted-v276.webp',9),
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
 'painted r6z2+r1z1 body pixels '+rows.join(','));
ok(idx.includes('2026-12-25-etranom-v1206'),'meta+BUILD v1206');
ok((idx.match(/\?v=1206/g)||[]).length===142,'all 142 assets v1206');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');
/* live v1205 badge+FPS fixes */
ok(idx.includes("badge.textContent=older?'FPS —'")&&
 idx.includes('older version text never enters the page'),
 'older badge text never in page');
ok(idx.includes("window.__badgeOlder1203?'':' • '"),
 'frame updater never writes older version');
ok(idx.includes('perfScale=(innerWidth*innerHeight>1200000?.22:.38)'),
 'fps starts severe light (live v1205 FPS6-11 avg5-8 worst4-5)');
ok(idx.includes('scale<.5?160000')&&idx.includes('floor=large?.18:.26'),
 'fps severe budget/floor');
ok(idx.includes('if(f<18&&perfEma1121<28'),'fps adapts immediately');
ok(d.includes('perfScale<.62)?300:176')&&d.includes('step1206')&&d.includes('perfScale<.62)?220:150'),
 'detail/ground grids coarser when struggling');
ok(living.includes('panelCalm1201(90000)')&&living.includes('panelCalm1201(20000)'),
 'panel aggro calm kept');
const atlas=fs.readFileSync('assets/world-atlas-v876.js','utf8');
ok(atlas.includes('کلاهک‌های شناور برکهٔ بلور')&&atlas.includes('TRAVERSAL1201'),
 'atlas traversal label crystal pool caps');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
