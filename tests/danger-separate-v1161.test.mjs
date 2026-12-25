import fs from 'node:fs';import vm from 'node:vm';
const src=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
let ops=0;const ctx2d=new Proxy({},{get:(t,k)=>k==='createRadialGradient'?()=>({addColorStop(){}}):()=>{ops++},set:()=>true});
const sb={console,window:{},scene:'z1_1',T:1,hero:{x:1024,y:1050,moving:true},near:null,heroAlpha:1,compPos:null,
 x:ctx2d,dist:(a,b,c,d)=>Math.hypot(a-c,b-d),fa:n=>''+n,label(){ops++},
 sceneInfo:()=>({kind:'zone',r:1,zi:1}),REGIONS:[{name:'جنگل سوخته',zones:['جنگل سوخته','بیشه خارزار']}],
 BOSS_ROOM_POS:{mini:[420,470]},drawBossGateDoor(){},spawnLiving:()=>[{y:900,x:620,deadUntil:0}],
 drawLivingMonster(){ops++},placeNpcs:()=>[],drawNpc(){},remotePlayers:new Map(),
 drawRemotePlayer(){},drawHeroRing(){},drawHero(){ops++},drawCompanion(){},
 mobCount:()=>6,MOB_POINTS:[[620,900],[1428,900],[620,1320],[1428,1320],[1024,760],[1024,1560]],
 defeatedMobs:{},drawRegionScene(){sb.__prevDraw=true},solidAt(){return 'prev'}};
vm.createContext(sb);vm.runInContext(src,sb);
const A=sb.window.__dangerSeparate1161.areas.z1_1;
const assert=(c,m)=>{if(!c)throw new Error(m)};
assert(!src.includes('regionPlate'),'no whole-map plate');
assert(sb.solidAt(600,1050)===true,'ravine solid off log');
assert(sb.solidAt(1024,1050)===false,'log corridor open');
assert(sb.solidAt(1024,900)===false,'path open');
assert(sb.solidAt(1680,650)===false,'root slope corridor open');
assert(sb.solidAt(1550,650)===true,'slope rock solid');
assert(sb.solidAt(1680,470)===false,'plateau open');
assert(sb.solidAt(300,620)===true,'tree footprint solid');
assert(sb.solidAt(620,1180)===true,'vent solid');
sb.scene='z1_3';assert(sb.solidAt(600,1050)==='prev','other areas untouched');
sb.scene='z1_1';sb.drawRegionScene({x:1024,y:1050,viewW:1200,viewH:800});
assert(ops>200,'separate entities drawn ops='+ops);
sb.scene='z1_2';
assert(sb.solidAt(500,795)===true,'hedge solid');
assert(sb.solidAt(1024,845)===false,'arch squeeze open');
assert(sb.solidAt(892,850)===true,'arch pillar solid');
assert(sb.solidAt(700,1480)===true,'poison pool solid');
assert(sb.solidAt(360,700)===false,'vine ramp corridor open');
assert(sb.solidAt(220,700)===true,'ramp side solid');
sb.hero.x=1024;sb.hero.y=795;ops=0;
sb.drawRegionScene({x:1024,y:900,viewW:1200,viewH:800});
assert(ops>200,'thorn grove entities ops='+ops);
console.log('danger-separate-v1161+v1162 ALL PASS ops',ops);
