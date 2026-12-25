import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
for(const n of['richRootDetail1184','rootTree1184','rootRock1184',
 'rootCamp1184','rootHall1184','rootShrine1184','rootBossGuardian1184'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));
 return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('TREES1184')>=24,'root trees '+count('TREES1184'));
ok(count('ROCKS1184')>=12,'rocks');
ok(count('LANTERNS1184')>=10,'lanterns');
ok(d.includes('اردوگاه ریشه‌پیمایان')&&d.includes('تالار ویران ریشه‌پوش')&&
 d.includes('زیارتگاه ریشهٔ کهن')&&d.includes('میدان نگهبان واپسین ریشه‌پوش'),'labels');
ok(d.includes('livingMonsterDef(1,5,9)'),'visible boss guardian def slot9');
ok(full.includes('visibleMonsterFallback1183'),'visible fallback body');
ok(!full.includes("if(!ok)label(e.x,e.y-60"),'never name-only monster');
ok(living.includes('Rootbound homes on open ground'),'monster homes');
/* actual danger solids */
const ctx={console,window:{},T:1,scene:'z1_5',hero:{x:1024,y:1500},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},fa:n=>String(n),
 drawRegionScene(){},solidAt:()=>false,sceneInfo:()=>({r:1,zi:5}),
 REGIONS:[{zones:['','','','','ویرانه‌های ریشه‌پوش']}],near:null,compPos:null,
 BOSS_ROOM_POS:{mini:[1024,410]},drawBossGateDoor(){},spawnLiving:()=>[],
 placeNpcs:()=>[],remotePlayers:new Map(),drawNpc(){},drawRemotePlayer(){},
 drawHeroRing(){},drawHero(){},drawCompanion(){},mobCount:()=>0,
 defeatedMobs:{},MOB_POINTS:[],x:new Proxy({},{get:()=>()=>{},set:()=>true})};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(d,ctx);
const A=ctx.window.__dangerSeparate1161.areas.z1_5;
ok(A.solids(500,790),'ivy wall solid');
ok(!A.solids(1024,850),'root gate centre open');
ok(A.solids(856,840),'gate root solid');
ok(!A.solids(410,640),'tower climb corridor open');
ok(A.solids(290,640),'tower side solid');
ok(A.solids(1420,486),'throne solid');
ok(A.solids(1420,606),'boss guardian footprint solid');
ok(!A.solids(1420,700),'arena south path open');
ok(A.solids(310,1470)&&A.solids(1620,970)&&A.solids(1620,1532),
 'camp/hall/shrine footprints solid');
ok(!A.solids(1024,1500)&&!A.solids(1024,1040)&&!A.solids(1024,640),
 'main paths open');
for(const home of[[850,1620],[1200,1620],[700,1420],[1350,1420],
 [760,1040],[1350,1040],[700,600],[1024,1040],[1600,900]])
 ok(!A.solids(home[0],home[1]),'monster home open '+home.join(','));
/* actual JS draw: atlas unavailable -> boss fallback body paints */
let paints=0;
const mockCtx=new Proxy({globalAlpha:0},{get:(t,k)=>{
 if(k in t)return t[k];
 return(...a)=>{if(['fill','stroke','ellipse','arc','fillRect'].includes(k))paints++}},
 set:(t,k,v)=>{t[k]=v;return true}});
const mctx={console,window:{},T:1,scene:'z1_5',hero:{x:1024,y:900},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},x:mockCtx,
 drawFrame(){},frame(){},plateReady:()=>false,loadPlate:(im)=>im,Image:class{},
 document:{createElement:()=>({getContext:()=>mockCtx})},
 monsterCategory:()=>'humanoid',performance:{now:()=>0}};
mctx.window=mctx;vm.createContext(mctx);
vm.runInContext(full,mctx);
mctx.drawMonsterFull=()=>false; /* both atlases still loading */
mctx.drawLivingMonster({def:{name:'نگهبان واپسین ریشه‌پوش',region:1,zi:5,slot:9},
 slot:9,x:1420,y:606,dir:-1,state:'idle',phase:.25,alert:0,atkT:0});
ok(paints>=20,'boss fallback actual paint ops '+paints);
ok(mockCtx.globalAlpha===1,'fallback alpha restored to 1');
/* actual atlas pixels: every z1_5 row incl boss has a designed body */
const py=execFileSync('python3',['-c',`
from PIL import Image
im=Image.open('assets/monsters-r1z5-painted-v263.webp').convert('RGBA')
print(im.size)
for row in range(10):
 c=sum(1 for a in im.crop((0,row*192,192,(row+1)*192)).getchannel('A').getdata() if a>20)
 print(row,c)
`],{encoding:'utf8'});
const rows=py.trim().split('\n').slice(1).map(l=>+l.split(' ')[1]);
ok(rows.length===10&&rows.every(c=>c>4000),'painted z1_5 body pixels '+rows.join(','));
const idx=fs.readFileSync('index.html','utf8');
ok(idx.includes('2026-12-25-etranom-v1184'),'meta+BUILD v1184');
ok((idx.match(/\?v=1184/g)||[]).length===142,'all 142 assets v1184');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
