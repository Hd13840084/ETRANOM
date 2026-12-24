import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const mod=fs.readFileSync('assets/quest-atlas-v877.js','utf8');
assert(html.includes('quest-atlas-v877')&&html.includes('FPS — • v879'));
assert(html.includes('assets/quest-atlas-v877.js?v=877'));
let panel='';
const buildings=Array.from({length:27},(_,i)=>({
  id:'b'+(i+1),name:'ساختمان '+(i+1),npc:'نگهبان '+(i+1),
  icon:'🏠',sec:['خدمت']}));
const sandbox={console,IT:'<div class="item">',
  REGIONS:Array.from({length:10},(_,i)=>({
    name:'منطقه '+(i+1),icon:'🌌',
    zones:Array.from({length:5},(_,z)=>'محدوده '+(i+1)+'-'+(z+1))})),
  REGION_LOOT:Array.from({length:10},(_,i)=>['ماده '+(i+1),'◆',i+1]),
  SOURCE_QUESTS830:Array.from({length:6},(_,i)=>({
    name:'مأموریت منبع '+(i+1),area:i+1,target:'هدف '+(i+1),
    mats:[['mat',2]],gold:50+i,xp:80+i})),
  ALL_B:buildings,
  STORY:Array.from({length:10},(_,i)=>[
    'فصل '+(i+1),'شرح','انتخاب الف '+(i+1),'انتخاب ب '+(i+1)]),
  S:{lv:24,sourceQuest:{step:6,state:'done',defeated:0},
    regionChains:{2:{step:6,state:'done'},
      3:{step:2,state:'active',defeated:1}},
    loot:{r3:9},sourcePack:{mats:{}},
    quests:{b1:{state:'ready',tier:2,title:'کار نگهبان 1',
      text:'خدمت را انجام بده',reward:70,xp:55},
      b2:{state:'active',tier:1,title:'کار نگهبان 2',
      text:'کار فعال'},b3:{state:'done',tier:3}},
    missions:{day:20000,week:2857,streak:5,
      prog:{battle:3,fountain:1},claimed:{battle:1},
      wprog:{battle:9},wclaimed:{}},
    guestErrands:{b1:{day:20000,state:'ready'},
      b2:{day:20000,state:'active'},b3:{day:20000,state:'done'}},
    story:{choices:{0:1,1:0}},
    deepEvent:{week:2857,region:8,dungeon:1,tower:1,hidden:1,
      claimed:0}},
  fa:n=>String(n),escHtml:s=>String(s),tehranDay:()=>20000,
  livingMonsterDef:(r,zi,slot)=>({name:(slot===9?'باس ':'مینی‌باس ')+
    r+'-'+zi}),
  questOf:b=>({tier:4,title:'کار بعدی '+b.npc,
    text:'خدمت بعدی '+b.name,reward:90,xp:60}),
  guestOf721:b=>({name:'مهمان '+b.id,sec:'خدمت'}),
  guestErrandOf729:b=>({text:'کار امروز مهمان '+b.id}),
  missionSet:seed=>seed===12856?
    [['battle','پیروزی در نبرد',3,'⚔️'],
     ['fountain','نوشیدن از فواره',2,'⛲']]:
    [['battle','پیروزی در نبرد',3,'⚔️'],
     ['fountain','نوشیدن از فواره',2,'⛲'],
     ['smith','تیزکردن سلاح',1,'🔨'],
     ['potion','گرفتن معجون',2,'🧪']],
  showQuests:()=>{panel='<h2>📜 مأموریت‌ها</h2>'+
    '<div class="row closeRow"></div>'},
  $:id=>id==='panel'?{get innerHTML(){return panel},
    set innerHTML(v){panel=v}}:null};
sandbox.window=sandbox;vm.createContext(sandbox);
const before=JSON.stringify(sandbox.S);
vm.runInContext(mod,sandbox);
sandbox.showQuests();
for(const text of ['اطلس کامل مأموریت‌ها','خلاصه مأموریت‌ها',
  'مهرهای زنجیره منطقه‌ها: 14 از ۶۰',
  'مأموریت ساختمان: فعال 1 — آماده تحویل 1',
  'کار مهمان امروز: فعال 1 — آماده تحویل 1 — انجام‌شده 1 از 27',
  'روایت تاج: 2 از 10 فصل',
  'آماده تحویل و جایزه در همه خانواده‌ها: 5',
  'دکمه تازه‌ای ندارد','زنجیره‌های منطقه',
  'منطقه 1 — منطقه 1','زنجیره کامل — هر ۶ مهر را داری',
  'منطقه 3 — منطقه 3 — مرحله 3 از ۶',
  'محدوده 3 «محدوده 3-3»','شکست مینی‌باس 3-3',
  'تحویل ◆ ماده 3 5 از 5','✅ آماده تحویل پیش نگهبان مرکز منطقه 3',
  'منطقه 4 — منطقه 4','اول زنجیره منطقه 3',
  'مأموریت ساختمان‌ها','ساختمان 1 — نگهبان 1',
  '✅ آماده تحویل پیش نگهبان 1','مرحله بعدی: کار بعدی نگهبان 1',
  'ساختمان 27 — نگهبان 27','هنوز قبول نشده',
  'دفتر خاکستر','زنجیره مهر خاکستر','5 روز',
  'مأموریت‌های روزانه امروز — 1 از 4 کامل، 1 جایزه گرفته‌شده',
  'مأموریت‌های هفتگی این هفته — 1 از 2 کامل، 0 جایزه گرفته‌شده',
  '✅ آماده گرفتن جایزه پیش تورن','کارهای مهمان',
  'مهمان b1 — ساختمان 1','✅ آماده تحویل پیش مهمان b1',
  'هنوز قبول‌نشده: 24 از 27','روایت و گذر ژرفا',
  'روایت تاج خاکستر — 2 از 10 فصل','انتخاب تو: «انتخاب ب 1»',
  'رویداد هفتگی گذر ژرفا — منطقه 8',
  '✅ هر سه کار کامل است؛ جایزه را از دروازه ژرفا بگیر'])
  assert(panel.includes(text),'quest atlas missing: '+text);
assert.equal((panel.match(/data-quest-atlas-v877/g)||[]).length,1);
sandbox.showQuests();
assert.equal((panel.match(/data-quest-atlas-v877/g)||[]).length,1);
assert.equal(JSON.stringify(sandbox.S),before,
  'viewing quest atlas changed state');
assert.equal(sandbox.__questAtlas877.categories.length,6);
assert.equal(sandbox.__questAtlas877.chainSteps,60);
assert.equal(sandbox.__questAtlas877.buildings,27);
assert.equal(sandbox.__questAtlas877.guestErrands,27);
assert.equal(sandbox.__questAtlas877.viewingChangesNothing,true);
assert.equal(sandbox.__questAtlas877.acceptTurnInAtNpc,true);
assert.equal(sandbox.__questAtlas877.extraButton,false);
assert.equal(sandbox.__questAtlas877.newSql,false);
console.log('quest-atlas-v877 ok: complete quest atlas, chains/buildings/ledger/guests/story-deep ready summary, no extra button');
