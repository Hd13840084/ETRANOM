/* v830-v837 source chain: Burnt Forest main quests in the existing quest
   panel, source dungeons/ruins/tower in the existing deep panel, recipe
   locks and equipped-stat persistence. No extra HUD button. */
const SOURCE_QUESTS830=[
{id:'ash_oath',name:'سوگند خاکستر',area:1,mi:4,target:'ریشه‌سالار',mats:[['burnt_wolf_pelt',2],['ash_crow_feather',2]],gold:55,xp:90,desc:'نخستین گام انجمن؛ جنگل سوخته را پاک‌سازی کن و نشان ریشه‌سالار را به دست آور.'},
{id:'thorn_blood_oath',name:'خارهای خون‌خواه',area:2,mi:4,target:'مادر بیشه‌خار',mats:[['thorn_hide',2],['barbed_quill',2]],gold:70,xp:120,desc:'راه بیشه خارزار تنها پس از سوگند نخست باز می‌شود؛ مادر بیشه‌خار را شکست بده و نمونه‌های بومی را تحویل بده.'},
{id:'ashstone_heart',name:'قلب سنگستر',area:3,mi:4,target:'سنگ‌شکن اخگر',mats:[['ashstone_shard',2],['cinder_beetle_shell',2]],gold:85,xp:150,desc:'در تپه‌های خاکستر، سنگ‌شکن اخگر را از پا درآور و سنگ و پوسته بومی منطقه را برای انجمن بیاور.'},
{id:'vardash_silent_current',name:'راز جریان خاموش',area:4,mi:4,target:'مارسالار ورداش',mats:[['vardash_scale',2],['river_reed_fiber',2]],gold:100,xp:180,desc:'جریان ورداش را از تهدید مارسالار ورداش آزاد کن و نمونه‌های آبزی و نی رود را تحویل بده.'},
{id:'southern_boundless_call',name:'آوای دشت بی‌مرز',area:5,mi:4,target:'شاخ‌دار دشت جنوبی',mats:[['plainstalker_hide',2],['sunhawk_feather',2]],gold:120,xp:210,desc:'راه کاروان جنوبی را امن کن؛ شاخ‌دار دشت جنوبی را شکست بده و نشانه‌های شکارگاه را بیاور.'},
{id:'rootbound_final_seal',name:'مُهر واپسین ریشه',area:5,mi:5,target:'نگهبان واپسین ریشه‌پوش',mats:[['rune_dust',2],['rootstone_fragment',2]],gold:160,xp:280,desc:'به ویرانه‌های ریشه‌پوش راه یافته‌ای؛ نگهبان واپسین را شکست بده و دو یادگار کهن را به انجمن بسپار.'}];
const SOURCE_DUNGEONS830=[
{id:'dungeon_thorn',name:'دانجن بیشه خارزار',area:2,lv:3,boss:'فرمانروای ریشه‌های تباه',bossLv:4,treasure:[8,12,18,25,32,55],trap:[10,15,20,25,30,0],mats:['thorn_hide','barbed_quill','briar_sap','thorn_mandible','bramble_heart'],bossMats:['bramble_heart','thorn_matriarch_blood','barbed_crown'],treasureRecipes:["recipe_0_0_1", "recipe_1_0_0", "recipe_2_11_1", "recipe_3_11_0", "recipe_4_10_1", "recipe_5_10_0", "recipe_6_0_1", "recipe_7_0_0", "recipe_8_11_1", "recipe_9_11_0"],bossRecipes:["recipe_0_12_1", "recipe_1_12_0", "recipe_2_2_1", "recipe_3_2_0", "recipe_4_1_1", "recipe_5_1_0", "recipe_6_12_1", "recipe_7_12_0", "recipe_8_2_1", "recipe_9_2_0"]},
{id:'dungeon_south',name:'گذرگاه مقبره‌های آفتاب',area:5,lv:9,boss:'شاه‌دندانِ شن‌خفته',bossLv:9,treasure:[10,15,22,30,40,65],trap:[12,18,22,28,32,0],mats:['plainstalker_hide','sunhawk_feather','drygrass_fiber','yellowfang_claw','plains_alpha_bone'],bossMats:['yellowfang_claw','plains_alpha_bone','savanna_heart'],treasureRecipes:["recipe_0_11_0", "recipe_1_10_1", "recipe_2_10_0", "recipe_3_0_1", "recipe_4_0_0", "recipe_5_11_1", "recipe_6_11_0", "recipe_7_10_1", "recipe_8_10_0", "recipe_9_0_1"],bossRecipes:["recipe_0_2_0", "recipe_1_1_1", "recipe_2_1_0", "recipe_3_12_1", "recipe_4_12_0", "recipe_5_2_1", "recipe_6_2_0", "recipe_7_1_1", "recipe_8_1_0", "recipe_9_12_1"]}];
const SOURCE_RUINS830=[['rune_dust','ancient_thread'],['rootstone_fragment','sealed_wax'],['ancient_thread','memory_shard'],['sealed_wax','rune_dust'],['memory_shard','rootstone_fragment']];
const SOURCE_TOWER830={levels:[2,2,2,2,4,4,4,4,6,6,6,6,8,8,8,8,10,10,10,10],
gold:[61,148,148,324,80,193,193,432,100,239,239,540,119,284,284,648,138,330,330,756],
xp:[200,550,550,1420,270,740,740,1940,340,930,930,2460,410,1120,1120,2980,480,1310,1310,3500],
recipeChance:{4:8,8:12,12:16,16:20,20:30},floorRecipes:{"4": ["recipe_5_9_0", "recipe_9_7_0", "recipe_0_2_1", "recipe_3_1_0"], "8": ["recipe_2_10_1", "recipe_1_11_0", "recipe_4_0_1"], "12": ["recipe_8_10_1", "recipe_7_11_0", "recipe_6_2_1"], "16": ["recipe_1_5_0", "recipe_4_12_1", "recipe_8_4_1"], "20": ["recipe_7_5_0", "recipe_6_8_1", "recipe_4_6_1"]}};
/* v1249 exact source tower encounters: 3 sentinels, 1 miniboss,
   2 minibosses, boss — names and materials from catalog */
const SOURCE_TOWER_ENC1249=[
['پاسدار خاکستر','شکنجه‌گر اخگرپوش','نگهبان زنجیرهای سرخ','آذرپیکرِ زنجیرشکن'],
['شکارچی خارپوش','بانوی خارهای سیاه','جلاد بیشه‌زاد','مادرِ تاج‌خار'],
['سنگ‌خوار برج','غول سنگسترِ شکافته','جادوگر خاکسترکُش','سنگ‌سالارِ فروپاشی'],
['نگهبان موج‌سیاه','مارسالار ژرفاب','شوالیه سیلاب خاموش','اژدهای سیاه‌آب'],
['سرباز واپسین','فرمانده تاج‌خاک','شکارچی بی‌سپیده','شاهِ بی‌نامِ برج']];
const SOURCE_TOWER_MATS1249=[['emberwound_stinger'],['bramble_heart','barbed_quill'],['bramble_heart','barbed_quill'],['bramble_heart','thorn_matriarch_blood','barbed_crown'],
['briar_sap'],['thorn_matriarch_blood','barbed_crown'],['thorn_matriarch_blood','barbed_crown'],['thorn_matriarch_blood','barbed_crown','bramble_heart'],
['ashstone_shard'],['slagfang','cinder_beetle_shell'],['slagfang','cinder_beetle_shell'],['slagfang','cinder_beetle_shell','ashstone_shard'],
['sealed_wax'],['vardash_scale','river_reed_fiber'],['vardash_scale','river_reed_fiber'],['rootbound_relic','old_guardian_seal','memory_shard'],
['memory_shard'],['rootbound_relic','old_guardian_seal'],['rootbound_relic','old_guardian_seal'],['rootbound_relic','old_guardian_seal','memory_shard']];
function sourceQuestState830(){if(!S.sourceQuest||typeof S.sourceQuest!=='object'||Array.isArray(S.sourceQuest))S.sourceQuest={step:0,state:'available',defeated:0};
 const q=S.sourceQuest;q.step=Math.max(0,Math.min(6,Math.floor(q.step)||0));
 q.state=q.step>=6?'done':(q.state==='active'?'active':'available');
 q.defeated=q.state==='active'?Math.max(0,Math.min(1,Math.floor(q.defeated)||0)):0;return q}
function sourceDeepState830(){if(!S.sourceDeep||typeof S.sourceDeep!=='object'||Array.isArray(S.sourceDeep))S.sourceDeep={run:null,ruinsStage:0,ruinsClears:0};
 const d=S.sourceDeep;if(d.run&&(!SOURCE_DUNGEONS830.some(x=>x.id===d.run.id)||!Number.isInteger(d.run.wave)||d.run.wave<1||d.run.wave>6))d.run=null;
 d.ruinsStage=Math.max(0,Math.min(4,Math.floor(d.ruinsStage)||0));
 d.ruinsClears=Math.max(0,Math.min(100000,Math.floor(d.ruinsClears)||0));return d}
/* v1249 six source side quests, each at its own NPC building.
   Targets are the exact runtime bodies in that area; Amon's
   source shade has no runtime body, so his hunt is the ruins
   rune spider and the wax is collected as the catalog asks. */
const SOURCE_SIDE1249=[
{id:'mira_burnt_forest_report',name:'ردّ پنجه در خاکستر',b:'stable',npc:'میرا',area:1,slot:2,target:'گرگ خاکستری سوخته',mat:'burnt_wolf_pelt',gold:45,xp:70},
{id:'liora_thorn_grove_samples',name:'نمونه‌های زنده بیشه',b:'alch',npc:'لیورا',area:2,slot:2,target:'کرم ریشه‌خوار',mat:'briar_sap',gold:55,xp:85},
{id:'bram_ash_hills_ore',name:'سنگستر برای تیغه',b:'smith',npc:'برام',area:3,slot:0,target:'سوسک سنگستر',mat:'ashstone_shard',gold:65,xp:100},
{id:'nara_vardash_samples',name:'آبشش‌های آلوده ورداش',b:'clinic',npc:'نارا',area:4,slot:1,target:'مارماهی ورداش',mat:'river_reed_fiber',gold:75,xp:115},
{id:'ella_southern_plains_supply',name:'تدارکات کاروان جنوبی',b:'inn',npc:'الا',area:5,slot:0,target:'گرگ دشت‌گرد',mat:'plainstalker_hide',gold:85,xp:130},
{id:'amon_rootbound_relics',name:'یادگارهای خاموش',b:'ench',npc:'آمون',area:5,slot:3,target:'عنکبوت رون‌خورده',mat:'sealed_wax',gold:100,xp:150}];
function sourceSideState1249(){if(!S.sourceSide1249||typeof S.sourceSide1249!=='object'||Array.isArray(S.sourceSide1249))S.sourceSide1249={};
 for(const def of SOURCE_SIDE1249){const q=S.sourceSide1249[def.id];
  if(q&&['active','done'].includes(q.state))q.kills=q.state==='active'?Math.max(0,Math.min(3,Math.floor(q.kills)||0)):3;
  else delete S.sourceSide1249[def.id]}return S.sourceSide1249}
function sourceSideReady1249(def){const q=sourceSideState1249()[def.id];
 return!!(q&&q.state==='active'&&q.kills>=3&&(sourcePackState828().mats[def.mat]||0)>=3)}
function sourceSideHtml1249(def){const st=sourceSideState1249(),q=st[def.id];
 if(q&&q.state==='done')return'';
 const have=Math.min(3,sourcePackState828().mats[def.mat]||0);
 let h=IT+'📜 <b>مأموریت '+def.npc+': '+def.name+'</b><br>شکار '+def.target+
  ' در محدوده '+fa(def.area)+' منطقه ۱: '+fa(q?q.kills:0)+' از ۳ — '+
  (SOURCE_MAT_NAMES828[def.mat]||def.mat)+': '+fa(have)+' از ۳'+
  '<br>جایزه: 🪙 '+fa(def.gold)+' و ⭐ '+fa(def.xp);
 if(!q)h+='<div class="row"><button class="btn gold" onclick="acceptSourceSide1249(\''+def.id+'\')">قبول مأموریت</button></div>';
 else if(sourceSideReady1249(def))h+='<div class="row"><button class="btn gold" onclick="turnSourceSide1249(\''+def.id+'\')">✅ تحویل به '+def.npc+'</button></div>';
 else h+='<br>فعال است؛ شکار و ماده را کامل کن و پیش '+def.npc+' برگرد.';
 return h+'</div>'}
function acceptSourceSide1249(id){const def=SOURCE_SIDE1249.find(x=>x.id===id);if(!def)return;
 const st=sourceSideState1249();if(st[id])return toast('این مأموریت از قبل فعال یا انجام شده است.');
 st[id]={state:'active',kills:0};hud();save();toast('📜 مأموریت قبول شد: '+def.name);npcPanel(def.b)}
function turnSourceSide1249(id){const def=SOURCE_SIDE1249.find(x=>x.id===id);if(!def)return;
 if(!sourceSideReady1249(def))return toast('این مأموریت آماده تحویل نیست.');
 if(S.lv>=100&&(S.xp||0)>=1000000&&(S.coins||0)>=999999999)return toast('تجربه و سکه‌ات کامل‌اند؛ جایزه هدر نمی‌رود.');
 const p=sourcePackState828();p.mats[def.mat]-=3;if(p.mats[def.mat]<=0)delete p.mats[def.mat];
 sourceSideState1249()[id]={state:'done',kills:3};
 const reward=coinGot(def.gold),xpGot=gainXp(def.xp);
 S.coins=Math.min(999999999,(S.coins||0)+reward);hud();save();beep(990);
 toast('🎉 '+def.npc+' جایزه داد: 🪙 '+fa(reward)+' و ⭐ '+fa(xpGot));npcPanel(def.b)}
/* side quest lives only beside its own NPC, clean panel */
const _npcPanel1249=npcPanel;
npcPanel=function(id){_npcPanel1249(id);
 const def=SOURCE_SIDE1249.find(x=>x.b===id);if(!def)return;
 const html=sourceSideHtml1249(def);if(!html)return;
 const pn=$('panel');if(pn)pn.innerHTML=pn.innerHTML.replace('<div class="row closeRow">',html+'<div class="row closeRow">')};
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
 for(const def of SOURCE_SIDE1249){const q=sourceSideState1249()[def.id];
  if(q&&q.state==='active'){any=true;h+=IT+'📜 <b>'+def.name+'</b> — شکار '+def.target+' '+fa(q.kills)+' از ۳، '+(SOURCE_MAT_NAMES828[def.mat]||def.mat)+' '+fa(Math.min(3,sourcePackState828().mats[def.mat]||0))+' از ۳'+(sourceSideReady1249(def)?' ✅ آماده تحویل پیش '+def.npc:'')+'</div>'}}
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
 const second=w<6&&Math.random()<.35; /* v1249 source enemy_count: guaranteed 1, second 35% */
 startBattle({mob:w===6?def.boss:(mobDef?mobDef.name:def.name),mobIcon:'🕳️',region:1,zi:def.area,
 mi:w===6?5:w===5?4:(w-1)%4,def:mobDef,lv:w===6?def.bossLv:def.lv,
 packMates:second&&mobDef?[mobDef.name]:[],packMateDefs:second&&mobDef?[mobDef]:[],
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
 save();const f=d.towerFloor,boss=f%4===0,phase=(f-1)%4;
 const encName=SOURCE_TOWER_ENC1249[Math.floor((f-1)/4)][phase];
 const count=[3,1,2,1][phase]; /* v1249 source floor pattern */
 const mobDef=livingMonsterDef(1,5,boss?9:phase===0?7:8);
 startBattle({mob:encName,mobIcon:'🗼',
 region:1,zi:5,mi:boss?5:4,def:mobDef,lv:SOURCE_TOWER830.levels[f-1],
 packMates:Array(Math.max(0,count-1)).fill(encName),
 packMateDefs:mobDef?Array(Math.max(0,count-1)).fill(mobDef):[],
 name:'برج باستانی منبع — طبقه '+fa(f),sourceTower:f})}
/* v1249 recipe drops are source-faithful: every unknown recipe
   of the exact defeated source rolls its own catalog chance
   (2-35%), difficulty multiplier applied, capped 95%. The old
   broad 35% area roll ignored source and chance entirely. */
const SOURCE_MONSTER_SLOT1249={
 ash_crow:[1,0],ashen_flame_stalker:[1,1],burnt_ash_wolf:[1,2],
 deadroot_crawler:[1,3],emberwound_stinger:[1,3],ashroot_warden:[1,8],
 thorn_grove_monster_1:[2,0],thorn_grove_monster_2:[2,1],
 thorn_grove_monster_3:[2,2],thorn_grove_monster_4:[2,3],
 thorn_grove_monster_5:[2,3],thorn_grove_miniboss:[2,8],
 ash_hills_monster_1:[3,0],ash_hills_monster_2:[3,1],
 ash_hills_monster_3:[3,2],ash_hills_monster_4:[3,3],
 ash_hills_monster_5:[3,3],ash_hills_miniboss:[3,8],
 vardash_river_monster_1:[4,0],vardash_river_monster_2:[4,1],
 vardash_river_monster_3:[4,2],vardash_river_monster_4:[4,3],
 vardash_river_monster_5:[4,3],vardash_river_miniboss:[4,8],
 southern_plains_monster_1:[5,0],southern_plains_monster_2:[5,1],
 southern_plains_monster_3:[5,2],southern_plains_monster_4:[5,0],
 southern_plains_monster_5:[5,1],southern_plains_miniboss:[5,8],
 rootbound_ruins_monster_1:[5,2],rootbound_ruins_monster_2:[5,3],
 rootbound_ruins_monster_3:[5,3],rootbound_ruins_monster_4:[5,6],
 rootbound_ruins_monster_5:[5,7],rootbound_region_boss:[5,9]};
function sourceRecipeExact1249(filter,why){
 loadSourceCatalog828().then(c=>{const p=sourcePackState828(),got=[];
  const mult=typeof diffDropMult828==='function'?diffDropMult828():1;
  for(const r of c.recipes){
   if(!filter(r)||p.recipes[r.id]||p.owned[r.result_item_id]>0)continue;
   const chance=Math.min(95,(r.drop_chance_percent||0)*mult);
   if(Math.random()*100<chance&&unlockSourceRecipe828(r.id))got.push(r.name)}
  if(got.length){toast('📜 دستور تازه باز شد: '+got.join('، ')+' — '+why);save()}
 }).catch(()=>{})}
function sourceRecipeRoll830(filter,chance,why){
 /* kept for tower floor chance: any-recipe roll, then one
    unknown recipe from the exact filtered pool */
 if(Math.random()*100>=chance)return;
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
 /* v1249 side-quest kills count the exact body slot, pack mates included */
 if(mob.region===1&&mob.zi&&!mob.sourceDungeon&&!mob.sourceTower){
  const defs=[mob.def,...(mob.packMateDefs||[])];
  for(const def of SOURCE_SIDE1249){
   const q=sourceSideState1249()[def.id];
   if(!q||q.state!=='active'||mob.zi!==def.area)continue;
   const n=defs.filter(d=>d&&d.slot===def.slot).length;
   if(n){q.kills=Math.min(3,q.kills+n);
    setTimeout(()=>toast(sourceSideReady1249(def)?'✅ مأموریت «'+def.name+'» آماده تحویل پیش '+def.npc+' است.':'📜 '+def.name+': شکار '+fa(q.kills)+' از ۳'),950)}}
  /* exact source recipes of the defeated bodies */
  const slots=new Set(defs.map(d=>d&&Number.isInteger(d.slot)?d.slot:null).filter(v=>v!==null));
  const srcIds=Object.keys(SOURCE_MONSTER_SLOT1249).filter(id=>{
   const[area,slot]=SOURCE_MONSTER_SLOT1249[id];return area===mob.zi&&slots.has(slot)});
  if(srcIds.length)sourceRecipeExact1249(
   r=>r.drop_source_type==='monster'&&srcIds.includes(r.drop_source_id),
   'از هیولای جنگل سوخته')}
 /* source dungeon waves, treasure, traps, boss recipe lock */
 if(mob.sourceDungeon){const d=sourceDeepState830(),def=SOURCE_DUNGEONS830.find(x=>x.id===mob.sourceDungeon),w=mob.sourceWave;
  if(def&&d.run&&d.run.id===def.id&&d.run.wave===w){
   if(w===6){/* v1249 boss: exact boss recipe pool/chances + boss materials */
    sourceRecipeExact1249(r=>def.bossRecipes.includes(r.id),'از باس '+def.name);
    const p=sourcePackState828(),got=[];
    for(const id of def.bossMats)if(Math.random()<.3){
     p.mats[id]=Math.min(999999,(p.mats[id]||0)+1);got.push(SOURCE_MAT_NAMES828[id]||id)}
    if(got.length)setTimeout(()=>toast('🎁 ماده باس سیاه‌چال: '+got.join('، ')),1000)}
   else if(Math.random()*100<def.treasure[w-1]){
    /* v1249 catalog treasure_types: recipe / gold / materials 4-6 */
    const kind=Math.random();
    if(kind<1/3)sourceRecipeExact1249(r=>def.treasureRecipes.includes(r.id),'از گنجینه '+def.name);
    else if(kind<2/3){const coins=coinGot(30+w*15);
     S.coins=Math.min(999999999,(S.coins||0)+coins);
     setTimeout(()=>toast('🎁 گنجینه سیاه‌چال: 🪙 '+fa(coins)),1000)}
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
   if(SOURCE_TOWER830.recipeChance[f])sourceRecipeRoll830(
    r=>(SOURCE_TOWER830.floorRecipes[f]||[]).includes(r.id),
    SOURCE_TOWER830.recipeChance[f],'از باس طبقه '+fa(f)+' برج باستانی');
   /* v1249 encounter materials from catalog, 30% each */
   const tp=sourcePackState828(),tgot=[];
   for(const id of SOURCE_TOWER_MATS1249[f-1]||[])if(Math.random()<.3){
    tp.mats[id]=Math.min(999999,(tp.mats[id]||0)+1);tgot.push(SOURCE_MAT_NAMES828[id]||id)}
   if(tgot.length)setTimeout(()=>toast('🎁 ماده برج باستانی: '+tgot.join('، ')),1050);
   d.towerFloor=f>=20?0:f+1;hud();save();deepSync();
   setTimeout(()=>toast('🗼 طبقه '+fa(f)+' برج باستانی فتح شد: 🪙 '+fa(coins)+' و ⭐ '+fa(xpGot)),1200)}}};
/* v1249 source failure rule: flee/death resets the whole
   dungeon run (death keeps the locked 3% XP / 1% gold rule) */
const _battleAct1249=battleAct;
battleAct=function(a){const mob=typeof battle!=='undefined'&&battle?battle.mob:null;
 const wasScene=typeof scene!=='undefined'?scene:null;
 _battleAct1249(a);
 if(mob&&mob.sourceDungeon){
  const fled=a==='flee'&&!battle;
  const died=!battle&&wasScene!=='city'&&typeof scene!=='undefined'&&scene==='city';
  if(fled||died){const d=sourceDeepState830();
   if(d.run&&d.run.id===mob.sourceDungeon){d.run=null;save();
    setTimeout(()=>toast('🕳️ اجرای سیاه‌چال منبع از اول شروع می‌شود.'),600)}}}};
window.__sourceChain830={mainQuests:6,sideQuests:6,sourceDungeons:2,ruinsStages:5,towerFloors:20,exactRecipeDrops:true,extraButton:false,richCityV291Applied:false};
