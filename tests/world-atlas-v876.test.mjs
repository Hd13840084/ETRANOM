import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const mod=fs.readFileSync('assets/world-atlas-v876.js','utf8');
assert(html.includes('world-atlas-v876')&&html.includes('FPS — • v889'));
assert(html.includes('assets/world-atlas-v876.js?v=876'));
let panel='';
const regions=Array.from({length:10},(_,i)=>({
  n:i+1,name:'منطقه '+(i+1),icon:'🌌',mob:'هیولای '+(i+1),
  mobIcon:'🐺',zones:Array.from({length:5},(_,z)=>
    'محدوده '+(i+1)+'-'+(z+1))}));
const sandbox={console,IT:'<div class="item">',REGIONS:regions,
  REGION_LOOT:Array.from({length:10},(_,i)=>['ماده '+(i+1),'◆',i+1]),
  DUNGEONS:Array.from({length:10},(_,i)=>['سیاه‌چال '+(i+1),'🕳️']),
  B:Array.from({length:11},(_,i)=>({name:'ساختمان شهر '+(i+1),
    npc:'نگهبان '+(i+1),icon:'🏠',sec:['بخش الف','بخش ب'],
    desc:'توضیح ساختمان '+(i+1)})),
  SETTLEMENTS:{
    grainfield:{name:'گرین‌فیلد',icon:'🌾',
      centerLabel:'⛲ نوشیدن از چاه گرین‌فیلد',
      buildings:Array.from({length:6},(_,i)=>({
        name:'ساختمان گرین '+(i+1),npc:'امید',icon:'🌾',
        sec:['خدمت']}))},
    rootwood:{name:'روت‌وود',icon:'🌲',
      centerLabel:'⛲ نوشیدن از چاه روت‌وود',
      buildings:Array.from({length:5},(_,i)=>({
        name:'ساختمان روت '+(i+1),npc:'داران',icon:'🌲',
        sec:['خدمت']}))},
    ironhollow:{name:'آیرون‌هالو',icon:'⛏️',
      centerLabel:'🔥 گرم شدن کنار آتش آیرون‌هالو',
      buildings:Array.from({length:5},(_,i)=>({
        name:'ساختمان آهن '+(i+1),npc:'کاوه',icon:'⛏️',
        sec:['خدمت']}))}},
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه خانه '+(i+1),'#fff']),
  HOUSE_TYPES:Array.from({length:20},(_,i)=>'خانه '+(i+1)),
  S:{lv:24,sourceQuest:{step:6,state:'done'},
    regionChains:{2:{step:6,state:'done'},
      3:{step:2,state:'active'}},
    loot:{r3:17},regionGear:{owned:{'rg3-weapon':1,'rg3-armor':1}},
    regionBanners:{owned:{rb3:1},raised:{rb3:1}},
    regionElixirs:{re3:4},deep:{clears:{3:2},best:{3:6}},
    plot:{district:4,plot:37,type:3},
    houseBuild:{district:4,plot:37,type:3,stage:5,complete:true}},
  fa:n=>String(n),escHtml:s=>String(s),
  livingMonsterDef:(r,zi,slot)=>({name:(slot===9?'باس ':'مینی‌باس ')+
    r+'-'+zi}),
  showMap:()=>{panel='<h2>🌍 نقشه جهان</h2>'+
    '<div class="row closeRow"></div>'},
  $:id=>id==='panel'?{get innerHTML(){return panel},
    set innerHTML(v){panel=v}}:null};
sandbox.window=sandbox;vm.createContext(sandbox);
const before=JSON.stringify(sandbox.S);
vm.runInContext(mod,sandbox);
sandbox.showMap();
for(const text of ['اطلس کامل جهان','خلاصه پیشرفت جهان',
  'سطح تو 24','منطقه مناسب فعلی: منطقه 3',
  'مهرهای تسلط: 14 از ۶۰','ست‌های منطقه: 2 از ۳۰',
  'پرچم‌ها: 1 از ۱۰','اکسیرهای منطقه در کیف: 4',
  'پاک‌سازی سیاه‌چال‌ها: 2 بار','دکمه سفر ندارد',
  'شهر خاکستر — مرکز جهان','ساختمان شهر 11',
  'گرین‌فیلد — 6 ساختمان','روت‌وود — 5 ساختمان',
  'آیرون‌هالو — 5 ساختمان','بیرون شهر — زمین خانه بازیکن‌ها',
  'زمین ۲۰۴۸۰×۲۰۰۰۰','۱۰۰۰ قطعه','قطعه تو: منطقه خانه 4',
  'قطعه 37 از ۱۰۰','خانه: خانه 3','مرحله ساخت 5 از ۵',
  'ده منطقه خطر','منطقه 1 — منطقه 1','سطح 1 تا 10',
  'محدوده 3-5','مینی‌باس: مینی‌باس 3-5',
  '👑 باس منطقه در محدوده ۵: باس 3-5',
  'زنجیره نگهبان مرکز: مرحله 3 از ۶ — فعال است — مهر 2 از ۶',
  'ماده منطقه: ◆ ماده 3 ×17','ست تجهیزات: 2 از ۳',
  'پرچم: ✅ برافراشته','اکسیر در کیف: 4',
  'سیاه‌چال 🕳️ سیاه‌چال 3: پاک‌سازی 2 بار — بهترین موج 6 از ۶',
  'منطقه 10 — منطقه 10','🔒 هنوز 67 سطح تا شروع منطقه می‌خواهی'])
  assert(panel.includes(text),'world atlas missing: '+text);
assert.equal((panel.match(/data-world-atlas-v876/g)||[]).length,1);
// Reopening the map does not duplicate the atlas.
sandbox.showMap();
assert.equal((panel.match(/data-world-atlas-v876/g)||[]).length,1);
assert.equal(JSON.stringify(sandbox.S),before,
  'viewing world atlas changed state');
assert.equal(sandbox.__worldAtlas876.categories.length,5);
assert.equal(sandbox.__worldAtlas876.regions,10);
assert.equal(sandbox.__worldAtlas876.areas,50);
assert.equal(sandbox.__worldAtlas876.cityBuildings,11);
assert.equal(sandbox.__worldAtlas876.settlementBuildings,16);
assert.equal(sandbox.__worldAtlas876.outsidePlots,1000);
assert.equal(sandbox.__worldAtlas876.viewingChangesNothing,true);
assert.equal(sandbox.__worldAtlas876.travelByWalking,true);
assert.equal(sandbox.__worldAtlas876.extraButton,false);
assert.equal(sandbox.__worldAtlas876.newSql,false);
console.log('world-atlas-v876 ok: complete world atlas, summary/city/settlements/outside/regions progress, no extra button');
