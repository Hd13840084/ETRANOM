import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
for(const n of['richEchoDetail1189','echoCamp1189','echoShrine1189',
 'echoWatch1189','echoRuins1189','echoBossGuardian1189'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));
 return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('TREES1189')>=24,'willows '+count('TREES1189'));
ok(count('ROCKS1189')>=12,'rocks');
ok(count('LANTERNS1189')>=10,'lanterns');
ok(count('POOL5')>=4,'swamp pools');
ok(count('PIL5')>=6,'arena pillars');
ok(d.includes('اردوگاه قلب باتلاق')&&d.includes('زیارتگاه صدای گمشده')&&
 d.includes('کلبهٔ دیده‌بانی معبد')&&d.includes('ویرانهٔ معبد صدا'),'labels');
ok(living.includes('homes1189')&&living.includes('Swamp Heart homes'),
 'swamp heart homes');
ok(living.includes('homes1188')&&living.includes('homes1185b'),'prior homes kept');
ok(full.includes('visibleMonsterFallback1183'),'visible fallback body');
ok(full.includes('monsterPlate1189'),'exact monster plate');
ok(!full.includes("dist(e.x,e.y,hero.x,hero.y)<460)label(e.x"),
 'name not distance-gated label');
ok(full.includes('boss?138')&&full.includes('96+(e.slot%4)*5'),
 'coordinated monster scale');
ok(full.includes('size>=768'),'band cache no thrash');
ok(d.includes('s=140'),'rich detail grid lighter');
ok(idx.includes('const pad=90'),'camera no brown-bar overscroll');
ok(idx.includes('danger minimap is a living schematic'),'minimap schematic');
const monstersAll=fs.readFileSync('assets/monsters-all-v215.js','utf8');
const ctx={console,window:{},T:1,scene:'z2_5',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},fa:n=>String(n),
 monsterAtlas:()=>'atlas',loadPlate:(im)=>im,Image:class{},
 drawRegionScene(){},solidAt:()=>false,
 sceneInfo:()=>({r:2,zi:5,kind:'zone'}),
 REGIONS:[{zones:['جنگل سوخته']},
  {zones:['نیزار نجواگر','ویرانه غرق‌شده','جنگل ریشه شناور','دریاچه آینه سیاه','قلب باتلاق']}],
 near:null,compPos:null,BOSS_ROOM_POS:{mini:[1024,410]},
 drawBossGateDoor(){},placeNpcs:()=>[],remotePlayers:new Map(),
 drawNpc(){},drawRemotePlayer(){},drawHeroRing(){},drawHero(){},
 drawCompanion(){},mobCount:()=>0,defeatedMobs:{},MOB_POINTS:[],
 sceneSize:()=>2048,sceneName:()=>'',findNear(){},interact(){},
 moveHero(){},drawSettlement(){},battle:null,panelOpen:false,
 authOpen:false,S:{lv:3},zoneObj:()=>({lv:1}),
 x:new Proxy({},{get:()=>()=>{},set:()=>true})};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(monstersAll,ctx);
vm.runInContext(living,ctx);
vm.runInContext(d,ctx);
const areas=ctx.window.__dangerSeparate1161.areas;
const A=areas.z2_5,A1=areas.z1_1;
ok(A.solids(400,790)&&A.solids(1600,790)&&A.solids(400,1330)&&A.solids(1600,1330),
 'temple walls solid');
ok(!A.solids(1024,790)&&!A.solids(1024,1330)&&!A.solids(1024,1120)&&
 !A.solids(1024,700),'wall gaps and main route open');
ok(A.solids(430,1640)&&A.solids(430,452)&&A.solids(1620,500)&&A.solids(1620,1640),
 'camp/shrine/watch/ruins footprints solid');
ok(!A.solids(680,1660)&&!A.solids(1380,1660)&&!A.solids(660,440)&&!A.solids(1390,440),
 'branch path ends open');
ok(A.solids(520,1480)&&A.solids(1520,1480)&&A.solids(700,1020)&&A.solids(1348,1020),
 'echo bells solid');
ok(A.solids(360,1120)&&A.solids(1680,1120),'pools solid');
ok(A.solids(1340,560),'boss guardian footprint solid');
ok(!A.solids(1024,620),'arena south open');
const heart=ctx.spawnLiving(2,5);
ok(heart.length>=18,'heart spawned count '+heart.length);
ok(heart.every(e=>e.def&&e.def.name),'heart defs named');
ok(heart.every(e=>!A.solids(e.homeX,e.homeY)),'heart homes open');
const heartSolid=heart.filter(e=>A.solids(e.x,e.y));
ok(heartSolid.length===0,'heart none spawn in solid '+heartSolid.length+
 ' '+heartSolid.map(e=>[Math.round(e.x),Math.round(e.y)]).join(' '));
const near=(list,px,py,r)=>list.filter(e=>Math.hypot(e.x-px,e.y-py)<r).length;
ok(near(heart,1024,1520,620)>=6,'heart near entrance '+near(heart,1024,1520,620));
const bossDef=ctx.livingMonsterDef(2,5,9);
ok(bossDef&&bossDef.name==='پژواک‌خوار اعظم باتلاق','boss def exact '+ (bossDef&&bossDef.name));
const live240=fs.readFileSync('assets/live-fixes-v240.js','utf8');
ok(live240.includes('[[820,1300],[960,1240],[1100,1240],[1240,1300]]'),
 'entrance pack spots present');
for(const[px,py]of[[820,1300],[960,1240],[1100,1240],[1240,1300]]){
 ok(!A.solids(px,py),'entrance spot open heart '+px+','+py);
 ok(!A1.solids(px,py),'entrance spot open burnt '+px+','+py);}
const burnt=ctx.spawnLiving(1,1);
ok(burnt.length>=18,'burnt spawned count '+burnt.length);
ok(burnt.every(e=>!A1.solids(e.homeX,e.homeY)),'burnt homes open');
ok(burnt.filter(e=>A1.solids(e.x,e.y)).length===0,'burnt none spawn in solid');
ok(near(burnt,1024,1520,620)>=6,'burnt near entrance '+near(burnt,1024,1520,620));
/* actual draw: every visible monster gets body paint + exact name
   plate, same-name neighbours included; boss gets health bar */
let paints=0;const texts=[];
const mockCtx=new Proxy({globalAlpha:0},{
 get:(t,k)=>{if(k in t)return t[k];
  if(k==='measureText')return txt=>({width:String(txt).length*9});
  return(...a)=>{if(['fill','stroke','ellipse','arc','fillRect'].includes(k))paints++;
   if(k==='fillText')texts.push(a[0])}},
 set:(t,k,v)=>{t[k]=v;return true}});
const mctx={console,window:{},T:1,scene:'z2_5',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},x:mockCtx,
 drawFrame(){},frame(){},plateReady:()=>false,loadPlate:(im)=>im,Image:class{},
 document:{createElement:()=>({getContext:()=>mockCtx})},
 monsterCategory:()=>'quadruped',performance:{now:()=>0}};
mctx.window=mctx;vm.createContext(mctx);
vm.runInContext(full,mctx);
mctx.drawMonsterFull=()=>false;
for(let k=0;k<13;k++)
 mctx.drawLivingMonster({def:{name:'قورباغه پژواک',region:2,zi:5,slot:1},
  slot:1,x:820+k*8,y:1300,dir:-1,state:'roam',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.filter(t=>t==='قورباغه پژواک').length===13,
 'all 13 same-name plates drawn '+texts.length);
ok(paints>=13*20,'fallback body paint ops '+paints);
texts.length=0;paints=0;
mctx.drawLivingMonster({def:{name:'پژواک‌خوار اعظم',region:2,zi:5,slot:9},
 slot:9,x:1340,y:560,dir:-1,state:'idle',phase:.1,alert:0,atkT:0,hpFrac:.8});
ok(texts.includes('پژواک‌خوار اعظم'),'boss name plate drawn');
ok(paints>=20,'boss body+health paint ops '+paints);
ok(mockCtx.globalAlpha===1,'fallback alpha restored to 1');
const py=execFileSync('python3',['-c',`
from PIL import Image
for f in ['assets/monsters-r2z5-painted-v264.webp',
          'assets/monsters-r1z1-painted-v263.webp']:
 im=Image.open(f).convert('RGBA')
 print(f,im.size)
 for row in range(10 if 'r2z5' in f else 9):
  c=sum(1 for a in im.crop((0,row*192,192,(row+1)*192)).getchannel('A').getdata() if a>20)
  print(row,c)
`],{encoding:'utf8'});
const rows=py.trim().split('\n').filter(l=>/^\d+ \d+$/.test(l))
 .map(l=>+l.split(' ')[1]);
ok(rows.length===19&&rows.every(c=>c>4000),
 'painted r2z5+r1z1 body pixels '+rows.join(','));
ok(idx.includes('2026-12-25-etranom-v1189'),'meta+BUILD v1189');
ok((idx.match(/\?v=1189/g)||[]).length===142,'all 142 assets v1189');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
