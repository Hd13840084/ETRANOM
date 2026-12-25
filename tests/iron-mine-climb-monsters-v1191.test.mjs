import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
for(const n of['richMineDetail1191','mineCamp1191','mineShrine1191',
 'mineWatch1191','mineRuins1191'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));
 return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('TREES1191')>=24,'snow pines '+count('TREES1191'));
ok(count('ROCKS1191')>=12,'iron rocks '+count('ROCKS1191'));
ok(count('LANTERNS1191')>=10,'lanterns '+count('LANTERNS1191'));
ok(count('CRY1191')>=6,'ice crystals '+count('CRY1191'));
ok(d.includes('اردوگاه معدنچیان رها شده')&&d.includes('زیارتگاه رگهٔ آهن')&&
 d.includes('کلبهٔ دیده‌بانی معدن')&&d.includes('ویرانهٔ معدن آهن رها شده'),'labels');
ok(living.includes('homes1191')&&living.includes('Abandoned Iron Mine homes'),
 'iron mine homes');
ok(living.includes('homes1190')&&living.includes('homes1185b'),'prior homes kept');
ok(full.includes('visibleMonsterFallback1183'),'visible fallback body');
ok(full.includes('monsterPlate1189'),'exact monster name/health plate');
ok(!full.includes("dist(e.x,e.y,hero.x,hero.y)<460)label(e.x"),
 'name not distance-gated label');
ok(full.includes('boss?138')&&full.includes('96+(e.slot%4)*5'),
 'coordinated monster scale');
ok(d.includes('s=140'),'rich detail grid lighter');
const monstersAll=fs.readFileSync('assets/monsters-all-v215.js','utf8');
const ctx={console,window:{},T:1,scene:'z3_2',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},fa:n=>String(n),
 monsterAtlas:()=>'atlas',loadPlate:(im)=>im,Image:class{},
 drawRegionScene(){},solidAt:()=>false,
 sceneInfo:()=>({r:3,zi:2,kind:'zone'}),
 REGIONS:[{zones:['جنگل سوخته']},{zones:[]},
  {zones:['گذرگاه یخ‌زده','معدن رها شده آهن']}],
 near:null,compPos:null,BOSS_ROOM_POS:{mini:[1024,410]},
 drawBossGateDoor(){},placeNpcs:()=>[],remotePlayers:new Map(),
 drawNpc(){},drawRemotePlayer(){},drawHeroRing(){},drawHero(){},
 drawCompanion(){},mobCount:()=>0,defeatedMobs:{},MOB_POINTS:[],
 sceneSize:()=>2048,sceneName:()=>'',findNear(){},interact(){},
 moveHero(){},drawSettlement(){},battle:null,panelOpen:false,
 authOpen:false,S:{lv:3},zoneObj:()=>({lv:13}),
 x:new Proxy({},{get:()=>()=>{},set:()=>true})};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(monstersAll,ctx);
vm.runInContext(living,ctx);
vm.runInContext(d,ctx);
const areas=ctx.window.__dangerSeparate1161.areas;
const A=areas.z3_2,A1=areas.z1_1;
/* switchback climb points and summit open, slope beside closed */
for(const[px,py]of[[1024,1010],[790,850],[1040,700],[820,550],[1024,460]])
 ok(!A.solids(px,py),'climb/summit open '+px+','+py);
ok(A.solids(600,900)&&A.solids(1450,900)&&A.solids(600,600)&&A.solids(1450,600),
 'slope beside climb solid');
ok(A.solids(430,1640)&&A.solids(430,452)&&A.solids(1620,500)&&A.solids(1620,1640),
 'camp/shrine/watch/ruins footprints solid');
ok(!A.solids(680,1660)&&!A.solids(1380,1660)&&!A.solids(400,560)&&!A.solids(1780,560),
 'branch path ends open');
ok(A.solids(520,360)&&A.solids(1510,1200),'ice crystals solid');
ok(!A.solids(1024,1520)&&!A.solids(1024,1240),'entrance ground open');
const mine=ctx.spawnLiving(3,2);
ok(mine.length>=18,'mine spawned count '+mine.length);
ok(mine.every(e=>e.def&&e.def.name),'mine defs named');
ok(mine.every(e=>!A.solids(e.homeX,e.homeY)),'mine homes open');
const mineSolid=mine.filter(e=>A.solids(e.x,e.y));
ok(mineSolid.length===0,'mine none spawn in solid '+mineSolid.length+
 ' '+mineSolid.map(e=>[Math.round(e.x),Math.round(e.y)]).join(' '));
const near=(list,px,py,r)=>list.filter(e=>Math.hypot(e.x-px,e.y-py)<r).length;
ok(near(mine,1024,1520,620)>=6,'mine near entrance '+near(mine,1024,1520,620));
const names=[...new Set(mine.map(e=>e.def.name))];
ok(names.includes('آهن‌خوار')&&names.includes('زنگاربال'),
 'exact source names '+names.join(','));
const live240=fs.readFileSync('assets/live-fixes-v240.js','utf8');
ok(live240.includes('[[820,1300],[960,1240],[1100,1240],[1240,1300]]'),
 'entrance pack spots present');
for(const[px,py]of[[820,1300],[960,1240],[1100,1240],[1240,1300]]){
 ok(!A.solids(px,py),'entrance spot open mine '+px+','+py);
 ok(!A1.solids(px,py),'entrance spot open burnt '+px+','+py);}
const burnt=ctx.spawnLiving(1,1);
ok(burnt.length>=18,'burnt spawned count '+burnt.length);
ok(burnt.every(e=>!A1.solids(e.homeX,e.homeY)),'burnt homes open');
ok(burnt.filter(e=>A1.solids(e.x,e.y)).length===0,'burnt none spawn in solid');
ok(near(burnt,1024,1520,620)>=6,'burnt near entrance '+near(burnt,1024,1520,620));
/* actual draw: every visible monster gets body paint + exact name
   plate, same-name neighbours included */
let paints=0;const texts=[];
const mockCtx=new Proxy({globalAlpha:0},{
 get:(t,k)=>{if(k in t)return t[k];
  if(k==='measureText')return txt=>({width:String(txt).length*9});
  return(...a)=>{if(['fill','stroke','ellipse','arc','fillRect'].includes(k))paints++;
   if(k==='fillText')texts.push(a[0])}},
 set:(t,k,v)=>{t[k]=v;return true}});
const mctx={console,window:{},T:1,scene:'z3_2',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},x:mockCtx,
 drawFrame(){},frame(){},plateReady:()=>false,loadPlate:(im)=>im,Image:class{},
 document:{createElement:()=>({getContext:()=>mockCtx})},
 monsterCategory:()=>'quadruped',performance:{now:()=>0}};
mctx.window=mctx;vm.createContext(mctx);
vm.runInContext(full,mctx);
mctx.drawMonsterFull=()=>false;
for(let k=0;k<13;k++)
 mctx.drawLivingMonster({def:{name:'آهن‌خوار',region:3,zi:2,slot:0},
  slot:0,x:820+k*8,y:1300,dir:-1,state:'roam',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.filter(t=>t==='آهن‌خوار').length===13,
 'all 13 same-name plates drawn '+texts.length);
ok(paints>=13*20,'fallback body paint ops '+paints);
ok(mockCtx.globalAlpha===1,'fallback alpha restored to 1');
const py=execFileSync('python3',['-c',`
from PIL import Image
for f in ['assets/monsters-r3z2-painted-v272.webp',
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
 'painted r3z2+r1z1 body pixels '+rows.join(','));
ok(idx.includes('2026-12-25-etranom-v1191'),'meta+BUILD v1191');
ok((idx.match(/\?v=1191/g)||[]).length===142,'all 142 assets v1191');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
