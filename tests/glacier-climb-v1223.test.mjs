import fs from 'node:fs';import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
const mas=fs.readFileSync('assets/region-masterpiece-v809.js','utf8');
for(const n of['richGlacierDetail1223','iceLamp1220','snowPine','frozenCamp1190',
 'frozenRuins1190','frozenShrine1190','frozenWatch1190','glacierMassif',
 'snowFall','iceShardRock','iceCrystal','frostVent'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));
 return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('TREES1223')>=24,'snow pines '+count('TREES1223'));
ok(count('ROCKS1223')>=12,'ice shard rocks '+count('ROCKS1223'));
ok(count('LANTERNS1223')>=10,'ice lanterns '+count('LANTERNS1223'));
ok(count('CRYSTALS1223')>=8,'ice crystals '+count('CRYSTALS1223'));
ok(count('VENTS1223')>=4,'frost vents '+count('VENTS1223'));
ok(d.includes('اردوگاه یخچال‌روان')&&d.includes('ویرانهٔ شوالیه‌های خاموش')&&
 d.includes('زیارتگاه مقبرهٔ خاموش')&&d.includes('کلبهٔ دیده‌بانی یخچال'),'labels');
ok(d.includes('snow motes, view only'),'snow particles');
ok(living.includes('homes1223')&&living.includes('Glacier Climb homes'),'glacier homes');
ok(living.includes('homes1220')&&living.includes('homes1185b'),'prior homes kept');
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
ok(full.includes('full readable body')&&full.includes('plate never huge slab')&&
 full.includes('plate with body offscreen: skip'),'readable bodies/plates, offscreen plate skipped');
ok(idx.includes('large canvas starts readable')&&mas.includes('spawn list once per frame')&&
 d.includes('glacier tier strokes sparse')&&d.includes('silent tomb glow flat'),'FPS guards');
const monstersAll=fs.readFileSync('assets/monsters-all-v215.js','utf8');
const ctx={console,window:{},T:1,scene:'z9_2',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},fa:n=>String(n),
 monsterAtlas:()=>'atlas',loadPlate:im=>im,Image:class{},
 drawRegionScene(){},solidAt:()=>false,
 sceneInfo:()=>({r:9,zi:2,kind:'zone'}),
 REGIONS:Array.from({length:10},()=>({zones:['a','b','c','d','e']})),
 near:null,compPos:null,BOSS_ROOM_POS:{mini:[1024,410]},
 drawBossGateDoor(){},placeNpcs:()=>[],remotePlayers:new Map(),
 drawNpc(){},drawRemotePlayer(){},drawHeroRing(){},drawHero(){},
 drawCompanion(){},mobCount:()=>0,defeatedMobs:{},MOB_POINTS:[],
 sceneSize:()=>2048,sceneName:()=>'',findNear(){},interact(){},
 moveHero(){},drawSettlement(){},battle:null,panelOpen:false,
 authOpen:false,S:{lv:3},zoneObj:()=>({lv:83,lvMax:84}),
 x:new Proxy({},{get:()=>()=>{},set:()=>true})};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(monstersAll,ctx);vm.runInContext(living,ctx);vm.runInContext(d,ctx);
const areas=ctx.window.__dangerSeparate1161.areas;
const A=areas.z9_2,A1=areas.z1_1;
for(const[px,py]of[[1024,1520],[1024,1320],[1024,1120],[1024,1040],
 [918,968],[1046,756],[826,612],[860,520],[800,300],[1250,300],
 [850,1620],[1200,1620],[760,1420],[1290,1420],[760,1180],[1290,1180],
 [680,1660],[1370,1660],[360,900],[1690,900]])
 ok(!A.solids(px,py),'climb/path open '+px+','+py);
ok(A.solids(650,700)&&A.solids(1400,700)&&A.solids(600,900)&&A.solids(1450,900),
 'glacier body beside climb solid');
ok(A.solids(1024,462),'silent tomb mouth solid');
ok(A.solids(430,1640)&&A.solids(430,442)&&A.solids(1720,540)&&A.solids(1620,1640),
 'camp/shrine/watch/ruins footprints solid');
ok(A.solids(300,600)&&A.solids(1750,660)&&A.solids(560,1470)&&A.solids(1500,1490),
 'ice crystals solid');
ok(A.solids(900,1700)&&A.solids(880,1180),'ice lanterns solid');
ok(A.solids(220,320)&&A.solids(330,520)&&A.solids(840,1740),'snow pine/shard rock/crate solid');
ok(A.solids(620,1320)&&A.solids(1450,1320)&&A.solids(360,1120)&&A.solids(1690,1120),
 'frost vents solid');
const mobs=ctx.spawnLiving(9,2);
ok(mobs.length>=18,'glacier spawned count '+mobs.length);
ok(mobs.every(e=>e.def&&e.def.name),'glacier defs named');
ok(mobs.every(e=>!A.solids(e.homeX,e.homeY)),'glacier homes open');
const inSolid=mobs.filter(e=>A.solids(e.x,e.y));
ok(inSolid.length===0,'glacier none spawn in solid '+inSolid.length+
 ' '+inSolid.map(e=>[Math.round(e.x),Math.round(e.y)]).join(' '));
const near=(list,px,py,r)=>list.filter(e=>Math.hypot(e.x-px,e.y-py)<r).length;
ok(near(mobs,1024,1520,620)>=6,'glacier near entrance '+near(mobs,1024,1520,620));
const names=[...new Set(mobs.map(e=>e.def.name))];
ok(names.includes('شوالیهٔ یخ‌زده')&&names.includes('بانوی مقبرهٔ سرد'),
 'exact source names '+names.join(','));
const miniDef=ctx.livingMonsterDef(9,2,8);
ok(miniDef&&miniDef.name==='فرماندهٔ شوالیه‌های خاموش',
 'miniboss exact name '+(miniDef&&miniDef.name));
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
const mctx={console,window:{},T:1,scene:'z9_2',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},x:mockCtx,
 drawFrame(){},frame(){},plateReady:()=>false,loadPlate:im=>im,Image:class{},
 document:{createElement:()=>({getContext:()=>mockCtx})},
 monsterCategory:()=>'humanoid',performance:{now:()=>0},
 viewBox:{x0:0,x1:2048,y0:0,y1:2027}};
mctx.window=mctx;vm.createContext(mctx);
vm.runInContext(full,mctx);
mctx.drawMonsterFull=()=>false;
mctx.drawLivingMonster({def:miniDef,slot:8,x:1024,y:760,dir:-1,
 state:'idle',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.includes('فرماندهٔ شوالیه‌های خاموش'),
 'miniboss exact name plate drawn '+texts.join('|'));
ok(paints>=20,'miniboss fallback body paint ops '+paints);
texts.length=0;paints=0;
for(let k=0;k<13;k++)
 mctx.drawLivingMonster({def:{name:'شوالیهٔ یخ‌زده',region:9,zi:2,slot:0},
  slot:0,x:820+k*8,y:1300,dir:-1,state:'roam',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.filter(t=>t==='شوالیهٔ یخ‌زده').length===13,
 'all 13 same-name plates drawn '+texts.length);
ok(paints>=13*20,'fallback body paint ops '+paints);
const py=execFileSync('python3',['-c',`
from PIL import Image
for f,rows in [('assets/monsters-r9z2-painted-v281.webp',9),
               ('assets/monsters-r1z1-painted-v263.webp',9)]:
 im=Image.open(f).convert('RGBA');print(f,im.size)
 for row in range(rows):
  c=sum(1 for a in im.crop((0,row*192,192,(row+1)*192)).getchannel('A').getdata() if a>20)
  print(row,c)
`],{encoding:'utf8'});
const rows=py.trim().split('\n').filter(l=>/^\d+ \d+$/.test(l)).map(l=>+l.split(' ')[1]);
ok(rows.length===18&&rows.every(c=>c>4000),'painted r9z2+r1z1 body pixels '+rows.join(','));
ok(idx.includes('2026-12-25-etranom-v1223'),'meta+BUILD v1223');
ok((idx.match(/\?v=1223/g)||[]).length===142,'all 142 assets v1223');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
