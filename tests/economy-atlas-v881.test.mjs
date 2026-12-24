import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const mod=fs.readFileSync('assets/economy-atlas-v881.js','utf8');
assert(html.includes('economy-atlas-v881')&&html.includes('FPS — • v886'));
assert(html.includes('assets/economy-atlas-v881.js?v=881'));
let panel='';
const panelObj={get innerHTML(){return panel},set innerHTML(v){panel=v}};
const sandbox={console,IT:'<div class="item">',
 REGIONS:Array.from({length:10},(_,i)=>({name:'منطقه '+(i+1)})),
 S:{coins:500,ashBond:12,skin:4,pot:3,
  loot:{r1:10,r2:2,named:{'غنیمت باس':1}},
  echoRating:1120,echoStreak:3,echoWins:8,echoLosses:2},
 MKT_ITEMS:()=>[['skin','🦴 پوست خاکستر',35],
  ['pot','🧪 معجون جان',30],
  ...Array.from({length:10},(_,i)=>['r'+(i+1),'ماده '+(i+1),10+i*5]),
  ['named:غنیمت باس','🎁 غنیمت باس (غنیمت نام‌دار هیولا)',80]],
 mktQty:k=>k==='skin'?sandbox.S.skin:k==='pot'?sandbox.S.pot:
  k.startsWith('named:')?sandbox.S.loot.named[k.slice(6)]||0:
  sandbox.S.loot[k]||0,
 mktFeePct:()=>4,
 fa:n=>String(n),escHtml:s=>String(s),
 showMarket:async()=>{panel='<h2>🏺 بازار خاکستر رن</h2>'+
  '<div class="row closeRow"></div>'},
 $:id=>id==='panel'?panelObj:null};
sandbox.window=sandbox;vm.createContext(sandbox);
const before=JSON.stringify(sandbox.S);
vm.runInContext(mod,sandbox);
await sandbox.showMarket();
for(const text of ['اطلس کامل اقتصاد','سکه: 🪙 500',
 'کالای قابل معامله: 5 گونه و مجموع 20 واحد',
 'ارزش مرجع کالاهای کیفت: 🪙 440',
 'سکه و ارزش مرجع با هم: 🪙 940',
 'پیوند خاکستر: 12','کارمزد فروش فعلی تو 4٪',
 'تا کارمزد 3٪: 18 پیوند دیگر','دکمه تازه‌ای ندارد',
 'کالاهای قابل معامله تو','پوست خاکستر','در کیف: 4',
 'مرجع هر واحد: 🪙 35','ماده منطقه 1',
 'تکه روح معامله نمی‌شود','قانون بازار و حراج و پیمان',
 'آگهی ۷ روز','حراج ۱، ۶، ۱۲، ۲۴، ۴۸ یا ۷۲ ساعت',
 'بدون کارمزد و با ۲۴ ساعت فرصت پاسخ',
 'با ۷۵ پیوند ۲٪','امانت و برگشت و پیک',
 'حداکثر ۹۹۹ واحد','پیک خاکستر',
 'مکان‌های اقتصاد در جهان','رن — بازار و پیک',
 'امتیاز پژواک تو 1120','سنا — باس جهانی',
 'برام و روها — کوره و تعمیر'])
 assert(panel.includes(text),'economy atlas missing: '+text);
assert.equal((panel.match(/data-economy-atlas-v881/g)||[]).length,1);
await sandbox.showMarket('auction');
assert.equal((panel.match(/data-economy-atlas-v881/g)||[]).length,1);
assert.equal(JSON.stringify(sandbox.S),before,
 'viewing economy atlas changed state');
assert.equal(sandbox.__economyAtlas881.categories.length,5);
assert.equal(sandbox.__economyAtlas881.regionMaterials,10);
assert.equal(sandbox.__economyAtlas881.feeLadder.join(','),'5,4,3,2');
assert.equal(sandbox.__economyAtlas881.soulShardTradable,false);
assert.equal(sandbox.__economyAtlas881.viewingChangesNothing,true);
assert.equal(sandbox.__economyAtlas881.extraButton,false);
assert.equal(sandbox.__economyAtlas881.newSql,false);
console.log('economy-atlas-v881 ok: complete Ren market atlas, goods/rules/escrow/places, no extra button');
