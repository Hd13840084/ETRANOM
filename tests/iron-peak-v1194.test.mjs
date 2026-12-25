import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
for(const n of['richPeakDetail1194','peakCamp1194','peakShrine1194',
 'peakWatch1194','peakRuins1194','peakBossGuardian1194','peakArena','peakPillar','snowWall'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));
 return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('TREES1194')>=24,'snow pines '+count('TREES1194'));
ok(count('ROCKS1194')>=12,'iron rocks '+count('ROCKS1194'));
ok(count('LANTERNS1194')>=10,'lanterns '+count('LANTERNS1194'));
ok(count('CRY1194')>=8,'ice crystals '+count('CRY1194'));
ok(d.includes('اردوگاه قلهٔ آهن')&&d.includes('زیارتگاه آهن سرد')&&
 d.includes('کلبهٔ دیده‌بانی قله')&&d.includes('ویرانهٔ قلهٔ آهن'),'labels');
ok(d.includes('wind-blown snow streaks and crystal motes'),'peak snow particles');
ok(living.includes('homes1194')&&living.includes('Iron Peak homes'),
 'iron peak homes');
ok(living.includes('homes1193')&&living.includes('homes1185b'),'prior homes kept');
ok(full.includes('visibleMonsterFallback1183'),'visible fallback body');
ok(full.includes('monsterPlate1189'),'exact monster name/health plate');
ok(d.includes('livingMonsterDef(3,5,9)'),'visible designed boss def');
const monstersAll=fs.readFileSync('assets/monsters-all-v215.js','utf8');
const ctx={console,window:{},T:1,scene:'z3_5',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},fa:n=>String(n),
 monsterAtlas:()=>'atlas',loadPlate:(im)=>im,Image:class{},
 drawRegionScene(){},solidAt:()=>false,
 sceneInfo:()=>({r:3,zi:5,kind:'zone'}),
 REGIONS:[{zones:['جنگل سوخته']},{zones:[]},
  {zones:['گذرگاه یخ‌زده','معدن رها شده آهن','غار بلور سرد','دژ بادگیر','قله آهنین برفی']}],
 near:null,compPos:null,BOSS_ROOM_POS:{mini:[1024,410]},
 drawBossGateDoor(){},placeNpcs:()=>[],remotePlayers:new Map(),
 drawNpc(){},drawRemotePlayer(){},drawHeroRing(){},drawHero(){},
 drawCompanion(){},mobCount:()=>0,defeatedMobs:{},MOB_POINTS:[],
 sceneSize:()=>2048,sceneName:()=>'',findNear(){},interact(){},
 moveHero(){},drawSettlement(){},battle:null,panelOpen:false,
 authOpen:false,S:{lv:3},zoneObj:()=>({lv:15}),
 x:new Proxy({},{get:()=>()=>{},set:()=>true})};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(monstersAll,ctx);
vm.runInContext(living,ctx);
vm.runInContext(d,ctx);
const areas=ctx.window.__dangerSeparate1161.areas;
const A=areas.z3_5,A1=areas.z1_1;
/* wall gaps + arena south + branch paths open, walls closed */
for(const[px,py]of[[1024,1520],[1024,1320],[1024,1120],[1024,920],[1024,760],
 [680,1660],[1380,1660],[620,460],[1500,560]])
 ok(!A.solids(px,py),'gap/path open '+px+','+py);
ok(A.solids(400,790)&&A.solids(1600,790)&&A.solids(400,1330)&&A.solids(1600,1330),
 'snow walls solid');
ok(A.solids(620,560)&&A.solids(1428,560)&&A.solids(520,940)&&A.solids(1528,940),
 'crystal pillars solid');
ok(A.solids(1024,498),'throne solid');
ok(A.solids(1340,560),'visible boss guardian solid');
ok(A.solids(430,1640)&&A.solids(430,442)&&A.solids(1720,540)&&A.solids(1620,1640),
 'camp/shrine/watch/ruins footprints solid');
ok(A.solids(520,700)&&A.solids(1290,1120),'ice crystals solid');
const peak=ctx.spawnLiving(3,5);
ok(peak.length>=18,'peak spawned count '+peak.length);
ok(peak.every(e=>e.def&&e.def.name),'peak defs named');
ok(peak.every(e=>!A.solids(e.homeX,e.homeY)),'peak homes open');
const peakSolid=peak.filter(e=>A.solids(e.x,e.y));
ok(peakSolid.length===0,'peak none spawn in solid '+peakSolid.length+
 ' '+peakSolid.map(e=>[Math.round(e.x),Math.round(e.y)]).join(' '));
const near=(list,px,py,r)=>list.filter(e=>Math.hypot(e.x-px,e.y-py)<r).length;
ok(near(peak,1024,1520,620)>=6,'peak near entrance '+near(peak,1024,1520,620));
const names=[...new Set(peak.map(e=>e.def.name))];
ok(names.includes('برف‌بال')&&names.includes('آهن‌خورده'),
 'exact source names '+names.join(','));
const bossDef=ctx.livingMonsterDef(3,5,9);
ok(bossDef&&bossDef.name==='آهن‌سرد، پادشاه قله خاموش'&&bossDef.rank==='boss',
 'boss exact name '+(bossDef&&bossDef.name));
const live240=fs.readFileSync('assets/live-fixes-v240.js','utf8');
ok(live240.includes('[[820,1300],[960,1240],[1100,1240],[1240,1300]]'),
 'entrance pack spots present');
for(const[px,py]of[[820,1300],[960,1240],[1100,1240],[1240,1300]]){
 ok(!A.solids(px,py),'entrance spot open peak '+px+','+py);
 ok(!A1.solids(px,py),'entrance spot open burnt '+px+','+py);}
const burnt=ctx.spawnLiving(1,1);
ok(burnt.length>=18,'burnt spawned count '+burnt.length);
ok(burnt.every(e=>!A1.solids(e.homeX,e.homeY)),'burnt homes open');
ok(burnt.filter(e=>A1.solids(e.x,e.y)).length===0,'burnt none spawn in solid');
/* actual draw: boss + every visible monster gets body paint +
   exact name plate, same-name neighbours included */
let paints=0;const texts=[];
const mockCtx=new Proxy({globalAlpha:0},{
 get:(t,k)=>{if(k in t)return t[k];
  if(k==='measureText')return txt=>({width:String(txt).length*9});
  return(...a)=>{if(['fill','stroke','ellipse','arc','fillRect'].includes(k))paints++;
   if(k==='fillText')texts.push(a[0])}},
 set:(t,k,v)=>{t[k]=v;return true}});
const mctx={console,window:{},T:1,scene:'z3_5',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},x:mockCtx,
 drawFrame(){},frame(){},plateReady:()=>false,loadPlate:(im)=>im,Image:class{},
 document:{createElement:()=>({getContext:()=>mockCtx})},
 monsterCategory:()=>'quadruped',performance:{now:()=>0}};
mctx.window=mctx;vm.createContext(mctx);
vm.runInContext(full,mctx);
mctx.drawMonsterFull=()=>false;
mctx.drawLivingMonster({def:bossDef,slot:9,x:1340,y:560,dir:-1,
 state:'idle',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.includes('آهن‌سرد، پادشاه قله خاموش'),
 'boss exact name plate drawn '+texts.join('|'));
ok(paints>=20,'boss fallback body paint ops '+paints);
texts.length=0;paints=0;
for(let k=0;k<13;k++)
 mctx.drawLivingMonster({def:{name:'برف‌بال',region:3,zi:5,slot:0},
  slot:0,x:820+k*8,y:1300,dir:-1,state:'roam',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.filter(t=>t==='برف‌بال').length===13,
 'all 13 same-name plates drawn '+texts.length);
ok(paints>=13*20,'fallback body paint ops '+paints);
ok(mockCtx.globalAlpha===1,'fallback alpha restored to 1');
const py=execFileSync('python3',['-c',`
from PIL import Image
for f,rows in [('assets/monsters-r3z5-painted-v272.webp',10),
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
 'painted r3z5+r1z1 body pixels '+rows.join(','));
ok(idx.includes('2026-12-25-etranom-v1194'),'meta+BUILD v1194');
ok((idx.match(/\?v=1194/g)||[]).length===142,'all 142 assets v1194');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
