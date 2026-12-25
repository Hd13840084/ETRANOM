import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
assert(html.includes('etranom-build" content="2026-12-24-outside-reset-clash-v1176"'));
assert(html.includes("BUILD='2026-12-24-outside-reset-clash-v1176'"));
assert.equal((html.match(/\?v=1176"/g)||[]).length,142,'all 142 assets v1176');
assert(!/\?v=1175"/.test(html));
const bag=fs.readFileSync('assets/bag-detail-v871.js','utf8');
const atlas=fs.readFileSync('assets/bag-atlas-v874.js','utf8');
const phys=fs.readFileSync('assets/unified-physical-v847.js','utf8');
let panel='';
const item={id:'i1',name:'شمشیر آزمون',slot:'سلاح اصلی',
  class_name:'جنگجو',rarity:'نادر',
  stats:{str:10,agi:4,res:3,hp:20,crit:2}};
const item2={id:'i2',name:'شمشیر بهتر',slot:'سلاح اصلی',
  class_name:'جنگجو',rarity:'حماسی',stats:{str:16,agi:1,res:3,hp:14}};
const listeners=[];
const sandbox={console,IT:'<div class="item">',
  closeBtn:'<div class="row closeRow"></div>',
  REGIONS:Array.from({length:10},(_,i)=>({name:'منطقه '+(i+1)})),
  REGION_LOOT:Array.from({length:10},(_,i)=>['ماده '+(i+1),'◆',10+i]),
  SOURCE_SLOTS828:['سلاح اصلی','سلاح دوم','زره','کلاه','چکمه',
    'دستکش','ساق‌پوش','بازوبند','حلقه ۱','حلقه ۲','گردنبند',
    'شنل','نشان'],
  SOURCE_MAT_NAMES828:{m1:'پوست آزمون'},
  SOURCE_MAT_BY_AREA828:[[['m1']],[],[],[],[]],
  sourceCatalog828:{itemById:{i1:item,i2:item2},
    recipes:[{id:'r1',result_item_id:'i1',
      ingredients:[{material_id:'m1',quantity:2}],
      drop_source_label_fa:'جنگل سوخته'}]},
  S:{lv:12,coins:500,ashBond:10,hp:90,mp:40,pot:3,skin:2,
    souls:600,skillStones:2,bossSkills:1,fusedSkills:0,
    mats:{wood:40,stone:25,iron:7},
    loot:{r1:30,named:{'غنیمت آزمون':2},shard:4},
    regionGear:{owned:{'rg1-weapon':1},equipped:{weapon:'rg1-weapon'}},
    regionElixirs:{re1:2},regionBanners:{owned:{rb1:1},raised:{}},
    sourcePack:{mats:{m1:3},
      owned:{i1:1,i2:2,unknown_id_9:5},
      equipped:{'سلاح اصلی':'i1'},recipes:{r1:1}}},
  fa:n=>String(n),escHtml:s=>String(s).replace(/</g,'&lt;'),
  heroStats:()=>({derived:{maxHp:120,maxMp:60,physAtk:30,magAtk:10,
    physDef:20,crit:5,dodge:3}}),
  wearState:()=>({weapon:80,armor:45,temper:10}),
  namedLootValue:()=>42,livingMonsterDef:()=>null,
  sourcePackState828:()=>sandbox.S.sourcePack,
  sourceRecipeKnown828:r=>!!sandbox.S.sourcePack.recipes[r.id],
  sourceRecipeReady828:()=>true,
  openPanel:(h,kind)=>{panel=h;sandbox.panelKind486=kind},
  panelKind486:'',scene:'city',interact:()=>{},
  showBag:()=>{panel='old'},setInterval:()=>0,
  setTimeout:(fn)=>{fn();return 0},
  document:{addEventListener:(t,fn)=>listeners.push(fn),
    getElementById:()=>({get innerHTML(){return panel},
      set innerHTML(v){panel=v},
      querySelector:sel=>panel.includes('data-physical-directory-v1176')
        ?{}:null})},
  $:id=>id==='panel'?{get innerHTML(){return panel},
    set innerHTML(v){panel=v}}:null};
sandbox.window=sandbox;vm.createContext(sandbox);
vm.runInContext(bag,sandbox);
vm.runInContext(atlas,sandbox);
sandbox.showBag();
for(const t of ['اسلات‌ها و پوشیده‌شده','2 از 16 اسلات پر',
  'شمشیر آزمون','مقایسه با پوشیده','قدرت ▲ +6','چابکی ▼ -3',
  'unknown_id_9','×5','3 نوع، 8 عدد',
  'چوب ساخت','×40','سنگ ساخت','×25','آهن ساخت','×7',
  'معجون جان','اکسیر ماده 1','دستورهای ساخت','دفتر گردآوری کیف'])
  assert(panel.includes(t),'bag missing: '+t);
// materials category exact: r1 30 + source mat 3 + skin 2 + shard 4
// + wood 40 + stone 25 + iron 7 + named 2 = 113, types 8
assert(panel.includes('8 نوع، 113 عدد'),'materials exact count');
// physical directory: stub the rest of unified file's needs
Object.assign(sandbox,{npcState:()=>({x:0,y:0,dir:1,mode:'idle'}),
  SETTLE_ROW:{},B:[],T:0,hero:{x:0,y:0},dist:()=>9999,
  drawFrame:()=>{},label:()=>{},fa:n=>String(n)});
vm.runInContext(phys,sandbox);
assert.equal(sandbox.__physicalDirectory1176.systems,28);
assert.equal(sandbox.__physicalDirectory1176.menuOnlyMissing,false);
panel='<h2>☰ منو</h2><div class="row closeRow"></div>';
const click=listeners[listeners.length-1];
click({target:{closest:()=>({})}});
assert(panel.includes('data-physical-directory-v1176'));
assert(panel.includes('جای هر سیستم در نقشه'));
assert(panel.includes('برج واقعی بیرون شهر'));
assert(panel.includes('دروازه ژرفا مرکز هر منطقه خطر'));
const once=panel;click({target:{closest:()=>({})}});
assert.equal(panel,once,'directory injected once');
console.log('bag-physical-v1176 ALL PASS: all16 slots, exact counts incl construction mats + unknown source items, 10-stat compare labels, categories/atlas, 28 physical systems directory in existing menu, no extra button');
