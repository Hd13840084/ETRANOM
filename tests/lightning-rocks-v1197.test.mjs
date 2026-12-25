import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
for(const n of['richLightningDetail1197','lightningCamp1197','lightningRuins1197',
 'lightningShrine1197','lightningWatch1197','saltSteps','lightningRod','saltPalm','saltCrystal'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));
 return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('PALMS1197')>=24,'palms '+count('PALMS1197'));
ok(count('ROCKS1197')>=12,'salt rocks '+count('ROCKS1197'));
ok(count('LANTERNS1197')>=10,'lanterns '+count('LANTERNS1197'));
ok(count('SALT1197')>=8,'salt crystals '+count('SALT1197'));
ok(count('ROD43')>=4,'lightning rods '+count('ROD43'));
ok(d.includes('اردوگاه برق‌روان')&&d.includes('زیارتگاه نمک و برق')&&
 d.includes('کلبهٔ دیده‌بانی برق')&&d.includes('ویرانهٔ برق‌گیربانان'),'labels');
ok(d.includes('lightning spark and salt motes'),'spark particles');
ok(living.includes('homes1197')&&living.includes('Lightning Rocks homes'),
 'lightning homes');
ok(living.includes("scene==='z4_3'&&e.slot===0"),'aquatic electric eel');
ok(living.includes('homes1196')&&living.includes('homes1185b'),'prior homes kept');
ok(full.includes('visibleMonsterFallback1183'),'visible fallback body');
ok(full.includes('monsterPlate1189'),'exact monster name/health plate');
const monstersAll=fs.readFileSync('assets/monsters-all-v215.js','utf8');
const ctx={console,window:{},T:1,scene:'z4_3',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},fa:n=>String(n),
 monsterAtlas:()=>'atlas',loadPlate:(im)=>im,Image:class{},
 drawRegionScene(){},solidAt:()=>false,
 sceneInfo:()=>({r:4,zi:3,kind:'zone'}),
 REGIONS:[{zones:['جنگل سوخته']},{zones:[]},
  {zones:['گذرگاه یخ‌زده','معدن رها شده آهن','غار بلور سرد','دژ بادگیر','قله آهنین برفی']}],
 near:null,compPos:null,BOSS_ROOM_POS:{mini:[1024,410]},
 drawBossGateDoor(){},placeNpcs:()=>[],remotePlayers:new Map(),
 drawNpc(){},drawRemotePlayer(){},drawHeroRing(){},drawHero(){},
 drawCompanion(){},mobCount:()=>0,defeatedMobs:{},MOB_POINTS:[],
 sceneSize:()=>2048,sceneName:()=>'',findNear(){},interact(){},
 moveHero(){},drawSettlement(){},battle:null,panelOpen:false,
 authOpen:false,S:{lv:3},zoneObj:()=>({lv:21}),
 x:new Proxy({},{get:()=>()=>{},set:()=>true})};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(monstersAll,ctx);
vm.runInContext(living,ctx);
vm.runInContext(d,ctx);
const areas=ctx.window.__dangerSeparate1161.areas;
const A=areas.z4_3,A1=areas.z1_1;
/* salt stone centres + branch paths open, brine beside closed */
for(const[px,py]of[[1024,1520],[1024,1380],[1024,1186],[896,1086],
 [1032,986],[890,886],[1016,786],[1024,690],[1024,560],
 [680,1660],[1370,1660],[620,380],[1580,420],[360,1400],[1690,1400]])
 ok(!A.solids(px,py),'stone/path open '+px+','+py);
ok(A.solids(700,1040)&&A.solids(1400,1040),'brine beside stones solid');
ok(A.solids(520,960)&&A.solids(1500,940)&&A.solids(300,780)&&A.solids(1740,1160),
 'lightning rods solid');
ok(A.solids(430,1640)&&A.solids(1620,1640)&&A.solids(430,442)&&A.solids(1720,480),
 'camp/ruins/shrine/watch footprints solid');
ok(A.solids(520,1400)&&A.solids(1528,600),'salt crystals solid');
const rocks=ctx.spawnLiving(4,3);
ok(rocks.length>=18,'rocks spawned count '+rocks.length);
ok(rocks.every(e=>e.def&&e.def.name),'rocks defs named');
const land=rocks.filter(e=>e.slot!==0),eel=rocks.filter(e=>e.slot===0);
ok(eel.length>=2,'aquatic electric eels '+eel.length);
ok(eel.every(e=>e.homeY>656&&e.homeY<1244),'eel homes in brine');
ok(eel.every(e=>Math.hypot(e.x-520,e.y-960)>96&&
 Math.hypot(e.x-1500,e.y-940)>96),'eel away from main rods');
ok(land.every(e=>!A.solids(e.homeX,e.homeY)),'land homes open');
const inSolid=land.filter(e=>A.solids(e.x,e.y));
ok(inSolid.length===0,'land none spawn in solid '+inSolid.length+
 ' '+inSolid.map(e=>[Math.round(e.x),Math.round(e.y)]).join(' '));
const near=(list,px,py,r)=>list.filter(e=>Math.hypot(e.x-px,e.y-py)<r).length;
ok(near(rocks,1024,1520,620)>=6,'rocks near entrance '+near(rocks,1024,1520,620));
const names=[...new Set(rocks.map(e=>e.def.name))];
ok(names.includes('برق‌مارماهی')&&names.includes('طوفان‌بال'),
 'exact source names '+names.join(','));
const eelDef=ctx.livingMonsterDef(4,3,0);
ok(eelDef&&eelDef.name==='برق‌مارماهی','eel exact name');
const live240=fs.readFileSync('assets/live-fixes-v240.js','utf8');
ok(live240.includes('[[820,1300],[960,1240],[1100,1240],[1240,1300]]'),
 'entrance pack spots present');
for(const[px,py]of[[820,1300],[960,1240],[1100,1240],[1240,1300]]){
 ok(!A.solids(px,py),'entrance spot open rocks '+px+','+py);
 ok(!A1.solids(px,py),'entrance spot open burnt '+px+','+py);}
const burnt=ctx.spawnLiving(1,1);
ok(burnt.length>=18,'burnt spawned count '+burnt.length);
ok(burnt.every(e=>!A1.solids(e.homeX,e.homeY)),'burnt homes open');
ok(burnt.filter(e=>A1.solids(e.x,e.y)).length===0,'burnt none spawn in solid');
/* actual draw: every visible monster gets body paint +
   exact name plate, same-name neighbours included */
let paints=0;const texts=[];
const mockCtx=new Proxy({globalAlpha:0},{
 get:(t,k)=>{if(k in t)return t[k];
  if(k==='measureText')return txt=>({width:String(txt).length*9});
  return(...a)=>{if(['fill','stroke','ellipse','arc','fillRect'].includes(k))paints++;
   if(k==='fillText')texts.push(a[0])}},
 set:(t,k,v)=>{t[k]=v;return true}});
const mctx={console,window:{},T:1,scene:'z4_3',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},x:mockCtx,
 drawFrame(){},frame(){},plateReady:()=>false,loadPlate:(im)=>im,Image:class{},
 document:{createElement:()=>({getContext:()=>mockCtx})},
 monsterCategory:()=>'quadruped',performance:{now:()=>0}};
mctx.window=mctx;vm.createContext(mctx);
vm.runInContext(full,mctx);
mctx.drawMonsterFull=()=>false;
mctx.drawLivingMonster({def:eelDef,slot:0,x:420,y:820,dir:-1,
 state:'idle',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.includes('برق‌مارماهی'),
 'eel exact name plate drawn '+texts.join('|'));
ok(paints>=20,'eel fallback body paint ops '+paints);
texts.length=0;paints=0;
for(let k=0;k<13;k++)
 mctx.drawLivingMonster({def:{name:'طوفان‌بال',region:4,zi:3,slot:1},
  slot:1,x:820+k*8,y:1300,dir:-1,state:'roam',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.filter(t=>t==='طوفان‌بال').length===13,
 'all 13 same-name plates drawn '+texts.length);
ok(paints>=13*20,'fallback body paint ops '+paints);
ok(mockCtx.globalAlpha===1,'fallback alpha restored to 1');
const py=execFileSync('python3',['-c',`
from PIL import Image
for f,rows in [('assets/monsters-r4z3-painted-v273.webp',9),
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
 'painted r4z3+r1z1 body pixels '+rows.join(','));
ok(idx.includes('2026-12-25-etranom-v1197'),'meta+BUILD v1197');
ok((idx.match(/\?v=1197/g)||[]).length===142,'all 142 assets v1197');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
