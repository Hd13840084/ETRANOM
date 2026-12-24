import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const bag=fs.readFileSync('assets/bag-detail-v871.js','utf8');
const banners=fs.readFileSync('assets/region-banners-v871.js','utf8');
assert(html.includes('bag-detail-v871')&&html.includes('FPS — • v890'));
assert(html.includes('assets/bag-detail-v871.js?v=871'));
assert(html.includes('assets/region-banners-v871.js?v=871'));
assert(html.includes('regionBanners:{owned:{},raised:{}}'));
assert(html.includes('regionBannersDerived871'));
assert(html.includes('cloud state restores saved scene'));
assert(html.includes('FPS hysteresis'));
assert(html.includes("n<3&&(n===0||Date.now()-last>=3000)"));
const settle=fs.readFileSync('assets/settlement-interiors-v721.js','utf8');
const city=fs.readFileSync('assets/city-interiors-v848.js','utf8');
assert(settle.includes('bakery centre table + stool are solid'));
assert(settle.includes("entered861=''"));
assert(city.includes('clinic plant pot solid'));
assert(city.includes("entered862=''"));
assert(city.includes("b.id==='clinic'?140"));

let panel='';
const sourceItem={id:'item_recipe_1_1_1',name:'شمشیر آزمون',
  slot:'سلاح اصلی',class_name:'جنگجو',rarity:'نادر',
  stats:{power:10,hp:20}};
const sourceItem2={id:'item_recipe_1_1_2',name:'شمشیر بهتر',
  slot:'سلاح اصلی',class_name:'جنگجو',rarity:'حماسی',
  stats:{power:16,hp:14,speed:3}};
const sandbox={console,IT:'<div class="item">',
  closeBtn:'<div class="row closeRow"></div>',
  REGIONS:Array.from({length:10},(_,i)=>({name:'منطقه '+(i+1)})),
  REGION_LOOT:Array.from({length:10},(_,i)=>['ماده '+(i+1),'◆',10+i]),
  SOURCE_SLOTS828:['سلاح اصلی','سلاح دوم','زره','کلاه','چکمه',
    'دستکش','ساق‌پوش','بازوبند','حلقه ۱','حلقه ۲','گردنبند',
    'شنل','نشان'],
  SOURCE_MAT_NAMES828:{burnt_wolf_pelt:'پوست گرگ سوخته'},
  SOURCE_MAT_BY_AREA828:[[['burnt_wolf_pelt']],[],[],[],[]],
  sourceCatalog828:{items:[sourceItem,sourceItem2],
    itemById:{[sourceItem.id]:sourceItem,[sourceItem2.id]:sourceItem2},
    recipes:[{id:'recipe_1_1_1',result_item_id:sourceItem.id,
      ingredients:[{material_id:'burnt_wolf_pelt',quantity:2}],
      drop_source_label_fa:'جنگل سوخته'},
      {id:'recipe_1_1_2',result_item_id:sourceItem2.id,
      ingredients:[{material_id:'burnt_wolf_pelt',quantity:5}],
      drop_source_label_fa:'مینی‌باس محدوده ۱'}],
    materials:[]},
  S:{lv:12,coins:500,ashBond:10,hp:90,mp:40,pot:3,skin:2,
    souls:600,skillStones:2,bossSkills:1,
    loot:{r1:30,named:{'غنیمت آزمون':2},shard:4},
    regionGear:{owned:{'rg1-weapon':1,'rg2-weapon':1},
      equipped:{weapon:'rg1-weapon'}},
    regionElixirs:{re1:2,re10:1},
    regionBanners:{owned:{rb1:1},raised:{rb1:1}},
    sourcePack:{mats:{burnt_wolf_pelt:3},
      owned:{[sourceItem.id]:1,[sourceItem2.id]:2},
      equipped:{'سلاح اصلی':sourceItem.id},
      recipes:{recipe_1_1_1:1},derived:null}},
  fa:n=>String(n),escHtml:s=>String(s).replace(/</g,'&lt;'),
  toast:()=>{},hud:()=>{},save:()=>{},beep:()=>{},
  refreshHeroStats:()=>{},
  heroStats:()=>({derived:{maxHp:120,maxMp:60,physAtk:30,magAtk:10,
    physDef:20,crit:5,dodge:3}}),
  wearState:()=>({weapon:80,armor:45,temper:10}),
  namedLootValue:()=>42,
  livingMonsterDef:(r,zi,sl)=>sl===9?{name:'باس آزمون',drop:'غنیمت آزمون'}:null,
  sourcePackState828:()=>sandbox.S.sourcePack,
  sourceRecipeKnown828:r=>!!sandbox.S.sourcePack.recipes[r.id]||
    sandbox.S.sourcePack.owned[r.result_item_id]>0,
  sourceRecipeReady828:r=>r.ingredients.every(i=>
    (sandbox.S.sourcePack.mats[i.material_id]||0)>=i.quantity),
  loadSourceCatalog828:()=>Promise.resolve(sandbox.sourceCatalog828),
  openPanel:(h,kind)=>{panel=h;sandbox.panelKind486=kind},
  panelKind486:'',scene:'city',near:{type:'keeper'},moveTarget:{x:1,y:2},
  interact:()=>{sandbox.interacted=(sandbox.interacted||0)+1},
  showCraft:()=>{panel='<h2>کوره</h2><div class="row closeRow"></div>'},
  showBag:()=>{panel='<h2>کیف قدیمی</h2>'},
  setInterval:()=>0,
  $:id=>id==='panel'?{get innerHTML(){return panel},
    set innerHTML(v){panel=v}}:null};
sandbox.window=sandbox;vm.createContext(sandbox);
vm.runInContext(banners,sandbox);
vm.runInContext(bag,sandbox);
assert.equal(sandbox.__regionBanners871.items,10);
assert.equal(sandbox.__bagDetail871.extraButton,false);
assert.equal(sandbox.__bagDetail871.elixirsVisible,true);
sandbox.showBag();
for(const text of ['اسلات‌ها و پوشیده‌شده','سلاح اصلی','حلقه ۲',
  '⬜ خالی','شمشیر آزمون','شمشیر بهتر','مقایسه با پوشیده',
  '▲ +6','▼ -6','تجهیزات منطقه‌ها','معجون و مصرفی و ویژه',
  'معجون جان','اکسیر ماده 1','اکسیر ماده 10','پرچم منطقه 1',
  'مواد و غنیمت','پوست گرگ سوخته','غنیمت آزمون','تکه روح',
  'دستورهای ساخت','دستور شمشیر آزمون','آماده ساخت',
  'منبع:','دوام تجهیزات'])
  assert(panel.includes(text),'bag missing: '+text);
assert(!panel.includes('کیف قدیمی'),'old one-line bag replaced');
// banner craft consumes exact material once, owned never again
sandbox.S.loot.r2=12;
sandbox.craftRegionBanner871(2);
assert.equal(sandbox.S.loot.r2,0);
assert.equal(sandbox.S.regionBanners.raised.rb2,1);
sandbox.craftRegionBanner871(2);
assert.equal(sandbox.S.loot.r2,0,'owned banner consumes nothing');
const derived=sandbox.regionBannersDerived871();
assert(derived.maxHp>0&&derived.maxMp>0);
console.log('bag-detail-v871 ok: categorized bag, all slots/equipped, comparison, quantity/source, elixirs visible, banners, live-fault guards, no extra button');
