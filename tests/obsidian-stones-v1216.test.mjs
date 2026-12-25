import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
for(const n of['richBlackLavaDetail1216','ashTree1215','lavaLamp1215','obsidianSteps',
 'volcanoCamp1215','volcanoRuins1215','volcanoShrine1215','volcanoWatch1215',
 'lavaBridge','lavaBand','obsidianRock','fireCrystal','emberVent'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));
 return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('TREES1216')>=24,'ash trees '+count('TREES1216'));
ok(count('ROCKS1216')>=12,'obsidian rocks '+count('ROCKS1216'));
ok(count('LANTERNS1216')>=10,'lava lanterns '+count('LANTERNS1216'));
ok(count('CRYSTALS1216')>=8,'fire crystals '+count('CRYSTALS1216'));
ok(count('VENTS1216')>=4,'ember vents '+count('VENTS1216'));
ok(d.includes('اردوگاه رودروان')&&d.includes('زیارتگاه رود سیاه')&&
 d.includes('کلبهٔ دیده‌بانی سنگ‌های ابسیدین')&&d.includes('ویرانهٔ سنگ‌بانان ابسیدین'),'labels');
ok(d.includes('ember motes, view only'),'ember particles');
ok(living.includes('homes1216')&&living.includes('Obsidian Stones homes')&&
 living.includes('lava1216'),'obsidian stones homes');
ok(living.includes('homes1214')&&living.includes('homes1185b'),'prior homes kept');
ok(full.includes('visibleMonsterFallback1183'),'visible fallback body');
ok(full.includes('monsterPlate1189'),'exact monster name/health plate');
ok(d.includes('obsidianSteps()'),'obsidian steps drawn');
const monstersAll=fs.readFileSync('assets/monsters-all-v215.js','utf8');
const ctx={console,window:{},T:1,scene:'z8_2',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},fa:n=>String(n),
 monsterAtlas:()=>'atlas',loadPlate:(im)=>im,Image:class{},
 drawRegionScene(){},solidAt:()=>false,
 sceneInfo:()=>({r:7,zi:1,kind:'zone'}),
 REGIONS:Array.from({length:8},()=>({zones:[]})),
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
const A=areas.z8_2,A1=areas.z1_1;
for(const[px,py]of[[1024,1520],[1024,1320],[1024,1186],[896,1086],
 [1032,986],[890,886],[1016,786],[1024,690],[1024,560],[680,1660],
 [1370,1660],[850,1620],[1200,1620],[760,1420],[1290,1420],
 [760,560],[1290,560],[700,460],[1350,460]])
 ok(!A.solids(px,py),'stone/path open '+px+','+py);
ok(A.solids(400,1040)&&A.solids(1600,1040)&&A.solids(760,1040)&&A.solids(1290,1040)&&
 A.solids(420,820)&&A.solids(1620,820),
 'black lava beside stones solid (aquatic homes in lava)');
ok(A.solids(430,1640)&&A.solids(430,442)&&A.solids(1720,540)&&A.solids(1620,1640),
 'camp/shrine/watch/ruins footprints solid');
ok(A.solids(300,1420)&&A.solids(1748,1420),'fire crystals solid');
ok(A.solids(900,1700)&&A.solids(880,1320),'lava lanterns solid');
ok(A.solids(220,320)&&A.solids(300,1320)&&A.solids(840,1740),'ash tree/obsidian rock/crate solid');
ok(A.solids(620,1320)&&A.solids(1450,560)&&A.solids(300,1840)&&A.solids(1420,1320),
 'ember vents solid');
const mobs=ctx.spawnLiving(8,2);
ok(mobs.length>=18,'obsidian stones spawned count '+mobs.length);
ok(mobs.every(e=>e.def&&e.def.name),'obsidian stones defs named');
ok(mobs.filter(e=>e.slot>=2).every(e=>!A.solids(e.homeX,e.homeY)),'land homes open');
ok(mobs.filter(e=>e.slot<2).every(e=>e.homeY>650&&e.homeY<1230&&
 [[1024,1186],[896,1086],[1032,986],[890,886],[1016,786],[1024,690]]
 .every(p=>Math.hypot(e.homeX-p[0],e.homeY-p[1])>200)),'aquatic homes in lava away from stones');
const inSolid=mobs.filter(e=>A.solids(e.x,e.y));
ok(mobs.filter(e=>e.slot>=2&&A.solids(e.x,e.y)).length===0,'land none spawn in solid '+inSolid.length+
 ' '+inSolid.map(e=>[Math.round(e.x),Math.round(e.y)]).join(' '));
const near=(list,px,py,r)=>list.filter(e=>Math.hypot(e.x-px,e.y-py)<r).length;
ok(near(mobs,1024,1520,620)>=6,'obsidian stones near entrance '+near(mobs,1024,1520,620));
const names=[...new Set(mobs.map(e=>e.def.name))];
ok(names.includes('ماهی سنگ مذاب')&&names.includes('مار رود آتش')&&
 names.includes('خرچنگ پوسته‌سنگ')&&names.includes('روح غرق‌شده در گدازه'),
 'exact source names '+names.join(','));
const miniDef=ctx.livingMonsterDef(8,2,8);
ok(miniDef&&miniDef.name==='ملکهٔ رود سیاه'&&miniDef.rank==='miniboss',
 'miniboss exact name '+(miniDef&&miniDef.name));
const live240=fs.readFileSync('assets/live-fixes-v240.js','utf8');
ok(live240.includes('[[820,1450],[960,1420],[1100,1420],[1240,1450]]'),
 'entrance pack open south apron');
for(const[px,py]of[[820,1450],[960,1420],[1100,1420],[1240,1450]])
 ok(!A.solids(px,py),'entrance spot open obsidian stones '+px+','+py);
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
const mctx={console,window:{},T:1,scene:'z8_2',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},x:mockCtx,
 drawFrame(){},frame(){},plateReady:()=>false,loadPlate:(im)=>im,Image:class{},
 document:{createElement:()=>({getContext:()=>mockCtx})},
 monsterCategory:()=>'quadruped',performance:{now:()=>0}};
mctx.window=mctx;vm.createContext(mctx);
vm.runInContext(full,mctx);
mctx.drawMonsterFull=()=>false;
for(let k=0;k<13;k++)
 mctx.drawLivingMonster({def:{name:'ماهی سنگ مذاب',region:8,zi:2,slot:0},
  slot:0,x:820+k*8,y:1300,dir:-1,state:'roam',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.filter(t=>t==='ماهی سنگ مذاب').length===13,
 'all 13 same-name plates drawn '+texts.length);
ok(paints>=13*20,'fallback body paint ops '+paints);
ok(mockCtx.globalAlpha===1,'fallback alpha restored to 1');
const py=execFileSync('python3',['-c',`
from PIL import Image
for f,rows in [('assets/monsters-r8z2-painted-v279.webp',9),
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
 'painted r8z2+r1z1 body pixels '+rows.join(','));
ok(idx.includes('2026-12-25-etranom-v1216'),'meta+BUILD v1216');
ok((idx.match(/\?v=1216/g)||[]).length===142,'all 142 assets v1216');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');
/* live v1214 no FPS badge visible anywhere root fix */
ok(idx.includes('v1215 live v1214 no FPS badge visible anywhere')&&
 idx.includes("badge.style.visibility='visible';badge.textContent='FPS —'"),
 'older build badge visible FPS only');
ok(idx.includes('<div id="fps" style="visibility:visible">FPS —</div>'),
 'FPS badge visible first paint');
ok(idx.includes("e.style.visibility='visible'; /* v1215 frame updater"),
 'frame updater keeps FPS badge visible');
ok(!idx.includes("e.style.visibility=window.__badgeOlder1203?'hidden'"),
 'frame updater never hides FPS badge');
ok(idx.includes("badge.textContent=older?'FPS —'")&&
 idx.includes('older version text never enters the page'),
 'older badge text never in page');
ok(d.includes('v1215 lava gradients/particles adapt under pressure')&&
 d.includes('ember drift flat under pressure')&&
 d.includes('lava band flat under pressure')&&
 d.includes('obsidian/fire crystal flat under pressure'),
 'lava gradients/particles adapt under pressure');
ok(d.includes('v1214 live v1213 FPS5-7')&&d.includes('clock heart gradients/rings adapt'),
 'clock heart gradients/rings adapt kept');
ok(living.includes('Coalesce substeps inside one frame')&&
 living.includes('_acc1209')&&living.includes('zoneMax1209'),
 'updateLiving coalesced kept');
ok(idx.includes('const simStep=acc>.045?1/24:1/60'),'sim substeps kept');
ok(living.includes('sep1208'),'separation gated kept');
ok(living.includes('panelCalm1201(90000)')&&living.includes('panelCalm1201(20000)'),
 'panel aggro calm kept');
const atlas=fs.readFileSync('assets/world-atlas-v876.js','utf8');
ok(atlas.includes('TRAVERSAL1201'),'atlas traversal label kept');
ok(d.includes('v1216 obsidian steps adapt under pressure')&&
 d.includes('richBlackLavaDetail1216'),'obsidian steps/detail adapt');
ok(living.includes("scene==='z8_2'&&e.slot<2")&&
 living.includes('lava aquatic stays away from stones'),'aquatic movement in lava');
ok(d.includes('v1216 live v1215 FPS5-8 avg6-7 worst4-6 final7')&&
 d.includes('vent glow flat under pressure')&&
 d.includes('ash lantern glow flat under pressure')&&
 d.includes('path stones sparse under pressure'),'live v1215 FPS root adapt');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);

