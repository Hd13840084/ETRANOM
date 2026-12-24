import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const mod=fs.readFileSync('assets/hero-sheet-v875.js','utf8');
assert(html.includes('hero-sheet-v875')&&html.includes('FPS — • v875'));
assert(html.includes('assets/hero-sheet-v875.js?v=875'));
let panel='';
const derived={physAtk:40,magAtk:35,physDef:20,magDef:18,
  maxHp:500,maxMp:200,crit:35,dodge:12.5,accuracy:90,
  speed:22,regenHp:1.2,regenMp:.8,power:220};
const sandbox={console,IT:'<div class="item">',profileName:'Eron',
  REGIONS:Array.from({length:10},(_,i)=>({name:'منطقه '+(i+1)})),
  STAT_KEYS:['str','agi','int','spi','vit','end','acc','spd','res','luk'],
  STAT_DEFS:{str:['💪','قدرت','حمله'],agi:['🌀','چابکی','جاخالی'],
    int:['🧠','هوش','مانا'],spi:['✨','اراده','دفاع جادویی'],
    vit:['❤️','بنیه','جان'],end:['🫁','استقامت','بازسازی'],
    acc:['🎯','دقت','اصابت'],spd:['💨','سرعت','ضربه اول'],
    res:['🛡️','مقاومت','دفاع'],luk:['🍀','شانس','غنیمت']},
  S:{lv:20,xp:1500,hp:250,mp:100,spec:'warrior_chaos',
    atkBonus:25,defBonus:15,guildHall:{flame:3,stone:2},
    wear:{weapon:40,armor:80,temper:12},
    sourcePack:{owned:{a:1,b:1},equipped:{weapon:'a',armor:'b'}},
    regionGear:{owned:{'rg4-weapon':1,'rg4-armor':1,'rg4-charm':1},
      equipped:{weapon:'rg4-weapon',armor:'rg4-armor',
        charm:'rg4-charm'}}},
  fa:n=>String(n),escHtml:s=>String(s),
  heroStats:()=>({cls:'warrior',className:'جنگجو',icon:'⚔️',
    type:'phys',specName:'آشوب',
    stats:{str:30,agi:20,int:10,spi:12,vit:28,end:24,acc:22,
      spd:22,res:18,luk:14},derived}),
  classStats:()=>({derived:{physAtk:20,magAtk:8,physDef:10,
    magDef:7,maxHp:300,maxMp:100,crit:8,dodge:6,accuracy:85}}),
  sourcePackDerived828:()=>({physAtk:5,maxHp:40}),
  regionGearDerived868:()=>({physAtk:4,physDef:3,crit:2}),
  regionBannersDerived871:()=>({maxMp:20,dodge:1}),
  regionSealsDerived872:()=>({physDef:2,maxHp:30}),
  regionSetDerived873:()=>({physAtk:6,magAtk:6,crit:1}),
  regionSet873:()=>4,
  heroSkills:()=>[['ضربه خاکستر','🔥',1,10,1.5,'phys'],
    ['موج آهن','🛡️',10,18,1.9,'phys'],
    ['تاج شعله','👑',30,40,2.5,'phys']],
  openPanel:(body,kind)=>{panel=body},
  $:id=>id==='panel'?{get innerHTML(){return panel},
    set innerHTML(v){panel=v}}:null};
sandbox.window=sandbox;vm.createContext(sandbox);
const before=JSON.stringify(sandbox.S);
vm.runInContext(mod,sandbox);
sandbox.openPanel('<h2>☰ منو</h2><div class="row">'+
  '<button class="btn" onclick="showSkills()">مهارت‌ها</button></div>'+
  '<div class="row closeRow"></div>');
for(const text of ['برگه کامل قهرمان','سطح 20 از ۱۰۰',
  'تجربه 1500 از 2000','تا سطح 21 هنوز 500 تجربه',
  'آمار پایه ده‌گانه','قدرت 30','منبع هر پاداش',
  'پایه کلاس و تخصص و سطح','پاداش همیشگی حمله و دفاع',
  'تالارهای انجمن','شعله سطح 3 از ۱۰',
  'تجهیزات پوشیده منبع جنگل سوخته','تجهیزات پوشیده منطقه‌ها',
  'پرچم‌های برافراشته منطقه‌ها','مهرهای تسلط منطقه‌ها',
  'هم‌نوایی ست منطقه','آمار نهایی و سقف‌ها',
  '💥 بحرانی 35٪ از سقف 35٪ ✅ به سقف رسیده',
  '💨 جاخالی 12.5٪ از سقف 30٪','فرسودگی و اسلات‌ها',
  'دوام سلاح 40 از ۱۰۰ — قدرت حمله ×90٪',
  'مجموع 5 از ۱۶ اسلات پر','ست فعال منطقه: منطقه 4',
  'مهارت‌های باز','2 از 3 مهارت باز است',
  'مهارت بعدی: تاج شعله در سطح 30'])
  assert(panel.includes(text),'hero sheet missing: '+text);
assert.equal((panel.match(/data-hero-sheet-v875/g)||[]).length,1);
// Reopening the same menu does not duplicate the sheet.
sandbox.openPanel(panel);
assert.equal((panel.match(/data-hero-sheet-v875/g)||[]).length,1);
// Other panels are untouched.
sandbox.openPanel('<h2>کیف</h2><div class="row closeRow"></div>','bag');
assert(!panel.includes('data-hero-sheet-v875'));
assert.equal(JSON.stringify(sandbox.S),before,'viewing hero sheet changed state');
assert.equal(sandbox.__heroSheet875.categories.length,6);
assert.equal(sandbox.__heroSheet875.transparentSources,true);
assert.equal(sandbox.__heroSheet875.viewingChangesNothing,true);
assert.equal(sandbox.__heroSheet875.extraButton,false);
assert.equal(sandbox.__heroSheet875.newSql,false);
console.log('hero-sheet-v875 ok: transparent hero sheet, progress/base stats/bonus sources/final caps/wear-slots/skills, no extra button');
