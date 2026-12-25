import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
for(const n of['richStormDetail1199','stormCamp1199','stormRuins1199',
 'stormShrine1199','stormWatch1199','stormBossGuardian1199','stormArena','stormPillar','stormWall','lightningRod'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));
 return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('PALMS1199')>=24,'palms '+count('PALMS1198'));
ok(count('ROCKS1199')>=12,'salt rocks '+count('ROCKS1198'));
ok(count('LANTERNS1199')>=10,'lanterns '+count('LANTERNS1198'));
ok(count('SALT1199')>=8,'salt crystals '+count('SALT1198'));
ok(d.includes('livingMonsterDef(4,5,9)'),'visible designed boss def');
ok(d.includes('اردوگاه طوفان‌روان')&&d.includes('زیارتگاه نمک و طوفان')&&
 d.includes('کلبهٔ دیده‌بانی طوفان')&&d.includes('ویرانهٔ چشم‌بانان'),'labels');
ok(d.includes('storm spray and salt motes'),'storm particles');
ok(living.includes('homes1199')&&living.includes('Eye of Storm homes'),'storm homes');
ok(living.includes('homes1198'),'prior lighthouse homes kept');
ok(living.includes('homes1196')&&living.includes('homes1185b'),'prior homes kept');
ok(full.includes('visibleMonsterFallback1183'),'visible fallback body');
ok(full.includes('monsterPlate1189'),'exact monster name/health plate');
const monstersAll=fs.readFileSync('assets/monsters-all-v215.js','utf8');
const ctx={console,window:{},T:1,scene:'z4_5',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},fa:n=>String(n),
 monsterAtlas:()=>'atlas',loadPlate:(im)=>im,Image:class{},
 drawRegionScene(){},solidAt:()=>false,
 sceneInfo:()=>({r:4,zi:5,kind:'zone'}),
 REGIONS:[{zones:['جنگل سوخته']},{zones:[]},{zones:[]},
  {zones:['ساحل نمک‌پوش','کشتی شکسته غرقاب','صخره‌های برق‌گیر','خلیج طوفان نمکی','چشم طوفان']}],
 near:null,compPos:null,BOSS_ROOM_POS:{mini:[1024,410]},
 drawBossGateDoor(){},placeNpcs:()=>[],remotePlayers:new Map(),
 drawNpc(){},drawRemotePlayer(){},drawHeroRing(){},drawHero(){},
 drawCompanion(){},mobCount:()=>0,defeatedMobs:{},MOB_POINTS:[],
 sceneSize:()=>2048,sceneName:()=>'',findNear(){},interact(){},
 moveHero(){},drawSettlement(){},battle:null,panelOpen:false,
 authOpen:false,S:{lv:3},zoneObj:()=>({lv:39,lvMax:40}),
 x:new Proxy({},{get:()=>()=>{},set:()=>true})};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(monstersAll,ctx);
vm.runInContext(living,ctx);
vm.runInContext(d,ctx);
const areas=ctx.window.__dangerSeparate1161.areas;
const A=areas.z4_5,A1=areas.z1_1;
for(const[px,py]of[[1024,1520],[1024,1320],[1024,1120],[1024,920],[1024,760],
 [680,1660],[1380,1660],[360,1400],[1690,1400],[360,620],[1690,760]])
 ok(!A.solids(px,py),'gap/path open '+px+','+py);
ok(A.solids(400,790)&&A.solids(1600,790)&&A.solids(400,1330)&&A.solids(1600,1330),'storm walls solid');
ok(A.solids(620,560)&&A.solids(1428,560)&&A.solids(520,940)&&A.solids(1528,940),'storm pillars solid');
ok(A.solids(1024,498),'wave throne solid');
ok(A.solids(1340,560),'visible boss guardian solid');
ok(A.solids(520,1480)&&A.solids(1520,1480)&&A.solids(360,1120)&&A.solids(1690,1120),'lightning rods solid');
ok(A.solids(430,1640)&&A.solids(1620,1640)&&A.solids(430,442)&&A.solids(1720,480),
 'camp/ruins/shrine/watch footprints solid');
ok(A.solids(520,1400)&&A.solids(1528,1400),'salt crystals solid');
const rocks=ctx.spawnLiving(4,5);
ok(rocks.length>=18,'storm spawned count '+rocks.length);
ok(rocks.every(e=>e.def&&e.def.name),'storm defs named');
ok(rocks.every(e=>!A.solids(e.homeX,e.homeY)),'storm homes open');
const inSolid=rocks.filter(e=>A.solids(e.x,e.y));
ok(inSolid.length===0,'storm none spawn in solid '+inSolid.length+
 ' '+inSolid.map(e=>[Math.round(e.x),Math.round(e.y)]).join(' '));
const near=(list,px,py,r)=>list.filter(e=>Math.hypot(e.x-px,e.y-py)<r).length;
ok(near(rocks,1024,1520,620)>=6,'storm near entrance '+near(rocks,1024,1520,620));
const names=[...new Set(rocks.map(e=>e.def.name))];
ok(names.includes('طوفان‌اژدها')&&names.includes('روح طوفان نمک'),
 'exact source names '+names.join(','));
const eelDef=ctx.livingMonsterDef(4,5,0);
ok(eelDef&&eelDef.name==='طوفان‌اژدها','slot0 exact name');
const bossDef=ctx.livingMonsterDef(4,5,9);
ok(bossDef&&bossDef.name==='موج‌خوار نمکی، پادشاه چشم طوفان'&&bossDef.rank==='boss',
 'boss exact name '+(bossDef&&bossDef.name));
const live240=fs.readFileSync('assets/live-fixes-v240.js','utf8');
ok(live240.includes('[[820,1300],[960,1240],[1100,1240],[1240,1300]]'),
 'entrance pack spots present');
for(const[px,py]of[[820,1300],[960,1240],[1100,1240],[1240,1300]]){
 ok(!A.solids(px,py),'entrance spot open storm '+px+','+py);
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
const mctx={console,window:{},T:1,scene:'z4_5',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},x:mockCtx,
 drawFrame(){},frame(){},plateReady:()=>false,loadPlate:(im)=>im,Image:class{},
 document:{createElement:()=>({getContext:()=>mockCtx})},
 monsterCategory:()=>'quadruped',performance:{now:()=>0}};
mctx.window=mctx;vm.createContext(mctx);
vm.runInContext(full,mctx);
mctx.drawMonsterFull=()=>false;
mctx.drawLivingMonster({def:eelDef,slot:0,x:850,y:1620,dir:-1,
 state:'idle',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.includes('طوفان‌اژدها'),
 'slot0 exact name plate drawn '+texts.join('|'));
ok(paints>=20,'slot0 fallback body paint ops '+paints);
texts.length=0;paints=0;
for(let k=0;k<13;k++)
 mctx.drawLivingMonster({def:{name:'روح طوفان نمک',region:4,zi:5,slot:1},
  slot:1,x:820+k*8,y:1300,dir:-1,state:'roam',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.filter(t=>t==='روح طوفان نمک').length===13,
 'all 13 same-name plates drawn '+texts.length);
ok(paints>=13*20,'fallback body paint ops '+paints);
ok(mockCtx.globalAlpha===1,'fallback alpha restored to 1');
const py=execFileSync('python3',['-c',`
from PIL import Image
for f,rows in [('assets/monsters-r4z5-painted-v273.webp',10),
               ('assets/monsters-r1z1-painted-v263.webp',9)]:
 im=Image.open(f).convert('RGBA')
 print(f,im.size)
 for row in range(rows):
  c=sum(1 for a in im.crop((0,row*192,192,(row+1)*192)).getchannel('A').getdata() if a>20)
  print(row,c)
`],{encoding:'utf8'});
const rows=py.trim().split('\n').filter(l=>/^\d+ \d+$/.test(l))
 .map(l=>+l.split(' ')[1]);
ok(rows.length===19&&rows.every(c=>c>4000),
 'painted r4z5+r1z1 body pixels '+rows.join(','));
ok(idx.includes('2026-12-25-etranom-v1199'),'meta+BUILD v1199');
ok((idx.match(/\?v=1199/g)||[]).length===142,'all 142 assets v1199');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');

/* v1199 live faults v1196-v1198 */
const v318=fs.readFileSync('assets/live-faults-v318.js','utf8');
ok(!v318.includes('no stale-badge reload chase'),'badge server check active');
ok(v318.includes('checks<60')&&v318.includes("cache:'no-store'"),'badge rechecks server until deployed');
ok(!idx.includes("sessionStorage.setItem(k+'-n'"),'no blind badge reload counter');
ok(idx.includes('perfEma1121>=52')&&idx.includes('now-perfGood871>=2500'),'FPS scale-up hysteresis');
ok(d.includes('visible1199=ents.filter')&&d.includes('low1199'),'danger cull before sort');
ok(living.includes('sight=sleeping?110:160')&&living.includes('over1199'),'forced battle sight/overlevel');
ok(living.includes('livingCooldownUntil=Date.now()+60000'),'battle cooldown 60s');
ok(idx.includes('livingCooldownUntil=Date.now()+90000'),'flee cooldown 90s');
ok(idx.includes('Math.ceil(maxHp()*.08)'),'opening hit cap');
ok(d.includes('compact 176px board'),'sign compact');
ok(full.includes('hero rect reserved')&&full.includes('_plateDx1199'),'plates clamped, hero reserved');
ok(d.includes('globalAlpha=.94')&&d.includes('no ring redraw over occluder'),'opaque ghost, no detached ring');
ok(idx.includes('[0,1,2,3,5,6,7,8,4,9][d.slot]'),'battle painted row mapping');
ok(idx.includes('محدوده '+String.fromCharCode(39)+'+fa(i.zi)'),'area number in scene name');
ok(d.includes('محدوده '+String.fromCharCode(39)+'+fa(i.zi)'),'area number in danger label');
ok(d.includes('arc1199(px,py-284*s,px-58*s,py+6'),'lightning arc to ground');
ok(!d.includes('py-428*s'),'no floating upward bolt');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
