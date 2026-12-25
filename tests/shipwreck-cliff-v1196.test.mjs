import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
for(const n of['richWreckDetail1196','wreckCamp1196','wreckRuins1196',
 'wreckShrine1196','wreckWatch1196','wreckCliff','shipWreck','saltPalm','saltCrystal'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));
 return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('PALMS1196')>=24,'palms '+count('PALMS1196'));
ok(count('ROCKS1196')>=12,'salt rocks '+count('ROCKS1196'));
ok(count('LANTERNS1196')>=10,'lanterns '+count('LANTERNS1196'));
ok(count('SALT1196')>=8,'salt crystals '+count('SALT1196'));
ok(d.includes('اردوگاه کشتی‌شکسته‌روان')&&d.includes('زیارتگاه نمک و کشتی')&&
 d.includes('کلبهٔ دیده‌بانی صخره')&&d.includes('ویرانهٔ کشتی‌بانان'),'labels');
ok(d.includes('salt spray and foam motes'),'salt spray particles');
ok(living.includes('homes1196')&&living.includes('Shipwreck homes'),
 'shipwreck homes');
ok(living.includes('homes1195')&&living.includes('homes1185b'),'prior homes kept');
ok(full.includes('visibleMonsterFallback1183'),'visible fallback body');
ok(full.includes('monsterPlate1189'),'exact monster name/health plate');
ok(d.includes('shipWreck(1510,1420)'),'shipwreck kept');
const monstersAll=fs.readFileSync('assets/monsters-all-v215.js','utf8');
const ctx={console,window:{},T:1,scene:'z4_2',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},fa:n=>String(n),
 monsterAtlas:()=>'atlas',loadPlate:(im)=>im,Image:class{},
 drawRegionScene(){},solidAt:()=>false,
 sceneInfo:()=>({r:4,zi:2,kind:'zone'}),
 REGIONS:[{zones:['جنگل سوخته']},{zones:[]},
  {zones:['گذرگاه یخ‌زده','معدن رها شده آهن','غار بلور سرد','دژ بادگیر','قله آهنین برفی']}],
 near:null,compPos:null,BOSS_ROOM_POS:{mini:[1024,410]},
 drawBossGateDoor(){},placeNpcs:()=>[],remotePlayers:new Map(),
 drawNpc(){},drawRemotePlayer(){},drawHeroRing(){},drawHero(){},
 drawCompanion(){},mobCount:()=>0,defeatedMobs:{},MOB_POINTS:[],
 sceneSize:()=>2048,sceneName:()=>'',findNear(){},interact(){},
 moveHero(){},drawSettlement(){},battle:null,panelOpen:false,
 authOpen:false,S:{lv:3},zoneObj:()=>({lv:17}),
 x:new Proxy({},{get:()=>()=>{},set:()=>true})};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(monstersAll,ctx);
vm.runInContext(living,ctx);
vm.runInContext(d,ctx);
const areas=ctx.window.__dangerSeparate1161.areas;
const A=areas.z4_2,A1=areas.z1_1;
/* climb centre + summit + branch paths open, cliff beside closed */
for(const[px,py]of[[1024,1520],[1024,1320],[1024,1120],[1024,1010],
 [796,852],[1042,702],[818,552],[1024,420],[1024,460],
 [680,1660],[700,1280],[1280,1420],[620,380],[1600,380],
 [380,900],[1680,900]])
 ok(!A.solids(px,py),'climb/path open '+px+','+py);
ok(A.solids(600,700)&&A.solids(1450,700),'cliff beside climb solid');
ok(A.solids(1510,1420),'ship hull solid');
ok(A.solids(430,1640)&&A.solids(430,1280)&&A.solids(430,442)&&A.solids(1720,540),
 'camp/ruins/shrine/watch footprints solid');
ok(A.solids(520,700)&&A.solids(1528,1120),'salt crystals solid');
const wreck=ctx.spawnLiving(4,2);
ok(wreck.length>=18,'wreck spawned count '+wreck.length);
ok(wreck.every(e=>e.def&&e.def.name),'wreck defs named');
ok(wreck.every(e=>!A.solids(e.homeX,e.homeY)),'wreck homes open');
const inSolid=wreck.filter(e=>A.solids(e.x,e.y));
ok(inSolid.length===0,'wreck none spawn in solid '+inSolid.length+
 ' '+inSolid.map(e=>[Math.round(e.x),Math.round(e.y)]).join(' '));
const near=(list,px,py,r)=>list.filter(e=>Math.hypot(e.x-px,e.y-py)<r).length;
ok(near(wreck,1024,1520,620)>=6,'wreck near entrance '+near(wreck,1024,1520,620));
const names=[...new Set(wreck.map(e=>e.def.name))];
ok(names.includes('موش کشتی')&&names.includes('ملوان نمک‌خورده'),
 'exact source names '+names.join(','));
const sailorDef=ctx.livingMonsterDef(4,2,1);
ok(sailorDef&&sailorDef.name==='ملوان نمک‌خورده','sailor exact name');
const live240=fs.readFileSync('assets/live-fixes-v240.js','utf8');
ok(live240.includes('[[820,1300],[960,1240],[1100,1240],[1240,1300]]'),
 'entrance pack spots present');
for(const[px,py]of[[820,1300],[960,1240],[1100,1240],[1240,1300]]){
 ok(!A.solids(px,py),'entrance spot open wreck '+px+','+py);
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
const mctx={console,window:{},T:1,scene:'z4_2',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},x:mockCtx,
 drawFrame(){},frame(){},plateReady:()=>false,loadPlate:(im)=>im,Image:class{},
 document:{createElement:()=>({getContext:()=>mockCtx})},
 monsterCategory:()=>'quadruped',performance:{now:()=>0}};
mctx.window=mctx;vm.createContext(mctx);
vm.runInContext(full,mctx);
mctx.drawMonsterFull=()=>false;
mctx.drawLivingMonster({def:sailorDef,slot:1,x:850,y:1620,dir:-1,
 state:'idle',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.includes('ملوان نمک‌خورده'),
 'sailor exact name plate drawn '+texts.join('|'));
ok(paints>=20,'sailor fallback body paint ops '+paints);
texts.length=0;paints=0;
for(let k=0;k<13;k++)
 mctx.drawLivingMonster({def:{name:'موش کشتی',region:4,zi:2,slot:0},
  slot:0,x:820+k*8,y:1300,dir:-1,state:'roam',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.filter(t=>t==='موش کشتی').length===13,
 'all 13 same-name plates drawn '+texts.length);
ok(paints>=13*20,'fallback body paint ops '+paints);
ok(mockCtx.globalAlpha===1,'fallback alpha restored to 1');
const py=execFileSync('python3',['-c',`
from PIL import Image
for f,rows in [('assets/monsters-r4z2-painted-v273.webp',9),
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
 'painted r4z2+r1z1 body pixels '+rows.join(','));

/* live v1193-v1195 roots */
ok(idx.includes("older&&n<2")&&idx.includes("searchParams.set('cb'"),
 'badge one bounded cache-bust when served older');
const keyFn=idx.match(/window\.__keyCode1123=e=>[^;]+;/)[0];
const kctx={window:{}};vm.createContext(kctx);vm.runInContext(keyFn,kctx);
ok(kctx.window.__keyCode1123({key:'w'})==='KeyW','key-only w maps');
ok(kctx.window.__keyCode1123({key:'ص'})==='KeyW','Persian-layout W maps');
ok(kctx.window.__keyCode1123({code:'KeyW',key:'ص'})==='KeyW','code W kept');
const livingSrc=living;
ok(livingSrc.includes('sight=sleeping?140:205'),'aggro sight reduced');
ok(livingSrc.includes('d<56'),'battle contact only');
ok(fs.readFileSync('assets/live-faults-v290.js','utf8').includes('Date.now()+45000'),
 'flee cooldown 45s');
ok(d.includes('__plateQueue1196')&&d.includes('__flushMonsterPlates1196'),
 'plates flush after depth entities');
ok(d.includes('natural filled gold silhouette'),'natural hero silhouette');
ok(d.includes('sign readable at distance'),'sign readable at distance');
texts.length=0;
mctx.window.__plateQueue1196=[];
for(let k=0;k<3;k++)
 mctx.drawLivingMonster({def:{name:'موش کشتی',region:4,zi:2,slot:0},
  slot:0,x:900,y:1300,dir:-1,state:'idle',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.length===0,'plates queued not drawn under trees');
const rects=mctx.window.__flushMonsterPlates1196();
ok(texts.filter(t=>t==='موش کشتی').length===3,'queued plates all drawn');
ok(rects.length===3&&new Set(rects.map(r=>r.y)).size===3,
 'plate rects deoverlapped '+rects.map(r=>r.y).join(','));

ok(idx.includes('2026-12-25-etranom-v1196'),'meta+BUILD v1196');
ok((idx.match(/\?v=1196/g)||[]).length===142,'all 142 assets v1196');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
