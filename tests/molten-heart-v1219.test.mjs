import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
for(const n of['richMoltenHeartDetail1219','volcanoBossGuardian1219','ashTree1215',
 'lavaLamp1215','volcanoCamp1215','volcanoRuins1215','volcanoShrine1215',
 'volcanoWatch1215','moltenHeartArena','lavaWall','lavaPillar',
 'obsidianRock','fireCrystal','emberVent'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));
 return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('TREES1219')>=24,'ash trees '+count('TREES1219'));
ok(count('ROCKS1219')>=12,'obsidian rocks '+count('ROCKS1219'));
ok(count('LANTERNS1219')>=10,'lava lanterns '+count('LANTERNS1219'));
ok(count('CRYSTALS1219')>=8,'fire crystals '+count('CRYSTALS1219'));
ok(count('VENTS1219')>=4,'ember vents '+count('VENTS1219'));
ok(d.includes('میدان قلب بیدار')&&d.includes('زیارتگاه قلب بیدار')&&
 d.includes('کلبهٔ دیده‌بانی قلب مذاب')&&d.includes('اردوگاه قلب‌روان'),'labels');
ok(d.includes('ember motes, view only'),'ember particles');
ok(living.includes('homes1219')&&living.includes('Molten Heart homes'),
 'molten heart homes');
ok(living.includes('homes1218')&&living.includes('homes1185b'),'prior homes kept');
ok(full.includes('visibleMonsterFallback1183'),'visible fallback body');
ok(full.includes('monsterPlate1189'),'exact monster name/health plate');
ok(d.includes('moltenHeartArena()'),'molten heart arena drawn');
ok(d.includes('livingMonsterDef(8,5,9)'),'visible designed boss def');
const monstersAll=fs.readFileSync('assets/monsters-all-v215.js','utf8');
const ctx={console,window:{},T:1,scene:'z8_5',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},fa:n=>String(n),
 monsterAtlas:()=>'atlas',loadPlate:(im)=>im,Image:class{},
 drawRegionScene(){},solidAt:()=>false,
 sceneInfo:()=>({r:7,zi:5,kind:'zone'}),
 REGIONS:[{zones:['جنگل سوخته']},{zones:[]},{zones:[]},{zones:[]},
  {zones:[]},{zones:[]},{zones:[]},
  {zones:['دامنه خاکستر زنده','رود گدازه سیاه','غارهای بلور آتش','دهانه خشم زمین','قلب مذاب زمین']}],
 near:null,compPos:null,BOSS_ROOM_POS:{mini:[1024,410]},
 drawBossGateDoor(){},placeNpcs:()=>[],remotePlayers:new Map(),
 drawNpc(){},drawRemotePlayer(){},drawHeroRing(){},drawHero(){},
 drawCompanion(){},mobCount:()=>0,defeatedMobs:{},MOB_POINTS:[],
 sceneSize:()=>2048,sceneName:()=>'',findNear(){},interact(){},
 moveHero(){},drawSettlement(){},battle:null,panelOpen:false,
 authOpen:false,S:{lv:3},zoneObj:()=>({lv:71,lvMax:80}),
 x:new Proxy({},{get:()=>()=>{},set:()=>true})};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(monstersAll,ctx);
vm.runInContext(living,ctx);
vm.runInContext(d,ctx);
const areas=ctx.window.__dangerSeparate1161.areas;
const A=areas.z8_5,A1=areas.z1_1;
for(const[px,py]of[[1024,1520],[1024,1320],[1024,1120],[1024,920],
 [1024,850],[1024,760],[1024,620],[680,1660],[1370,1660],[360,900],
 [1690,900],[620,460],[1500,560],[850,1620],[1200,1620],
 [700,1180],[1350,1180],[700,980],[1350,980],[760,1420],[1290,1420]])
 ok(!A.solids(px,py),'gap/path open '+px+','+py);
ok(A.solids(400,790)&&A.solids(1600,790)&&A.solids(400,1330)&&A.solids(1600,1330),
 'lava walls solid');
ok(A.solids(620,560)&&A.solids(1428,560)&&A.solids(520,940)&&A.solids(1528,940),
 'lava pillars solid');
ok(A.solids(1024,498),'throne solid');
ok(A.solids(1340,560),'visible boss guardian solid');
ok(A.solids(430,1640)&&A.solids(430,442)&&A.solids(1720,540)&&A.solids(1620,1640),
 'camp/shrine/watch/ruins footprints solid');
ok(A.solids(760,1120)&&A.solids(1290,1120)&&A.solids(520,1400)&&A.solids(1528,1400),
 'fire crystals solid');
ok(A.solids(900,1700)&&A.solids(880,1180),'lava lanterns solid');
ok(A.solids(220,320)&&A.solids(300,980)&&A.solids(840,1740),'ash tree/obsidian rock/crate solid');
ok(A.solids(520,1480)&&A.solids(1520,1480)&&A.solids(600,1080)&&A.solids(1448,1080),
 'ember vents solid');
const mobs=ctx.spawnLiving(8,5);
ok(mobs.length>=18,'molten heart spawned count '+mobs.length);
ok(mobs.every(e=>e.def&&e.def.name),'molten heart defs named');
ok(mobs.every(e=>!A.solids(e.homeX,e.homeY)),'molten heart homes open');
const inSolid=mobs.filter(e=>A.solids(e.x,e.y));
ok(inSolid.length===0,'molten heart none spawn in solid '+inSolid.length+
 ' '+inSolid.map(e=>[Math.round(e.x),Math.round(e.y)]).join(' '));
const near=(list,px,py,r)=>list.filter(e=>Math.hypot(e.x-px,e.y-py)<r).length;
ok(near(mobs,1024,1520,620)>=6,'molten heart near entrance '+near(mobs,1024,1520,620));
const names=[...new Set(mobs.map(e=>e.def.name))];
ok(names.includes('فرشتهٔ آتش سقوط‌کرده')&&names.includes('اژدهای خاکستر کهن'),
 'exact source names '+names.join(','));
const bossDef=ctx.livingMonsterDef(8,5,9);
ok(bossDef&&bossDef.name==='قلب زمینِ بیدار'&&bossDef.rank==='boss',
 'boss exact name '+(bossDef&&bossDef.name));
const live240=fs.readFileSync('assets/live-fixes-v240.js','utf8');
ok(live240.includes('[[820,1450],[960,1420],[1100,1420],[1240,1450]]'),
 'entrance pack open south apron');
for(const[px,py]of[[820,1450],[960,1420],[1100,1420],[1240,1450]])
 ok(!A.solids(px,py),'entrance spot open molten heart '+px+','+py);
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
const mctx={console,window:{},T:1,scene:'z8_5',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},x:mockCtx,
 drawFrame(){},frame(){},plateReady:()=>false,loadPlate:(im)=>im,Image:class{},
 document:{createElement:()=>({getContext:()=>mockCtx})},
 monsterCategory:()=>'quadruped',performance:{now:()=>0}};
mctx.window=mctx;vm.createContext(mctx);
vm.runInContext(full,mctx);
mctx.drawMonsterFull=()=>false;
mctx.drawLivingMonster({def:bossDef,slot:9,x:1340,y:560,dir:-1,
 state:'idle',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.includes('قلب زمینِ بیدار'),
 'boss exact name plate drawn '+texts.join('|'));
ok(paints>=20,'boss fallback body paint ops '+paints);
texts.length=0;paints=0;
for(let k=0;k<13;k++)
 mctx.drawLivingMonster({def:{name:'فرشتهٔ آتش سقوط‌کرده',region:8,zi:5,slot:0},
  slot:0,x:820+k*8,y:1300,dir:-1,state:'roam',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.filter(t=>t==='فرشتهٔ آتش سقوط‌کرده').length===13,
 'all 13 same-name plates drawn '+texts.length);
ok(paints>=13*20,'fallback body paint ops '+paints);
ok(mockCtx.globalAlpha===1,'fallback alpha restored to 1');
const py=execFileSync('python3',['-c',`
from PIL import Image
for f,rows in [('assets/monsters-r8z5-painted-v279.webp',9),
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
 'painted r8z5+r1z1 body pixels '+rows.join(','));
ok(idx.includes('2026-12-25-etranom-v1219'),'meta+BUILD v1219');
ok((idx.match(/\?v=1219/g)||[]).length===142,'all 142 assets v1219');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');
ok(idx.includes('v1215 live v1214 no FPS badge visible anywhere')&&
 idx.includes("badge.style.visibility='visible';badge.textContent='FPS —'"),
 'older build badge visible FPS only');
ok(idx.includes('<div id="fps" style="visibility:visible">FPS —</div>'),
 'FPS badge visible first paint');
ok(idx.includes("badge.textContent=older?'FPS —'")&&
 idx.includes('older version text never enters the page'),
 'older badge text never in page');
ok(d.includes('v1219 live v1218 badge exact FPS96-103 avg93-102 worst72')&&
 d.includes('molten heart gradients/spiral/rings adapt')&&
 d.includes('arena floor flat under pressure')&&
 d.includes('spiral sparse under pressure')&&
 d.includes('rings sparse under pressure')&&
 d.includes('heart glow flat under pressure')&&
 d.includes('richMoltenHeartDetail1219'),
 'live v1218 FPS guard, badge kept');
ok(d.includes('v1218 live v1217 badge exact FPS6-12 avg8-9 worst4-6 final9')&&
 d.includes('crater rim banks/ash streaks adapt'),
 'ash slide adapt kept');
const v290=fs.readFileSync('assets/live-faults-v290.js','utf8');
ok(v290.includes('v1217 live v1216 first badge v1215 then v1216')&&
 v290.includes("window.__badgeOlder1203?'FPS —':'FPS — • v'+buildN"),
 'deferred badge writer omits older version text');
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
