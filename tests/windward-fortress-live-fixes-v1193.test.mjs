import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
for(const n of['richWindDetail1193','windCamp1193','windShrine1193',
 'windWatch1193','windRuins1193','iceSlide','fortTower'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));
 return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('TREES1193')>=24,'snow pines '+count('TREES1193'));
ok(count('ROCKS1193')>=12,'iron rocks '+count('ROCKS1193'));
ok(count('LANTERNS1193')>=10,'lanterns '+count('LANTERNS1193'));
ok(count('CRY1193')>=8,'ice crystals '+count('CRY1193'));
ok(d.includes('اردوگاه بادگیر')&&d.includes('زیارتگاه باد سرد')&&
 d.includes('کلبهٔ دیده‌بانی دژ بادگیر')&&d.includes('ویرانهٔ دژ بادگیر'),'labels');
ok(d.includes('wind-blown snow streaks'),'wind snow spray particles');
ok(living.includes('homes1193')&&living.includes('Windward Fortress homes'),
 'windward homes');
ok(living.includes('homes1191')&&living.includes('homes1185b'),'prior homes kept');
ok(full.includes('visibleMonsterFallback1183'),'visible fallback body');
ok(full.includes('monsterPlate1189'),'exact monster name/health plate');
ok(!full.includes("dist(e.x,e.y,hero.x,hero.y)<460)label(e.x"),
 'name not distance-gated label');
ok(full.includes('boss?132')&&full.includes('92+(e.slot%4)*4'),
 'coordinated monster scale');
ok(d.includes('s=164'),'rich detail grid lighter');
const monstersAll=fs.readFileSync('assets/monsters-all-v215.js','utf8');
const ctx={console,window:{},T:1,scene:'z3_4',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},fa:n=>String(n),
 monsterAtlas:()=>'atlas',loadPlate:(im)=>im,Image:class{},
 drawRegionScene(){},solidAt:()=>false,
 sceneInfo:()=>({r:3,zi:4,kind:'zone'}),
 REGIONS:[{zones:['جنگل سوخته']},{zones:[]},
  {zones:['گذرگاه یخ‌زده','معدن رها شده آهن','غار بلور سرد','دژ بادگیر']}],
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
const A=areas.z3_4,A1=areas.z1_1;
/* slide channel + aprons open, banks beside slide closed */
for(const[px,py]of[[1024,1520],[1024,1320],[1024,1180],[850,1000],[1060,810],[820,620],[1024,430]])
 ok(!A.solids(px,py),'slide/apron open '+px+','+py);
ok(A.solids(700,620)&&A.solids(1350,620)&&A.solids(760,820)&&A.solids(1290,820),
 'slide banks solid');
ok(A.solids(560,520)&&A.solids(1488,520)&&A.solids(560,1160)&&A.solids(1488,1160),
 'four fortress towers solid');
ok(A.solids(430,1640)&&A.solids(330,872)&&A.solids(1720,900)&&A.solids(1620,1640),
 'camp/shrine/watch/ruins footprints solid');
ok(!A.solids(680,1660)&&!A.solids(1380,1660)&&!A.solids(380,1320)&&!A.solids(1700,1320),
 'branch path ends open');
ok(A.solids(520,720)&&A.solids(1528,1400),'ice crystals solid');
const cave=ctx.spawnLiving(3,4);
ok(cave.length>=18,'cave spawned count '+cave.length);
ok(cave.every(e=>e.def&&e.def.name),'cave defs named');
ok(cave.every(e=>!A.solids(e.homeX,e.homeY)),'cave homes open');
const caveSolid=cave.filter(e=>A.solids(e.x,e.y));
ok(caveSolid.length===0,'cave none spawn in solid '+caveSolid.length+
 ' '+caveSolid.map(e=>[Math.round(e.x),Math.round(e.y)]).join(' '));
const near=(list,px,py,r)=>list.filter(e=>Math.hypot(e.x-px,e.y-py)<r).length;
ok(near(cave,1024,1520,620)>=6,'cave near entrance '+near(cave,1024,1520,620));
const names=[...new Set(cave.map(e=>e.def.name))];
ok(names.includes('تندبادبال')&&names.includes('بادبر'),
 'exact source names '+names.join(','));
const live240=fs.readFileSync('assets/live-fixes-v240.js','utf8');
ok(live240.includes('[[820,1300],[960,1240],[1100,1240],[1240,1300]]'),
 'entrance pack spots present');
for(const[px,py]of[[820,1300],[960,1240],[1100,1240],[1240,1300]]){
 ok(!A.solids(px,py),'entrance spot open windward '+px+','+py);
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
const mctx={console,window:{},T:1,scene:'z3_4',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},x:mockCtx,
 drawFrame(){},frame(){},plateReady:()=>false,loadPlate:(im)=>im,Image:class{},
 document:{createElement:()=>({getContext:()=>mockCtx})},
 monsterCategory:()=>'quadruped',performance:{now:()=>0}};
mctx.window=mctx;vm.createContext(mctx);
vm.runInContext(full,mctx);
mctx.drawMonsterFull=()=>false;
for(let k=0;k<13;k++)
 mctx.drawLivingMonster({def:{name:'تندبادبال',region:3,zi:4,slot:0},
  slot:0,x:820+k*8,y:1300,dir:-1,state:'roam',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.filter(t=>t==='تندبادبال').length===13,
 'all 13 same-name plates drawn '+texts.length);
ok(paints>=13*20,'fallback body paint ops '+paints);
ok(mockCtx.globalAlpha===1,'fallback alpha restored to 1');
const py=execFileSync('python3',['-c',`
from PIL import Image
for f in ['assets/monsters-r3z4-painted-v272.webp',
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
 'painted r3z4+r1z1 body pixels '+rows.join(','));
ok(idx.includes('2026-12-25-etranom-v1193'),'meta+BUILD v1193');
ok((idx.match(/\?v=1193/g)||[]).length===142,'all 142 assets v1193');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');

/* v1193 live roots, actual behaviour where possible */
const painted=fs.readFileSync('assets/monster-painted-unified-v306.js','utf8');
const f318=fs.readFileSync('assets/live-faults-v318.js','utf8');
const f820=fs.readFileSync('assets/map-root-v820.js','utf8');
ok(!idx.includes('etranom-selfupdate-1098')&&idx.includes('no auto reload chase'),
 'badge served exact, no self-update reload');
ok(f318.includes('no stale-badge reload chase')&&
 f820.includes('competing badge reload deleted'),'competing badge reloads off');
ok(idx.includes('_pd1193=_e1193.preventDefault.bind(_e1193)')&&
 !idx.includes('preventDefault:()=>e.preventDefault()'),
 'arrow/W preventDefault no recursion');
ok(idx.includes('(wantRun?372:292)*(.55+.45*mag)')&&
 idx.includes('simStep=acc>.18?1/12:1/60'),'joystick/key + low-FPS sim firmer');
ok(living.includes('sight=sleeping?165:255')&&living.includes('if(d<68)')&&
 living.includes('e.speed*1.55'),'aggro radius/contact/chase reduced');
ok(fs.readFileSync('assets/live-faults-v290.js','utf8')
 .includes('livingCooldownUntil=Date.now()+30000'),'flee cooldown 30s');
ok(painted.includes('drawSize=size*1.02')&&painted.includes('size*.30,size*.082'),
 'painted scale + tight shadow');
ok(full.includes('world health bar on every monster')&&
 !full.includes('if(boss||hp<1)'),'world health every monster');
ok(full.includes('leanQ1193')&&full.includes('groundQ1193')&&
 full.includes('ph16/8'),'band cache quantized phases/bob/lean');
ok(full.includes('stride=size*(run?.19:.16)')&&
 living.includes('e.phase+=sp*dt/96'),'gait stride cadence no slide');
ok(d.includes('silhouette over the occluder')&&d.includes('actor1193'),
 'hero silhouette behind props');
ok(d.includes('lava bands narrow')&&d.includes('lava glow narrow'),
 'lava bands narrow');
ok(d.includes('Text is painted on the board itself'),
 'sign text painted, never blank');
vm.runInContext("scene='z1_1';sceneInfo=()=>({r:1,zi:1,kind:'zone'});hero.x=1024;hero.y=1520;"+
 "livingCooldownUntil=Date.now()+60000;updateLiving(0.016)",ctx);
let minPair=1e9;
for(let a=0;a<burnt.length;a++)for(let b=a+1;b<burnt.length;b++)
 minPair=Math.min(minPair,Math.hypot(burnt[a].x-burnt[b].x,burnt[a].y-burnt[b].y));
ok(minPair>=96,'burnt bodies separated min '+Math.round(minPair));
ok(near(burnt,1024,1520,620)<=12,'burnt entrance not 13 crowded '+
 near(burnt,1024,1520,620));
const signTexts=[];
const signCtx={console,window:{},T:1,hero:{x:900,y:1500},drawRegionScene(){},solidAt:()=>false,scene:'z3_4',sceneInfo:()=>({r:3,zi:4}),REGIONS:[{},{},{zones:['','','','دژ بادگیر']}],fa:n=>String(n),near:null,compPos:null,BOSS_ROOM_POS:{mini:[1024,410]},drawBossGateDoor(){},placeNpcs:()=>[],remotePlayers:new Map(),drawNpc(){},drawRemotePlayer(){},drawHeroRing(){},drawHero(){},drawCompanion(){},spawnLiving:()=>[],
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},
 x:new Proxy({},{get:(t,k)=>{
   if(k==='measureText')return txt=>({width:String(txt).length*8});
   if(k==='createRadialGradient'||k==='createLinearGradient')return()=>({addColorStop(){}});
   return(...a)=>{if(k==='fillText')signTexts.push(a[0])}},
  set:()=>true})};
signCtx.window=signCtx;vm.createContext(signCtx);
vm.runInContext(d,signCtx);
const signEnts=[];
signCtx.window.__dangerSeparate1161.areas.z3_4.draw(
 {x:1024,y:1000,viewW:1200,viewH:900},signEnts);
for(const e of signEnts)e.f();
ok(signTexts.some(t=>String(t).includes('دژ ویرانه بادگیر')),
 'sign board text drawn '+signTexts.join('|'));

console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
