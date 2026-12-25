import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
for(const n of['richLighthouseDetail1198','lighthouseCamp1198','lighthouseRuins1198',
 'lighthouseShrine1198','lighthouseWatch1198','lighthouseRock','lighthouse','saltPalm','saltCrystal'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));
 return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('PALMS1198')>=24,'palms '+count('PALMS1198'));
ok(count('ROCKS1198')>=12,'salt rocks '+count('ROCKS1198'));
ok(count('LANTERNS1198')>=10,'lanterns '+count('LANTERNS1198'));
ok(count('SALT1198')>=8,'salt crystals '+count('SALT1198'));
ok(d.includes('rotating beam'),'rotating beam kept');
ok(d.includes('اردوگاه فانوس‌روان')&&d.includes('زیارتگاه نمک و نور')&&
 d.includes('کلبهٔ دیده‌بانی فانوس')&&d.includes('ویرانهٔ فانوس‌بانان'),'labels');
ok(d.includes('lighthouse light and salt motes'),'spark particles');
ok(living.includes('homes1198')&&living.includes('Lighthouse stairs homes'),
 'lighthouse homes');
ok(living.includes('homes1198'),'prior lightning homes kept');
ok(living.includes('homes1196')&&living.includes('homes1185b'),'prior homes kept');
ok(full.includes('visibleMonsterFallback1183'),'visible fallback body');
ok(full.includes('monsterPlate1189'),'exact monster name/health plate');
const monstersAll=fs.readFileSync('assets/monsters-all-v215.js','utf8');
const ctx={console,window:{},T:1,scene:'z4_4',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},fa:n=>String(n),
 monsterAtlas:()=>'atlas',loadPlate:(im)=>im,Image:class{},
 drawRegionScene(){},solidAt:()=>false,
 sceneInfo:()=>({r:4,zi:4,kind:'zone'}),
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
const A=areas.z4_4,A1=areas.z1_1;
/* stair centre + summit + branch paths open, rock beside closed */
for(const[px,py]of[[1024,1520],[1024,1380],[1024,1180],[1024,1040],
 [918,968],[812,896],[929,826],[1046,756],[936,684],[826,612],
 [925,541],[1024,520],[680,1660],[1370,1660],[360,1400],[1690,1400],
 [360,620],[1690,760]])
 ok(!A.solids(px,py),'stair/path open '+px+','+py);
ok(A.solids(620,900)&&A.solids(1430,900),'rock beside stairs solid');
ok(A.solids(1024,470),'lighthouse body solid');
ok(A.solids(430,1640)&&A.solids(1620,1640)&&A.solids(430,442)&&A.solids(1720,480),
 'camp/ruins/shrine/watch footprints solid');
ok(A.solids(520,1400)&&A.solids(1528,1400),'salt crystals solid');
const rocks=ctx.spawnLiving(4,4);
ok(rocks.length>=18,'lighthouse spawned count '+rocks.length);
ok(rocks.every(e=>e.def&&e.def.name),'lighthouse defs named');
ok(rocks.every(e=>!A.solids(e.homeX,e.homeY)),'lighthouse homes open');
const inSolid=rocks.filter(e=>A.solids(e.x,e.y));
ok(inSolid.length===0,'lighthouse none spawn in solid '+inSolid.length+
 ' '+inSolid.map(e=>[Math.round(e.x),Math.round(e.y)]).join(' '));
const near=(list,px,py,r)=>list.filter(e=>Math.hypot(e.x-px,e.y-py)<r).length;
ok(near(rocks,1024,1520,620)>=6,'lighthouse near entrance '+near(rocks,1024,1520,620));
const names=[...new Set(rocks.map(e=>e.def.name))];
ok(names.includes('کوسه خلیج')&&names.includes('طوفان‌خوان'),
 'exact source names '+names.join(','));
const eelDef=ctx.livingMonsterDef(4,4,0);
ok(eelDef&&eelDef.name==='کوسه خلیج','slot0 exact name');
const live240=fs.readFileSync('assets/live-fixes-v240.js','utf8');
ok(live240.includes('[[820,1300],[960,1240],[1100,1240],[1240,1300]]'),
 'entrance pack spots present');
for(const[px,py]of[[820,1300],[960,1240],[1100,1240],[1240,1300]]){
 ok(!A.solids(px,py),'entrance spot open lighthouse '+px+','+py);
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
const mctx={console,window:{},T:1,scene:'z4_4',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},x:mockCtx,
 drawFrame(){},frame(){},plateReady:()=>false,loadPlate:(im)=>im,Image:class{},
 document:{createElement:()=>({getContext:()=>mockCtx})},
 monsterCategory:()=>'quadruped',performance:{now:()=>0}};
mctx.window=mctx;vm.createContext(mctx);
vm.runInContext(full,mctx);
mctx.drawMonsterFull=()=>false;
mctx.drawLivingMonster({def:eelDef,slot:0,x:850,y:1620,dir:-1,
 state:'idle',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.includes('کوسه خلیج'),
 'slot0 exact name plate drawn '+texts.join('|'));
ok(paints>=20,'slot0 fallback body paint ops '+paints);
texts.length=0;paints=0;
for(let k=0;k<13;k++)
 mctx.drawLivingMonster({def:{name:'طوفان‌خوان',region:4,zi:4,slot:1},
  slot:1,x:820+k*8,y:1300,dir:-1,state:'roam',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.filter(t=>t==='طوفان‌خوان').length===13,
 'all 13 same-name plates drawn '+texts.length);
ok(paints>=13*20,'fallback body paint ops '+paints);
ok(mockCtx.globalAlpha===1,'fallback alpha restored to 1');
const py=execFileSync('python3',['-c',`
from PIL import Image
for f,rows in [('assets/monsters-r4z4-painted-v273.webp',9),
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
 'painted r4z4+r1z1 body pixels '+rows.join(','));
ok(idx.includes('2026-12-25-etranom-v1198'),'meta+BUILD v1198');
ok((idx.match(/\?v=1198/g)||[]).length===142,'all 142 assets v1198');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
