import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
for(const n of['richGlassDetail1200','glassCamp1200','glassRuins1200',
 'glassShrine1200','glassWatch1200','glassTree1200','glassBridge','glassCanyon'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));
 return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('TREES1200')>=24,'glass trees '+count('TREES1200'));
ok(count('ROCKS1200')>=12,'sand rocks '+count('ROCKS1200'));
ok(count('LANTERNS1200')>=10,'lanterns '+count('LANTERNS1200'));
ok(count('CRYSTALS1200')>=8,'glass crystals '+count('CRYSTALS1200'));
ok(d.includes('اردوگاه شیشه‌روان')&&d.includes('زیارتگاه آینه و خورشید')&&
 d.includes('کلبهٔ دیده‌بانی دره')&&d.includes('ویرانهٔ پل‌بانان شیشه‌ای'),'labels');
ok(d.includes('glass dust and sun motes'),'glass particles');
ok(living.includes('homes1200')&&living.includes('Glass Canyon homes'),'glass homes');
ok(living.includes('homes1199')&&living.includes('homes1198'),'prior homes kept');
ok(full.includes('visibleMonsterFallback1183'),'visible fallback body');
ok(full.includes('monsterPlate1189'),'exact monster name/health plate');
const monstersAll=fs.readFileSync('assets/monsters-all-v215.js','utf8');
const ctx={console,window:{},T:1,scene:'z5_1',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},fa:n=>String(n),
 monsterAtlas:()=>'atlas',loadPlate:(im)=>im,Image:class{},
 drawRegionScene(){},solidAt:()=>false,
 sceneInfo:()=>({r:5,zi:1,kind:'zone'}),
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
const A=areas.z5_1,A1=areas.z1_1;
for(const[px,py]of[[1024,1520],[1024,1320],[1024,1040],[1024,760],
 [680,1660],[1380,1660],[360,1400],[1690,1400],[360,760],[1690,760]])
 ok(!A.solids(px,py),'bridge/path open '+px+','+py);
ok(A.solids(400,1040)&&A.solids(1600,1040),'canyon beside bridge solid');
ok(A.solids(918,902)&&A.solids(1130,1178),'bridge posts solid');
ok(A.solids(430,1640)&&A.solids(1620,1640)&&A.solids(430,442)&&A.solids(1720,480),
 'camp/ruins/shrine/watch footprints solid');
ok(A.solids(520,1400)&&A.solids(1528,1400),'glass crystals solid');
const mobs=ctx.spawnLiving(5,1);
ok(mobs.length>=18,'glass spawned count '+mobs.length);
ok(mobs.every(e=>e.def&&e.def.name),'glass defs named');
ok(mobs.every(e=>!A.solids(e.homeX,e.homeY)),'glass homes open');
const inSolid=mobs.filter(e=>A.solids(e.x,e.y));
ok(inSolid.length===0,'glass none spawn in solid '+inSolid.length+
 ' '+inSolid.map(e=>[Math.round(e.x),Math.round(e.y)]).join(' '));
const near=(list,px,py,r)=>list.filter(e=>Math.hypot(e.x-px,e.y-py)<r).length;
ok(near(mobs,1024,1520,620)>=6,'glass near entrance '+near(mobs,1024,1520,620));
const names=[...new Set(mobs.map(e=>e.def.name))];
ok(names.includes('شیشه‌خزک آفتاب‌سوخته')&&names.includes('عقرب تیغ‌آینه'),
 'exact source names '+names.join(','));
const def0=ctx.livingMonsterDef(5,1,0);
ok(def0&&def0.name==='شیشه‌خزک آفتاب‌سوخته','slot0 exact name');
const live240=fs.readFileSync('assets/live-fixes-v240.js','utf8');
ok(live240.includes('[[820,1300],[960,1240],[1100,1240],[1240,1300]]'),
 'entrance pack spots present');
for(const[px,py]of[[820,1300],[960,1240],[1100,1240],[1240,1300]]){
 ok(!A.solids(px,py),'entrance spot open glass '+px+','+py);
 ok(!A1.solids(px,py),'entrance spot open burnt '+px+','+py);}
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
const mctx={console,window:{},T:1,scene:'z5_1',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},x:mockCtx,
 drawFrame(){},frame(){},plateReady:()=>false,loadPlate:(im)=>im,Image:class{},
 document:{createElement:()=>({getContext:()=>mockCtx})},
 monsterCategory:()=>'quadruped',performance:{now:()=>0}};
mctx.window=mctx;vm.createContext(mctx);
vm.runInContext(full,mctx);
mctx.drawMonsterFull=()=>false;
mctx.drawLivingMonster({def:def0,slot:0,x:850,y:1620,dir:-1,
 state:'idle',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.includes('شیشه‌خزک آفتاب‌سوخته'),
 'slot0 exact name plate drawn '+texts.join('|'));
ok(paints>=20,'slot0 fallback body paint ops '+paints);
texts.length=0;paints=0;
for(let k=0;k<13;k++)
 mctx.drawLivingMonster({def:{name:'عقرب تیغ‌آینه',region:5,zi:1,slot:1},
  slot:1,x:820+k*8,y:1300,dir:-1,state:'roam',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.filter(t=>t==='عقرب تیغ‌آینه').length===13,
 'all 13 same-name plates drawn '+texts.length);
ok(paints>=13*20,'fallback body paint ops '+paints);
ok(mockCtx.globalAlpha===1,'fallback alpha restored to 1');
const py=execFileSync('python3',['-c',`
from PIL import Image
for f,rows in [('assets/monsters-r5z1-painted-v275.webp',9),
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
 'painted r5z1+r1z1 body pixels '+rows.join(','));
ok(idx.includes('2026-12-25-etranom-v1200'),'meta+BUILD v1200');
ok((idx.match(/\?v=1200/g)||[]).length===142,'all 142 assets v1200');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');
/* v1200 live v1199 faults */
ok(d.includes('e.y>hero.y+112')&&d.includes('drawHero(1);'),
 'ghost only true occluder, detailed hero redrawn');
ok(!d.includes('globalAlpha=.94'),'no opaque gold silhouette');
ok(d.includes('orange zigzag cracks too loud'),'cracks calmed');
ok(idx.includes('min-height:120px')&&idx.includes('battle image invisible'),
 'battle image explicit height');
const v318=fs.readFileSync('assets/live-faults-v318.js','utf8');
ok(v318.includes('setTimeout(check,1200)'),'badge recheck faster');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
