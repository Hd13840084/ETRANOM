/* v218 ژرفای خاکستر difficulty + کورهٔ خاکستر crafting/enchant.
   Difficulty: ash depth tiers change monster power and rewards.
   Crafting: region materials -> gear bonuses; enchant with ash skin. */
const DIFFS=[['normal','معمولی',1,1],['hard','سخت',1.45,1.8],['hell','جهنمی',2.1,3.2]];
function diffInfo(){return DIFFS.find(d=>d[0]===(S.difficulty||'normal'))||DIFFS[0]}
function diffMult(){return diffInfo()[2]}
function diffReward(){return diffInfo()[3]}
function showDifficulty(){const cur=diffInfo();
let h='<h2>🌋 ژرفای خاکستر — سختی منطقه‌ها</h2><div class="sub">حالا: <b>'+cur[1]+'</b>. سخت و جهنمی هیولا را قوی‌تر و سکه و تجربه و دراپ را بیشتر می‌کند؛ جهنمی برای قهرمان آماده است.</div>';
for(const d of DIFFS)h+=IT+(d[0]===cur[0]?'✅ ':'')+'<b>'+d[1]+'</b> — قدرت هیولا ×'+fa(Math.round(d[2]*100))+'٪ — پاداش ×'+fa(Math.round(d[3]*100))+'٪'+
'<div class="row"><button class="btn'+(d[0]===cur[0]?' gold':'')+'" onclick="setDifficulty(\''+d[0]+'\')">انتخاب '+d[1]+'</button></div></div>';
openPanel(h+closeBtn)}
function setDifficulty(k){if(!DIFFS.some(d=>d[0]===k))return toast('این سختی وجود ندارد.');if(diffInfo()[0]===k)return toast('🌋 سختی منطقه‌ها همین حالا '+diffInfo()[1]+' است.');S.difficulty=k; /* v404/v529 difficulty guard and feedback */save();toast('🌋 سختی منطقه‌ها: '+diffInfo()[1]);showDifficulty()}
const RECIPES=[
['تیغه خاکستر','⚔️',1,5,2,0,'حمله +۲'],['زره ریشه‌پوش','🛡️',1,8,0,2,'دفاع +۲'],
['شنل نی پژواک','🌫️',2,8,1,2,'حمله +۱ دفاع +۲'], /* v824 region 2 material recipe */
['چکش آهن سرد','🔨',3,10,4,0,'حمله +۴'],['سپر صدف طوفان','🐚',4,12,0,4,'دفاع +۴'],
['آینه خرده‌شیشه','🏜️',5,14,5,1,'حمله +۵ دفاع +۱'], /* v825 region 5 material recipe */
['تیغه هاگ نورانی','🍄',6,16,7,0,'حمله +۷'],
['چرخ‌دنده ساعت‌شکن','🕰️',7,20,8,2,'حمله +۸ دفاع +۲'], /* v826 region 7 material recipe */
['زره سنگ گدازه','🌋',8,24,3,8,'حمله +۳ دفاع +۸'], /* v827 region 8 material recipe */
['زره یخ ابدی','❄️',9,24,0,9,'دفاع +۹'],
['شمشیر تاج خاکستر','👑',10,40,14,6,'حمله +۱۴ دفاع +۶']];
function cheapestNamedLoot(){const opts=Object.entries((S.loot&&S.loot.named)||{}).filter(([,q])=>q>0).map(([name,qty])=>({name,qty,value:typeof namedLootValue==='function'?namedLootValue(name):16}));opts.sort((a,b)=>a.value-b.value||a.name.localeCompare(b.name,'fa'));return opts[0]||null} /* v355 cheapest named catalyst, never burn the dearest drop by accident */
function namedEnchantChance(v){return v>=150?.95:v>=50?.85:.75}
function showCraft(){if(!S.loot||typeof S.loot!=='object')S.loot={};let h='<h2>🔥 کورهٔ خاکستر — ساخت‌وساز و افسون</h2><div class="sub">مواد منطقه‌ها را در کورهٔ خاکستر به تجهیزات تبدیل کن. افسون با پوست خاکستر شانس دارد و شکستش ماده را می‌سوزاند.</div>';
const _known841=typeof sourcePackState828==='function'?Object.keys(sourcePackState828().recipes).filter(id=>/^recipe_\d+_\d+_\d+$/.test(id)).length:0; /* v841 locked recipes visible at forge top, not buried below enchant rows */
h+=IT+'🧺 <b>پک جنگل سوخته</b> — ۲۶۰ آیتم و ۲۶۰ دستور منبع با ۴۲ ماده منطقه ۱؛ دستور باز: '+fa(_known841)+' — 🔒 قفل: '+fa(260-_known841)+'. دستور قفل با برچسب منبعش داخل پک دیده می‌شود و ساختش بسته است.'+
'<div class="row"><button class="btn gold" onclick="showSourcePack828(0)">🧺 باز کردن پک منبع و دستورهای قفل</button></div></div>';
for(let i=0;i<RECIPES.length;i++){const r=RECIPES[i],have=S.loot['r'+r[2]]||0;
h+=IT+r[1]+' <b>'+r[0]+'</b> — '+r[6]+'<br>مواد: '+fa(have)+' از '+fa(r[3])+' '+(REGION_LOOT[r[2]-1][1]+' '+REGION_LOOT[r[2]-1][0])+' (منطقه '+fa(r[2])+' — '+REGIONS[r[2]-1].name+')'+
'<div class="row"><button class="btn gold" onclick="craftItem('+i+')">🔥 ساختن</button></div></div>'}
h+=IT+'🔮 <b>افسون خاکستر</b> — ۳ پوست خاکستر، شانس ۶۵٪ حمله +۲، شکست ماده را می‌سوزاند'+
'<div class="row"><button class="btn" onclick="enchantAsh()">🔮 افسون کردن</button></div></div>';
const cat=cheapestNamedLoot();
if(cat){const ch=Math.round(namedEnchantChance(cat.value)*100);
h+=IT+'🎁 <b>افسون با غنیمت نام‌دار</b> — ارزان‌ترین غنیمتت «'+escHtml(cat.name)+'» (ارزش نزد رن 🪙 '+fa(cat.value)+'، داری '+fa(cat.qty)+') در کوره می‌سوزد؛ شانس '+fa(ch)+'٪ حمله +۲، شکست غنیمت را می‌سوزاند. غنیمت گران‌تر دست نمی‌خورد.'+
'<div class="row"><button class="btn gold" onclick="enchantNamedLoot()">🎁 افسون با '+escHtml(cat.name)+'</button></div></div>'}
else h+=IT+'🎁 <b>افسون با غنیمت نام‌دار</b> — هنوز غنیمت نام‌دار هیولا نداری؛ از هیولاها دراپ نام‌دار بگیر تا کوره با شانس بالاتر افسون کند.</div>';
/* v841 source pack moved to forge top */
window.__namedCatalyst355={cheapestOnly:true,chanceByValue:true};
openPanel(h+closeBtn)}
function craftItem(i){const r=RECIPES[i];if(!r)return toast('این دستور ساخت وجود ندارد.'); /* v452 craft feedback */if(!S.loot||typeof S.loot!=='object')S.loot={};const key='r'+r[2]; /* v404 recipe guard */
if((!r[4]||(S.atkBonus||0)>=5000)&&(!r[5]||(S.defBonus||0)>=5000))return toast('پاداش این ساخت به سقف رسیده؛ ماده هدر نمی‌رود.'); /* v420 craft cap guard */
if((S.loot[key]||0)<r[3])return toast(REGION_LOOT[r[2]-1][0]+' کم است؛ '+fa(r[3])+' لازم است.');
S.loot[key]-=r[3];const _ag=Math.min(r[4]||0,Math.max(0,5000-(S.atkBonus||0))),_dg=Math.min(r[5]||0,Math.max(0,5000-(S.defBonus||0)));S.atkBonus=Math.min(5000,(S.atkBonus||0)+_ag);S.defBonus=Math.min(5000,(S.defBonus||0)+_dg); /* v397/v452 honest craft bonus */
refreshHeroStats();hud();save();beep(990);toast(r[1]+' '+r[0]+' ساخته شد'+(_ag?'؛ حمله +'+fa(_ag):'')+(_dg?(_ag?' و':'؛')+' دفاع +'+fa(_dg):''));showCraft()} /* v530 craft toast only actual bonuses */
function enchantAsh(){if((S.atkBonus||0)>=5000)return toast('حمله‌ات به سقف رسیده؛ پوست هدر نمی‌رود.');if(S.skin<3)return toast('۳ پوست خاکستر لازم است.');
S.skin-=3;if(Math.random()<.65){const _g=Math.min(2,Math.max(0,5000-(S.atkBonus||0)));S.atkBonus=Math.min(5000,(S.atkBonus||0)+_g);refreshHeroStats();toast('🔮 افسون گرفت؛ حمله +'+fa(_g))} /* v452 honest enchant */
else toast('💨 افسون شکست و پوست‌ها سوخت.');
hud();save();showCraft()}

function enchantNamedLoot(){if((S.atkBonus||0)>=5000)return toast('حمله‌ات به سقف رسیده؛ غنیمت هدر نمی‌رود.');const cat=cheapestNamedLoot();if(!cat)return toast('غنیمت نام‌داری برای افسون نداری.');
S.loot.named[cat.name]--;if(S.loot.named[cat.name]<=0)delete S.loot.named[cat.name];
if(Math.random()<namedEnchantChance(cat.value)){const _g=Math.min(2,Math.max(0,5000-(S.atkBonus||0)));S.atkBonus=Math.min(5000,(S.atkBonus||0)+_g);refreshHeroStats();toast('🎁 افسون «'+cat.name+'» گرفت؛ حمله +'+fa(_g))}
else toast('💨 افسون «'+cat.name+'» شکست و غنیمت سوخت.');
hud();save();showCraft()} /* v355 named loot catalyst in ash forge */
