import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const live240=fs.readFileSync('assets/live-fixes-v240.js','utf8');
for(const n of['richSunkenDetail1186','sunkenCamp1186',
 'sunkenShrine1186','sunkenWatch1186'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));
 return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('TREES1186')>=24,'willows '+count('TREES1186'));
ok(count('ROCKS1186')>=12,'rocks');
ok(count('LANTERNS1186')>=10,'lanterns');
ok(count('POOLS1186')>=2,'extra pools');
ok(d.includes('اردوگاه ویرانه‌پیمایان')&&d.includes('زیارتگاه پژواک غرق‌شده')&&
 d.includes('کلبهٔ دیده‌بانی ویرانه'),'labels');
ok((d.match(/echoBell\(/g)||[]).length>=6,'echo bells drawn');
ok(living.includes('homes1186')&&living.includes('Sunken Ruins homes'),
 'sunken homes');
ok(living.includes('homes1185b'),'burnt homes kept');
ok(full.includes('visibleMonsterFallback1183'),'visible fallback body');
ok(!full.includes("if(!ok)label(e.x,e.y-60"),'never name-only monster');
/* actual danger solids + actual spawnLiving */
const monstersAll=fs.readFileSync('assets/monsters-all-v215.js','utf8');
const ctx={console,window:{},T:1,scene:'z2_2',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},fa:n=>String(n),
 monsterAtlas:()=>'atlas',loadPlate:(im)=>im,Image:class{},
 drawRegionScene(){},solidAt:()=>false,
 sceneInfo:()=>({r:2,zi:2,kind:'zone'}),
 REGIONS:[{zones:['جنگل سوخته']},{zones:['نیزار نجواگر','ویرانه غرق‌شده']}],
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
const A=areas.z2_2,A1=areas.z1_1;
/* traversal: canal/walls closed, bridge/gaps/paths open */
ok(A.solids(520,1040)&&A.solids(1520,1040),'canal beside bridge solid');
ok(!A.solids(1024,1040)&&!A.solids(1024,920)&&!A.solids(1024,1160),
 'rope bridge centre open');
ok(A.solids(490,730)&&A.solids(1560,730)&&A.solids(460,1350)&&A.solids(1590,1350),
 'sunken walls solid');
ok(!A.solids(1024,730)&&!A.solids(1024,1350),'wall gaps open');
ok(A.solids(430,1640)&&A.solids(1620,452)&&A.solids(1620,1600),
 'camp/shrine/watch footprints solid');
ok(!A.solids(680,1660)&&!A.solids(1400,1660)&&!A.solids(1400,460),
 'branch path ends open');
ok(A.solids(760,560)&&A.solids(1280,1500),'extra pools solid');
ok(A.solids(520,1480)&&A.solids(1520,560)&&A.solids(760,1660)&&A.solids(1280,430),
 'bells solid');
ok(!A.solids(1024,1700)&&!A.solids(1024,1260)&&!A.solids(1024,820)&&!A.solids(1024,500),
 'main route open');
/* Sunken monsters: actual spawned, homes + bodies on open ground */
const sunken=ctx.spawnLiving(2,2);
ok(sunken.length>=18,'sunken spawned count '+sunken.length);
ok(sunken.every(e=>e.def&&e.def.name),'sunken defs named');
ok(sunken.every(e=>!A.solids(e.homeX,e.homeY)),'sunken homes open');
const sunkenSolid=sunken.filter(e=>A.solids(e.x,e.y));
ok(sunkenSolid.length===0,'sunken none spawn in solid '+sunkenSolid.length);
const near=(list,px,py,r)=>list.filter(e=>Math.hypot(e.x-px,e.y-py)<r).length;
ok(near(sunken,1024,1520,620)>=6,'sunken near entrance '+near(sunken,1024,1520,620));
ok(sunken.every(e=>!(e.y>906&&e.y<1174&&Math.abs(e.x-1024)>54)),
 'sunken none in canal');
/* entrance-pack wrapper spots (live-fixes-v240) open in both areas */
ok(live240.includes('[[820,1300],[960,1240],[1100,1240],[1240,1300]]'),
 'entrance pack spots present');
for(const[px,py]of[[820,1300],[960,1240],[1100,1240],[1240,1300]]){
 ok(!A.solids(px,py),'entrance spot open sunken '+px+','+py);
 ok(!A1.solids(px,py),'entrance spot open burnt '+px+','+py);}
/* Burnt Forest regression: Eron said monsters vanished again */
const burnt=ctx.spawnLiving(1,1);
ok(burnt.length>=18,'burnt spawned count '+burnt.length);
ok(burnt.every(e=>!A1.solids(e.homeX,e.homeY)),'burnt homes open');
const burntSolid=burnt.filter(e=>A1.solids(e.x,e.y));
ok(burntSolid.length===0,'burnt none spawn in solid '+burntSolid.length);
ok(near(burnt,1024,1520,620)>=6,'burnt near entrance '+near(burnt,1024,1520,620));
/* actual JS draw: atlas unavailable -> fallback body paints */
let paints=0;
const mockCtx=new Proxy({globalAlpha:0},{get:(t,k)=>{
 if(k in t)return t[k];
 return(...a)=>{if(['fill','stroke','ellipse','arc','fillRect'].includes(k))paints++}},
 set:(t,k,v)=>{t[k]=v;return true}});
const mctx={console,window:{},T:1,scene:'z2_2',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},x:mockCtx,
 drawFrame(){},frame(){},plateReady:()=>false,loadPlate:(im)=>im,Image:class{},
 document:{createElement:()=>({getContext:()=>mockCtx})},
 monsterCategory:()=>'quadruped',performance:{now:()=>0}};
mctx.window=mctx;vm.createContext(mctx);
vm.runInContext(full,mctx);
mctx.drawMonsterFull=()=>false;
mctx.drawLivingMonster({def:{name:'قورباغه مه',region:2,zi:2,slot:1},
 slot:1,x:1024,y:1500,dir:-1,state:'roam',phase:.25,alert:0,atkT:0});
ok(paints>=20,'sunken fallback actual paint ops '+paints);
ok(mockCtx.globalAlpha===1,'fallback alpha restored to 1');
/* actual atlas pixels: rows 0-8 designed bodies, both areas */
const py=execFileSync('python3',['-c',`
from PIL import Image
for f in ['assets/monsters-r2z2-painted-v264.webp',
          'assets/monsters-r1z1-painted-v263.webp']:
 im=Image.open(f).convert('RGBA')
 print(f,im.size)
 for row in range(9):
  c=sum(1 for a in im.crop((0,row*192,192,(row+1)*192)).getchannel('A').getdata() if a>20)
  print(row,c)
`],{encoding:'utf8'});
const rows=py.trim().split('\n').filter(l=>/^\d+ \d+$/.test(l))
 .map(l=>+l.split(' ')[1]);
ok(rows.length===18&&rows.every(c=>c>4000),
 'painted r2z2+r1z1 body pixels '+rows.join(','));
const idx=fs.readFileSync('index.html','utf8');
ok(idx.includes('2026-12-25-etranom-v1186'),'meta+BUILD v1186');
ok((idx.match(/\?v=1186/g)||[]).length===142,'all 142 assets v1186');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
