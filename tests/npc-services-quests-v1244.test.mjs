import fs from 'node:fs';import vm from 'node:vm';
const idx=fs.readFileSync('index.html','utf8');
const danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const keeperSrc=fs.readFileSync('assets/outside-quarter-keepers-v914.js','utf8');
const outside=fs.readFileSync('assets/outside-city-v996.js','utf8');
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
/* city 11 + settlements 16: own NPC beside building, service+quest */
const city=[...idx.matchAll(/\{id:'(guild|pvp|stable|smith|inn|alch|clinic|ench|temple|guard|market)',\s*name:'[^']+',npc:'([^']+)'[^}]*npcAt:\[(\d+),(\d+)\][^}]*svc:'([^']+)'/g)];
ok(city.length===11,'city 11 NPC buildings '+city.length);
ok(new Set(city.map(m=>m[2])).size===11,'city NPC names distinct');
ok(city.every(m=>m[5]),'city every NPC own service');
const settle=[...idx.matchAll(/\{id:'((?:grain|root|iron)-[a-z]+)'(?:,exitU:[\d.]+)?,name:'[^']+',npc:'([^']+)'[^}]*npcAt:\[(\d+),(\d+)\][^}]*svc:'([^']+)'[^}]*quest:'([^']+)'/g)];
ok(settle.length===16,'settlements 16 NPC buildings '+settle.length);
ok(settle.every(m=>m[5]&&m[6]),'settlement every NPC own service+quest');
ok(idx.includes("window.__lastNpc1244=b&&b.id"),'panel owner recorded');
ok(idx.includes("ALL_B.find(v=>v.id===window.__lastNpc1244)"),'service returns to same NPC panel');
ok(idx.includes("!(best.type==='npc'&&bd<_ed1244-18)"),'entrance never steals closer NPC talk');
ok(idx.includes("o.npc1244!==undefined"),'npc1244 state sanitized on restore');
/* outside quarter keepers: run shipped module */
let panel='';
const ctx={window:{},console,Math,JSON,OUT_W:20480,OUT_H:8108,scene:'outside',
 hero:{x:1000,y:1000,actionT:0},near:null,entranceAnim:null,
 DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
 districtRect:d=>({x:((d-1)%5)*4096,y:d>5?4054:0,w:4096,h:4054}),
 fa:n=>String(n),hash:(a,b)=>((a*31+b)%100)/100,
 dist:(x1,y1,x2,y2)=>Math.hypot(x1-x2,y1-y2),
 tehranDay:()=>20000,S:{coins:500,pot:1,mp:0,npc1244:{}},
 save(){},hud(){},beep(){},toast(){},maxMp:()=>86,
 coinGot:n=>n,gainXp:n=>n,myPlot:()=>null,outsidePlots:[],
 plotPos:(d,p)=>({x:d*100+p,y:p*10}),IT:'<div class="item">',
 closeBtn:'<button>بستن</button>',openPanel:h=>{panel=h},
 findNear:()=>null,interact:()=>{},solidAt:()=>false,
 npcState:k=>({x:k.home,y:k.homeY,dir:1})};
ctx.window.__outsideDistrictQuarters912={
 names:Array.from({length:10},()=>['الف','ب','ج','د','ه']),
 entrance:(d,q)=>({x:1000,y:1000})};
ctx.window.__outsideQuarterHearts913={
 heart:(d,q)=>({x:((d-1)%5)*4096+760,y:(d>5?4054:0)+1140+(q-1)*1760}),
 content:Array.from({length:10},()=>Array(5).fill('قلب محله'))};
vm.createContext(ctx);vm.runInContext(keeperSrc,ctx);
const K=ctx.window.__outsideQuarterKeepers914;
ok(K.keepers.length===50,'outside 50 quarter keepers');
ok(new Set(K.keepers.map(k=>k.b.id)).size===50,'keeper ids distinct');
K.panel(K.keepers[0]);
ok(panel.includes('خدمت امروز نگهبان')&&panel.includes('keeperService1244(1,1)'),'keeper panel own service');
ok(panel.includes('مأموریت نگهبان')&&panel.includes('keeperQuest1244(1,1)'),'keeper panel own quest');
ctx.window.keeperService1244(1,1);
ok(ctx.S.coins===488&&ctx.S.pot===2&&ctx.S.mp===86,'keeper service applies once');
ctx.window.keeperService1244(1,1);
ok(ctx.S.coins===488,'keeper service daily, no repeat charge');
ctx.window.keeperQuest1244(1,1);
ok(String(ctx.S.npc1244['keeper-1-1']).endsWith(':active'),'keeper quest accepted');
ctx.findNear();
ok(String(ctx.S.npc1244['keeper-1-1']).endsWith(':ready'),'keeper quest objective at entrance');
ctx.window.keeperQuest1244(1,1);
ok(ctx.S.coins===533&&String(ctx.S.npc1244['keeper-1-1']).endsWith(':done'),'keeper quest reward once');
/* Dara / Mehra / 20 houses / forbidden word */
ok(outside.includes('دارا — نجار')&&outside.includes('مهرا — معمار'),'Dara+Mehra own dialogue');
ok(outside.includes('catalogue1175')&&outside.includes('۲۰ ساختمان'),'Dara 20-house catalogue');
const playerFiles=['index.html',...fs.readdirSync('assets').filter(f=>f.endsWith('.js')).map(f=>'assets/'+f)];
ok(playerFiles.every(f=>!fs.readFileSync(f,'utf8').includes('کلش')),'no forbidden word in player code');
/* sky city 9 + guards + labels */
ok((danger.match(/service:'[^']+',\s*\n?\s*quest:'[^']+'/g)||[]).length>=9,'sky city 9 service+quest buildings');
ok(danger.includes('skyDaily1244(id)'),'sky temple daily guard');
ok(danger.includes("S.npc1244['sky-'+id]===day1244"),'sky library/guild daily guard');
ok(danger.includes('✅ مأموریت تمام شده'),'sky done quest label honest');
ok(!danger.includes("(st?'تحویل مأموریت':'گرفتن مأموریت')"),'sky quest button never lies');
/* sky appearance guidance every scene: run appended module */
const start=danger.indexOf('/* ===== v1244 item13');
ok(start>0,'v1244 module present');
let texts=[];
const mctx={window:{__sky1233:{orbit1233:()=>({active:true,side:1,remain:600000}),
 SIDES1233:['شمال','شرق','جنوب','غرب'],
 CIRCLES1233:[[10240,640],[19860,4054],[10240,7420],[620,4054]]}},
 console,Math,scene:'city',hero:{x:1024,y:1270},fa:n=>String(n),
 drawMini(){},document:{getElementById:()=>({width:300,height:232,
  getContext:()=>({save(){},restore(){},fillRect(){},strokeRect(){},
   fillText:t=>texts.push(t),translate(){},rotate(){},beginPath(){},
   moveTo(){},lineTo(){},closePath(){},fill(){}})})}};
vm.createContext(mctx);vm.runInContext(danger.slice(start),mctx);
mctx.drawMini();
ok(texts.some(t=>t.includes('جزیره سمت شرق پیداست')),'appearance visible in city minimap');
ok(texts.some(t=>t.includes('دروازهٔ شمالی')&&t.includes('حلقهٔ شرق')),'ring route guidance from city');
texts=[];mctx.scene='outside';mctx.hero={x:10240,y:4054};mctx.drawMini();
ok(texts.some(t=>t.includes('حلقهٔ بیدار')&&t.includes('شرق')),'awake ring compass outside');
/* live v1243 rings smaller */
ok(idx.includes('ellipse(g.x,g.y,46,30'),'gate/fire glow ring smaller');
ok(fs.readFileSync('assets/map-root-v820.js','utf8').includes('ellipse(e.x,e.y,128,88'),'fountain basin ring smaller');
/* version sync */
const assets=[...idx.matchAll(/\?v=(\d+)/g)].map(m=>m[1]);
ok(idx.includes('etranom-build" content="2026-12-25-etranom-v1244"'),'meta v1244');
ok(idx.includes("BUILD='2026-12-25-etranom-v1244'"),'BUILD v1244');
ok(assets.filter(v=>v==='1244').length===142,'all 142 assets ?v=1244');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
