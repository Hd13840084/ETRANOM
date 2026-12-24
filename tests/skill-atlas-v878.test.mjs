import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const mod=fs.readFileSync('assets/skill-atlas-v878.js','utf8');
assert(html.includes('skill-atlas-v878')&&html.includes('FPS — • v885'));
assert(html.includes('assets/skill-atlas-v878.js?v=878'));
let panel='';
const ids=['wizard','warrior','assassin','gunner','monk','paladin',
  'priest','ranger','shaman','summoner'];
const CLASS_STATS={},CLASS_INFO={},CLASS_SKILLS={},SPEC_STATS={};
for(const [i,id] of ids.entries()){
  CLASS_STATS[id]={name:'کلاس '+(i+1),icon:'✨',
    type:i%3?'magic':'phys'};
  CLASS_INFO[id]={en:'Class '+(i+1),tag:'برچسب '+(i+1),
    role:'نقش '+(i+1),weapon:'سلاح '+(i+1),range:'دوربرد',
    diff:'متوسط',diffN:3,desc:'شرح کلاس '+(i+1),
    good:'قوت '+(i+1),bad:'ضعف '+(i+1)};
  CLASS_SKILLS[id]=[
    ['مهارت آغازین '+(i+1),'🔥',1,10,1.9,'dmg'],
    ['مهارت میانی '+(i+1),'⚡',5,16,2.4,'dmg'],
    i===6?['شفای بزرگ','💚',10,24,45,'heal']:
      ['مهارت پایانی '+(i+1),'🌋',10,26,3.2,'dmg']];
  for(let s=1;s<=4;s++)SPEC_STATS[id+'_'+s]=
    [id,'تخصص '+(i+1)+'-'+s,{str:s,int:1}];
}
const derived={maxHp:500,maxMp:200,physAtk:80,magAtk:90,
  physDef:40,magDef:35,crit:20,dodge:15,accuracy:90,power:300};
const sandbox={console,IT:'<div class="item">',
  CLASS_ORDER:ids,CLASS_STATS,CLASS_INFO,CLASS_SKILLS,SPEC_STATS,
  STAT_DEFS:{str:['💪','قدرت'],int:['🧠','هوش']},
  S:{lv:12,cls:'wizard',spec:'',mp:12,atkBonus:25,souls:1250,
    skillStones:2,bossSkills:2,fusedSkills:1,heritage:1,
    cursed:{left:37,bonus:60},
    tower:{floor:3,lockUntil:0,stats:{str:8,int:5},choices:null}},
  fa:n=>String(n),escHtml:s=>String(s),
  heroStats:()=>({cls:'wizard',className:'کلاس 1',icon:'🧙',
    type:'magic',specName:'',derived}),
  classStats:(id,spec,lv)=>({cls:id,className:CLASS_STATS[id].name,
    icon:'✨',type:CLASS_STATS[id].type,specName:spec?'تخصص':'',
    lv,derived:{...derived,power:derived.power+(spec?10:0)}}),
  classSpecs:id=>Object.entries(SPEC_STATS)
    .filter(([,sp])=>sp[0]===id)
    .map(([sid,sp])=>({id:sid,name:sp[1],mods:sp[2]})),
  specModsText:mods=>Object.entries(mods)
    .map(([k,v])=>k+' +'+v).join('، '),
  mirrorStats:()=>({derived:{maxHp:550,physAtk:88,magAtk:99,
    physDef:44,power:330}}),
  livingMonsterDef:()=>({name:'نگهبان طبقه چهارم'}),
  showSkills:()=>{panel='<h2>✨ مهارت‌های کلاس 1</h2>'+
    '<div class="row closeRow"></div>'},
  $:id=>id==='panel'?{get innerHTML(){return panel},
    set innerHTML(v){panel=v}}:null};
sandbox.window=sandbox;vm.createContext(sandbox);
const before=JSON.stringify(sandbox.S);
vm.runInContext(mod,sandbox);
sandbox.showSkills();
for(const text of ['اطلس کامل مهارت‌ها','خلاصه مهارت و تخصص',
  'مهارت باز کلاس تو: 3 از 3','همه مهارت‌های کلاس‌ها: ۳۰',
  'همه تخصص‌ها: 40','دکمه تازه‌ای ندارد',
  'مهارت‌های کلاس تو','مهارت آغازین 1','پایه حدود ⚔️ 171',
  'مانای فعلی تو: ✅ کافی است','مهارت پایانی 1',
  'همه مهارت‌های کلاس بازند','مانا کم داری',
  'هر ۱۰ کلاس','کلاس 10 — Class 10','نقش: نقش 10',
  '✅ نقطه قوت: قوت 10','⚠️ نقطه ضعف: ضعف 10',
  'شفای بزرگ','درمان 45٪ جان','هر ۴۰ تخصص',
  'تخصص 1-1','الان از پنل تخصص منو قابل انتخاب است',
  'تخصص 10-4','تخصص کلاس دیگری است',
  'برج، آینه، روح و نفرین','پیشرفت: 3 از ۱۰ طبقه',
  'طبقه بعدی 4 از ۱۰ — نگهبان: نگهبان طبقه چهارم',
  'آمار جمع‌شده','قدرت +8','باس آینه‌ای و ارتقا',
  'آینه خودت با آمار +۱۰٪','سلاح روح‌دار',
  'روح زندانی: 1250 — سطح سلاح: 2','250 روح دیگر مانده است',
  'تجهیزات نفرین‌شده و میراث','37 نبرد مانده',
  '۱۰٪ یک آمار را برای همیشه می‌سوزاند','میراث پنهان: ✅ داری',
  'سنگ و ترکیب مهارت باسی','سنگ مهارت باس: 2',
  '✅ دو مهارت باسی برای ترکیب داری',
  'امتیاز هر دو مهارت پایه صفر می‌شود',
  'پاداش حمله دائمی فعلی: +25 از سقف ۵۰۰۰'])
  assert(panel.includes(text),'skill atlas missing: '+text);
assert.equal((panel.match(/data-skill-atlas-v878/g)||[]).length,1);
sandbox.showSkills();
assert.equal((panel.match(/data-skill-atlas-v878/g)||[]).length,1);
assert.equal(JSON.stringify(sandbox.S),before,
  'viewing skill atlas changed state');
assert.equal(sandbox.__skillAtlas878.categories.length,6);
assert.equal(sandbox.__skillAtlas878.classes,10);
assert.equal(sandbox.__skillAtlas878.classSkills,30);
assert.equal(sandbox.__skillAtlas878.specializations,40);
assert.equal(sandbox.__skillAtlas878.viewingChangesNothing,true);
assert.equal(sandbox.__skillAtlas878.actionsAtRealPlaces,true);
assert.equal(sandbox.__skillAtlas878.extraButton,false);
assert.equal(sandbox.__skillAtlas878.newSql,false);
console.log('skill-atlas-v878 ok: complete skill atlas, own/all classes/40 specs/tower-mirror-soul-cursed/boss stones, no extra button');
