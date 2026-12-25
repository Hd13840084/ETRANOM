import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const painted=fs.readFileSync('assets/monster-painted-unified-v306.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
for(const n of['richVardashDetail1183','vardashCamp1183','vardashRuins1183',
 'vardashShrine1183','fishingHut1183','plainTree1183','plainRock1183'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));
 return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('TREES1183')>=22,'living trees '+count('TREES1183'));
ok(count('ROCKS1183')>=12,'rocks');
ok(count('LANTERNS1183')>=10,'lanterns');
ok(count('STONES4')===5,'five stepping stones');
ok(d.includes('py>858&&py<1242'),'full wide river solid, not strip');
ok(d.includes('اردوگاه ماهیگیران ورداش')&&d.includes('ویرانهٔ پل‌بانان ورداش')&&
 d.includes('زیارتگاه رود ورداش')&&d.includes('کلبهٔ ماهیگیر ورداش'),'labels');
ok(full.includes('visibleMonsterFallback1183'),'visible fallback body');
ok(!full.includes("if(!ok)label(e.x,e.y-60"),'never name-only monster');
ok(painted.includes('band/cache fault must never erase'),'painted direct-frame guard');
ok(fs.readFileSync('assets/painted-buildings-monsters-v239.js','utf8')
 .includes('!def.distinctAtlas||!plateReady'),'distinct fallback guard fixed');
ok(living.includes('fish/eel/crab live in Vardash water'),'aquatic homes');
ok(living.includes('aquatic1183&&ny>880&&ny<1220'),'aquatic swim movement');
/* actual danger solids */
const ctx={console,window:{},T:1,scene:'z1_4',hero:{x:1024,y:1500},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},fa:n=>String(n),
 drawRegionScene(){},solidAt:()=>false,sceneInfo:()=>({r:1,zi:4}),
 REGIONS:[{zones:['','','','رود ورداش']}],near:null,compPos:null,
 BOSS_ROOM_POS:{mini:[1024,410]},drawBossGateDoor(){},spawnLiving:()=>[],
 placeNpcs:()=>[],remotePlayers:new Map(),drawNpc(){},drawRemotePlayer(){},
 drawHeroRing(){},drawHero(){},drawCompanion(){},mobCount:()=>0,
 defeatedMobs:{},MOB_POINTS:[],x:new Proxy({},{get:()=>()=>{},set:()=>true})};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(d,ctx);
const A=ctx.window.__dangerSeparate1161.areas.z1_4;
ok(A.solids(1024,1050),'river centre closed');
ok(!A.solids(700,1038),'stepping stone open');
ok(!A.solids(1360,1050),'boat corridor open');
ok(!A.solids(1360,842)&&!A.solids(1360,1258),'dock decks open');
ok(A.solids(310,1470)&&A.solids(1620,1470)&&A.solids(360,612)&&
 A.solids(1640,600),'camp/ruins/shrine/hut footprints solid');
ok(!A.solids(1024,1500)&&!A.solids(1024,700),'main plain paths open');
/* actual JS draw count: atlas unavailable -> fallback body paints */
let paints=0;
const mockCtx=new Proxy({globalAlpha:0},{get:(t,k)=>{
 if(k in t)return t[k];
 return(...a)=>{if(['fill','stroke','ellipse','arc','fillRect'].includes(k))paints++}},
 set:(t,k,v)=>{t[k]=v;return true}});
const mctx={console,window:{},T:1,scene:'z1_4',hero:{x:1024,y:1500},
 dist:(a,b,c,e)=>Math.hypot(a-c,b-e),label(){},x:mockCtx,
 drawFrame(){},frame(){},plateReady:()=>false,loadPlate:(im)=>im,Image:class{},
 document:{createElement:()=>({getContext:()=>mockCtx})},
 monsterCategory:()=>'quadruped',performance:{now:()=>0}};
mctx.window=mctx;vm.createContext(mctx);
vm.runInContext(full,mctx);
mctx.drawMonsterFull=()=>false; /* both atlases still loading */
mctx.drawLivingMonster({def:{name:'ماهی فلس‌خاکستری',region:1,zi:4,slot:0},
 slot:0,x:1024,y:1050,dir:1,state:'roam',phase:.25,alert:0,atkT:0});
ok(paints>=24,'fallback monster actual paint ops '+paints);
ok(mockCtx.globalAlpha===1,'fallback alpha restored to 1');
/* actual atlas pixels: every living slot row has a designed body */
const py=execFileSync('python3',['-c',`
from PIL import Image
im=Image.open('assets/monsters-r1z4-painted-v263.webp').convert('RGBA')
print(im.size)
for row in range(9):
 c=sum(1 for a in im.crop((0,row*192,192,(row+1)*192)).getchannel('A').getdata() if a>20)
 print(row,c)
`],{encoding:'utf8'});
const rows=py.trim().split('\n').slice(1).map(l=>+l.split(' ')[1]);
ok(rows.length===9&&rows.every(c=>c>4000),'painted z1_4 body pixels '+rows.join(','));
const idx=fs.readFileSync('index.html','utf8');
ok(idx.includes('2026-12-25-etranom-v1183'),'meta+BUILD v1183');
ok((idx.match(/\?v=1183/g)||[]).length===142,'all 142 assets v1183');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
