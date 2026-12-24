/* v830-v837 source chain: Burnt Forest main quests in the existing quest
   panel, source dungeons/ruins/tower in the existing deep panel, recipe
   locks and equipped-stat persistence. No extra HUD button. */
const SOURCE_QUESTS830=[
{id:'ash_oath',name:'سوگند خاکستر',area:1,mi:4,target:'ریشه‌سالار',mats:[['burnt_wolf_pelt',2],['ash_crow_feather',2]],gold:55,xp:90,desc:'نخستین گام انجمن؛ جنگل سوخته را پاک‌سازی کن و نشان ریشه‌سالار را به دست آور.'},
{id:'thorn_blood_oath',name:'خارهای خون‌خواه',area:2,mi:4,target:'مادر بیشه‌خار',mats:[['thorn_hide',2],['barbed_quill',2]],gold:70,xp:120,desc:'راه بیشه خارزار تنها پس از سوگند نخست باز می‌شود؛ مادر بیشه‌خار را شکست بده و نمونه‌های بومی را تحویل بده.'},
{id:'ashstone_heart',name:'قلب سنگستر',area:3,mi:4,target:'غول اخگر',mats:[['ashstone_shard',2],['cinder_beetle_shell',2]],gold:85,xp:150,desc:'در تپه‌های خاکستر، غول سنگستر را از پا درآور و سنگ و پوسته بومی منطقه را برای انجمن بیاور.'},
{id:'vardash_silent_current',name:'راز جریان خاموش',area:4,mi:4,target:'هیدرای رود',mats:[['vardash_scale',2],['river_reed_fiber',2]],gold:100,xp:180,desc:'جریان ورداش را از تهدید هیدرای رود آزاد کن و نمونه‌های آبزی و نی رود را تحویل بده.'},
{id:'southern_boundless_call',name:'آوای دشت بی‌مرز',area:5,mi:4,target:'آلفای دشت',mats:[['plainstalker_hide',2],['sunhawk_feather',2]],gold:120,xp:210,desc:'راه کاروان جنوبی را امن کن؛ آلفای دشت را شکست بده و نشانه‌های شکارگاه را بیاور.'},
{id:'rootbound_final_seal',name:'مُهر واپسین ریشه',area:5,mi:5,target:'نگهبان واپسین ریشه‌پوش',mats:[['rune_dust',2],['rootstone_fragment',2]],gold:160,xp:280,desc:'به ویرانه‌های ریشه‌پوش راه یافته‌ای؛ نگهبان واپسین را شکست بده و دو یادگار کهن را به انجمن بسپار.'}];
const SOURCE_DUNGEONS830=[
{id:'dungeon_thorn',name:'دانجن بیشه خارزار',area:2,lv:3,boss:'فرمانروای ریشه‌های تباه',bossLv:4,treasure:[8,12,18,25,32,55],trap:[10,15,20,25,30,0],mats:['thorn_hide','barbed_quill','briar_sap','thorn_mandible','bramble_heart']},
{id:'dungeon_south',name:'گذرگاه مقبره‌های آفتاب',area:5,lv:9,boss:'شاه‌دندانِ شن‌خفته',bossLv:9,treasure:[10,15,22,30,40,65],trap:[12,18,22,28,32,0],mats:['plainstalker_hide','sunhawk_feather','drygrass_fiber','yellowfang_claw','plains_alpha_bone']}];
const SOURCE_RUINS830=[['rune_dust','ancient_thread'],['rootstone_fragment','sealed_wax'],['ancient_thread','memory_shard'],['sealed_wax','rune_dust'],['memory_shard','rootstone_fragment']];
const SOURCE_TOWER830={levels:[2,2,2,2,4,4,4,4,6,6,6,6,8,8,8,8,10,10,10,10],
gold:[61,148,148,324,80,193,193,432,100,239,239,540,119,284,284,648,138,330,330,756],
xp:[200,550,550,1420,270,740,740,1940,340,930,930,2460,410,1120,1120,2980,480,1310,1310,3500],
recipeChance:{4:8,8:12,12:16,16:20,20:30}};
function sourceQuestState830(){if(!S.sourceQuest||typeof S.sourceQuest!=='object'||Array.isArray(S.sourceQuest))S.sourceQuest={step:0,state:'available',defeated:0};
 const q=S.sourceQuest;q.step=Math.max(0,Math.min(6,Math.floor(q.step)||0));
 q.state=q.step>=6?'done':(q.state==='active'?'active':'available');
 q.defeated=q.state==='active'?Math.max(0,Math.min(1,Math.floor(q.defeated)||0)):0;return q}
function sourceDeepState830(){if(!S.sourceDeep||typeof S.sourceDeep!=='object'||Array.isArray(S.sourceDeep))S.sourceDeep={run:null,ruinsStage:0,ruinsClears:0};
 const d=S.sourceDeep;if(d.run&&(!SOURCE_DUNGEONS830.some(x=>x.id===d.run.id)||!Number.isInteger(d.run.wave)||d.run.wave<1||d.run.wave>6))d.run=null;
 d.ruinsStage=Math.max(0,Math.min(4,Math.floor(d.ruinsStage)||0));
 d.ruinsClears=Math.max(0,Math.min(100000,Math.floor(d.ruinsClears)||0));return d}
function sourceQuestReady830(){const q=sourceQuestState830(),def=SOURCE_QUESTS830[q.step];if(!def||q.state!=='active')return false;
 const p=sourcePackState828();return q.defeated>=1&&def.mats.every(([id,n])=>(p.mats[id]||0)>=n)}
function sourceQuestHtml830(){const q=sourceQuestState830();
 if(q.step>=6)return IT+'🏆 <b>زنجیره اصلی جنگل سوخته کامل است</b> — هر ۶ مأموریت تورن انجام شد و مُهر واپسین ریشه را داری.</div>';
 const def=SOURCE_QUESTS830[q.step],p=sourcePackState828(),ready=sourceQuestReady830();
 const mats=def.mats.map(([id,n])=>fa(Math.min(p.mats[id]||0,n))+' از '+fa(n)+' '+(SOURCE_MAT_NAMES828[id]||id)).join('، ');
 let h=IT+'🌲 <b>زنجیره اصلی جنگل سوخته — '+fa(q.step+1)+' از ۶: '+def.name+'</b><br>'+def.desc+
 '<br>هدف: شکست '+def.target+' در محدوده '+fa(def.area)+' منطقه ۱ — '+(q.defeated?'✅ انجام شده':'هنوز نه')+
 '<br>مواد تحویل: '+mats+'<br>جایزه تورن: 🪙 '+fa(def.gold)+' و ⭐ '+fa(def.xp);
 if(q.state==='available')h+='<div class="row"><button class="btn gold" onclick="acceptSourceQuest830()">قبول از تورن</button></div>';
 else if(ready)h+='<div class="row"><button class="btn gold" onclick="turnSourceQuest830()">✅ تحویل به تورن و گرفتن جایزه</button></div>';
 else h+='<br>📜 فعال است؛ هدف و مواد را کامل کن و به همین پنل برگرد.';
 return h+'</div>'}
function acceptSourceQuest830(){const q=sourceQuestState830();if(q.step>=6)return toast('زنجیره اصلی جنگل سوخته کامل است.');
 if(q.state==='active')return toast('این مأموریت اصلی از قبل فعال است.');
 q.state='active';q.defeated=0;hud();save();toast('📜 مأموریت اصلی قبول شد: '+SOURCE_QUESTS830[q.step].name);showQuests()}
function turnSourceQuest830(){const q=sourceQuestState830(),def=SOURCE_QUESTS830[q.step];
 if(!def||!sourceQuestReady830())return toast('این مأموریت اصلی آماده تحویل نیست.');
 if(S.lv>=100&&(S.xp||0)>=1000000&&(S.coins||0)>=999999999)return toast('تجربه و سکه‌ات کامل‌اند؛ جایزه مأموریت اصلی هدر نمی‌رود.');
 const p=sourcePackState828();for(const[id,n]of def.mats){p.mats[id]-=n;if(p.mats[id]<=0)delete p.mats[id]}
 q.step++;q.state=q.step>=6?'done':'available';q.defeated=0;
 const reward=coinGot(def.gold),xpGot=gainXp(def.xp);S.coins=Math.min(999999999,(S.coins||0)+reward);
 hud();save();beep(990);
 toast('🎉 تورن جایزه داد: 🪙 '+fa(reward)+' و ⭐ '+fa(xpGot)+(q.step>=6?' — زنجیره جنگل سوخته کامل شد!':' — مأموریت بعدی باز شد.'));
 showQuests()}
/* same quest panel, no extra button */
const _showQuests830=showQuests;
showQuests=function(){let h='<h2>📜 مأموریت‌ها</h2>'+sourceQuestHtml830();let any=false;
 for(const b of ALL_B){const q=S.quests[b.id];if(q&&q.state!=='done'){any=true;h+=IT+b.icon+' <b>'+q.title+'</b> — '+q.text+(q.state==='ready'?' ✅ آماده تحویل':'')+'</div>'}}
 if(!any)h+='<div class="sub">مأموریت نگهبان فعالی نداری؛ کنار هر NPC برو و تعامل بزن.</div>';
 openPanel(h+closeBtn)};
const _questTrack830=questTrack;
questTrack=function(){const q=sourceQuestState830();
 if(q.state==='active'&&q.step<6){const el=$('questTrack'),def=SOURCE_QUESTS830[q.step];
  if(el){el.style.display='block';el.textContent=(sourceQuestReady830()?'✅ آماده تحویل پیش تورن — ':'🌲 زنجیره جنگل سوخته: ')+def.name+' — شکست '+def.target+' '+(q.defeated?'✅':'('+fa(0)+' از '+fa(1)+')');return}}
 _questTrack830()};
function sourceDeepHtml830(){const d=sourceDeepState830(),deep=deepState();let h='<h3>🌲 منبع جنگل سوخته — سیاه‌چال، ویرانه و برج</h3>';
 if(d.run){const def=SOURCE_DUNGEONS830.find(x=>x.id===d.run.id);
  h+=IT+'⚔️ در <b>'+def.name+'</b> هستی؛ موج '+fa(d.run.wave)+' از ۶'+
  '<div class="row"><button class="btn gold" onclick="sourceDungeonWave830()">⚔️ موج بعدی</button>'+
  '<button class="btn" onclick="sourceDungeonAbandon830()">رها کردن</button></div></div>'}
 for(const def of SOURCE_DUNGEONS830)h+=IT+'🕳️ <b>'+def.name+'</b> — ۶ موج، باس موج ۶: '+def.boss+
  ' — سطح پیشنهادی '+fa(def.lv)+' — دستورها فقط از گنجینه و باس همین سیاه‌چال'+
  (d.run?'':'<div class="row"><button class="btn gold" onclick="sourceDungeonStart830(\''+def.id+'\')">ورود به سیاه‌چال منبع</button></div>')+'</div>';
 const st=SOURCE_RUINS830[d.ruinsStage];
 h+=IT+'🗿 <b>اکتشاف خرابه‌های ریشه‌پوش</b> — مرحله '+fa(d.ruinsStage+1)+' از ۵، بدون نبرد، تکرارپذیر'+
 '<br>جایزه قطعی: '+fa(2)+' '+(SOURCE_MAT_NAMES828[st[0]]||st[0])+' — شانس ۳۵٪ ماده اضافه'+
 (S.lv<10?'<br>🔒 سطح ۱۰ لازم است.':'<div class="row"><button class="btn gold" onclick="sourceRuins830()">اکتشاف مرحله '+fa(d.ruinsStage+1)+'</button></div>')+'</div>';
 h+=IT+'🗼 <b>برج باستانی ویرانه‌های ریشه‌پوش</b> — ۲۰ طبقه منبع، کلید فقط از باس منطقه ۱ با شانس ۱۲٪ و هنگام ورود مصرف می‌شود'+
 '<br>طبقه فعلی: '+fa(deep.towerFloor)+' — کلید: 🗝️ '+fa(deep.keys)+' — دستور فقط از باس طبقات ۴، ۸، ۱۲، ۱۶ و ۲۰'+
 '<div class="row"><button class="btn gold" onclick="sourceTower830()">🗼 '+(deep.towerFloor?'نبرد طبقه '+fa(deep.towerFloor)+' از ۲۰':'ورود با یک کلید')+'</button></div></div>';
 return h}
const _showDeep830=showDeep;
showDeep=function(){_showDeep830();const pn=$('panel');if(!pn)return;
 pn.innerHTML=pn.innerHTML.replace('<div class="row closeRow">',sourceDeepHtml830()+'<div class="row closeRow">')};
function sourceDungeonStart830(id){const def=SOURCE_DUNGEONS830.find(x=>x.id===id),d=sourceDeepState830();
 if(!def)return toast('این سیاه‌چال منبع وجود ندارد.');
 if(typeof battle!=='undefined'&&battle)return toast('همین حالا در نبرد هستی.');
 if(d.run)return toast('اول سیاه‌چال منبع فعلی را تمام یا رها کن.');
 if(deepState().run)return toast('اول سیاه‌چال ژرفای فعلی را تمام یا رها کن.');
 d.run={id,wave:1};save();sourceDungeonWave830()}
function sourceDungeonWave830(){const d=sourceDeepState830();if(!d.run)return showDeep();
 const def=SOURCE_DUNGEONS830.find(x=>x.id===d.run.id),w=d.run.wave;
 const mobDef=livingMonsterDef(1,def.area,w===6?9:w===5?8:(w-1)%4);
 startBattle({mob:w===6?def.boss:(mobDef?mobDef.name:def.name),mobIcon:'🕳️',region:1,zi:def.area,
 mi:w===6?5:w===5?4:(w-1)%4,def:mobDef,lv:w===6?def.bossLv:def.lv,
 name:def.name+' — موج '+fa(w),sourceDungeon:def.id,sourceWave:w})}
function sourceDungeonAbandon830(){const d=sourceDeepState830();if(!d.run)return toast('سیاه‌چال منبع فعالی نداری.');
 d.run=null;save();toast('سیاه‌چال منبع را رها کردی؛ دستورهای بازشده می‌مانند.');showDeep()}
function sourceRuins830(){const d=sourceDeepState830();if(S.lv<10)return toast('🔒 اکتشاف ویرانه‌های ریشه‌پوش سطح ۱۰ می‌خواهد.');
 const[main,bonus]=SOURCE_RUINS830[d.ruinsStage],p=sourcePackState828(),lines=[];
 const add=(id,n)=>{const got=Math.min(n,Math.max(0,999999-(p.mats[id]||0)));p.mats[id]=Math.min(999999,(p.mats[id]||0)+got);if(got)lines.push((SOURCE_MAT_NAMES828[id]||id)+' +'+fa(got))};
 add(main,2);if(Math.random()<.35)add(bonus,1);
 const final=d.ruinsStage>=4;d.ruinsStage=final?0:d.ruinsStage+1;if(final)d.ruinsClears=Math.min(100000,d.ruinsClears+1);
 let reward='';if(final){const coins=coinGot(250),xpGot=gainXp(180);S.coins=Math.min(999999999,(S.coins||0)+coins);reward=' — گنجینه مهروموم‌شده: 🪙 '+fa(coins)+' و ⭐ '+fa(xpGot)}
 hud();save();beep(990);toast('🗿 اکتشاف ویرانه: '+lines.join('، ')+reward);showDeep()}
function sourceTower830(){if(typeof battle!=='undefined'&&battle)return toast('همین حالا در نبرد هستی؛ کلید برج هدر نمی‌رود.');
 const d=deepState();if(!d.towerFloor){if(d.keys<1)return toast('🗝️ کلید برج باستانی نداری؛ فقط از باس منطقه ۱ با شانس ۱۲٪ می‌افتد.');
  d.keys--;d.towerFloor=1}
 save();const f=d.towerFloor,boss=f%4===0;
 const mobDef=livingMonsterDef(1,5,boss?9:8);
 startBattle({mob:boss?'باس طبقه '+fa(f)+' برج باستانی':(mobDef?mobDef.name:'نگهبان برج باستانی'),mobIcon:'🗼',
 region:1,zi:5,mi:boss?5:4,def:mobDef,lv:SOURCE_TOWER830.levels[f-1],
 name:'برج باستانی منبع — طبقه '+fa(f),sourceTower:f})}
function sourceRecipeRoll830(filter,chance,why){if(Math.random()*100>=chance)return;
 loadSourceCatalog828().then(c=>{const p=sourcePackState828();
  const pool=c.recipes.filter(r=>filter(r)&&!p.recipes[r.id]&&!(p.owned[r.result_item_id]>0));
  if(!pool.length)return;const r=pool[Math.floor(Math.random()*pool.length)];
  if(unlockSourceRecipe828(r.id))toast('📜 دستور تازه باز شد: '+r.name+' — '+why);save()}).catch(()=>{})}
const _battleVictoryHooks830=typeof battleVictoryHooks==='function'?battleVictoryHooks:null;
battleVictoryHooks=function(mob,ee){if(_battleVictoryHooks830)_battleVictoryHooks830(mob,ee);
 if(!mob)return;
 /* main chain defeat objective */
 const q=sourceQuestState830(),qdef=SOURCE_QUESTS830[q.step];
 if(qdef&&q.state==='active'&&mob.region===1&&mob.zi===qdef.area&&(mob.mi||0)===qdef.mi&&!mob.sourceDungeon&&!mob.sourceTower){
  q.defeated=1;setTimeout(()=>toast(sourceQuestReady830()?'✅ مأموریت اصلی «'+qdef.name+'» آماده تحویل پیش تورن است.':'🌲 هدف مأموریت اصلی انجام شد؛ مواد تحویل را کامل کن.'),900)}
 /* monster recipe locks: one unknown recipe of this subarea may drop */
 if(mob.region===1&&mob.zi&&!mob.sourceDungeon&&!mob.sourceTower){
  const areaId=['burnt_forest','thorn_grove','ash_hills','vardash_river','southern_plains'][mob.zi-1];
  sourceRecipeRoll830(r=>r.drop_source_type==='monster'&&(r.region_id===areaId||(mob.zi===5&&r.region_id==='rootbound_ruins')),
   35*diffDropMult828(),'از هیولای جنگل سوخته')}
 /* source dungeon waves, treasure, traps, boss recipe lock */
 if(mob.sourceDungeon){const d=sourceDeepState830(),def=SOURCE_DUNGEONS830.find(x=>x.id===mob.sourceDungeon),w=mob.sourceWave;
  if(def&&d.run&&d.run.id===def.id&&d.run.wave===w){
   if(Math.random()*100<def.treasure[w-1]){
    if(w===6)sourceRecipeRoll830(r=>r.drop_source_type==='dungeon_boss'&&r.drop_source_id===def.id,100,'از باس '+def.name);
    else if(Math.random()<.5)sourceRecipeRoll830(r=>r.drop_source_type==='dungeon_treasure'&&r.drop_source_id===def.id,100,'از گنجینه '+def.name);
    else{const p=sourcePackState828(),id=def.mats[Math.floor(Math.random()*def.mats.length)],n=4+Math.floor(Math.random()*3);
     p.mats[id]=Math.min(999999,(p.mats[id]||0)+n);setTimeout(()=>toast('🎁 گنجینه سیاه‌چال: '+(SOURCE_MAT_NAMES828[id]||id)+' +'+fa(n)),1000)}}
   if(w<6&&Math.random()*100<def.trap[w-1]){const dmg=Math.min(Math.max(0,S.hp-1),Math.max(1,Math.round(maxHp()*(.05+Math.random()*.1))));
    S.hp-=dmg;setTimeout(()=>toast('🪤 تله سیاه‌چال: −'+fa(dmg)+' جان'),1100)}
   if(w>=6){d.run=null;setTimeout(()=>toast('🕳️ '+def.name+' پاک شد.'),1200)}else d.run.wave=w+1;
   hud();save()}}
 /* source tower floors, rewards, boss recipe lock */
 if(mob.sourceTower){const d=deepState(),f=mob.sourceTower;
  if(d.towerFloor===f){d.towerBest=Math.max(d.towerBest,f);
   const coins=coinGot(SOURCE_TOWER830.gold[f-1]);S.coins=Math.min(999999999,(S.coins||0)+coins);
   const xpGot=gainXp(SOURCE_TOWER830.xp[f-1]);
   if(SOURCE_TOWER830.recipeChance[f])sourceRecipeRoll830(r=>r.drop_source_type==='tower_boss',SOURCE_TOWER830.recipeChance[f],'از باس طبقه '+fa(f)+' برج باستانی');
   d.towerFloor=f>=20?0:f+1;hud();save();deepSync();
   setTimeout(()=>toast('🗼 طبقه '+fa(f)+' برج باستانی فتح شد: 🪙 '+fa(coins)+' و ⭐ '+fa(xpGot)),1200)}}};
window.__sourceChain830={mainQuests:6,sourceDungeons:2,ruinsStages:5,towerFloors:20,extraButton:false,richCityV291Applied:false};
