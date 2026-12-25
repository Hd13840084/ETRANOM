import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
for(const n of['richCaveDetail1208','sporeCamp1205','sporeRuins1205',
 'sporeShrine1205','sporeWatch1205','caveWall','glowPool64','caveMouth64',
 'sporeVent','glowMushroom','glowCrystal','rootRock','willow'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));
 return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('MUSH1208')>=24,'glow mushrooms '+count('MUSH1208'));
ok(count('WILLOWS1208')>=6,'willows '+count('WILLOWS1208'));
ok(count('ROCKS1208')>=12,'root rocks '+count('ROCKS1208'));
ok(count('LANTERNS1208')>=10,'lanterns '+count('LANTERNS1208'));
ok(count('CRYSTALS1208')>=8,'glow crystals '+count('CRYSTALS1208'));
ok(count('VENTS1208')>=4,'spore vents '+count('VENTS1208'));
ok(d.includes('اردوگاه غارروان')&&d.includes('زیارتگاه دهانهٔ غار')&&
 d.includes('کلبهٔ دیده‌بانی برکهٔ نورانی')&&d.includes('ویرانهٔ برکه‌بانان'),'labels');
ok(d.includes('cave motes, view only'),'spore particles');
ok(d.includes('FPS severe spore particles adapt'),'spore drift adapts for FPS');
ok(living.includes('homes1208')&&living.includes('Glowing Cave homes'),
 'glowing cave homes');
ok(living.includes('homes1204')&&living.includes('homes1185b'),'prior homes kept');
ok(full.includes('visibleMonsterFallback1183'),'visible fallback body');
ok(full.includes('monsterPlate1189'),'exact monster name/health plate');
const monstersAll=fs.readFileSync('assets/monsters-all-v215.js','utf8');
const ctx={console,window:{},T:1,scene:'z6_4',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},fa:n=>String(n),
 monsterAtlas:()=>'atlas',loadPlate:(im)=>im,Image:class{},
 drawRegionScene(){},solidAt:()=>false,
 sceneInfo:()=>({r:6,zi:4,kind:'zone'}),
 REGIONS:[{zones:['جنگل سوخته']},{zones:[]},{zones:[]},{zones:[]},{zones:[]},
  {zones:['ورودی هاگ‌زار','تالار بلورهای خوابیده','رود سیاه','غار نورانی']}],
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
const A=areas.z6_4,A1=areas.z1_1;
for(const[px,py]of[[1024,1520],[1600,1325],[430,1045],[1600,765],
 [1024,560],[1024,660],[680,1660],[1370,1660],[360,620],[1690,620]])
 ok(!A.solids(px,py),'maze gap/mouth/path open '+px+','+py);
ok(A.solids(800,1325)&&A.solids(1200,1045)&&A.solids(800,765)&&
 A.solids(520,960)&&A.solids(1540,620)&&A.solids(800,500),
 'cave walls, pools and mouth sides solid');
ok(A.solids(430,1640)&&A.solids(430,442)&&A.solids(1720,400)&&A.solids(1620,1640),
 'camp/shrine/watch/ruins footprints solid');
ok(A.solids(620,1480)&&A.solids(1428,1480),'glow crystals solid');
ok(A.solids(620,1400)&&A.solids(1450,1400)&&A.solids(1500,900),'spore vents solid');
ok(A.solids(220,300)&&A.solids(300,820)&&A.solids(180,1040),
 'mushroom/root rock/willow solid');
const mobs=ctx.spawnLiving(6,4);
ok(mobs.length>=18,'glowing cave spawned count '+mobs.length);
ok(mobs.every(e=>e.def&&e.def.name),'glowing cave defs named');
const land=mobs.filter(e=>e.slot!==5),aqua=mobs.filter(e=>e.slot===5);
ok(land.every(e=>!A.solids(e.homeX,e.homeY)),'glowing cave land homes open');
ok(aqua.length>=3&&aqua.every(e=>
  (e.homeX===520&&e.homeY===960)||(e.homeX===1540&&e.homeY===620)),
 'spore snakes live in glowing pools '+aqua.length);
ok(aqua.some(e=>e.homeX===520)&&aqua.some(e=>e.homeX===1540),
 'both pools inhabited');
ok(aqua.every(e=>Math.hypot(e.x-e.homeX,e.y-e.homeY)<70),
 'pool snakes spawn in pools');
const inSolid=land.filter(e=>A.solids(e.x,e.y));
ok(inSolid.length===0,'glowing cave land none spawn in solid '+inSolid.length+
 ' '+inSolid.map(e=>[Math.round(e.x),Math.round(e.y)]).join(' '));
const near=(list,px,py,r)=>list.filter(e=>Math.hypot(e.x-px,e.y-py)<r).length;
ok(near(mobs,1024,1520,620)>=6,'glowing cave near entrance '+near(mobs,1024,1520,620));
const names=[...new Set(mobs.map(e=>e.def.name))];
ok(names.includes('گوزن هاگ‌شاخ')&&names.includes('گرگ قارچ‌پوش')&&
 names.includes('مار سایه‌رو 4'),
 'exact source names '+names.join(','));
const miniDef=ctx.livingMonsterDef(6,4,8);
ok(miniDef&&miniDef.name==='چوپان بیشه نورانی'&&miniDef.rank==='miniboss',
 'miniboss exact name '+(miniDef&&miniDef.name));
for(const[px,py]of[[820,1520],[960,1520],[1100,1520],[820,1620]])
 ok(!A.solids(px,py),'entrance pack spot open glowing cave '+px+','+py);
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
ok(texts.includes('چوپان بیشه نورانی'),
 'miniboss exact name plate drawn '+texts.join('|'));
ok(paints>=20,'miniboss fallback body paint ops '+paints);
texts.length=0;paints=0;
for(let k=0;k<13;k++)
 mctx.drawLivingMonster({def:{name:'گوزن هاگ‌شاخ',region:6,zi:4,slot:0},
  slot:0,x:820+k*8,y:1300,dir:-1,state:'roam',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.filter(t=>t==='گوزن هاگ‌شاخ').length===13,
 'all 13 same-name plates drawn '+texts.length);
ok(paints>=13*20,'fallback body paint ops '+paints);
ok(mockCtx.globalAlpha===1,'fallback alpha restored to 1');
const py=execFileSync('python3',['-c',`
from PIL import Image
for f,rows in [('assets/monsters-r6z4-painted-v276.webp',9),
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
 'painted r6z4+r1z1 body pixels '+rows.join(','));
ok(idx.includes('2026-12-25-etranom-v1208'),'meta+BUILD v1208');
ok((idx.match(/\?v=1208/g)||[]).length===142,'all 142 assets v1208');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');
/* live v1206 badge+FPS fixes */
ok(idx.includes("badge.textContent=older?'FPS —'")&&
 idx.includes('older version text never enters the page'),
 'older badge text never in page');
ok(idx.includes("window.__badgeOlder1203?'':' • '"),
 'frame updater never writes older version');
ok(idx.includes('perfScale=(innerWidth*innerHeight>1200000?.20:.36)'),
 'fps starts severe light (live v1206 FPS9 avg8 worst7)');
ok(idx.includes('scale<.5?140000')&&idx.includes('floor=large?.16:.24'),
 'fps severe budget/floor');
ok(idx.includes('if(f<18&&perfEma1121<28'),'fps adapts immediately');
ok(d.includes('perfScale<.35)?380')&&d.includes('FPS flat cap glow')&&
 d.includes('FPS severe spore particles adapt'),
 'detail/particles/glow coarser and flat when struggling');
ok(idx.includes('const simStep=acc>.045?1/24:1/60')&&
 idx.includes('live FPS7-8 root'),
 'sim substeps no longer repeat moveHero+updateLiving 8x per frame');
ok(living.includes('sep1208')&&living.includes('O(n^2) separation ran every sim substep'),
 'separation gated at low perf');
ok(d.includes('cull actors before closure creation'),
 'actors culled before closure creation');
ok(living.includes('panelCalm1201(90000)')&&living.includes('panelCalm1201(20000)'),
 'panel aggro calm kept');
const atlas=fs.readFileSync('assets/world-atlas-v876.js','utf8');
ok(atlas.includes('غار نورانی و برکه‌ها')&&atlas.includes('TRAVERSAL1201'),
 'atlas traversal label glowing cave pools');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
