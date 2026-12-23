/* v224 پنل مدیریت خاکستر: server-checked role, double confirm for
   dangerous actions, every action written to the audit log server-side. */
const adminErr=e=>/v224|schema cache|Could not find/.test(String(e&&e.message||e))?
'پنل مدیریت هنوز روی سرور فعال نشده است.':String(e&&e.message||e).slice(0,140);
let adminCache=null;
async function showAdmin(){openPanel('<h2>🛡️ پنل مدیریت خاکستر</h2>'+
'<div class="item">⏳ در حال بررسی مجوز مدیریت روی سرور…</div>');
if(!window.supabase||!window.currentUser)
return openPanel('<h2>🛡️ پنل مدیریت خاکستر</h2><div class="item">برای مدیریت باید آنلاین و وارد حساب باشی.</div>'+closeBtn);
try{const{data,error}=await supabase.rpc('etranom_v224_admin_status');
if(error)throw error;adminCache=data;
if(!data||!data.is_admin)return openPanel('<h2>🛡️ پنل مدیریت خاکستر</h2>'+
'<div class="item">🔒 این حساب مجوز مدیریت ندارد. مجوز فقط از پایگاه داده داده می‌شود و از داخل بازی قابل گرفتن نیست.</div>'+closeBtn);
let h='<h2>🛡️ پنل مدیریت خاکستر</h2><div class="sub">مدیر: <b>'+
escHtml(profileName)+'</b> — نقش: '+escHtml(data.role||'admin')+
'<br>هر عمل خطرناک تأیید دوباره می‌خواهد و در گزارش حسابرسی سرور ثبت می‌شود.</div>';
h+='<h3>🪙 دادن سکه به قهرمان</h3><div class="row">'+
'<input id="admHero" class="tin" maxlength="20" placeholder="نام دقیق قهرمان">'+
'<input id="admCoins" class="tin" type="number" value="100" aria-label="سکه"></div>'+
'<div class="row"><button class="btn gold" onclick="adminConfirmGrant()">بررسی و تأیید دادن سکه</button></div>';
h+='<h3>🚫 مسدود و آزاد کردن قهرمان</h3><div class="row">'+
'<input id="admBanHero" class="tin" maxlength="20" placeholder="نام دقیق قهرمان">'+
'<input id="admBanReason" class="tin" maxlength="120" placeholder="دلیل مسدودی"></div>'+
'<div class="row"><button class="btn" onclick="adminConfirmBan(true)">مسدود کردن</button>'+
'<button class="btn" onclick="adminConfirmBan(false)">آزاد کردن</button></div>';
h+='<h3>👥 قهرمان‌های تازه</h3>'+((data.heroes||[]).length?
data.heroes.map(v=>IT+'<b>'+escHtml(v.name)+'</b> — سطح '+fa(v.level)+
' — '+escHtml(v.class_name||'')+(v.banned?' — 🚫 مسدود':'')+'</div>').join(''):
'<div class="item">قهرمانی ثبت نشده است.</div>');
h+='<h3>📜 گزارش حسابرسی</h3>'+((data.audit||[]).length?
data.audit.map(v=>IT+escHtml(v.action)+' — '+escHtml(v.target||'')+
' — '+escHtml(v.detail||'')+'<br><small>'+escHtml(v.at||'')+'</small></div>').join(''):
'<div class="item">هنوز عمل مدیریتی ثبت نشده است.</div>');
openPanel(h+closeBtn)}
catch(e){openPanel('<h2>🛡️ پنل مدیریت خاکستر</h2><div class="item">'+
escHtml(adminErr(e))+'</div>'+closeBtn)}}
function adminConfirmGrant(){const hero=($('admHero')||{}).value.trim(),
coins=parseInt(($('admCoins')||{}).value,10)||0;
if(hero.length<2||!coins)return toast('نام قهرمان و مقدار سکه را درست بنویس.');
openPanel('<h2>⚠️ تأیید عمل خطرناک</h2><div class="item">به قهرمان <b>'+
escHtml(hero)+'</b> مقدار <b>🪙 '+fa(coins)+'</b> داده شود؟'+
'<br>این عمل در گزارش حسابرسی ثبت می‌شود.</div>'+
'<div class="row"><button class="btn gold" onclick="adminGrant(\''+
hero.replace(/'/g,'')+'\','+coins+')">بله، انجام بده و ثبت کن</button>'+
'<button class="btn" onclick="showAdmin()">لغو</button></div>')}
async function adminGrant(hero,coins){try{const{error}=await
supabase.rpc('etranom_v224_admin_grant_coins',{p_hero_name:hero,p_coins:coins});
if(error)throw error;toast('🛡️ سکه داده و در حسابرسی ثبت شد.');showAdmin()}
catch(e){toast('🛡️ انجام نشد: '+adminErr(e))}}
function adminConfirmBan(ban){const hero=($('admBanHero')||{}).value.trim(),
reason=($('admBanReason')||{}).value.trim();
if(hero.length<2)return toast('نام دقیق قهرمان را بنویس.');
openPanel('<h2>⚠️ تأیید عمل خطرناک</h2><div class="item">قهرمان <b>'+
escHtml(hero)+'</b> '+(ban?'مسدود شود؟ دلیل: '+escHtml(reason||'—'):'آزاد شود؟')+
'<br>این عمل در گزارش حسابرسی ثبت می‌شود.</div>'+
'<div class="row"><button class="btn gold" onclick="adminBan(\''+
hero.replace(/'/g,'')+'\','+(ban?'true':'false')+',\''+
reason.replace(/'/g,'')+'\')">بله، انجام بده و ثبت کن</button>'+
'<button class="btn" onclick="showAdmin()">لغو</button></div>')}
async function adminBan(hero,ban,reason){try{const{error}=await
supabase.rpc('etranom_v224_admin_ban',{p_hero_name:hero,p_ban:ban,p_reason:reason});
if(error)throw error;toast(ban?'🚫 قهرمان مسدود و ثبت شد.':'✅ قهرمان آزاد و ثبت شد.');
showAdmin()}catch(e){toast('🛡️ انجام نشد: '+adminErr(e))}}
