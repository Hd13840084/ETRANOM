import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const mod=fs.readFileSync('assets/craft-atlas-v880.js','utf8');
assert(html.includes('craft-atlas-v880')&&html.includes('FPS — • v882'));
assert(html.includes('assets/craft-atlas-v880.js?v=880'));
let panel='';
const panelObj={get innerHTML(){return panel},set innerHTML(v){panel=v}};
const sandbox={console,IT:'<div class="item">',
 REGIONS:Array.from({length:10},(_,i)=>({name:'منطقه '+(i+1),icon:'🌌'})),
 REGION_LOOT:Array.from({length:10},(_,i)=>['ماده '+(i+1),'🔥',10+i]),
 RECIPES:[['تیغه خاکستر','⚔️',1,5,2,0,'حمله +۲'],
  ['زره ریشه‌پوش','🛡️',1,8,0,2,'دفاع +۲']],
 S:{skin:7,atkBonus:12,defBonus:9,
  loot:{r1:20,r2:3,named:{'غنیمت باس 1':1,'غنیمت ارزان':2}},
  regionGear:{owned:{'rg1-weapon':1,'rg1-armor':1,'rg1-charm':1},
   equipped:{weapon:'rg1-weapon',armor:'rg1-armor',charm:'rg1-charm'}},
  regionElixirs:{re1:4,re2:2},
  regionBanners:{owned:{rb1:1},raised:{rb1:1}},
  sourcePack:{mats:{burnt_wolf_pelt:3,ash_crow_feather:2},
   owned:{item_recipe_1_1_1:1},equipped:{},
   recipes:{recipe_1_1_1:1,recipe_1_1_2:1}},
  wear:{weapon:82,armor:91,temper:20}},
 fa:n=>String(n),escHtml:s=>String(s),
 livingMonsterDef:(r,zi,slot)=>({drop:'غنیمت باس '+r}),
 namedLootValue:name=>name.includes('ارزان')?20:80,
 showCraft:()=>{panel='<h2>🔥 کورهٔ خاکستر</h2>'+
  '<div class="row closeRow"></div>'},
 $:id=>id==='panel'?panelObj:null};
sandbox.window=sandbox;vm.createContext(sandbox);
const before=JSON.stringify(sandbox.S);
vm.runInContext(mod,sandbox);
sandbox.showCraft();
for(const text of ['اطلس کامل ساخت‌وساز','ست تجهیزات منطقه: 3 از ۳۰',
 'پرچم: 1 از ۱۰ و برافراشته 1','اکسیر منطقه در کیف: 6',
 'آیتم ساخته‌شده 1 از ۲۶۰','دستور باز 2 از ۲۶۰',
 'حمله +12 و دفاع +9 از سقف ۵۰۰۰','دستور آماده با مواد فعلی:',
 'تیغه خاکستر','دکمه تازه‌ای ندارد','مواد و منبع هر ماده',
 'ماده 1 — منطقه 1','در کیف: 20','پوست خاکستر: 7',
 'غنیمت نام‌دار: 2 گونه و مجموع 3','گونه ماده در کیف: 2 از ۴۲',
 'دستورهای ساخت','مواد: 5 از 5','✅ آماده ساخت',
 'پک جنگل سوخته — ۲۶۰ دستور منبع','دستور باز: 2 — قفل: 258',
 'ست و اکسیر و پرچم هر منطقه','ست: 3 از ۳',
 'هم‌نشینی ست فعال است','اکسیر در کیف: 4','جان +28٪ و مانا +23٪',
 'پرچم: ✅ برافراشته','افسون و فرسودگی','شانس ۶۵٪ حمله +۲',
 'ارزان‌ترین غنیمتت «غنیمت ارزان»','شانس افسون 75٪',
 'سلاح: 82٪ — زره: 91٪','حمله +۳ برای 20 دور'])
 assert(panel.includes(text),'craft atlas missing: '+text);
assert.equal((panel.match(/data-craft-atlas-v880/g)||[]).length,1);
sandbox.showCraft();
assert.equal((panel.match(/data-craft-atlas-v880/g)||[]).length,1);
assert.equal(JSON.stringify(sandbox.S),before,
 'viewing craft atlas changed state');
assert.equal(sandbox.__craftAtlas880.categories.length,5);
assert.equal(sandbox.__craftAtlas880.sourceRecipes,260);
assert.equal(sandbox.__craftAtlas880.regionGear,30);
assert.equal(sandbox.__craftAtlas880.viewingChangesNothing,true);
assert.equal(sandbox.__craftAtlas880.extraButton,false);
assert.equal(sandbox.__craftAtlas880.newSql,false);
console.log('craft-atlas-v880 ok: complete forge atlas, ready recipes/materials/collections/enchant, no extra button');
