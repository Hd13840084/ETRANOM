/* v210 خانه خاکستر: ash hearth home. The ember must be fed ash skin;
   soul storage moves real items server-side; ash garden + hearth rest daily. */
function ashHomeErr(e){const m=(e&&e.message)||'';return /function|relation|does not exist|schema cache/i.test(m)?'خانه خاکستر هنوز روی سرور فعال نشده؛ SQL نسخه v210 و v357 و v359 باید در Supabase اجرا شود.':(m||'خطای ناشناخته')}
async function ashHomeRpc(fn,args){if(!supabase||!currentUser)throw new Error('برای خانه خاکستر باید وارد حساب آنلاین باشی.');
const{data,error}=await supabase.rpc(fn,args||{});if(error)throw error;return data}
function ashHomeApply(r){if(r&&r.home){restoreExtraState({ashHome:r.home});save()} /* v383 server home sanitized */if(r&&r.state&&typeof mktApply==='function')mktApply({state:r.state})}
const ASH_HOME_ITEMS={skin:'🦴 ماه‌سرا',pot:'🧪 غبار‌ملکه'};window.__ashHomeStorage353={regionMats:true,namedLoot:true};window.__ashHomeExactQty354={clamped:true,noDuplicateOne:true,capacityAware:true};window.__ashHomeTrophy359={distinctNamedTrophies:true,capacityPerTrophy:2,duplicateRejected:true};
function ashHomeItemName(k){if(k&&k.startsWith('named:'))return '🎁 '+((window.__legacy1246||{})[k.slice(6)]||k.slice(6))+' (غنیمت نام‌دار هیولا)';if(ASH_HOME_ITEMS[k])return ASH_HOME_ITEMS[k];
const m=/^r(\d+)$/.exec(k);if(m&&typeof REGION_LOOT!=='undefined'&&REGION_LOOT[+m[1]-1])return REGION_LOOT[+m[1]-1][1]+' '+REGION_LOOT[+m[1]-1][0];return k}
async function showAshHome(){openPanel('<h2>🏠 خانه خاکستر</h2><div class="sub">در حال خواندن از سرور…</div>','ashhome');const tok486=panelToken486('ashhome'); /* v490 ash-home reply identity */
try{const r=await ashHomeRpc('etranom_ash_home_get_v210',{p_buy:false});if(accountCurrent502(tok486.user)){ashHomeApply(r);if(panelCurrent486(tok486))renderAshHome(S.ashHome)}} /* v503 stale ash-home state dropped */
catch(e){if(panelCurrent486(tok486))openPanel('<h2>🏠 خانه خاکستر</h2><div class="item">⚠️ '+escHtml(ashHomeErr(e))+'</div>'+closeBtn,'ashhome')}}
function renderAshHome(h){let out='<h2>🏠 خانه خاکستر</h2>';
if(!h){out+='<div class="sub">خانهٔ معمولی نیست؛ آتشدانی است که اخگرش با ماه‌سرا زنده می‌ماند. انبار روحش کالای واقعی نگه می‌دارد، باغ خاکسترش هر روز می‌روید و استراحت کنار آتشدان جان و تجربه می‌دهد. تکه روح در انبار نمی‌نشیند؛ به روحت بسته است.</div>';
out+='<div class="row"><button class="btn gold" onclick="buyAshHome()">🔥 بنیان خانه خاکستر — 🪙 ۵۰۰</button></div>';
openPanel(out+closeBtn,'ashhome');return}
out+='<div class="sub">اخگر آتشدان با ماه‌سرا زنده می‌ماند؛ باغ و استراحت از اخگر می‌خورند.</div>';
out+=IT+'🏠 سطح خانه: '+fa(h.lv)+' از ۱۰ &nbsp; 🔥 اخگر آتشدان: '+fa(h.ember)+'<br>📦 انبار روح: '+fa(h.used||0)+' از '+fa(h.capacity||0)+'<br>🏆 تالار غنیمت: '+fa(Object.keys(h.trophies||{}).length)+' غنیمت متفاوت نصب‌شده؛ هرکدام ظرفیت انبار روح +۲'+(Object.keys(h.trophies||{}).length?'<br>'+Object.keys(h.trophies).map(n=>'🏆 '+escHtml(n)).join('، '):'')+'</div>';
const keys=Object.keys(h.storage||{}).filter(k=>(h.storage[k]||0)>0);window.__ashHomeKeys=keys;
out+=IT+'<b>📦 انبار روح</b>'+(keys.length?keys.map((k,i)=>'<br>'+escHtml(ashHomeItemName(k))+': '+fa(h.storage[k])+
' <button class="btn" onclick="moveAshHomeKey('+i+',1,false)">برداشتن ۱</button>'+
(h.storage[k]>1?' <button class="btn" onclick="moveAshHomeKey('+i+','+Math.min(10,h.storage[k])+',false)">برداشتن '+fa(Math.min(10,h.storage[k]))+'</button>':'')).join(''):'<br>خالی است.')+'</div>';
const ashRemain=Math.max(0,(h.capacity||0)-(h.used||0));window.__ashHomeRemain=ashRemain;
const ashDepBtn=(item,qty,cap)=>{const n=Math.min(cap,qty,ashRemain);return qty>0&&n>0?' <button class="btn" onclick="moveAshHome(\''+item+'\','+n+',true)">گذاشتن '+fa(n)+'</button>':''};
out+=IT+'<b>🎒 از کوله به انبار</b>'+(ashRemain<1?'<br>انبار روح پر است؛ برای گذاشتن کالای تازه خانه را ارتقا بده.':'')+'<br>🦴 ماه‌سرا: '+fa(S.skin)+ashDepBtn('skin',S.skin,1)+(S.skin>1?ashDepBtn('skin',S.skin,10):'')+
'<br>🧪 غبار‌ملکه: '+fa(S.pot)+ashDepBtn('pot',S.pot,1)+(S.pot>1?ashDepBtn('pot',S.pot,5):'')+ashHomeDepositRows()+'</div>'; /* v354 exact storage quantities */
const trophyRows=Object.entries((S.loot&&S.loot.named)||{}).filter(([n,q])=>q>0&&!(h.trophies&&h.trophies[n]));window.__ashHomeTrophyKeys=trophyRows.map(([n])=>n);if(trophyRows.length)out+=IT+'<b>🏆 نصب در تالار غنیمت</b><br><span class="sub">یک عدد از غنیمت انتخاب‌شده نصب می‌شود، تکراری نصب نمی‌شود و ظرفیت انبار روح +۲ می‌گیرد.</span>'+trophyRows.map(([n,q],i)=>'<br>🎁 '+escHtml(n)+': '+fa(q)+' <button class="btn" onclick="mountAshHomeTrophy('+i+')">نصب این غنیمت</button>').join('')+'</div>';
const cat357=typeof cheapestNamedLoot==='function'?cheapestNamedLoot():null;
if(cat357)out+='<div class="row"><button class="btn gold" onclick="feedAshHomeNamed()">🎁 خوراندن «'+escHtml(cat357.name)+'» به اخگر — اخگر +۳۰ (ارزان‌ترین غنیمت نام‌دارت؛ گران‌تر دست نمی‌خورد)</button></div>';
out+='<div class="row"><button class="btn gold" onclick="feedAshHome(5)">🔥 خوراندن ۵ ماه‌سرا به اخگر — اخگر +۲۰</button></div>';
out+='<div class="row"><button class="btn" onclick="gardenAshHome()">🌱 برداشت باغ خاکستر امروز</button>'+BTN+'restAshHome()">🛏️ استراحت کنار آتشدان — جان کامل و تجربه</button></div>';
if(h.lv<10)out+='<div class="row"><button class="btn gold" onclick="upgradeAshHome()">⬆️ ارتقای خانه — 🪙 '+fa(300*h.lv*h.lv)+' و اخگر '+fa(10*h.lv)+'</button></div>';
openPanel(out+closeBtn,'ashhome')}
async function ashHomeAct(fn,args,okMsg){const tok486=panelToken486('ashhome');try{const r=await ashHomeRpc(fn,args);if(!accountCurrent502(tok486.user))return null;ashHomeApply(r);hud(); /* v490/v503 ash-home action identity */
if(okMsg)toast(typeof okMsg==='function'?okMsg(r):okMsg);if(panelCurrent486(tok486))renderAshHome(S.ashHome);return r}
catch(e){if(accountCurrent502(tok486.user))toast('⚠️ '+ashHomeErr(e));return null}}
function buyAshHome(){if(S.ashHome)return toast('خانه خاکستر را همین حالا داری.');ashHomeAct('etranom_ash_home_get_v210',{p_buy:true},'🔥 خانه خاکستر بنیان گرفت؛ اخگر آتشدان روشن شد.')}
function upgradeAshHome(){if(S.ashHome&&(S.ashHome.lv||1)>=10)return toast('خانه خاکستر به بالاترین سطح رسیده است.');const lvBefore=(S.ashHome&&S.ashHome.lv)||0;ashHomeAct('etranom_ash_home_upgrade_v210',{},()=>'🏠 خانه خاکستر سطح '+fa((S.ashHome&&S.ashHome.lv)||lvBefore)+' شد'+(((S.ashHome&&S.ashHome.lv)||0)>lvBefore?'; انبار روح جا باز کرد.':'؛ سطحی افزوده نشد.'))} /* v540 ash-home upgrade actual level */
function feedAshHome(n){if(n!==5)return toast('خوراندن اخگر فقط با ۵ ماه‌سرا انجام می‌شود.'); /* v456 home feedback */if(S.ashHome&&(S.ashHome.ember||0)>=1000000)return toast('اخگر آتشدان به سقف رسیده؛ پوست هدر نمی‌رود.'); /* v432 ash-home waste guards */if(S.skin<n) /* v402 fixed feed amount */return toast('ماه‌سرا کافی نداری.');
const emberBefore=(S.ashHome&&S.ashHome.ember)||0;ashHomeAct('etranom_ash_home_feed_v210',{p_skin:n},()=> '🔥 اخگر آتشدان جان گرفت؛ اخگر +'+fa(Math.max(0,((S.ashHome&&S.ashHome.ember)||0)-emberBefore))+'.')} /* v537 feed ember actual near cap */
function moveAshHome(item,qty,deposit){if(!/^(skin|pot|r([1-9]|10)|named:.{1,80})$/.test(item||'')||!Number.isInteger(qty)||qty<1||qty>10||typeof deposit!=='boolean')return toast('کالا یا تعداد انبار روح درست نیست.');ashHomeAct /* v456 home feedback */ /* v402 storage move guard */('etranom_ash_home_move_v210',
{p_item:item,p_qty:qty,p_deposit:deposit},deposit?'📦 در انبار روح نشست.':'🎒 به کوله برگشت.')}
function gardenAshHome(){if((S.skin||0)>=999999&&(S.pot||0)>=9999)return toast('پوست و معجونت به سقف رسیده‌اند؛ برداشت باغ امروز هدر نمی‌رود.');const skinBefore=S.skin||0,potBefore=S.pot||0;ashHomeAct('etranom_ash_home_garden_v210',{},
()=>'🌱 باغ خاکستر رویید: ماه‌سرا +'+fa(Math.max(0,(S.skin||0)-skinBefore))+' و معجون +'+fa(Math.max(0,(S.pot||0)-potBefore)))} /* v537 garden actual local delta near caps */
async function restAshHome(){if(S.hp>=maxHp()&&S.mp>=maxMp()&&S.lv>=100&&(S.xp||0)>=1000000)return toast('جان و مانا و تجربه‌ات کامل‌اند؛ استراحت امروز و اخگر هدر نمی‌رود.');const r=await ashHomeAct('etranom_ash_home_rest_v210',{},null); /* v536 rest guard uses xp cap */
if(r){S.hp=maxHp();S.mp=maxMp();const xpGot=gainXp(Math.max(0,Math.min(100000,Math.floor(+r.xp)||0)));hud();save();toast('🛏️ کنار آتشدان استراحت کردی؛ جان کامل و تجربه +'+fa(xpGot))}} /* v536 rest xp actual */

function ashHomeDepositRows(){let rows='';const dep=[];
if(typeof REGION_LOOT!=='undefined')REGION_LOOT.forEach((m,i)=>{const q=(S.loot&&S.loot['r'+(i+1)])||0;if(q>0)dep.push(['r'+(i+1),m[1]+' '+m[0],q])});
Object.entries((S.loot&&S.loot.named)||{}).filter(([,q])=>q>0).forEach(([n,q])=>dep.push(['named:'+n,'🎁 '+n+' (غنیمت نام‌دار هیولا)',q]));
window.__ashHomeDepKeys=dep.map(d=>d[0]);
const remain=window.__ashHomeRemain==null?999:window.__ashHomeRemain;
dep.forEach((d,i)=>{const one=Math.min(1,d[2],remain),many=Math.min(10,d[2],remain);rows+='<br>'+escHtml(d[1])+': '+fa(d[2])+(one>0?' <button class="btn" onclick="moveAshHomeDep('+i+','+one+')">گذاشتن '+fa(one)+'</button>':'')+(many>one?' <button class="btn" onclick="moveAshHomeDep('+i+','+many+')">گذاشتن '+fa(many)+'</button>':'')});
return rows} /* v353 soul storage takes region mats and named loot, not only skin/pot */
function moveAshHomeKey(i,qty,deposit){const k=(window.__ashHomeKeys||[])[i];if(k)moveAshHome(k,qty,deposit)}
function moveAshHomeDep(i,qty){const k=(window.__ashHomeDepKeys||[])[i];if(k)moveAshHome(k,qty,true)}

function feedAshHomeNamed(){if(S.ashHome&&(S.ashHome.ember||0)>=1000000)return toast('اخگر آتشدان به سقف رسیده؛ غنیمت هدر نمی‌رود.');const cat=typeof cheapestNamedLoot==='function'?cheapestNamedLoot():null;
if(!cat)return toast('غنیمت نام‌داری برای خوراندن به اخگر نداری.');
const emberBefore=(S.ashHome&&S.ashHome.ember)||0;ashHomeAct('etranom_ash_home_named_v357',{p_item:'named:'+cat.name},
()=>'🎁 «'+cat.name+'» در اخگر آتشدان سوخت؛ اخگر +'+fa(Math.max(0,((S.ashHome&&S.ashHome.ember)||0)-emberBefore))+'.')} /* v357/v537 named loot feeds hearth ember, cheapest only, actual near cap */

function mountAshHomeTrophy(i){const n=(window.__ashHomeTrophyKeys||[])[i];
if(!n)return toast('غنیمت نام‌داری برای نصب انتخاب نشده است.');
ashHomeAct('etranom_ash_home_trophy_v359',{p_item:'named:'+n},
r=>{if(typeof missionEvent==='function')missionEvent('trophy');return '🏆 «'+n+'» در تالار غنیمت خانه خاکستر نصب شد؛ ظرفیت انبار روح +۲.'})} /* v359 distinct named trophy hall */
