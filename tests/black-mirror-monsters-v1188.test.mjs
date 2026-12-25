import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const live240=fs.readFileSync('assets/live-fixes-v240.js','utf8');
for(const n of['richMirrorDetail1188','mirrorCamp1188',
 'mirrorShrine1188','mirrorWatch1188','mirrorRuins1188'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));
 return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('TREES1188')>=24,'willows '+count('TREES1188'));
ok(count('ROCKS1188')>=12,'rocks');
ok(count('LANTERNS1188')>=10,'lanterns');
ok(count('POOL4')>=4,'black pools');
ok(d.includes('wet mud slide channels')&&d.includes('CLIMB4'),'mud climb and slides');
ok(d.includes('اردوگاه آینه‌پیمایان')&&d.includes('زیارتگاه آینهٔ سیاه')&&
 d.includes('کلبهٔ دیده‌بانی آینه')&&d.includes('ویرانهٔ آینهٔ سیاه'),'labels');
ok(living.includes('homes1188')&&living.includes('Black Mirror homes'),
 'black mirror homes');
ok(living.includes('homes1187')&&living.includes('homes1185b'),'prior homes kept');
ok(full.includes('visibleMonsterFallback1183'),'visible fallback body');
ok(!full.includes("if(!ok)label(e.x,e.y-60"),'never name-only monster');
const monstersAll=fs.readFileSync('assets/monsters-all-v215.js','utf8');
const ctx={console,window:{},T:1,scene:'z2_4',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},fa:n=>String(n),
 monsterAtlas:()=>'atlas',loadPlate:(im)=>im,Image:class{},
 drawRegionScene(){},solidAt:()=>false,
 sceneInfo:()=>({r:2,zi:4,kind:'zone'}),
 REGIONS:[{zones:['جنگل سوخته']},{zones:['نیزار نجواگر','ویرانه غرق‌شده','جنگل ریشه شناور','دریاچه آینه سیاه']}],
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
const A=areas.z2_4,A1=areas.z1_1;
ok(A.solids(620,760)&&A.solids(1428,760)&&A.solids(700,900)&&A.solids(1350,900),
 'slope and slide channels solid');
ok(!A.solids(1024,1010)&&!A.solids(806,858)&&!A.solids(1032,712)&&
 !A.solids(824,566)&&!A.solids(1024,460),'mud climb and summit open');
ok(A.solids(430,1640)&&A.solids(430,452)&&A.solids(1620,500)&&A.solids(1620,1640),
 'camp/shrine/watch/ruins footprints solid');
ok(!A.solids(680,1660)&&!A.solids(1380,1660)&&!A.solids(660,380)&&!A.solids(1400,380),
 'branch path ends open');
ok(A.solids(520,1280)&&A.solids(1520,1280)&&A.solids(360,1120)&&A.solids(1680,1120),
 'black pools solid');
ok(!A.solids(1024,1700)&&!A.solids(1024,1320)&&!A.solids(1024,1120)&&!A.solids(1024,430),
 'main route open');
const mirror=ctx.spawnLiving(2,4);
ok(mirror.length>=18,'mirror spawned count '+mirror.length);
ok(mirror.every(e=>e.def&&e.def.name),'mirror defs named');
ok(mirror.every(e=>!A.solids(e.homeX,e.homeY)),'mirror homes open');
const mirrorSolid=mirror.filter(e=>A.solids(e.x,e.y));
ok(mirrorSolid.length===0,'mirror none spawn in solid '+mirrorSolid.length+
 ' '+mirrorSolid.map(e=>[Math.round(e.x),Math.round(e.y)]).join(' '));
const near=(list,px,py,r)=>list.filter(e=>Math.hypot(e.x-px,e.y-py)<r).length;
ok(near(mirror,1024,1520,620)>=6,'mirror near entrance '+near(mirror,1024,1520,620));
ok(mirror.every(e=>!(e.x>452&&e.x<1596&&e.y>420&&e.y<1020)),'mirror none on slope');
ok(live240.includes('[[820,1300],[960,1240],[1100,1240],[1240,1300]]'),
 'entrance pack spots present');
for(const[px,py]of[[820,1300],[960,1240],[1100,1240],[1240,1300]]){
 ok(!A.solids(px,py),'entrance spot open mirror '+px+','+py);
 ok(!A1.solids(px,py),'entrance spot open burnt '+px+','+py);}
const burnt=ctx.spawnLiving(1,1);
ok(burnt.length>=18,'burnt spawned count '+burnt.length);
ok(burnt.every(e=>!A1.solids(e.homeX,e.homeY)),'burnt homes open');
const burntSolid=burnt.filter(e=>A1.solids(e.x,e.y));
ok(burntSolid.length===0,'burnt none spawn in solid '+burntSolid.length);
ok(near(burnt,1024,1520,620)>=6,'burnt near entrance '+near(burnt,1024,1520,620));
let paints=0;
const mockCtx=new Proxy({globalAlpha:0},{get:(t,k)=>{
 if(k in t)return t[k];
 return(...a)=>{if(['fill','stroke','ellipse','arc','fillRect'].includes(k))paints++}},
 set:(t,k,v)=>{t[k]=v;return true}});
const mctx={console,window:{},T:1,scene:'z2_4',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},x:mockCtx,
 drawFrame(){},frame(){},plateReady:()=>false,loadPlate:(im)=>im,Image:class{},
 document:{createElement:()=>({getContext:()=>mockCtx})},
 monsterCategory:()=>'quadruped',performance:{now:()=>0}};
mctx.window=mctx;vm.createContext(mctx);
vm.runInContext(full,mctx);
mctx.drawMonsterFull=()=>false;
mctx.drawLivingMonster({def:{name:'قورباغه آینه',region:2,zi:4,slot:1},
 slot:1,x:1024,y:1500,dir:-1,state:'roam',phase:.25,alert:0,atkT:0});
ok(paints>=20,'mirror fallback actual paint ops '+paints);
ok(mockCtx.globalAlpha===1,'fallback alpha restored to 1');
const py=execFileSync('python3',['-c',`
from PIL import Image
for f in ['assets/monsters-r2z4-painted-v264.webp',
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
 'painted r2z4+r1z1 body pixels '+rows.join(','));
const idx=fs.readFileSync('index.html','utf8');
ok(idx.includes('2026-12-25-etranom-v1188'),'meta+BUILD v1188');
ok((idx.match(/\?v=1188/g)||[]).length===142,'all 142 assets v1188');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
