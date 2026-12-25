import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
for(const n of['richSaltDetail1195','saltCamp1195','saltShrine1195',
 'saltWatch1195','saltRuins1195','pierBoat','seaBand','saltPalm','saltCrystal'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));
 return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('PALMS1195')>=24,'palms '+count('PALMS1195'));
ok(count('ROCKS1195')>=12,'salt rocks '+count('ROCKS1195'));
ok(count('LANTERNS1195')>=10,'lanterns '+count('LANTERNS1195'));
ok(count('SALT1195')>=8,'salt crystals '+count('SALT1195'));
ok(d.includes('اردوگاه نمک‌کاران')&&d.includes('زیارتگاه نمک')&&
 d.includes('کلبهٔ دیده‌بانی ساحل')&&d.includes('ویرانهٔ اسکله‌بانان'),'labels');
ok(d.includes('salt spray and foam motes'),'salt spray particles');
ok(living.includes('homes1195')&&living.includes('Salt Shore homes'),
 'salt shore homes');
ok(living.includes("scene==='z4_1'&&e.slot===2"),'aquatic shore snake');
ok(living.includes('homes1193')&&living.includes('homes1185b'),'prior homes kept');
ok(full.includes('visibleMonsterFallback1183'),'visible fallback body');
ok(full.includes('monsterPlate1189'),'exact monster name/health plate');
ok(d.includes('pierBoat()'),'pier and boat kept');
const monstersAll=fs.readFileSync('assets/monsters-all-v215.js','utf8');
const ctx={console,window:{},T:1,scene:'z4_1',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},fa:n=>String(n),
 monsterAtlas:()=>'atlas',loadPlate:(im)=>im,Image:class{},
 drawRegionScene(){},solidAt:()=>false,
 sceneInfo:()=>({r:4,zi:1,kind:'zone'}),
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
const A=areas.z4_1,A1=areas.z1_1;
/* pier centre + branch paths open, sea beside pier closed */
for(const[px,py]of[[1024,1520],[1024,1320],[1024,1240],[1024,1040],
 [1024,840],[1024,700],[1024,520],[680,1660],[1380,1660],
 [620,460],[1500,560],[380,840],[1680,840],[380,1240],[1680,1240]])
 ok(!A.solids(px,py),'pier/path open '+px+','+py);
ok(A.solids(700,1040)&&A.solids(1400,1040),'sea beside pier solid');
ok(A.solids(1276,1046),'boat hull solid');
ok(A.solids(430,1640)&&A.solids(430,442)&&A.solids(1720,540)&&A.solids(1620,1640),
 'camp/shrine/watch/ruins footprints solid');
ok(A.solids(520,700)&&A.solids(1290,1320),'salt crystals solid');
const shore=ctx.spawnLiving(4,1);
ok(shore.length>=18,'shore spawned count '+shore.length);
ok(shore.every(e=>e.def&&e.def.name),'shore defs named');
const land=shore.filter(e=>e.slot!==2),sea=shore.filter(e=>e.slot===2);
ok(sea.length>=2,'aquatic shore snakes '+sea.length);
ok(sea.every(e=>e.homeY>906&&e.homeY<1174&&Math.abs(e.homeX-1024)>200),
 'aquatic homes in sea away from pier');
ok(sea.every(e=>Math.hypot(e.x-1276,e.y-1046)>96),'aquatic away from boat');
ok(land.every(e=>!A.solids(e.homeX,e.homeY)),'land homes open');
const landSolid=land.filter(e=>A.solids(e.x,e.y));
ok(landSolid.length===0,'land none spawn in solid '+landSolid.length+
 ' '+landSolid.map(e=>[Math.round(e.x),Math.round(e.y)]).join(' '));
const near=(list,px,py,r)=>list.filter(e=>Math.hypot(e.x-px,e.y-py)<r).length;
ok(near(shore,1024,1520,620)>=6,'shore near entrance '+near(shore,1024,1520,620));
const names=[...new Set(shore.map(e=>e.def.name))];
ok(names.includes('نمک‌پوسته')&&names.includes('ساحل‌مار'),
 'exact source names '+names.join(','));
const snakeDef=ctx.livingMonsterDef(4,1,2);
ok(snakeDef&&snakeDef.name==='ساحل‌مار','shore snake exact name');
const live240=fs.readFileSync('assets/live-fixes-v240.js','utf8');
ok(live240.includes('[[820,1300],[960,1240],[1100,1240],[1240,1300]]'),
 'entrance pack spots present');
for(const[px,py]of[[820,1300],[960,1240],[1100,1240],[1240,1300]]){
 ok(!A.solids(px,py),'entrance spot open shore '+px+','+py);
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
const mctx={console,window:{},T:1,scene:'z4_1',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},x:mockCtx,
 drawFrame(){},frame(){},plateReady:()=>false,loadPlate:(im)=>im,Image:class{},
 document:{createElement:()=>({getContext:()=>mockCtx})},
 monsterCategory:()=>'quadruped',performance:{now:()=>0}};
mctx.window=mctx;vm.createContext(mctx);
vm.runInContext(full,mctx);
mctx.drawMonsterFull=()=>false;
mctx.drawLivingMonster({def:snakeDef,slot:2,x:420,y:1040,dir:-1,
 state:'idle',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.includes('ساحل‌مار'),
 'shore snake exact name plate drawn '+texts.join('|'));
ok(paints>=20,'snake fallback body paint ops '+paints);
texts.length=0;paints=0;
for(let k=0;k<13;k++)
 mctx.drawLivingMonster({def:{name:'نمک‌پوسته',region:4,zi:1,slot:0},
  slot:0,x:820+k*8,y:1300,dir:-1,state:'roam',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.filter(t=>t==='نمک‌پوسته').length===13,
 'all 13 same-name plates drawn '+texts.length);
ok(paints>=13*20,'fallback body paint ops '+paints);
ok(mockCtx.globalAlpha===1,'fallback alpha restored to 1');
const py=execFileSync('python3',['-c',`
from PIL import Image
for f,rows in [('assets/monsters-r4z1-painted-v273.webp',9),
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
 'painted r4z1+r1z1 body pixels '+rows.join(','));
ok(idx.includes('2026-12-25-etranom-v1195'),'meta+BUILD v1195');
ok((idx.match(/\?v=1195/g)||[]).length===142,'all 142 assets v1195');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
