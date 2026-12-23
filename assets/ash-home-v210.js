/* v210 خانه خاکستر: ash hearth home. The ember must be fed ash skin;
   soul storage moves real items server-side; ash garden + hearth rest daily. */
function ashHomeErr(e){const m=(e&&e.message)||'';return /function|relation|does not exist|schema cache/i.test(m)?'خانه خاکستر هنوز روی سرور فعال نشده؛ SQL نسخه v210 باید در Supabase اجرا شود.':(m||'خطای ناشناخته')}
async function ashHomeRpc(fn,args){if(!supabase||!currentUser)throw new Error('برای خانه خاکستر باید وارد حساب آنلاین باشی.');
const{data,error}=await supabase.rpc(fn,args||{});if(error)throw error;return data}
function ashHomeApply(r){if(r&&r.home){S.ashHome=r.home;save()}if(r&&r.state&&typeof mktApply==='function')mktApply({state:r.state})}
const ASH_HOME_ITEMS={skin:'🦴 پوست خاکستر',pot:'🧪 معجون جان'};
function ashHomeItemName(k){if(ASH_HOME_ITEMS[k])return ASH_HOME_ITEMS[k];
const m=/^r(\d+)$/.exec(k);if(m&&typeof REGION_LOOT!=='undefined'&&REGION_LOOT[+m[1]-1])return REGION_LOOT[+m[1]-1][1]+' '+REGION_LOOT[+m[1]-1][0];return k}
async function showAshHome(){openPanel('<h2>🏠 خانه خاکستر</h2><div class="sub">در حال خواندن از سرور…</div>');
try{const r=await ashHomeRpc('etranom_ash_home_get_v210',{p_buy:false});ashHomeApply(r);renderAshHome(r.home)}
catch(e){openPanel('<h2>🏠 خانه خاکستر</h2><div class="item">⚠️ '+escHtml(ashHomeErr(e))+'</div>'+closeBtn)}}
function renderAshHome(h){let out='<h2>🏠 خانه خاکستر</h2>';
if(!h){out+='<div class="sub">خانهٔ معمولی نیست؛ آتشدانی است که اخگرش با پوست خاکستر زنده می‌ماند. انبار روحش کالای واقعی نگه می‌دارد، باغ خاکسترش هر روز می‌روید و استراحت کنار آتشدان جان و تجربه می‌دهد. تکه روح در انبار نمی‌نشیند؛ به روحت بسته است.</div>';
out+='<div class="row"><button class="btn gold" onclick="buyAshHome()">🔥 بنیان خانه خاکستر — 🪙 ۵۰۰</button></div>';
openPanel(out+closeBtn);return}
out+='<div class="sub">اخگر آتشدان با پوست خاکستر زنده می‌ماند؛ باغ و استراحت از اخگر می‌خورند.</div>';
out+=IT+'🏠 سطح خانه: '+fa(h.lv)+' از ۱۰ &nbsp; 🔥 اخگر آتشدان: '+fa(h.ember)+'<br>📦 انبار روح: '+fa(h.used||0)+' از '+fa(h.capacity||0)+'</div>';
const keys=Object.keys(h.storage||{}).filter(k=>(h.storage[k]||0)>0);
out+=IT+'<b>📦 انبار روح</b>'+(keys.length?keys.map(k=>'<br>'+ashHomeItemName(k)+': '+fa(h.storage[k])+
' <button class="btn" onclick="moveAshHome(\''+k+'\',1,false)">برداشتن ۱</button>'+
' <button class="btn" onclick="moveAshHome(\''+k+'\','+Math.min(10,h.storage[k])+',false)">برداشتن '+fa(Math.min(10,h.storage[k]))+'</button>').join(''):'<br>خالی است.')+'</div>';
out+=IT+'<b>🎒 از کوله به انبار</b><br>🦴 پوست خاکستر: '+fa(S.skin)+
' <button class="btn" onclick="moveAshHome(\'skin\',1,true)">گذاشتن ۱</button>'+
' <button class="btn" onclick="moveAshHome(\'skin\',10,true)">گذاشتن ۱۰</button>'+
'<br>🧪 معجون جان: '+fa(S.pot)+
' <button class="btn" onclick="moveAshHome(\'pot\',1,true)">گذاشتن ۱</button>'+
' <button class="btn" onclick="moveAshHome(\'pot\',5,true)">گذاشتن ۵</button></div>';
out+='<div class="row"><button class="btn gold" onclick="feedAshHome(5)">🔥 خوراندن ۵ پوست خاکستر به اخگر — اخگر +۲۰</button></div>';
out+='<div class="row"><button class="btn" onclick="gardenAshHome()">🌱 برداشت باغ خاکستر امروز</button>'+BTN+'restAshHome()">🛏️ استراحت کنار آتشدان — جان کامل و تجربه</button></div>';
if(h.lv<10)out+='<div class="row"><button class="btn gold" onclick="upgradeAshHome()">⬆️ ارتقای خانه — 🪙 '+fa(300*h.lv*h.lv)+' و اخگر '+fa(10*h.lv)+'</button></div>';
openPanel(out+closeBtn)}
async function ashHomeAct(fn,args,okMsg){try{const r=await ashHomeRpc(fn,args);ashHomeApply(r);hud();
if(okMsg)toast(typeof okMsg==='function'?okMsg(r):okMsg);renderAshHome(S.ashHome);return r}
catch(e){toast('⚠️ '+ashHomeErr(e))}}
function buyAshHome(){ashHomeAct('etranom_ash_home_get_v210',{p_buy:true},'🔥 خانه خاکستر بنیان گرفت؛ اخگر آتشدان روشن شد.')}
function upgradeAshHome(){ashHomeAct('etranom_ash_home_upgrade_v210',{},'🏠 خانه خاکستر بزرگ‌تر شد؛ انبار روح جا باز کرد.')}
function feedAshHome(n){if(S.skin<n)return toast('پوست خاکستر کافی نداری.');
ashHomeAct('etranom_ash_home_feed_v210',{p_skin:n},'🔥 اخگر آتشدان جان گرفت.')}
function moveAshHome(item,qty,deposit){ashHomeAct('etranom_ash_home_move_v210',
{p_item:item,p_qty:qty,p_deposit:deposit},deposit?'📦 در انبار روح نشست.':'🎒 به کوله برگشت.')}
function gardenAshHome(){ashHomeAct('etranom_ash_home_garden_v210',{},
r=>'🌱 باغ خاکستر رویید: پوست خاکستر +'+fa(r.skin||0)+' و معجون +'+fa(r.pot||0))}
async function restAshHome(){const r=await ashHomeAct('etranom_ash_home_rest_v210',{},
r=>'🛏️ کنار آتشدان استراحت کردی؛ جان کامل و تجربه +'+fa(r.xp||0));
if(r){S.hp=maxHp();S.mp=maxMp();gainXp(r.xp||0);hud();save()}}
