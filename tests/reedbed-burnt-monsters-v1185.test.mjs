import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
for(const n of['richReedDetail1185','swampRock1185','reedCamp1185',
 'reedRuins1185','reedShrine1185','reedWatch1185'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));
 return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('TREES1185')>=24,'willows '+count('TREES1185'));
ok(count('ROCKS1185')>=12,'rocks');
ok(count('LANTERNS1185')>=10,'lanterns');
ok(count('POOLS1185')>=3,'extra pools');
ok(d.includes('اردوگاه نیزارپیمایان')&&d.includes('ویرانهٔ غرق‌شدهٔ نیزار')&&
 d.includes('زیارتگاه پژواک نیزار')&&d.includes('کلبهٔ دیده‌بانی نیزار'),'labels');
ok(living.includes('homes1185b')&&living.includes('Burnt Forest homes'),
 'burnt homes');
ok(living.includes('Reedbed homes'),'reedbed homes');
ok(living.includes('bad1185'),'roam target vs area solids');
ok(full.includes('visibleMonsterFallback1183'),'visible fallback body');
ok(!full.includes("if(!ok)label(e.x,e.y-60"),'never name-only monster');
/* actual danger solids + actual spawnLiving */
const monstersAll=fs.readFileSync('assets/monsters-all-v215.js','utf8');
const ctx={console,window:{},T:1,scene:'z1_1',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},fa:n=>String(n),
 monsterAtlas:()=>'atlas',loadPlate:(im)=>im,Image:class{},
 drawRegionScene(){},solidAt:()=>false,
 sceneInfo:()=>({r:1,zi:1,kind:'zone'}),
 REGIONS:[{zones:['جنگل سوخته']},{zones:['نیزار نجواگر']}],
 near:null,compPos:null,BOSS_ROOM_POS:{mini:[1024,410]},
 drawBossGateDoor(){},placeNpcs:()=>[],remotePlayers:new Map(),
 drawNpc(){},drawRemotePlayer(){},drawHeroRing(){},drawHero(){},
 drawCompanion(){},mobCount:()=>0,defeatedMobs:{},MOB_POINTS:[],
 sceneSize:()=>2048,sceneName:()=>'',findNear(){},interact(){},
 moveHero(){},drawSettlement(){},battle:null,panelOpen:false,
 authOpen:false,S:{lv:3},zoneObj:()=>({lv:1}),
 x:new Proxy({},{get:()=>()=>{},set:()=>true})};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(monstersAll,ctx);
vm.runInContext(living,ctx);
vm.runInContext(d,ctx);
const areas=ctx.window.__dangerSeparate1161.areas;
const A1=areas.z1_1,A2=areas.z2_1;
/* Burnt Forest: actual spawned count, none in solids, visible packs */
const burnt=ctx.spawnLiving(1,1);
ok(burnt.length>=18,'burnt spawned count '+burnt.length);
ok(burnt.every(e=>e.def&&e.def.name),'burnt defs named');
const burntSolid=burnt.filter(e=>A1.solids(e.x,e.y));
ok(burntSolid.length===0,'burnt none spawn in solid '+burntSolid.length);
ok(burnt.every(e=>!A1.solids(e.homeX,e.homeY)),'burnt homes open');
const near=(list,px,py,r)=>list.filter(e=>Math.hypot(e.x-px,e.y-py)<r).length;
ok(near(burnt,1024,1520,620)>=6,'burnt near entrance '+near(burnt,1024,1520,620));
ok(near(burnt,430,1548,620)>=2,'burnt near camp '+near(burnt,430,1548,620));
ok(near(burnt,1606,1450,620)>=2,'burnt near ruins '+near(burnt,1606,1450,620));
ok(near(burnt,420,1240,620)>=2,'burnt near shrine '+near(burnt,420,1240,620));
ok(burnt.every(e=>!(e.y>946&&e.y<1154&&Math.abs(e.x-1024)>52)),
 'burnt none in ravine');
/* Reedbed solids/traversal */
ok(A2.solids(520,1320),'reed pool solid');
ok(!A2.solids(830,1450),'boardwalk open');
ok(!A2.solids(1240,1640)&&!A2.solids(1360,1660),'camp spur open');
ok(!A2.solids(1380,620),'shrine spur open');
ok(!A2.solids(500,1500)&&!A2.solids(500,1020),'ruins/hut spurs open');
ok(A2.solids(1620,1610)&&A2.solids(340,500)&&A2.solids(1620,574)&&
 A2.solids(360,900),'camp/ruins/shrine/hut footprints solid');
ok(!A2.solids(1024,1700)&&!A2.solids(1024,1160)&&!A2.solids(1024,600),
 'main boardwalk open');
const reed=ctx.spawnLiving(2,1);
ok(reed.length>=18,'reed spawned count '+reed.length);
ok(reed.every(e=>!A2.solids(e.homeX,e.homeY)),'reed homes open');
ok(near(reed,1024,1520,620)>=4,'reed near entrance '+near(reed,1024,1520,620));
/* actual JS draw: atlas unavailable -> fallback body paints */
let paints=0;
const mockCtx=new Proxy({globalAlpha:0},{get:(t,k)=>{
 if(k in t)return t[k];
 return(...a)=>{if(['fill','stroke','ellipse','arc','fillRect'].includes(k))paints++}},
 set:(t,k,v)=>{t[k]=v;return true}});
const mctx={console,window:{},T:1,scene:'z1_1',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},x:mockCtx,
 drawFrame(){},frame(){},plateReady:()=>false,loadPlate:(im)=>im,Image:class{},
 document:{createElement:()=>({getContext:()=>mockCtx})},
 monsterCategory:()=>'quadruped',performance:{now:()=>0}};
mctx.window=mctx;vm.createContext(mctx);
vm.runInContext(full,mctx);
mctx.drawMonsterFull=()=>false;
mctx.drawLivingMonster({def:{name:'گرگ خاکستری سوخته',region:1,zi:1,slot:2},
 slot:2,x:960,y:1240,dir:-1,state:'roam',phase:.25,alert:0,atkT:0});
ok(paints>=20,'burnt fallback actual paint ops '+paints);
ok(mockCtx.globalAlpha===1,'fallback alpha restored to 1');
/* actual atlas pixels: rows 0-8 (slots) designed bodies, both areas */
const py=execFileSync('python3',['-c',`
from PIL import Image
for f in ['assets/monsters-r1z1-painted-v263.webp',
          'assets/monsters-r2z1-painted-v264.webp']:
 im=Image.open(f).convert('RGBA')
 print(f,im.size)
 for row in range(9):
  c=sum(1 for a in im.crop((0,row*192,192,(row+1)*192)).getchannel('A').getdata() if a>20)
  print(row,c)
`],{encoding:'utf8'});
const rows=py.trim().split('\n').filter(l=>/^\d+ \d+$/.test(l))
 .map(l=>+l.split(' ')[1]);
ok(rows.length===18&&rows.every(c=>c>4000),
 'painted r1z1+r2z1 body pixels '+rows.join(','));
const idx=fs.readFileSync('index.html','utf8');
ok(idx.includes('2026-12-25-etranom-v1185'),'meta+BUILD v1185');
ok((idx.match(/\?v=1185/g)||[]).length===142,'all 142 assets v1185');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
