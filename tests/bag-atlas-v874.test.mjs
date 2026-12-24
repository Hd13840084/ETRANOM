import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const mod=fs.readFileSync('assets/bag-atlas-v874.js','utf8');
assert(html.includes('bag-atlas-v874')&&html.includes('FPS — • v878'));
assert(html.includes('assets/bag-atlas-v874.js?v=874'));
let panel='';
const sandbox={console,IT:'<div class="item">',
  REGIONS:Array.from({length:10},(_,i)=>({name:'منطقه '+(i+1),icon:'◆'})),
  REGION_LOOT:Array.from({length:10},(_,i)=>['ماده '+(i+1),'◆',10+i]),
  DUNGEONS:Array.from({length:10},(_,i)=>['سیاه‌چال '+(i+1),'🕳️']),
  COMPANIONS:{ember:{icon:'🦊',name:'روباه اخگر',role:'آسیب آتشین'}},
  MOUNTS:{ash_horse:['🐴','اسب خاکستر',1000,1.25,'سرعت +۲۵٪']},
  RENTAL_MOUNTS:{stable:['اسب اصطبل میرا']},
  DISTRICTS:[['جنگل و دریاچه']],HOUSE_TYPES:['کلبه چوبی'],
  ACHIEVEMENTS:[['first','⚔️','نخستین','۱ پیروزی',c=>c.wins,1,100],
    ['boss','👑','باس‌کش','۱۰ باس',c=>c.bosses,10,2000]],
  PROFESSIONS:{herb:['🌿','گیاه‌شناس خاکستر','معجون می‌سازد']},
  STORY:[['فصل ۱'],['فصل ۲']],
  sourceCatalog828:{itemById:{a:{},b:{}},recipes:[
    {id:'r1',result_item_id:'a'},{id:'r2',result_item_id:'b'}]},
  sourceRecipeKnown828:r=>r.id==='r1',
  sourceRecipeReady828:r=>r.id==='r1',
  regionSeals872:r=>r===1?6:r===2?3:0,
  regionSet873:()=>4,
  S:{coins:1234,ashBond:30,souls:450,skillStones:2,bossSkills:1,
    fusedSkills:1,echoRating:1100,echoStreak:2,echoWins:5,echoLosses:1,
    profVigor:80,skin:3,lv:20,
    sourcePack:{owned:{a:2},equipped:{'سلاح اصلی':'a'},
      mats:{wood:4},recipes:{r1:1}},
    regionGear:{owned:{'rg4-weapon':1,'rg4-armor':1,'rg4-charm':1},
      equipped:{weapon:'rg4-weapon',armor:'rg4-armor',charm:'rg4-charm'}},
    regionElixirs:{re1:2,re4:1},
    regionBanners:{owned:{rb1:1,rb4:1},raised:{rb4:1}},
    loot:{r1:5,r4:2,shard:7,named:{'غنیمت الف':1}},
    deep:{depth:25,keys:2,towerFloor:4,towerBest:8,
      clears:{1:2,4:1},best:{1:6,4:3},hidden:{d1:1,d2:1}},
    sourceDeep:{ruinsStage:2,ruinsClears:1},
    deepEvent:{week:1,region:4,dungeon:1,tower:0,hidden:1,claimed:0},
    companion:{kind:'ember',name:'اخگر من',bond:70,lv:5,xp:120},
    mounts:{owned:{ash_horse:1},equipped:'ash_horse'},
    mountRental:{kind:'stable',until:Date.now()+120000},
    ashHome:{lv:3,ember:40,used:5,capacity:20,
      trophies:{'غنیمت ب':1},storage:{'named:غنیمت ج':1}},
    plot:{district:1,plot:7,type:1},
    houseBuild:{district:1,plot:7,type:1,stage:3,complete:false},
    mats:{wood:9,stone:8,iron:7},
    counters:{wins:3,bosses:2,events:4},ach:{first:123},
    prof:{herb:{lv:3,xp:40}},story:{choices:{0:1}},
    sourceQuest:{step:6,state:'done'},regionChains:{2:{step:3}},
    quests:{a:{state:'active'},b:{state:'ready'},c:{state:'done'}},
    guestErrands:{x:{state:'ready'}},
    friends:[{name:'دوست'}],party:{members:[{},{}]},
    guild:{name:'انجمن من',members:[{},{},{}]}},
  fa:n=>String(n),escHtml:s=>String(s),
  openPanel:(body,kind)=>{panel=body},
  $:id=>id==='panel'?{get innerHTML(){return panel},
    set innerHTML(v){panel=v}}:null};
sandbox.window=sandbox;vm.createContext(sandbox);
const before=JSON.stringify(sandbox.S);
vm.runInContext(mod,sandbox);
sandbox.openPanel('<h2>کیف</h2><div class="row closeRow"></div>','bag');
for(const text of ['دفتر گردآوری کیف','اسلات‌های پوشیده','4 از ۱۶',
  'تجهیزات و ست منطقه‌ها','ست فعال منطقه 4','مهر 9 از ۶۰',
  'دستور باز 1 از 2','ارز و منابع ویژه','کارمزد بازار خاکستر 3٪',
  'تا ارتقای بعدی سلاح روح‌دار 50 روح','کلید و ژرفا و سیاه‌چال',
  'بهترین طبقه 8 از ۲۰','رویداد هفتگی گذر ژرفا','سیاه‌چال 4',
  'هم‌روح و مرکب و خانه','اخگر من','اسب خاکستر ✅ سوار',
  'خانه خاکستر و انبار روح','جنگل و دریاچه','مصالح ساخت',
  'دستاورد و حرفه و پیشرفت','دستاورد گرفته‌شده 1 از 2',
  'گیاه‌شناس خاکستر سطح 3','فصل انتخاب‌شده 1 از 2',
  'زنجیره اصلی جنگل سوخته: مرحله 6 از ۶','اجتماع','انجمن من'])
  assert(panel.includes(text),'bag atlas missing: '+text);
assert.equal((panel.match(/data-bag-atlas-v874/g)||[]).length,1);
// Lazy catalog rerender replaces panel HTML; atlas must come back once.
sandbox.openPanel('<h2>کیف تازه</h2><div class="row closeRow"></div>','bag');
assert.equal((panel.match(/data-bag-atlas-v874/g)||[]).length,1);
assert(panel.includes('دفتر گردآوری کیف'));
// Other panels are untouched.
sandbox.openPanel('<h2>منو</h2><div class="row closeRow"></div>','menu');
assert(!panel.includes('data-bag-atlas-v874'));
assert.equal(JSON.stringify(sandbox.S),before,'viewing bag changed state');
assert.equal(sandbox.__bagAtlas874.categories.length,5);
assert.equal(sandbox.__bagAtlas874.catalogRerenderKeepsAtlas,true);
assert.equal(sandbox.__bagAtlas874.viewingChangesNothing,true);
assert.equal(sandbox.__bagAtlas874.extraButton,false);
assert.equal(sandbox.__bagAtlas874.newSql,false);
console.log('bag-atlas-v874 ok: complete categorized bag atlas, collection/resources/deep/companion-mount-home/progress, rerender-safe, no extra button');
