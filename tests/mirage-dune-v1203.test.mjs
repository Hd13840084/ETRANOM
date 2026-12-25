import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
for(const n of['richMirageDetail1203','glassCamp1200','glassRuins1200',
 'glassShrine1200','glassWatch1200','glassTree1200','mirageDune','onDune54'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));
 return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('TREES1203')>=24,'mirage trees '+count('TREES1203'));
ok(count('ROCKS1203')>=12,'sand rocks '+count('ROCKS1203'));
ok(count('LANTERNS1203')>=10,'lanterns '+count('LANTERNS1203'));
ok(count('CRYSTALS1203')>=8,'mirage crystals '+count('CRYSTALS1203'));
ok(d.includes('اردوگاه سراب‌روان')&&d.includes('زیارتگاه سراب وارونه')&&
 d.includes('کلبهٔ دیده‌بانی تپه')&&d.includes('ویرانهٔ تپه‌بانان'),'labels');
ok(d.includes('mirage shimmer and glass dust'),'mirage particles');
ok(living.includes('homes1203')&&living.includes('Mirage Dune homes'),'mirage homes');
ok(living.includes('homes1202')&&living.includes('homes1201'),'prior homes kept');
ok(full.includes('visibleMonsterFallback1183'),'visible fallback body');
ok(full.includes('monsterPlate1189'),'exact monster name/health plate');
const monstersAll=fs.readFileSync('assets/monsters-all-v215.js','utf8');
const ctx={console,window:{},T:1,scene:'z5_4',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},fa:n=>String(n),
 monsterAtlas:()=>'atlas',loadPlate:(im)=>im,Image:class{},
 drawRegionScene(){},solidAt:()=>false,
 sceneInfo:()=>({r:5,zi:4,kind:'zone'}),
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
const A=areas.z5_4,A1=areas.z1_1;
for(const[px,py]of[[1024,1520],[1024,1200],[1024,1040],[918,968],
 [812,896],[929,826],[1046,756],[936,684],[826,612],[925,541],
 [1024,470],[850,500],[680,1660],[1370,1660],[360,900],[1690,900],
 [360,620],[1690,640],[760,360],[1290,360]])
 ok(!A.solids(px,py),'climb/summit/path open '+px+','+py);
ok(A.solids(620,900)&&A.solids(1400,700)&&A.solids(620,620),
 'dune body beside climb solid');
ok(A.solids(430,1640)&&A.solids(1620,1640)&&A.solids(430,442)&&A.solids(1720,480),
 'camp/ruins/shrine/watch footprints solid');
ok(A.solids(520,1400)&&A.solids(1528,1400),'mirage crystals solid');
ok(A.solids(240,760)&&A.solids(300,820),'glass tree/sand rock solid');
const mobs=ctx.spawnLiving(5,4);
ok(mobs.length>=18,'mirage spawned count '+mobs.length);
ok(mobs.every(e=>e.def&&e.def.name),'mirage defs named');
ok(mobs.every(e=>!A.solids(e.homeX,e.homeY)),'mirage homes open');
const inSolid=mobs.filter(e=>A.solids(e.x,e.y));
ok(inSolid.length===0,'mirage none spawn in solid '+inSolid.length+
 ' '+inSolid.map(e=>[Math.round(e.x),Math.round(e.y)]).join(' '));
const near=(list,px,py,r)=>list.filter(e=>Math.hypot(e.x-px,e.y-py)<r).length;
ok(near(mobs,1024,1520,620)>=6,'mirage near entrance '+near(mobs,1024,1520,620));
const names=[...new Set(mobs.map(e=>e.def.name))];
ok(names.includes('روباه وارونه‌سایه')&&names.includes('نگهبان چاه خشک'),
 'exact source names '+names.join(','));
const def0=ctx.livingMonsterDef(5,4,0);
ok(def0&&def0.name==='روباه وارونه‌سایه','slot0 exact name');
const live240=fs.readFileSync('assets/live-fixes-v240.js','utf8');
ok(live240.includes('[[820,1450],[960,1420],[1100,1420],[1240,1450]]'),
 'entrance pack open south apron');
for(const[px,py]of[[820,1450],[960,1420],[1100,1420],[1240,1450]]){
 ok(!A.solids(px,py),'entrance spot open mirage '+px+','+py);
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
const mctx={console,window:{},T:1,scene:'z5_4',hero:{x:1024,y:1520},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},x:mockCtx,
 drawFrame(){},frame(){},plateReady:()=>false,loadPlate:(im)=>im,Image:class{},
 document:{createElement:()=>({getContext:()=>mockCtx})},
 monsterCategory:()=>'quadruped',performance:{now:()=>0}};
mctx.window=mctx;vm.createContext(mctx);
vm.runInContext(full,mctx);
mctx.drawMonsterFull=()=>false;
mctx.drawLivingMonster({def:def0,slot:0,x:850,y:1620,dir:-1,
 state:'idle',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.includes('روباه وارونه‌سایه'),
 'slot0 exact name plate drawn '+texts.join('|'));
ok(paints>=20,'slot0 fallback body paint ops '+paints);
texts.length=0;paints=0;
for(let k=0;k<13;k++)
 mctx.drawLivingMonster({def:{name:'نگهبان چاه خشک',region:5,zi:4,slot:3},
  slot:3,x:820+k*8,y:1300,dir:-1,state:'roam',phase:.25,alert:0,atkT:0,hpFrac:1});
ok(texts.filter(t=>t==='نگهبان چاه خشک').length===13,
 'all 13 same-name plates drawn '+texts.length);
ok(paints>=13*20,'fallback body paint ops '+paints);
ok(mockCtx.globalAlpha===1,'fallback alpha restored to 1');
const py=execFileSync('python3',['-c',`
from PIL import Image
for f,rows in [('assets/monsters-r5z4-painted-v275.webp',9),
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
 'painted r5z4+r1z1 body pixels '+rows.join(','));
ok(idx.includes('2026-12-25-etranom-v1203'),'meta+BUILD v1203');
ok((idx.match(/\?v=1203/g)||[]).length===142,'all 142 assets v1203');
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
ok(idx.includes('floor=large?.30:.38')&&idx.includes('scale<.5?420000'),'fps severe adapt floor/budget');
ok(d.includes('v1202 live FPS10-14')&&d.includes('mirage shimmer and glass dust'),'fps ground/detail adapt');
ok(living.includes('panelCalm1201(90000)')&&living.includes('panelCalm1201(20000)'),'panel aggro calm kept');
const atlas=fs.readFileSync('assets/world-atlas-v876.js','utf8');
ok(atlas.includes('صعود تپهٔ سراب وارونه')&&atlas.includes('TRAVERSAL1201'),'atlas traversal label mirage');

ok(idx.includes('__badgeOlder1203')&&idx.includes("e.style.visibility=window.__badgeOlder1203?'hidden':'visible'"),'frame updater never unhides older badge');
ok(idx.includes('v1203 live badge first v1201'),'badge root comment');
ok(idx.includes('perfScale=(innerWidth*innerHeight>1200000?.38:.62)'),'fps starts light');
ok(idx.includes('scale<.5?420000')&&idx.includes('floor=large?.30:.38'),'fps severe budget/floor');
ok(idx.includes('severe collapse adapts in the first window'),'fps adapts immediately');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
