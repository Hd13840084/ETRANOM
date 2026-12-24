import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const mod=fs.readFileSync('assets/monster-atlas-v879.js','utf8');
assert(html.includes('monster-atlas-v879')&&html.includes('FPS — • v890'));
assert(html.includes('assets/monster-atlas-v879.js?v=879'));
let panel='';
const regions=Array.from({length:10},(_,i)=>({
  n:i+1,name:'منطقه '+(i+1),icon:'🌌',
  zones:Array.from({length:5},(_,z)=>'محدوده '+(i+1)+'-'+(z+1))
}));
const details=[];
function makeDetails(r){
  const body={innerHTML:'placeholder '+r};
  const el={open:false,dataset:{monsterRegion:String(r)},
    listeners:{},
    addEventListener(name,fn){this.listeners[name]=fn},
    querySelector(){return body},body};
  details.push(el);return el;
}
const panelObj={
  get innerHTML(){return panel},
  set innerHTML(v){panel=v},
  querySelectorAll(sel){
    assert.equal(sel,'[data-monster-region]');
    details.length=0;
    for(let r=1;r<=10;r++)makeDetails(r);
    return details;
  }
};
const sandbox={console,IT:'<div class="item">',
  REGIONS:regions,
  REGION_LOOT:Array.from({length:10},(_,i)=>
    ['ماده '+(i+1),'🔥',10+i]),
  REGION_MOB_PROFILE:Array.from({length:10},(_,i)=>
    [i%3===0?'phys':i%3===1?'magic':'hybrid',
      {str:1.2,vit:1.1,agi:.9}]),
  STAT_DEFS:{str:['💪','قدرت'],vit:['❤️','بنیه'],
    agi:['🌀','چابکی']},
  S:{lv:12,difficulty:'hard',
    loot:{r1:7,r2:3,named:{
      'غنیمت 1-1-0':2,'غنیمت 1-5-9':1,'غنیمت 2-1-8':4}},
    bossRooms:{'bossroom-1-5-boss':Date.now()+125*60000}},
  fa:n=>String(n),escHtml:s=>String(s),
  heroStats:()=>({stats:{luk:50},derived:{power:500}}),
  zoneObj:(r,zi)=>({region:r,zi,name:regions[r-1].zones[zi-1],
    lv:(r-1)*10+(zi-1)*2+1,lvMax:(r-1)*10+zi*2}),
  livingMonsterDef:(r,zi,slot)=>({
    name:'هیولا '+r+'-'+zi+'-'+slot,
    drop:'غنیمت '+r+'-'+zi+'-'+slot,
    region:r,zi,slot,
    rank:slot===9?'boss':slot===8?'miniboss':'normal'}),
  monsterStats:mob=>{
    const mi=mob.mi||0;
    const lv=mob.lv+(mi>=4?1:mi%2);
    const rank=mi===5?'boss':mi===4?'miniboss':'normal';
    return {rank,lv,type:mob.region%3===1?'phys':'magic',
      derived:{maxHp:100+lv*10+(rank==='boss'?500:rank==='miniboss'?200:0),
        physAtk:20+lv,magAtk:25+lv,physDef:10+lv,
        magDef:12+lv,crit:10,dodge:8,accuracy:90,
        power:100+lv*5+(rank==='boss'?300:0)}};
  },
  namedLootValue:name=>name.endsWith('-9')?80:
    name.endsWith('-8')?50:20,
  diffInfo:()=>['hard','سخت',1.45,1.8],
  showMap:()=>{panel='<h2>🌍 نقشه جهان</h2>'+
    '<div class="row closeRow"></div>'},
  $:id=>id==='panel'?panelObj:null};
sandbox.window=sandbox;vm.createContext(sandbox);
const before=JSON.stringify(sandbox.S);
vm.runInContext(mod,sandbox);
sandbox.showMap();
for(const text of ['اطلس کامل هیولاها','گونه‌ها: 460',
  '۴۰۰ معمولی، ۵۰ مینی‌باس و ۱۰ باس منطقه',
  'غنیمت نام‌دار جمع‌شده: 3 از 460',
  'مجموع در کیف: 7','سختی فعلی: سخت',
  'قدرت هیولا ×145٪','پاداش ×180٪','دراپ ×150٪',
  'دکمه تازه‌ای ندارد','راهنمای شکار',
  '۱۸ تا ۲۴ هیولای زنده','گله‌ها حداکثر ۳ هیولا',
  'مجموع ۶۰ اتاق','برگشت مینی‌باس ۴ ساعت و باس منطقه ۱۲ ساعت',
  '۳٪ تجربه سطح فعلی و ۱٪ سکه',
  'هیولاهای منطقه 1 — منطقه 1',
  '۴۶ گونه — سطح 1 تا 10 — مجموعه 2 از 46',
  'هیولاهای منطقه 10 — منطقه 10',
  'برای دیدن هر ۴۶ گونه این بخش را باز کن'])
  assert(panel.includes(text),'monster atlas missing: '+text);
assert(!panel.includes('هیولا 1-1-0'),
  'region rows must stay lazy until opened');
assert.equal((panel.match(/data-monster-atlas-v879/g)||[]).length,1);
assert.equal(details.length,10);
details[0].open=true;details[0].listeners.toggle();
const region1=details[0].body.innerHTML;
for(const text of ['منطقه 1 — منطقه 1','ویژگی برجسته: قدرت ×120٪',
  'گونه‌ها: 46','غنیمت نام‌دار جمع‌شده: 2 از 46',
  'ماده منطقه در کیف: 🔥 ماده 1 ×7',
  'محدوده 1 — محدوده 1-1','هیولا 1-1-0 — هیولای معمولی',
  'سطح پایه 1','قدرت کلی تو بالاتر است',
  'غنیمت نام‌دار: غنیمت 1-1-0','در کیف تو: 2',
  'محدوده 5 — محدوده 1-5','هیولا 1-5-8 — ⚜️ مینی‌باس',
  'هیولا 1-5-9 — 👑 باس منطقه','در کیف تو: 1',
  'دقیقه تا برگشت مانده','صندوق پیروزی: 🪙 1120',
  'تکه روح +3','خروج اضطراری ۱۰٪ سکه می‌گیرد'])
  assert(region1.includes(text),'region 1 missing: '+text);
assert.equal((region1.match(/هیولا 1-/g)||[]).length,46);
details[0].listeners.toggle();
assert.equal(details[0].body.innerHTML,region1,
  'lazy region must render once');
sandbox.showMap();
assert.equal((panel.match(/data-monster-atlas-v879/g)||[]).length,1);
assert.equal(JSON.stringify(sandbox.S),before,
  'viewing monster atlas changed state');
assert.equal(sandbox.__monsterAtlas879.categories.length,3);
assert.equal(sandbox.__monsterAtlas879.types,460);
assert.equal(sandbox.__monsterAtlas879.normal,400);
assert.equal(sandbox.__monsterAtlas879.minibosses,50);
assert.equal(sandbox.__monsterAtlas879.bosses,10);
assert.equal(sandbox.__monsterAtlas879.lazyRegions,true);
assert.equal(sandbox.__monsterAtlas879.viewingChangesNothing,true);
assert.equal(sandbox.__monsterAtlas879.extraButton,false);
assert.equal(sandbox.__monsterAtlas879.newSql,false);
console.log('monster-atlas-v879 ok: complete 460 monster atlas, lazy regions, exact stats/drops/collection/boss rooms, no extra button');
