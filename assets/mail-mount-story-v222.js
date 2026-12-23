/* v222 پیک خاکستر، مرکب‌های روحی و روایت تاج.
   Distinct: mail rides ash couriers and costs ash-bond trust, mounts are
   soul-bound echoes, story choices permanently mark the hero. */
const MOUNTS={
ash_horse:['🐴','اسب خاکستر',1000,1.25,'دویدن همیشگی، سرعت +۲۵٪',[1,4,6]],
ember_wolf:['🐺','گرگ اخگر',5000,1.4,'سرعت +۴۰٪، رد آتشین',[8,1,0]],
sky_ray:['🪽','سفره‌ماهی آسمان',20000,1.6,'سرعت +۶۰٪، شناور بر خاکستر',[4,3,1]],
crown_drake:['🐉','اژدهای تاج خاکستر',100000,1.85,'سرعت +۸۵٪، مرکب نهایی',[10,5,6]]};
const STORY=[
['فصل ۱: شهر خاکستر و جنگل سوخته','فوّاره شهر برای نخستین بار به جای آب، خاکستر می‌جوشد و از جنگل سوخته بوی ریشهٔ زنده می‌آید.','کنار مردم می‌ایستم','راز فوّاره و جنگل را می‌جویم'],
['فصل ۲: باتلاق پژواک','صدای خودت از مه، یک روز جلوتر صدایت می‌زند.','پاسخ می‌دهم','سکوت می‌کنم'],
['فصل ۳: کوهستان آهن سرد','پادشاه قله خاموش نامت را روی یخ نوشته است.','نام را پاک می‌کنم','نام را کامل می‌کنم'],
['فصل ۴: ساحل طوفان نمک','کشتی بی‌ملوان با پرچم شهر خاکستر برمی‌گردد.','سوار می‌شوم','کشتی را می‌سوزانم'],
['فصل ۵: بیابان شیشه‌ای','آینه سوخته چهره پیرت را نشان می‌دهد.','به پیرم گوش می‌دهم','آینه را می‌شکنم'],
['فصل ۶: جنگل قارچ نورانی','قارچ‌مادر خاطره‌ای از کودکی‌ات می‌خواهد.','خاطره را می‌دهم','خاطره را نگه می‌دارم'],
['فصل ۷: شهر ویران ساعت‌ها','آخرین ثانیه زنده در دست توست.','ثانیه را آزاد می‌کنم','ثانیه را نگه می‌دارم'],
['فصل ۸: آتشفشان قلب زمین','قلب زمین با ضربان قلب تو می‌زند.','هم‌ضربان می‌شوم','ضربان را قطع می‌کنم'],
['فصل ۹: تالار یخ ابدی','وایزرون تاج یخی را پیش پایت می‌گذارد.','تاج را برمی‌دارم','تاج را پس می‌زنم'],
['فصل ۱۰: شکاف آسمان و تاج خاکستر','کایرون می‌پرسد شهر خاکستر برای چه زنده بماند.','برای مردمش','برای حقیقتش']];
function mountDef(k){const v=MOUNTS[k];return v&&v[5]&&typeof livingMonsterDef==='function'?livingMonsterDef(v[5][0],v[5][1],v[5][2]):null}
function mountSprite(k){const v=MOUNTS[k],d=mountDef(k);return d&&typeof battleSpriteHtml==='function'?battleSpriteHtml({mob:v[1],mobIcon:v[0],def:d},'idle'):v[0]}
window.__mountSprite339={paintedBodies:true,emojiOnly:false};
/* v340: equipped/rented mount is a visible painted body on the map, not only speed.
   v342: each rental keeps its own named painted body and timer; renting
   never shortens an equipped soul mount, and dismounting never wipes a
   still-active rental. */
const RENTAL_MOUNTS={
stable:['اسب اصطبل میرا',[1,4,6]],
farm:['اسب جنگل مزرعه',[6,4,6]],
cart:['گاری گوزن خارپوش',[1,2,7]]};
function rentalMount(){const r=S.mountRental;
return r&&RENTAL_MOUNTS[r.kind]&&r.until>Date.now()?r:null}
function syncMountTimer(){const m=mountState(),r=rentalMount();
S.mount=Math.max(m.equipped?Date.now()+864e7:0,r?r.until:0)}
function rentMount(kind){if(!RENTAL_MOUNTS[kind])return false;
S.mountRental={kind,until:Date.now()+120000};syncMountTimer();return true}
let mountPos=null;
function drawMount(){const m=mountState(),eq=m.equipped&&MOUNTS[m.equipped]?m.equipped:null;
const rental=eq?null:rentalMount(),rented=!!rental;
if(!eq&&!rented){mountPos=null;return}
const v=eq?MOUNTS[eq]:null,
d=eq?mountDef(eq):(typeof livingMonsterDef==='function'?
livingMonsterDef(...RENTAL_MOUNTS[rental.kind][1]):null);if(!d)return;
const tx=hero.x+hero.dir*82,ty=hero.y+22;
if(!mountPos||dist(mountPos.x,mountPos.y,tx,ty)>460)mountPos={x:tx,y:ty,phase:0,dir:hero.dir||1,moving:false};
const dx=tx-mountPos.x,dy=ty-mountPos.y,dd=Math.hypot(dx,dy);
if(dd>8){const step=Math.min(dd,Math.max(120,hero.speed*1.2)*.016);mountPos.x+=dx/dd*step;mountPos.y+=dy/dd*step;mountPos.phase+=step/110;mountPos.dir=dx>=0?1:-1;mountPos.moving=true}else mountPos.moving=false;
if(typeof drawMonsterFull==='function')drawMonsterFull(d,mountPos.x,mountPos.y,104,mountPos.dir,mountPos.phase,mountPos.moving?'roam':'idle',0);
if(typeof label==='function')label(mountPos.x,mountPos.y-112,rented?RENTAL_MOUNTS[rental.kind][0]+' کرایه‌ای':v[1],'#ffe9a8',17,true)}
const _drawCompanion340=drawCompanion;
drawCompanion=function(){_drawCompanion340();drawMount()};
window.__mountMap340={visiblePaintedBody:true,rentalVisible:true};
window.__rentalMount342={namedPaintedRentals:Object.keys(RENTAL_MOUNTS),rentalTimerSeparate:true};
function mountState(){if(!S.mounts||typeof S.mounts!=='object')S.mounts={};
S.mounts.owned=S.mounts.owned||{};return S.mounts}
function mountSpeedFactor(){const m=mountState();
return m.equipped&&MOUNTS[m.equipped]?MOUNTS[m.equipped][3]:1}
function storyState(){if(!S.story||typeof S.story!=='object')S.story={};
S.story.choices=S.story.choices||{};return S.story}
const mailErr=e=>/v222|schema cache|Could not find/.test(String(e&&e.message||e))?
'صندوق پستی هنوز روی سرور فعال نشده است.':String(e&&e.message||e).slice(0,120);
async function showMailMountStory(){const m=mountState(),st=storyState();
let h='<h2>🕊️ پیک خاکستر، مرکب و روایت تاج</h2><div class="sub">'+
'نامه با پیک خاکستر می‌رود و سکه‌اش نزد پیک امانت است؛ مرکب روحی به جانت بسته است و فروخته نمی‌شود؛ انتخاب داستان برای همیشه روی قهرمانت می‌ماند.</div>'+
'<h3>✉️ صندوق پستی خاکستر</h3><div id="mailRows"><div class="item">⏳ در حال خواندن نامه‌ها…</div></div>'+
'<div class="row"><input id="mailHero" class="tin" maxlength="20" placeholder="نام دقیق قهرمان گیرنده">'+
'<input id="mailCoins" class="tin" type="number" min="0" value="0" aria-label="سکه همراه نامه"></div>'+
'<div class="row"><input id="mailText" class="tin" maxlength="240" placeholder="متن نامه">'+
'<button class="btn gold fx" onclick="sendMail()">🕊️ فرستادن با پیک</button></div>';
h+='<h3>🐴 مرکب‌های روحی</h3>';
Object.entries(MOUNTS).forEach(([k,v])=>{const owned=m.owned[k],eq=m.equipped===k;
h+=IT+mountSprite(k)+'<b>'+v[1]+'</b> — '+v[4]+(mountDef(k)?'<br>پیکر روحی از '+REGIONS[mountDef(k).region-1].name:'')+(eq?'<br>✅ سوار همین مرکبی.':
owned?'<div class="row"><button class="btn gold" onclick="equipMount(\''+k+'\')">سوار شدن</button></div>':
'<div class="row"><button class="btn gold" onclick="buyMount(\''+k+'\')">پیمان روحی 🪙 '+fa(v[2])+'</button></div>')+'</div>'});
if(m.equipped)h+='<div class="row"><button class="btn" onclick="equipMount(null)">پیاده شدن</button></div>';
h+='<h3>📖 روایت تاج خاکستر</h3>';
STORY.forEach((ch,i)=>{const req=i*10+1,locked=S.lv<req,choice=st.choices[i];
h+=IT+'<b>'+ch[0]+'</b> — سطح '+fa(req)+'+<br>'+ch[1]+
(choice!==undefined?'<br>✅ انتخاب تو: '+(choice?ch[3]:ch[2]):
locked?'<br>🔒 سطح '+fa(req)+' لازم است.':
'<div class="row"><button class="btn" onclick="storyChoose('+i+',0)">'+ch[2]+'</button>'+
'<button class="btn gold" onclick="storyChoose('+i+',1)">'+ch[3]+'</button></div>')+'</div>'});
openPanel(h+closeBtn);loadMail()}
async function loadMail(){const el=document.getElementById('mailRows');if(!el)return;
if(!window.supabase||!window.currentUser){el.innerHTML='<div class="item">برای صندوق پستی باید آنلاین و وارد حساب باشی.</div>';return}
try{const{data,error}=await supabase.rpc('etranom_v222_mail_list');
if(error)throw error;const rows=data||[];
el.innerHTML=rows.length?rows.map(r=>IT+'✉️ از <b>'+escHtml(r.sender_name)+
'</b> — '+escHtml(r.body)+(r.coins?'<br>🪙 همراه نامه: '+fa(r.coins):'')+
(r.claimed?'<br>✅ گرفته شده.':'<div class="row"><button class="btn gold" onclick="claimMail(\''+
r.id+'\')">گرفتن نامه</button></div>')+'</div>').join(''):
'<div class="item">نامه‌ای نداری.</div>'}
catch(e){el.innerHTML='<div class="item">🕊️ '+escHtml(mailErr(e))+'</div>'}}
async function sendMail(){const hero=($('mailHero')||{}).value.trim(),
body=($('mailText')||{}).value.trim(),
coins=Math.max(0,parseInt(($('mailCoins')||{}).value,10)||0);
if(hero.length<2||!body)return toast('نام گیرنده و متن نامه را بنویس.');
try{const{data,error}=await supabase.rpc('etranom_v222_mail_send',
{p_hero_name:hero,p_body:body,p_coins:coins});if(error)throw error;
if(data&&isFinite(data.coins))S.coins=data.coins;hud();save();
toast('🕊️ پیک خاکستر نامه را برد.');showMailMountStory()}
catch(e){toast('🕊️ نامه نرفت: '+mailErr(e))}}
async function claimMail(id){try{const{data,error}=await
supabase.rpc('etranom_v222_mail_claim',{p_mail_id:id});if(error)throw error;
if(data&&isFinite(data.coins))S.coins=data.coins;hud();save();
toast('✉️ نامه گرفته شد.');showMailMountStory()}
catch(e){toast('✉️ نامه گرفته نشد: '+mailErr(e))}}
function buyMount(k){const m=mountState(),v=MOUNTS[k];if(!v||m.owned[k])return;
if(S.coins<v[2])return toast('🪙 سکه‌ات برای پیمان این مرکب کم است.');
S.coins-=v[2];m.owned[k]=Date.now();m.equipped=k;syncMountTimer();
hud();save();toast(v[0]+' '+v[1]+' به روحت بسته شد و سوارش شدی.');
showMailMountStory()}
function equipMount(k){const m=mountState();
m.equipped=k&&m.owned[k]?k:null;
syncMountTimer();hud();save();
toast(m.equipped?MOUNTS[k][0]+' سوار '+MOUNTS[k][1]+' شدی.':'پیاده شدی.');
showMailMountStory()}
function storyChoose(i,choice){const st=storyState();
if(st.choices[i]!==undefined||S.lv<i*10+1)return toast('این فصل آماده انتخاب نیست.');
st.choices[i]=choice;const coins=200+i*200;S.coins+=coins;
if(choice)S.ashBond=(S.ashBond||0)+2;else if(S.deep)S.deep.depth=(S.deep.depth||0)+1;
gainXp(100+i*50);hud();save();
toast('📖 فصل ثبت شد؛ 🪙 '+fa(coins)+(choice?' و پیوند خاکستر +۲':' و ژرفا +۱'));
showMailMountStory()}
