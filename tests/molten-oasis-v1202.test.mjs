import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
for(const n of['richOasisDetail1202','glassCamp1200','glassRuins1200',
 'glassShrine1200','glassWatch1200','glassTree1200','glassSteps','moltenOasis'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));
 return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('TREES1202')>=24,'oasis trees '+count('TREES1202'));
ok(count('ROCKS1202')>=12,'sand rocks '+count('ROCKS1202'));
ok(count('LANTERNS1202')>=10,'lanterns '+count('LANTERNS1202'));
ok(count('CRYSTALS1202')>=8,'oasis crystals '+count('CRYSTALS1202'));
ok(d.includes('اردوگاه واحه‌روان')&&d.includes('زیارتگاه خورشید مذاب')&&
 d.includes('کلبهٔ دیده‌بانی واحه')&&d.includes('ویرانهٔ ذوب‌کاران'),'labels');
ok(d.includes('molten sparks and glass dust'),'oasis particles');
ok(living.includes('homes1202')&&living.includes('Molten Oasis homes'),'oasis homes');
ok(living.includes('homes1201')&&living.includes('homes1200'),'prior homes kept');
ok(full.includes('visibleMonsterFallback1183'),'visible fallback body');
ok(full.includes('monsterPlate1189'),'exact monster name/health plate');
const monstersAll=fs.readFileSync('assets/monsters-all-v215.js','utf8');
const ctx={console,window:{},T:1,scene:'z5_3',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},fa:n=>String(n),
 monsterAtlas:()=>'atlas',loadPlate:(im)=>im,Image:class{},
 drawRegionScene(){},solidAt:()=>false,
 sceneInfo:()=>({r:5,zi:3,kind:'zone'}),
 REGIONS:[{zones:['جنگل سوخته']},{zones:[]},{zones:[]},{zones:[]},
  {zones:['دشت شن‌های آینه‌ای','ویرانه آینه‌کاران','گودال ذوب خورشید','تپه‌های سراب وارونه','قلب آینه سوخته']}],
 near:null,compPos:null,BOSS_ROOM_POS:{mini:[1024,410]},
 drawBossGateDoor(){},placeNpcs:()=>[],remotePlayers:new Map(),
 drawNpc(){},drawRemotePlayer(){},drawHeroRing(){},drawHero(){},
 drawCompanion(){},mobCount:()=>0,defeatedMobs:{},MOB_POINTS:[],
 sceneSize:()=>2048,sceneName:()=>'',findNear(){},interact(){},
 moveHero(){},drawSettlement(){},battle:null,panelOpen:false,
 authOpen:false,S:{lv:3},zoneObj:()=>({lv:41,lvMax:42}),
 x:new Proxy({},{get:()=>()=>{},set:()=>true})};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(monstersAll,ctx);
vm.runInContext(living,ctx);
vm.runInContext(d,ctx);
const areas=ctx.window.__dangerSeparate1161.areas;
const A=areas.z5_3,A1=areas.z1_1;
for(const[px,py]of[[1024,1520],[1024,1186],[896,1086],[1032,986],
 [890,886],[1016,786],[1024,690],[1024,500],[680,1660],[1370,1660],
 [360,620],[1690,620],[760,1420],[1290,560]])
 ok(!A.solids(px,py),'stone/path open '+px+','+py);
ok(A.solids(420,900)&&A.solids(1620,900)&&A.solids(700,1000),
 'molten lake beside stones solid');
ok(A.solids(430,1330)&&A.solids(1618,566),'oasis springs solid');
ok(A.solids(620,1480)&&A.solids(1428,560),'sun pillars solid');
ok(A.solids(430,1640)&&A.solids(1620,1640)&&A.solids(430,442)&&A.solids(1720,480),
 'camp/ruins/shrine/watch footprints solid');
ok(A.solids(520,1400)&&A.solids(1528,1400),'oasis crystals solid');
const mobs=ctx.spawnLiving(5,3);
ok(mobs.length>=18,'oasis spawned count '+mobs.length);
ok(mobs.every(e=>e.def&&e.def.name),'oasis defs named');
ok(mobs.filter(e=>e.slot!==0).every(e=>!A.solids(e.homeX,e.homeY)),'land homes open');
ok(mobs.filter(e=>e.slot===0).every(e=>e.homeY>656&&e.homeY<1244),'molten toad homes in lake');
const inSolid=mobs.filter(e=>e.slot!==0&&A.solids(e.x,e.y));
ok(inSolid.length===0,'land none spawn in solid '+inSolid.length+
 ' '+inSolid.map(e=>[Math.round(e.x),Math.round(e.y)]).join(' '));
const near=(list,px,py,r)=>list.filter(e=>Math.hypot(e.x-px,e.y-py)<r).length;
ok(near(mobs,1024,1520,620)>=6,'oasis near entrance '+near(mobs,1024,1520,620));
const names=[...new Set(mobs.map(e=>e.def.name))];
ok(names.includes('وزغ مذاب‌شیشه')&&names.includes('گرگ شن‌گداز'),
 'exact source names '+names.join(','));
const def0=ctx.livingMonsterDef(5,3,0);
ok(def0&&def0.name==='وزغ مذاب‌شیشه','slot0 exact name');
const live240=fs.readFileSync('assets/live-fixes-v240.js','utf8');
ok(live240.includes('[[420,900],[850,1620],[1200,1620],[1620,900]]'),
 'entrance pack molten/south bank');
for(const[px,py]of[[850,1620],[1200,1620]]){
 ok(!A.solids(px,py),'entrance spot open oasis '+px+','+py);
}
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
const mctx={console,window:{},T:1,scene:'z5_3',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},x:mockCtx,
 drawFrame(){},frame(){},plateReady:()=>false,loadPlate:(im)=>im,Image:class{},
 document:{createElement:()=>({getContext:()=>mockCtx})},
 monsterCategory:()=>'quadruped',performance:{now:()=>0}};
mctx.window=mctx;vm.createContext(mctx);
vm.runInContext(full,mctx);
mctx.drawMonsterFull=()=>false;
mctx.drawLivingMonster({def:def0,slot:0,x:850,y:1620,dir:-1,
 state:'idle',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.includes('وزغ مذاب‌شیشه'),
 'slot0 exact name plate drawn '+texts.join('|'));
ok(paints>=20,'slot0 fallback body paint ops '+paints);
texts.length=0;paints=0;
for(let k=0;k<13;k++)
 mctx.drawLivingMonster({def:{name:'گرگ شن‌گداز',region:5,zi:3,slot:3},
  slot:3,x:820+k*8,y:1300,dir:-1,state:'roam',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.filter(t=>t==='گرگ شن‌گداز').length===13,
 'all 13 same-name plates drawn '+texts.length);
ok(paints>=13*20,'fallback body paint ops '+paints);
ok(mockCtx.globalAlpha===1,'fallback alpha restored to 1');
const py=execFileSync('python3',['-c',`
from PIL import Image
for f,rows in [('assets/monsters-r5z3-painted-v275.webp',9),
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
 'painted r5z3+r1z1 body pixels '+rows.join(','));
ok(idx.includes('2026-12-25-etranom-v1202'),'meta+BUILD v1202');
ok((idx.match(/\?v=1202/g)||[]).length===142,'all 142 assets v1202');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');
/* prior live faults kept */
ok(d.includes('e.y>hero.y+112')&&d.includes('drawHero(1);'),
 'ghost only true occluder, detailed hero redrawn');
ok(!d.includes('globalAlpha=.94'),'no opaque gold silhouette');
ok(d.includes('orange zigzag cracks too loud'),'cracks calmed');
ok(idx.includes('min-height:120px')&&idx.includes('battle image invisible'),
 'battle image explicit height');
const v318=fs.readFileSync('assets/live-faults-v318.js','utf8');
ok(v318.includes('setTimeout(check,1200)'),'badge recheck faster');

ok(idx.includes('v1202 live badge first v1200')&&idx.includes("if(!older)badge.style.visibility='visible'"),'badge never shows older');
ok(idx.includes('floor=large?.34:.45')&&idx.includes('scale<.45?520000'),'fps severe adapt floor/budget');
ok(d.includes('v1202 live FPS10-14')&&d.includes('molten sparks and glass dust'),'fps ground/detail adapt');
ok(living.includes('panelCalm1201(90000)')&&living.includes('panelCalm1201(20000)'),'panel aggro calm kept');
const atlas=fs.readFileSync('assets/world-atlas-v876.js','utf8');
ok(atlas.includes('سنگ‌های شیشه‌ای واحهٔ مذاب')&&atlas.includes('TRAVERSAL1201'),'atlas traversal label oasis');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
