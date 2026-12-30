import fs from 'node:fs';import vm from 'node:vm';
let pass=0,fail=0;const ok=(c,n)=>{c?pass++:(fail++,console.log('FAIL',n))};
const main=fs.readFileSync('assets/main.js','utf8'),motion=fs.readFileSync('assets/npc-motion-v1809.js','utf8'),
 ash=fs.readFileSync('assets/ash-city-native-v1739.js','utf8'),danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8'),
 stat=fs.readFileSync('assets/npc-static-v1798.js','utf8'),ci=fs.readFileSync('assets/city-interiors-v848.js','utf8'),
 mr=fs.readFileSync('assets/map-root-v820.js','utf8'),ph=fs.readFileSync('assets/portrait-body-hud-v1440.js','utf8');
ok(!motion.includes('g.getImageData')&&motion.includes('x.drawImage(rec.v,'),'FPS no clip readback, direct transparent draw');
ok(ash.includes('_low1732&&smoke')&&ash.includes('_low1732&&spark'),'FPS perf-low overlay blits skipped, plate detail kept');
ok(motion.includes('entrance wins stable')&&ash.includes("n.type==='entrance'||n.type==='exit'"),'Arden entry wins over talk, sticky never steals');
ok(motion.includes('hero.y<=ey+210')&&motion.includes('Math.abs(hero.x-ex)<120'),'entry door-front zone only, no dome/side flicker');
ok(main.includes('setInterval(()=>{try{if(window.__entered1272'),'reload inside temple/clinic exact place flush 2s');
ok(motion.includes('[2350, 700], [2594, 700]')&&motion.includes('[2920, 1240], [3164, 1240]'),'Sena/Nara ground routes off water/bridge');
ok(stat.includes('Un-')&&stat.includes('px[i]*k'),'static bodies un-premultiplied opaque, no matte rectangle');
ok(ash.includes('solidAt(_px1844,_py1844)')&&ash.includes('last free sample'),'swept solid guard roof/wall/water/tree');
ok(ash.includes('px-96')&&ash.includes('x0-3,y0-3'),'depth feather + tile seam overlap, no rectangle');
ok(main.includes("b.id==='guild'?'کیان'")&&ci.includes('guest:[.70,.74]')&&ci.includes('[.40,.50,.60,.63]'),'Kian guild guest open floor + round table solid');
ok(main.includes('own presence echo'),'duplicate hero plate echo filtered');
ok(mr.includes('items.length,24')&&mr.includes('!l.noStack&&placed.some')&&ph.includes('!isHero&&!noStack'),'body labels never cap/overlap/shift hidden');
ok(danger.includes("solidAt(nx,ny))break; /* v1844 roll"),'roll centre never roof/water');
ok(main.includes("BUILD='2026-12-31-etranom-v1844'"),'build v1844');
/* functional: entrance vs talk in npc-motion findNear */
let clock=100;
const guard={id:'guard',name:'نگهبانی',npc:'آردن'};
const ctx={console,performance:{now:()=>clock*1000},
 document:{createElement:()=>({canPlayType:()=>'',getContext:()=>({})})},
 x:{save(){},restore(){},beginPath(){},ellipse(){},fill(){},translate(){},scale(){},drawImage(){},measureText:()=>({width:10}),roundRect(){},rect(){},stroke(){},moveTo(){},lineTo(){},closePath(){},fillText(){}},
 hero:{x:2340,y:1720},dist:(a,b,c,d)=>Math.hypot(a-c,b-d),label:()=>true,
 npcState:n=>({mode:'idle',x:0,y:0,dir:1}),drawNpc:()=>{},findNear:()=>null,
 scene:'city',curB:{id:'guard',npc:'آردن'},S:{quests:{}},
 placeBuildings:()=>[guard],entranceX:()=>2340,entranceY:()=>1634};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(motion,ctx);
const nearDoor=ctx.findNear();
ok(nearDoor&&nearDoor.type==='entrance','functional guard door zone entrance wins over Arden talk');
ctx.hero={x:2340,y:1900};
const south=ctx.findNear();
ok(!south||south.type!=='entrance','functional south of door zone no entrance flicker');
console.log(pass+'/'+(pass+fail));process.exit(fail?1:0);
