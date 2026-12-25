/* v226 تراز خاکستر: balance simulation 1-100 and anti-cheat save caps.
   Caps only trim impossible values; real progress is never reset. */
const SAVE_CAPS={lv:[1,100],coins:[0,999999999],xp:[0,1000000],
pot:[0,9999],skin:[0,999999],atkBonus:[0,5000],defBonus:[0,5000],
ashBond:[0,100000],echoRating:[0,10000]};
function sanitizeSaveCaps(){let changed=false;
for(const[k,[lo,hi]]of Object.entries(SAVE_CAPS)){
if(!isFinite(S[k]))continue;
const v=clamp(Math.floor(S[k]),lo,hi);
if(v!==S[k]){S[k]=v;changed=true}}
if(S.loot&&typeof S.loot==='object'){for(const k of Object.keys(S.loot)){
if(k==='named'&&S.loot.named&&typeof S.loot.named==='object'){
for(const n of Object.keys(S.loot.named)){const q=clamp(Math.floor(+S.loot.named[n]||0),0,999999);
if(q>0)S.loot.named[n]=q;else delete S.loot.named[n]}}
else S.loot[k]=clamp(Math.floor(+S.loot[k]||0),0,999999)}} /* v346 named loot survives caps */
if(changed){hud();save()}return changed}
setTimeout(sanitizeSaveCaps,1500);
setInterval(()=>{if(!document.hidden)sanitizeSaveCaps()},60000); /* v317 */
function avgDamage(att,def,skillMult){const type=att.type==='magic'?'magic':'phys';
const hit=clamp(att.derived.accuracy-def.derived.dodge,5,97)/100;
const crit=att.derived.crit/100;
const raw=(type==='magic'?att.derived.magAtk:att.derived.physAtk)*(skillMult||1);
const guard=type==='magic'?def.derived.magDef:def.derived.physDef;
return Math.max(1,raw*100/(100+guard*2.5))*hit*(1+crit*.6)}
function balanceRow(region){const lv=region*10;
const boss=monsterStats({region,zi:5,mi:5,lv:lv-2});
const classes=CLASS_ORDER.map(cls=>{ /* v1248 hidden class not in balance */
const hero=classStats(cls,'',lv);
const dps=avgDamage(hero,boss,1.55);
const taken=avgDamage(boss,hero,1);
return{cls,rounds:boss.derived.maxHp/Math.max(1,dps),
survive:hero.derived.maxHp/Math.max(1,taken),power:hero.derived.power}});
classes.sort((a,b)=>a.rounds-b.rounds);
return{region,lv,bossHp:boss.derived.maxHp,bossPower:boss.derived.power,
fastest:classes[0],slowest:classes[classes.length-1],
minSurvive:Math.min(...classes.map(c=>c.survive))}}
function showBalance(){sanitizeSaveCaps();let h='<h2>⚖️ تراز خاکستر</h2>'+
'<div class="sub">شبیه‌سازی نبرد هر ۱۰ کلاس برابر باس هر منطقه در سطح پایان همان منطقه، با مهارت میانگین و آمار واقعی موتور ۱۰ آماری. سقف ضدتقلب ذخیره هم فعال است و فقط مقدار ناممکن را می‌بُرد؛ پیشرفت واقعی پاک نمی‌شود.</div>';
for(let r=1;r<=10;r++){const b=balanceRow(r);
const ok=b.slowest.rounds<40&&b.minSurvive>4;
h+=IT+(ok?'✅':'⚠️')+' <b>منطقه '+fa(r)+' — سطح '+fa(b.lv)+'</b>'+
' — جان باس '+fa(b.bossHp)+' — قدرت باس '+fa(b.bossPower)+
'<br>سریع‌ترین: '+CLASS_STATS[b.fastest.cls].name+' در '+fa(Math.round(b.fastest.rounds))+' دور'+
' — کندترین: '+CLASS_STATS[b.slowest.cls].name+' در '+fa(Math.round(b.slowest.rounds))+' دور'+
' — کمترین دوام قهرمان: '+fa(Math.round(b.minSurvive))+' دور</div>'}
h+=IT+'🛡️ <b>امنیت ذخیره</b> — سطح ۱ تا ۱۰۰، سکه و مواد و پاداش حمله و دفاع سقف دارند؛'+
' عمل‌های پولی و مدیریتی روی سرور با مجوز و حسابرسی انجام می‌شوند.</div>';
openPanel(h+closeBtn)}
