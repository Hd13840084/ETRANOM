import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
for(const n of['richIceBridgeDetail1220','iceLamp1220','snowPine',
 'frozenCamp1190','frozenRuins1190','frozenShrine1190',
 'frozenWatch1190','iceBridge','frozenBand','snowFall',
 'iceShardRock','iceCrystal','frostVent'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));
 return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('TREES1220')>=24,'snow pines '+count('TREES1220'));
ok(count('ROCKS1220')>=12,'ice shard rocks '+count('ROCKS1220'));
ok(count('LANTERNS1220')>=10,'ice lanterns '+count('LANTERNS1220'));
ok(count('CRYSTALS1220')>=8,'ice crystals '+count('CRYSTALS1220'));
ok(count('VENTS1220')>=4,'frost vents '+count('VENTS1220'));
ok(d.includes('اردوگاه طوفان‌روان')&&d.includes('ویرانهٔ پل‌بانان یخین')&&
 d.includes('زیارتگاه دروازهٔ طوفان')&&d.includes('کلبهٔ دیده‌بانی پل یخین'),'labels');
ok(d.includes('snow motes, view only'),'snow particles');
ok(living.includes('homes1220')&&living.includes('Ice Bridge homes'),
 'ice bridge homes');
ok(living.includes('homes1219')&&living.includes('homes1185b'),'prior homes kept');
ok(full.includes('visibleMonsterFallback1183'),'visible fallback body');
ok(full.includes('monsterPlate1189'),'exact monster name/health plate');
ok(d.includes('iceBridge()'),'ice bridge drawn');
const monstersAll=fs.readFileSync('assets/monsters-all-v215.js','utf8');
const ctx={console,window:{},T:1,scene:'z9_1',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},fa:n=>String(n),
 monsterAtlas:()=>'atlas',loadPlate:(im)=>im,Image:class{},
 drawRegionScene(){},solidAt:()=>false,
 sceneInfo:()=>({r:8,zi:1,kind:'zone'}),
 REGIONS:[{zones:['جنگل سوخته']},{zones:[]},{zones:[]},{zones:[]},
  {zones:[]},{zones:[]},{zones:[]},{zones:[]},
  {zones:['دروازه طوفان یخین']}],
 near:null,compPos:null,BOSS_ROOM_POS:{mini:[1024,410]},
 drawBossGateDoor(){},placeNpcs:()=>[],remotePlayers:new Map(),
 drawNpc(){},drawRemotePlayer(){},drawHeroRing(){},drawHero(){},
 drawCompanion(){},mobCount:()=>0,defeatedMobs:{},MOB_POINTS:[],
 sceneSize:()=>2048,sceneName:()=>'',findNear(){},interact(){},
 moveHero(){},drawSettlement(){},battle:null,panelOpen:false,
 authOpen:false,S:{lv:3},zoneObj:()=>({lv:81,lvMax:90}),
 x:new Proxy({},{get:()=>()=>{},set:()=>true})};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(monstersAll,ctx);
vm.runInContext(living,ctx);
vm.runInContext(d,ctx);
const areas=ctx.window.__dangerSeparate1161.areas;
const A=areas.z9_1,A1=areas.z1_1;
for(const[px,py]of[[1024,1520],[1024,1320],[1024,1120],[1024,1040],
 [1024,960],[1024,800],[1024,640],[680,1660],[1370,1660],[360,900],
 [1690,900],[850,1620],[1200,1620],[760,1420],[1290,1420],
 [760,560],[1290,560],[800,300],[1250,300]])
 ok(!A.solids(px,py),'bridge/path open '+px+','+py);
ok(A.solids(400,1040)&&A.solids(1600,1040)&&A.solids(700,1040)&&A.solids(1350,1040),
 'storm chasm beside bridge solid');
ok(A.solids(914,902)&&A.solids(1134,902)&&A.solids(914,1178)&&A.solids(1134,1178),
 'bridge towers solid');
ok(A.solids(430,1640)&&A.solids(430,442)&&A.solids(1720,540)&&A.solids(1620,1640),
 'camp/shrine/watch/ruins footprints solid');
ok(A.solids(620,650)&&A.solids(1430,660)&&A.solids(560,1470)&&A.solids(1500,1490),
 'ice crystals solid');
ok(A.solids(900,1700)&&A.solids(880,1260),'ice lanterns solid');
ok(A.solids(220,320)&&A.solids(330,520)&&A.solids(840,1740),'snow pine/shard rock/crate solid');
ok(A.solids(620,1320)&&A.solids(1450,760)&&A.solids(600,620)&&A.solids(1448,1420),
 'frost vents solid');
const mobs=ctx.spawnLiving(9,1);
ok(mobs.length>=18,'ice bridge spawned count '+mobs.length);
ok(mobs.every(e=>e.def&&e.def.name),'ice bridge defs named');
ok(mobs.every(e=>!A.solids(e.homeX,e.homeY)),'ice bridge homes open');
const inSolid=mobs.filter(e=>A.solids(e.x,e.y));
ok(inSolid.length===0,'ice bridge none spawn in solid '+inSolid.length+
 ' '+inSolid.map(e=>[Math.round(e.x),Math.round(e.y)]).join(' '));
const near=(list,px,py,r)=>list.filter(e=>Math.hypot(e.x-px,e.y-py)<r).length;
ok(near(mobs,1024,1520,620)>=6,'ice bridge near entrance '+near(mobs,1024,1520,620));
const names=[...new Set(mobs.map(e=>e.def.name))];
ok(names.includes('گرگ سپیدطوفان')&&names.includes('نگهبان یخ‌شکسته'),
 'exact source names '+names.join(','));
const miniDef=ctx.livingMonsterDef(9,1,8);
ok(miniDef&&miniDef.name==='سردار دروازهٔ یخین',
 'miniboss exact name '+(miniDef&&miniDef.name));
const live240=fs.readFileSync('assets/live-fixes-v240.js','utf8');
ok(live240.includes('[[820,1450],[960,1420],[1100,1420],[1240,1450]]'),
 'entrance pack open south apron');
for(const[px,py]of[[820,1450],[960,1420],[1100,1420],[1240,1450]])
 ok(!A.solids(px,py),'entrance spot open ice bridge '+px+','+py);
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
const mctx={console,window:{},T:1,scene:'z9_1',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},x:mockCtx,
 drawFrame(){},frame(){},plateReady:()=>false,loadPlate:(im)=>im,Image:class{},
 document:{createElement:()=>({getContext:()=>mockCtx})},
 monsterCategory:()=>'quadruped',performance:{now:()=>0}};
mctx.window=mctx;vm.createContext(mctx);
vm.runInContext(full,mctx);
mctx.drawMonsterFull=()=>false;
mctx.drawLivingMonster({def:miniDef,slot:8,x:1024,y:760,dir:-1,
 state:'idle',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.includes('سردار دروازهٔ یخین'),
 'miniboss exact name plate drawn '+texts.join('|'));
ok(paints>=20,'miniboss fallback body paint ops '+paints);
texts.length=0;paints=0;
for(let k=0;k<13;k++)
 mctx.drawLivingMonster({def:{name:'گرگ سپیدطوفان',region:9,zi:1,slot:0},
  slot:0,x:820+k*8,y:1300,dir:-1,state:'roam',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.filter(t=>t==='گرگ سپیدطوفان').length===13,
 'all 13 same-name plates drawn '+texts.length);
ok(paints>=13*20,'fallback body paint ops '+paints);
ok(mockCtx.globalAlpha===1,'fallback alpha restored to 1');
const py=execFileSync('python3',['-c',`
from PIL import Image
for f,rows in [('assets/monsters-r9z1-painted-v281.webp',9),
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
 'painted r9z1+r1z1 body pixels '+rows.join(','));
ok(idx.includes('2026-12-25-etranom-v1220'),'meta+BUILD v1220');
ok((idx.match(/\?v=1220/g)||[]).length===142,'all 142 assets v1220');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');
ok(idx.includes('v1220 live v1219 first load badge FPS-only')&&
 idx.includes("badge.textContent='FPS — • '+want[0]+' ⟳'")&&
 idx.includes('__badgeWant1220'),
 'older build badge wanted version updating mark first paint');
ok(idx.includes('<div id="fps" style="visibility:visible">FPS —</div>'),
 'FPS badge visible first paint');
ok(idx.includes("badge.textContent=older?'FPS — • '+want[0]+' ⟳'")&&
 idx.includes('older text still never enters the page'),
 'older badge text never in page, wanted version shown');
ok(d.includes('v1220 storm chasm gradients/glow adapt')&&
 d.includes('chasm glow flat under pressure')&&
 d.includes('snow sparse under pressure')&&
 d.includes('ice lamp glow flat under pressure')&&
 d.includes('richIceBridgeDetail1220'),
 'storm chasm FPS guard, badge kept');
ok(d.includes('v1219 live v1218 badge exact FPS96-103 avg93-102 worst72')&&
 d.includes('molten heart gradients/spiral/rings adapt'),
 'molten heart adapt kept');
const v290=fs.readFileSync('assets/live-faults-v290.js','utf8');
ok(v290.includes('v1220 deferred writer keeps wanted version')&&
 v290.includes("__badgeWant1220||('v'+buildN)"),
 'deferred badge writer wanted version updating mark');
ok(living.includes('Coalesce substeps inside one frame')&&
 living.includes('_acc1209')&&living.includes('zoneMax1209'),
 'updateLiving coalesced kept');
ok(idx.includes('const simStep=acc>.045?1/24:1/60'),'sim substeps kept');
ok(living.includes('sep1208'),'separation gated kept');
ok(living.includes('panelCalm1201(90000)')&&living.includes('panelCalm1201(20000)'),
 'panel aggro calm kept');
const atlas=fs.readFileSync('assets/world-atlas-v876.js','utf8');
ok(atlas.includes('TRAVERSAL1201'),'atlas traversal label kept');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
