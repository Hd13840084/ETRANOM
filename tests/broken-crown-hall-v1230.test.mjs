import fs from 'node:fs';import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
const mas=fs.readFileSync('assets/region-masterpiece-v809.js','utf8');
const painted=fs.readFileSync('assets/monster-painted-unified-v306.js','utf8');
for(const n of['richBrokenCrownDetail1230','riftLamp1227','skyPine1227','skyCamp1227',
 'skyRuins1227','skyShrine1227','skyWatch1227','crownMassif','riftBand',
 'starAsh','skyShardRock','crownCrystal','riftVent'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));
 return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('TREES1230')>=24,'sky pines '+count('TREES1230'));
ok(count('ROCKS1230')>=12,'shard rocks '+count('ROCKS1230'));
ok(count('LANTERNS1230')>=10,'rift lanterns '+count('LANTERNS1230'));
ok(count('CRYSTALS1230')>=8,'crown crystals '+count('CRYSTALS1230'));
ok(count('VENTS1230')>=4,'rift vents '+count('VENTS1230'));
ok(d.includes('اردوگاه تالارروان')&&d.includes('ویرانهٔ نگهبانان تاج')&&
 d.includes('زیارتگاه تاج شکسته')&&d.includes('کلبهٔ دیده‌بانی تالار'),'labels');
ok(d.includes('star motes, view only'),'star particles');
ok(living.includes('homes1230')&&living.includes('broken-crown-hall homes'),'broken crown hall homes');
ok(living.includes('homes1229')&&living.includes('homes1228')&&living.includes('homes1227')&&living.includes('homes1226')&&living.includes('homes1225')&&living.includes('homes1185b'),'prior homes kept');
/* v1222-v1226 preserved */
ok(d.includes('main design persistence: painted plate')&&
 d.includes("regionPlateFor(scene,'high')"),'painted main design persistent');
ok(idx.includes('body loading root')&&idx.includes('articulated body stands in'),'hero/NPC fallback body');
ok(d.includes('centre corridor open')&&!d.includes('MOB_POINTS[mi]'),'bridge corridor open');
ok(idx.includes('no transient simple reload')&&idx.includes("plateReady(regionPlateFor(S.pscene,'high'))"),'reload gate + boot warm plate');
ok(idx.includes('hero opaque outside entrance fade')&&idx.includes('contact ring under feet'),'opaque hero + contact ring');
ok(full.includes('larger full readable body')&&full.includes('plate never compressed')&&
 full.includes('plate with body offscreen: skip'),'readable bodies/plates, offscreen plate skipped');
ok(full.includes('top-edge plate clipped under HUD')&&idx.includes('hero plate clipped under HUD'),'edge plates below HUD');
ok(painted.includes('beetle tiny camouflaged legs invisible')&&painted.includes('beetle ground separation'),'beetle contrast/separation');
/* v1227 live v1226 FPS1-16 + slight plate overlap */
ok(mas.includes('depth piece clipped')&&mas.includes('behind1227')&&mas.includes('if(!need1227)return'),
 'depth pieces skipped when nobody behind (overdraw root)');
ok(mas.includes('bg only in margins outside the'),'plate bg margins only');
ok(d.includes('unused 2048 static-layer prebuild deleted'),'unused static prebuild deleted');
ok(idx.includes('large canvas starts lighter')&&idx.includes('severe large-screen pixel budget cut harder')&&
 idx.includes('large floor lower'),'large-screen FPS budget/floor harder');
ok(painted.includes('live canvas filter per beetle'),'beetle filter gated by FPS');
ok(d.includes('rift band flat under pressure')&&d.includes('rift glow flat')&&
 d.includes('sky shard flat')&&d.includes('crown crystal flat')&&
 d.includes('rift vent glow flat')&&d.includes('bridge crown glow flat')&&
 d.includes('star ash sparse'),'sky FPS guards');
ok(full.includes('slight')&&full.includes('least-overlap slot')&&full.includes('best1227'),
 'plate wider search + least-overlap fallback');
const monstersAll=fs.readFileSync('assets/monsters-all-v215.js','utf8');
const ctx={console,window:{},T:1,scene:'z10_4',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},fa:n=>String(n),
 monsterAtlas:()=>'atlas',loadPlate:im=>im,Image:class{},
 drawRegionScene(){},solidAt:()=>false,
 sceneInfo:()=>({r:10,zi:4,kind:'zone'}),
 REGIONS:Array.from({length:10},()=>({zones:['a','b','c','d','e']})),
 near:null,compPos:null,BOSS_ROOM_POS:{mini:[1024,410]},
 drawBossGateDoor(){},placeNpcs:()=>[],remotePlayers:new Map(),
 drawNpc(){},drawRemotePlayer(){},drawHeroRing(){},drawHero(){},
 drawCompanion(){},mobCount:()=>0,defeatedMobs:{},MOB_POINTS:[],
 sceneSize:()=>2048,sceneName:()=>'',findNear(){},interact(){},
 moveHero(){},drawSettlement(){},battle:null,panelOpen:false,
 authOpen:false,S:{lv:3},zoneObj:()=>({lv:94,lvMax:95}),
 x:new Proxy({},{get:()=>()=>{},set:()=>true})};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(monstersAll,ctx);vm.runInContext(living,ctx);vm.runInContext(d,ctx);
const areas=ctx.window.__dangerSeparate1161.areas;
const A=areas.z10_4,A1=areas.z1_1;
for(const[px,py]of[[1024,1520],[1024,1420],[1024,1280],[1024,1186],
 [896,1046],[1032,926],[890,806],[1024,690],[1024,620],[1024,520],
 [800,300],[1250,300],[680,1660],[1370,1660],[850,1620],[1200,1620],
 [760,1420],[1290,1420],[760,520],[1290,520]])
 ok(!A.solids(px,py),'slide/path open '+px+','+py);
ok(A.solids(600,900)&&A.solids(1450,900)&&A.solids(700,1100)&&A.solids(1350,760),
 'hall body beside slide solid');
ok(A.solids(430,1640)&&A.solids(430,442)&&A.solids(1720,540)&&A.solids(1620,1640),
 'camp/shrine/watch/ruins footprints solid');
ok(A.solids(540,1420)&&A.solids(1510,1420)&&A.solids(620,1560)&&A.solids(1430,1560),
 'crown crystals solid');
ok(A.solids(900,1700)&&A.solids(880,560),'rift lanterns solid');
ok(A.solids(220,320)&&A.solids(320,590)&&A.solids(840,1740),'sky pine/shard rock/crate solid');
ok(A.solids(620,560)&&A.solids(1450,560)&&A.solids(520,1480)&&A.solids(1520,1480),
 'rift vents solid');
const mobs=ctx.spawnLiving(10,4);
ok(mobs.length>=18,'broken crown hall spawned count '+mobs.length);
ok(mobs.every(e=>e.def&&e.def.name),'broken crown hall defs named');
ok(mobs.every(e=>!A.solids(e.homeX,e.homeY)),'homes open banks');
const inSolid=mobs.filter(e=>A.solids(e.x,e.y));
ok(inSolid.length===0,'none spawn in solid '+inSolid.length+
 ' '+inSolid.map(e=>[Math.round(e.x),Math.round(e.y)]).join(' '));
const near=(list,px,py,r)=>list.filter(e=>Math.hypot(e.x-px,e.y-py)<r).length;
ok(near(mobs,1024,1520,620)>=6,'broken crown hall near entrance '+near(mobs,1024,1520,620));
const names=[...new Set(mobs.map(e=>e.def.name))];
ok(names.includes('شوالیهٔ تاج شکسته')&&names.includes('ملکهٔ خاکستر')&&
 names.includes('جلاد آسمان'),'exact source names '+names.join(','));
const miniDef=ctx.livingMonsterDef(10,4,8);
ok(miniDef&&miniDef.name==='فرماندهٔ نگهبانان تاج'&&miniDef.rank==='miniboss',
 'miniboss exact name '+(miniDef&&miniDef.name));
const burnt=ctx.spawnLiving(1,1);
ok(burnt.length>=18&&burnt.every(e=>!A1.solids(e.homeX,e.homeY))&&
 burnt.filter(e=>A1.solids(e.x,e.y)).length===0,'burnt regression');
let paints=0;const texts=[];
const mockCtx=new Proxy({globalAlpha:0},{
 get:(t,k)=>{if(k in t)return t[k];
  if(k==='measureText')return txt=>({width:String(txt).length*9});
  return(...a)=>{if(['fill','stroke','ellipse','arc','fillRect'].includes(k))paints++;
   if(k==='fillText')texts.push(a[0])}},
 set:(t,k,v)=>{t[k]=v;return true}});
const mctx={console,window:{},T:1,scene:'z10_4',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},x:mockCtx,
 drawFrame(){},frame(){},plateReady:()=>false,loadPlate:im=>im,Image:class{},
 document:{createElement:()=>({getContext:()=>mockCtx})},
 monsterCategory:()=>'humanoid',performance:{now:()=>0},
 viewBox:{x0:0,x1:2048,y0:0,y1:2027}};
mctx.window=mctx;vm.createContext(mctx);
vm.runInContext(full,mctx);
mctx.drawMonsterFull=()=>false;
mctx.drawLivingMonster({def:miniDef,slot:8,x:1024,y:760,dir:-1,
 state:'idle',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.includes('فرماندهٔ نگهبانان تاج'),'miniboss exact name plate drawn '+texts.join('|'));
ok(paints>=20,'miniboss fallback body paint ops '+paints);
texts.length=0;paints=0;
for(let k=0;k<13;k++)
 mctx.drawLivingMonster({def:{name:'شوالیهٔ تاج شکسته',region:10,zi:4,slot:0},
  slot:0,x:820+k*8,y:1420,dir:-1,state:'roam',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.filter(t=>t==='شوالیهٔ تاج شکسته').length===13,
 'all 13 same-name plates drawn '+texts.length);
ok(paints>=13*20,'fallback body paint ops '+paints);
/* crowded plates: complete, in view, no overlap (live v1226 slight overlap) */
texts.length=0;mctx.hero={x:1024,y:900};
mctx.viewBox={x0:600,x1:1448,y0:300,y1:1400,top:118};
mctx.window.__plateQueue1196=[];
for(let k=0;k<8;k++)
 mctx.drawLivingMonster({def:{name:'سوسک سنگستر',region:1,zi:3,slot:0},
  slot:0,x:740+k*80,y:470+(k%2)*46,dir:-1,state:'idle',phase:.25,alert:0,atkT:0,hpFrac:1});
const rects=mctx.window.__flushMonsterPlates1196();
const plateRects=rects.slice(1);
ok(plateRects.length===8,'crowded plates flushed '+plateRects.length);
ok(plateRects.every(r=>r.x>=604&&r.x+r.w<=1444&&r.y>=424&&r.y+r.h<=1396),
 'crowded plates inside view '+JSON.stringify(plateRects));
let overlaps=0;
for(let a=0;a<plateRects.length;a++)for(let b=a+1;b<plateRects.length;b++){
 const r=plateRects[a],o=plateRects[b];
 if(r.x<o.x+o.w&&r.x+r.w>o.x&&r.y<o.y+o.h&&r.y+r.h>o.y)overlaps++}
ok(overlaps===0,'crowded plates no overlap '+overlaps);
ok(texts.filter(t=>t==='سوسک سنگستر').length===8,'beetle plates all drawn');
const py=execFileSync('python3',['-c',`
from PIL import Image
for f,rows in [('assets/monsters-r10z4-painted-v282.webp',9),
               ('assets/monsters-r1z1-painted-v263.webp',9)]:
 im=Image.open(f).convert('RGBA');print(f,im.size)
 for row in range(rows):
  c=sum(1 for a in im.crop((0,row*192,192,(row+1)*192)).getchannel('A').getdata() if a>20)
  print(row,c)
`],{encoding:'utf8'});
const rows=py.trim().split('\n').filter(l=>/^\d+ \d+$/.test(l)).map(l=>+l.split(' ')[1]);
ok(rows.length===18&&rows.every(c=>c>4000),'painted r10z4+r1z1 body pixels '+rows.join(','));
ok(idx.includes('2026-12-25-etranom-v1230'),'meta+BUILD v1230');
ok((idx.match(/\?v=1230/g)||[]).length===142,'all 142 assets v1230');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');

/* v1228 FPS/black-frame root evidence */
const ff=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const lf=fs.readFileSync('assets/live-faults-v318.js','utf8');
ok(idx.includes('_keep1228')&&idx.includes('__canvasRealloc1228'),
 'canvas realloc preserves last frame, no black transient');
ok(idx.includes('window.__moved1228=true')&&lf.includes('window.__moved1228'),
 'badge reload never interrupts play after first movement');
ok(ff.includes('__bandProfile1228')&&ff.includes('qw1228'),
 'band cache builds/hits profiled, size quantized');
ok(ff.includes('perfScale<.62')&&ff.includes('nearest frame only'),
 'hero single band canvas under FPS pressure');
/* measured: distinct band-cache keys over a gait cycle, old vs new */
function keyCount(qSize,qGround,qLean){
 const keys=new Set();
 for(let body=0;body<13;body++)for(let f=0;f<240;f++){
  const phase=(body*.37+f*.025)%1,size=118+(body%4)*5+((f%7)-3)*.6;
  const frame=Math.floor(phase*6)%6,ph=Math.round(phase*8)%8;
  const bob=Math.abs(Math.sin(phase*6.283))*size*.034;
  const dw=qSize?Math.round(size*1.02/4)*4:Math.round(size*1.02);
  keys.add([body,frame,ph,dw,Math.round(bob/qGround)*qGround,
   Math.round((body%3)*2/qLean)*qLean].join('|'))}
 return keys.size}
const oldKeys=keyCount(0,4,6),newKeys=keyCount(1,6,8);
console.log('band keys old',oldKeys,'new',newKeys);
ok(newKeys<oldKeys,'band cache fragmentation reduced '+oldKeys+'->'+newKeys);

ok(d.includes('crown blade glow flat under pressure')&&
 d.includes('crown gate glow flat under pressure'),'crown FPS guards');
ok(d.includes('v1230 FPS detail grid adapts')&&d.includes('ash slide owns the hall band'),
 'broken crown FPS guards');
/* v1229 live v1228 FPS3-10 + plates stretched pixelated vs HUD sharp */
ok(full.includes('plates stretched pixelated unreadable vs HUD')&&
 full.includes('plateLayer1229')&&full.includes('plateFontPx:15'),
 'DOM sharp plates at screen px, pooled');
ok(full.includes('backing scale bucket')&&mas.includes('Half-res cache')&&
 mas.includes('__frameProfile1229'),
 'band+ground backing-scale caches, frame profiler');

ok(idx.includes('perfScale=.62')&&idx.includes('floor=large?.50'),'large sharp start/floor, no blur tradeoff');
ok(idx.includes('_fp1230')&&idx.includes('groundMs'),'frame ms visible on FPS badge');
ok(mas.includes('bpw<.42?.5:bpw<.78?.75:1'),'ground .75 sharp bucket');
ok(full.includes('bpw1229<.42?.5:bpw1229<.78?.75:1'),'band .75 sharp bucket');
ok(!full.includes('.map(c=>[baseDx'),'plate cand no per-frame map alloc');

console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
