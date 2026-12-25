/* v959 بیرون شهر؛ حجم فعلاً ۱۰ زمین/خانهٔ فعال در هر منطقه،
   نه ۱۰۰ زمین. دو زمین فعال در هر یک از ۵ محله با چیدمان
   متفاوت هر منطقه؛ قطعه‌های خالی اضافه از نقشه، مینی‌مپ،
   پنل و خرید حذف‌اند. به دستور ارون ساخت‌وساز بیرون شهر
   ریست شده است؛ حساب، قهرمان و منابع دست نمی‌خورند.
   v217: 20480x20000 land, 10 named housing districts,
   20 house types, gradual upgrade on same plot. */
const OUT_W=20480,OUT_H=8108;
const DISTRICTS=[['جنگل و دریاچه','#2e5d3a'],['آبشار و باغ','#3a6d4a'],['تپه و معدن','#5d5a4a'],
['خرابه و غار','#4a4a55'],['دشت و مزرعه','#7a7a3a'],['ساحل و اسکله','#3a6d7a'],
['رود و آسیاب','#3a7a6d'],['برج دیده‌بانی','#4a5d3a'],['باغ نورانی','#4a3a6d'],['تاج خاکستر','#6d5a2e']];
const HOUSE_TYPES=["ابر‌دوان", "یاقوت‌گسترا", "روباه‌نشان", "یاقوت‌رو", "راسو‌سپر", "دریا‌راهب", "لاجورد‌گرد", "قمر‌نیش‌دار", "حلزون‌ملکه", "قناری‌ماجراجو", "شیشه‌دژ", "ماه‌دوان", "طاووس‌نیزه", "گرداب‌گرد", "آبادی‌سوزان", "آبادی‌شهر", "گرانیت‌تابان", "وزغ‌خزنده", "فلس‌ملکه", "سایه‌سفیر"];
const houseAtlas=loadPlate(new Image(),'assets/house-types-20-v217.webp');
let outsidePlots=[],outsideLoaded=false;
function districtRect(d){const col=(d-1)%5,row=Math.floor((d-1)/5);
return{x:col*(OUT_W/5),y:row*(OUT_H/2),w:OUT_W/5,h:OUT_H/2}}
function plotPos(d,p){const r=districtRect(d),col=(p-1)%10,row=Math.floor((p-1)/10);
return{x:r.x+320+col*380,y:r.y+700+row*880}}
/* v959 ten active plots/district: two per quarter, district-
   specific columns; legacy owned plots are grandfathered. */
function canonicalPlots959(d){const out=[];
for(let q=0;q<5;q++){const c1=(d*3+q*7)%10,c2=(c1+5)%10;
out.push((q*2)*10+c1+1,(q*2+1)*10+c2+1)}
return out}
function isCanonicalPlot959(d,p){return canonicalPlots959(d).includes(p)}
function activePlots959(d){return canonicalPlots959(d)} /* v959 reset: ten active plots only */
function isActivePlot959(d,p){return activePlots959(d).includes(p)}
function emptyPlots959(d){return canonicalPlots959(d)
  .filter(p=>!outsidePlots.some(v=>v.district===d&&v.plot===p))}
/* v1178 display numbering: canonical server ids are sparse
   (e.g. 4,19,97) but each district has exactly 10 active
   plots, so every sign/label/panel/minimap shows 1..10. */
function plotNo959(d,p){const i=canonicalPlots959(d).indexOf(p);
return i>=0?i+1:p}
function plotFa959(d,p){return fa(plotNo959(d,p))}
function quarterPlots959(d,q){const lo=(q-1)*20+1,hi=q*20;
return activePlots959(d).filter(p=>p>=lo&&p<=hi)}
function emptyQuarterPlots959(d,q){const lo=(q-1)*20+1,hi=q*20;
return emptyPlots959(d).filter(p=>p>=lo&&p<=hi)}
if(typeof window!=='undefined')window.__outsidePlots959={
  plotsPerDistrict:10,totalActivePlots:100,
  canonical:canonicalPlots959,active:activePlots959,
  empty:emptyPlots959,isCanonical:isCanonicalPlot959,
  isActive:isActivePlot959,quarter:quarterPlots959,
  emptyQuarter:emptyQuarterPlots959,plotNo:plotNo959,plotFa:plotFa959,
  outsideConstructionReset:true,accountHeroResourcesUntouched:true,extraButton:false,newSql:false};
function plotAt(px,py){let best=null,bd=1e18; /* v959 active plots only */
for(let d=1;d<=10;d++){const r=districtRect(d);
if(px<r.x-200||px>r.x+r.w+200||py<r.y-200||py>r.y+r.h+200)continue;
for(const p of activePlots959(d)){const q=plotPos(d,p),
dd=dist(px,py,q.x,q.y);
if(dd<bd){bd=dd;best={district:d,plot:p,x:q.x,y:q.y,d:dd}}}}
return best}
function myPlot(){return S.plot||null}
async function outsideRpc(fn,args){const uid502=accountId502();
for(let attempt1027=0;attempt1027<3;attempt1027++){try{
if(!supabase||!currentUser)throw new Error('login-pending');
/* v1029 hard per-attempt timeout: a hung gateway held the
   server-action lock and stalled saving/claiming for a minute */
const r=await Promise.race([supabase.rpc(fn,args||{}),
new Promise((_,rej1029)=>setTimeout(
()=>rej1029(new Error('outside-timeout')),4000))]);
if(r.error)throw r.error;
return accountCurrent502(uid502)?r.data:null} /* v506 stale reply dropped */
catch(e){const msg1027=String(e&&e.message||e);
const schema1027=/schema cache|Could not find|does not exist/i.test(msg1027);
if(schema1027){if(accountCurrent502(uid502))toast('🏡 بیرون شهر هنوز روی سرور فعال نشده است.');return null}
/* v1029 deterministic answers (taken/insufficient/not active)
   return at once; only transient gateway errors retry, fast */
const transient1029=/\b(502|503|504)\b|gateway|timeout|timed out|fetch|network|load failed|login-pending/i.test(msg1027);
if(/jwt|401|unauthorized|session/i.test(msg1027)&&typeof window!=='undefined'&&window.__etranomRefresh1030&&attempt1027<2){await Promise.race([Promise.resolve(window.__etranomRefresh1030()).catch(()=>false),new Promise(res1030=>setTimeout(res1030,6000))])} /* v1030 expired token refreshes itself, outside actions do not error out */
else if(!transient1029)return null;
/* v1027 login/network hiccup is not 'server inactive': retry
   quietly, the SQL is executed; never scare with a false toast */
if(attempt1027<2)await new Promise(res1027=>setTimeout(res1027,300*(attempt1027+1)))}}
return null}
async function loadOutsidePlots(){const r=await outsideRpc('etranom_outside_map_v217',{});
if(Array.isArray(r)){outsidePlots=r;outsideLoaded=true;
const mine=r.find(v=>v.mine);if(mine)S.plot={district:mine.district,plot:mine.plot,type:mine.house_type};else{S.plot=null;S.houseBuild=null} /* v744 no stale plot from previous account */
const sig1250=JSON.stringify([S.plot,S.houseBuild]);if(sig1250!==window.__outsideSaveSig1250){window.__outsideSaveSig1250=sig1250;save()}}} /* v1250 unchanged outside map never cloud-saves */
function enterOutside(){travelTo('outside',OUT_W/2,OUT_H-860,'n'); /* v995 spawn north of return gate, never inside its transfer corridor */
toast('🏡 بیرون شهر؛ برج تغییر شغل سمت چپ دروازه برگشت است.');loadOutsidePlots()}
function showGateChoice(){openPanel('<h2>🌌 دروازه شمالی شهر خاکستر</h2>'+
'<div class="sub">از دروازه کجا می‌روی؟ برج تغییر شغل بیرون شهر کنار دروازه برگشت است؛ دروازه ژرفا مرکز هر منطقه خطر است.</div>'+
'<div class="row"><button class="btn gold" onclick="closePanel();travelTo(\'r1\',1024,1520,\'n\');toast(\'🔥 وارد ورودی منطقه ۱ — جنگل سوخته شدی.\')">⚔️ مناطق خطر — دروازه ژرفا در مرکز منطقه</button></div>'+
'<div class="row"><button class="btn gold" onclick="closePanel();enterOutside()">🏡 بیرون شهر — برج تغییر شغل و خانه بازیکن‌ها</button></div>'+closeBtn)}
function houseCost(type){return Math.round(200*Math.pow(1.55,type-1))}
function houseLevel(type){return 1+(type-1)*5}
async function showPlot(d,p){if(!isActivePlot959(d,p))
return toast('این زمین فعلاً فعال نیست؛ هر منطقه ۱۰ زمین فعال دارد.');
const occ=outsidePlots.find(v=>v.district===d&&v.plot===p);
const mine=myPlot()&&myPlot().district===d&&myPlot().plot===p;
let h='<h2>🏡 '+DISTRICTS[d-1][0]+' — قطعه '+plotFa959(d,p)+' از ۱۰</h2>';
if(occ&&!mine)h+='<div class="sub">خانهٔ '+escHtml(occ.hero_name||'بازیکن')+' — '+(occ.house_type>0?HOUSE_TYPES[occ.house_type-1]:'زمین خالی، هنوز خانه‌ای ساخته نشده')+'. بازدید خواندنی است؛ داخل خانهٔ دیگران نمی‌شوی.</div>';
else if(mine){const t=myPlot().type||1;
h+='<div class="sub">خانهٔ تو: <b>'+HOUSE_TYPES[t-1]+'</b> — با خانهٔ خاکستر یکی است؛ آتشدان، انبار روح و باغ همان‌جا کار می‌کند.</div>';
h+='<div class="row"><button class="btn gold" onclick="showAshHome()">🔥 خانهٔ خاکستر من</button></div>';
if(t<20)h+='<div class="row"><button class="btn" onclick="upgradeHouse()">⬆️ ارتقا به '+HOUSE_TYPES[t]+' — سطح '+fa(houseLevel(t+1))+' — 🪙 '+fa(houseCost(t+1))+'</button></div>';
else h+='<div class="sub">👑 قصر تاج خاکستر؛ بالاتر از این نیست.</div>'}
else if(myPlot())h+='<div class="sub">این قطعه خالی است، ولی تو در '+DISTRICTS[myPlot().district-1][0]+' قطعه '+plotFa959(myPlot().district,myPlot().plot)+' از ۱۰ داری؛ هر بازیکن یک قطعه.</div>';
else{h+='<div class="sub">قطعه خالی است. با کلبهٔ چوبی شروع کن و در همان قطعه تا قصر تاج خاکستر ارتقا بده.</div>';
h+='<div class="row"><button class="btn gold" onclick="claimPlot('+d+','+p+')">🏠 گرفتن قطعه و ساخت ابر‌دوان — 🪙 '+fa(houseCost(1))+'</button></div>'}
openPanel(h+closeBtn)}
async function claimPlot(d,p){if(!isCanonicalPlot959(d,p))
return toast('این زمین فعلاً فعال نیست؛ هر منطقه ۱۰ زمین فعال دارد.');
if(S.coins<houseCost(1))return toast('سکه کافی نیست.');
const r=await outsideRpc('etranom_outside_claim_v217',{p_district:d,p_plot:p,p_name:profileName});
if(!r)return;S.coins-=houseCost(1);S.plot={district:d,plot:p,type:1};
if(!S.ashHome)S.ashHome={lv:1,ember:10};
hud();save();loadOutsidePlots();toast('🏠 کلبهٔ چوبی تو در '+DISTRICTS[d-1][0]+' ساخته شد!');showPlot(d,p)}
async function upgradeHouse(){const m=myPlot();if(!m||m.type>=20)return;
const nt=m.type+1;if(S.lv<houseLevel(nt))return toast('سطح '+fa(houseLevel(nt))+' لازم است.');
if(S.coins<houseCost(nt))return toast('سکه کافی نیست؛ 🪙 '+fa(houseCost(nt)));
const r=await outsideRpc('etranom_outside_upgrade_v217',{p_type:nt});
if(!r)return;S.coins-=houseCost(nt);m.type=nt;hud();save();loadOutsidePlots();
toast('⬆️ خانه‌ات '+HOUSE_TYPES[nt-1]+' شد!');showPlot(m.district,m.plot)}
function drawOutside(cam){const vx0=cam.x-cam.viewW/2-200,vx1=cam.x+cam.viewW/2+200;
const vy0=cam.y-cam.viewH/2-200,vy1=cam.y+cam.viewH/2+200;
x.fillStyle='#33513a';x.fillRect(vx0,vy0,vx1-vx0,vy1-vy0);
for(let d=1;d<=10;d++){const r=districtRect(d);
if(r.x+r.w<vx0||r.x>vx1||r.y+r.h<vy0||r.y>vy1)continue;
x.fillStyle=DISTRICTS[d-1][1];x.globalAlpha=.55;
x.fillRect(Math.max(r.x,vx0),Math.max(r.y,vy0),Math.min(r.x+r.w,vx1)-Math.max(r.x,vx0),Math.min(r.y+r.h,vy1)-Math.max(r.y,vy0));
x.globalAlpha=1;
label(r.x+r.w/2,r.y+320,'🏡 منطقه '+fa(d)+' — '+DISTRICTS[d-1][0]+' — ۱۰ زمین فعال','#ffe9a8',30,true)}
/* main roads + central plaza */
x.fillStyle='#8a7a5a';
x.fillRect(OUT_W/2-90,Math.max(0,vy0),180,vy1-vy0);
x.fillRect(Math.max(0,vx0),OUT_H/2-90,vx1-vx0,180);
x.beginPath();x.ellipse(OUT_W/2,OUT_H/2,520,360,0,0,7);x.fill();
label(OUT_W/2,OUT_H/2-420,'⛲ میدان مرکزی و بازارچهٔ بازیکن‌ها','#ffd75e',30,true);
/* deterministic props in view only */
const cell=260;
for(let gx=Math.floor(vx0/cell);gx*cell<vx1;gx++)for(let gy=Math.floor(vy0/cell);gy*cell<vy1;gy++){
const h1=hash(gx*31+7,gy*17+3);if(h1<.45)continue;
const px=gx*cell+h1*180,py=gy*cell+hash(gy,gx)*180;
if(Math.abs(px-OUT_W/2)<200||Math.abs(py-OUT_H/2)<200)continue;
x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(px,py+6,34,10,0,0,7);x.fill();
x.fillStyle=h1>.85?'#7a7a8a':'#2e6d3a';x.beginPath();
x.arc(px,py-38,34+h1*22,0,7);x.fill();
x.fillStyle='#5a4632';x.fillRect(px-5,py-18,10,24)}
/* plots in view */
const ents=[];
for(let d=1;d<=10;d++){const r=districtRect(d);
if(r.x+r.w<vx0||r.x>vx1||r.y+r.h<vy0||r.y>vy1)continue;
for(const p of activePlots959(d)){const q=plotPos(d,p);
if(q.x<vx0||q.x>vx1||q.y<vy0||q.y>vy1)continue;
ents.push({y:q.y,x:q.x,f:()=>drawPlot(d,p,q)})}}
for(const rp of remotePlayers.values())if(rp.scene===scene)ents.push({y:rp.y,x:rp.x,f:()=>drawRemotePlayer(rp)});
ents.push({y:hero.y,x:hero.x,f:()=>drawHero(heroAlpha)});
ents.push({y:hero.y+16,x:hero.x,f:drawCompanion});
ents.sort((a,b)=>a.y-b.y).forEach(e=>e.f());
label(OUT_W/2,OUT_H-420,'🏰 دروازه برگشت به شهر خاکستر','#ffd75e',28,true)}
function drawPlot(d,p,q){const occ=outsidePlots.find(v=>v.district===d&&v.plot===p);
const mine=myPlot()&&myPlot().district===d&&myPlot().plot===p;
x.strokeStyle=mine?'#ffd75e':'rgba(255,233,168,.5)';x.lineWidth=mine?4:2;
x.strokeRect(q.x-170,q.y-150,340,300);
if(occ||mine){const t=(mine?myPlot().type:occ.house_type)||0 /* v744 empty plot is not a finished cabin */;
if(plateReady(houseAtlas)){const col=(t-1)%5,row=Math.floor((t-1)/5),size=300+(t-1)*9;
x.fillStyle='rgba(0,0,0,.45)';x.beginPath();x.ellipse(q.x,q.y+8,size*.36,size*.11,0,0,7);x.fill();
x.drawImage(houseAtlas,col*200,row*200,200,200,q.x-size/2,q.y-size+10,size,size)}
label(q.x,q.y-320,(mine?'🏠 خانهٔ تو — ':'🏡 '+(occ?escHtml(occ.hero_name||'')+' — ':''))+HOUSE_TYPES[t-1],'#ffe9a8',20,true)}
else label(q.x,q.y-40,'قطعه '+plotFa959(d,p)+' از ۱۰ — خالی','rgba(255,233,168,.85)',18,true)}

/* v703 plots load when restored/travelled outside too, refresh while staying */
setInterval(()=>{try{if(scene==='outside'&&typeof currentUser!=='undefined'&&currentUser&&!document.hidden)loadOutsidePlots()}catch(e){}},180000); /* v1250 outside map poll 3min */
setTimeout(()=>{try{if(scene==='outside'&&typeof currentUser!=='undefined'&&currentUser)loadOutsidePlots()}catch(e){}},4000);
