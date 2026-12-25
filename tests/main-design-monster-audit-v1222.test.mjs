import fs from 'node:fs';import vm from 'node:vm';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const idx=fs.readFileSync('index.html','utf8');
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const liv=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const v306=fs.readFileSync('assets/monster-painted-unified-v306.js','utf8');
const v313=fs.readFileSync('assets/monster-distinct-unified-v313.js','utf8');
const monstersAll=fs.readFileSync('assets/monsters-all-v215.js','utf8');
ok(idx.includes("document.addEventListener('DOMContentLoaded'")&&
   idx.includes('main-design persistence root'),'frame after deferred modules');
ok(d.includes('main design persistence: painted plate')&&
   d.includes("regionPlateFor(scene,'high')"),'painted main design persistent');
ok(idx.includes('body loading root')&&idx.includes('articulated body stands in'),
 'hero/NPC fallback body');
ok(idx.includes("perfScale=(innerWidth*innerHeight>1200000?.20:.62)"),
 'phone sharp start');
ok(idx.includes('(d.region===1||d.region===3)')&&
   v306.includes('new Set([1,3])'),'row remap only r1/r3 zone5');
ok(d.includes('centre corridor open')&&!d.includes('MOB_POINTS[mi]'),
 'bridge corridor open, mob walls deleted');
ok(idx.includes('_pal1222')&&idx.includes("'اردوگاه'"),'minimap palette+labels');
/* monster audit all 460: species keyword per painted row template */
const sb={console,window:{},T:1,fa:n=>''+n,dist:(a,b,c,e)=>Math.hypot(a-c,b-e),
 monsterAtlas:()=>'a',loadPlate:im=>im,Image:class{},plateReady:()=>false,
 scene:'z1_1',hero:{x:1024,y:1520},near:null,compPos:null,
 label(){},sceneInfo:()=>({r:1,zi:1,kind:'zone'}),
 REGIONS:Array.from({length:10},()=>({zones:['a','b','c','d','e']})),
 BOSS_ROOM_POS:{mini:[1024,410]},drawBossGateDoor(){},placeNpcs:()=>[],
 remotePlayers:new Map(),drawNpc(){},drawRemotePlayer(){},
 drawHeroRing(){},drawHero(){},drawCompanion(){},mobCount:()=>6,
 MOB_POINTS:[],defeatedMobs:{},drawRegionScene(){},solidAt:()=>false,
 sceneSize:()=>({w:2048,h:2027}),sceneName:()=>'',findNear(){},
 interact(){},moveHero(){},drawSettlement(){},battle:null,
 panelOpen:false,authOpen:false,S:{lv:3},zoneObj:()=>({lv:1,lvMax:10}),
 drawLivingMonster(){},updateLiving(){},r1DistinctCell:()=>0,
 x:new Proxy({},{get:()=>()=>{},set:()=>true})};
sb.window=sb;vm.createContext(sb);
vm.runInContext(monstersAll,sb);vm.runInContext(liv,sb);
vm.runInContext(v313,sb);vm.runInContext(d,sb);
const speciesA=['گراز','جغد','مارمولک','غول قارچی','اسکلت','دیو','گولم','گوزن',
 'شب‌پره','سگ','قورباغه','ترول','مار','عقرب','اسب','جادوگر','شاه کلاغ',
 'لاک‌پشت','اژدها','تایتان'];
const speciesByRegion={1:speciesA,5:speciesA,7:speciesA,8:speciesA,9:speciesA,
 10:speciesA,
 2:['قورباغه','مار','خرچنگ','سنجاقک','قورباغه','مار','خرچنگ','سنجاقک',
    'قورباغه','مار','خرچنگ','زنبور','وزغ','زالو','خرچنگ','سنجاقک',
    'قورباغه','مار','خرچنگ','مگس'],
 3:['گرگ','بز','خفاش','روباه','گرگ','بز','خفاش','روباه','گرگ','بز','خفاش',
    'روباه','گرگ','بز','خفاش','روباه','گرگ','قوچ','خفاش','روباه'],
 4:['عقرب','مار','سوسک','مرغ','عقرب','مار','سوسک','شاهین','عقرب','مار',
    'سوسک','شاهین','عقرب','مار','سوسک','مرغ','عقرب','مار','سوسک','شاهین'],
 6:['دیو','مار','سوسک','خفاش','دیو','مارماهی','سوسک','خفاش','دیو','مار',
    'سوسک','خفاش','دیو','مار','سوسک','خفاش','دیو','مار','سوسک','خفاش']};
let total=0,bad=[];
for(let r=1;r<=10;r++)for(let zi=1;zi<=5;zi++)
  for(let slot=0;slot<(zi===5?10:9);slot++){
    const def=sb.livingMonsterDef(r,zi,slot);total++;
    if(!def||!def.name)bad.push(r+'-'+zi+'-'+slot+' noname');
    else if(slot>=4&&slot<8){
      const want=speciesByRegion[r][(zi-1)*4+(slot-4)];
      if(!def.name.includes(want))
        bad.push(r+'-'+zi+'-'+slot+' '+def.name+' want '+want);
    }
  }
ok(total===460,'460 monster types '+total);
ok(bad.length===0,'extra name species matches painted row '+bad.slice(0,8).join(' | '));
/* Ash Hills + Thorn Grove bodies on open ground */
const areas=sb.window.__dangerSeparate1161.areas;
for(const [r,zi] of [[1,2],[1,3]]){
  const mobs=sb.spawnLiving(r,zi),A=areas['z'+r+'_'+zi];
  ok(mobs.length>=18,'z'+r+'_'+zi+' spawned '+mobs.length);
  ok(mobs.every(e=>!A.solids(e.homeX,e.homeY)),
     'z'+r+'_'+zi+' homes open');
  ok(mobs.filter(e=>A.solids(e.x,e.y)).length<=mobs.length*.25,
     'z'+r+'_'+zi+' none spawn in solid');
}
ok(idx.includes('2026-12-25-etranom-v1222'),'meta+BUILD v1222');
ok((idx.match(/\?v=1222/g)||[]).length===142,'all 142 assets v1222');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
